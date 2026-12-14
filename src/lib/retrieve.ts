// Hybrid retrieval over the prebuilt index: dense (embedding cosine) + lexical (BM25).
// Dense catches meaning across languages ("LLM kullandığı projeler" ↔ "local vision LLM");
// BM25 catches exact names the embedding may blur ("Dataiku", "U-Net", "PHD").

import indexData from "@/data/rag-index.json";
import type { Chunk } from "./chunks.ts";
import type { Lang, L } from "@/content/profile.ts";
import { embed } from "./embed.ts";

type IndexedChunk = Chunk & { vector: number[] };
const chunks = (indexData as { chunks: IndexedChunk[] }).chunks;

export type Source = {
  n: number; // citation number shown as [n]
  sourceId: string;
  anchor: string;
  title: L;
  text: string; // retrieved text for this source (sent to the LLM)
  score: number;
};

// ---- BM25 ----
const fold = (s: string) =>
  s
    .toLocaleLowerCase("tr")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/ı/g, "i");
const tokenize = (s: string) => fold(s).split(/[^a-z0-9+#.]+/).map((t) => t.replace(/\.+$/, "")).filter((t) => t.length > 1);

const docTokens = chunks.map((c) => tokenize(`${c.title.tr} ${c.title.en} ${c.text}`));
const avgLen = docTokens.reduce((a, d) => a + d.length, 0) / docTokens.length;
const df = new Map<string, number>();
for (const d of docTokens) for (const t of new Set(d)) df.set(t, (df.get(t) ?? 0) + 1);

function bm25(query: string): number[] {
  const q = [...new Set(tokenize(query))];
  const N = docTokens.length;
  return docTokens.map((d) => {
    let s = 0;
    for (const t of q) {
      // light prefix match so Turkish suffixes still hit: "dataiku'da" → "dataiku"
      const tf = d.filter((w) => w === t || (t.length >= 4 && (w.startsWith(t) || t.startsWith(w) && w.length >= 4))).length;
      if (!tf) continue;
      const n = df.get(t) ?? 1;
      const idf = Math.log(1 + (N - n + 0.5) / (n + 0.5));
      s += idf * ((tf * 2.2) / (tf + 1.2 * (0.25 + 0.75 * (d.length / avgLen))));
    }
    return s;
  });
}

const dot = (a: number[], b: number[]) => a.reduce((s, v, i) => s + v * b[i], 0);

// Turkish questions vs. mostly-English tech terms: expand common Turkish phrasings
// with the English keywords used in the CV (lexical side only).
const EXPANSIONS: [RegExp, string][] = [
  [/bilgisayarli goru|goruntu isleme|goruntu/, "computer vision opencv yolov8 u-net image"],
  [/yapay zeka|\bai\b|yz\b/, "ai llm genai machine learning deep learning"],
  [/dil model|llm|buyuk dil/, "llm ollama langchain langgraph rag genai copilot"],
  [/derin ogrenme/, "deep learning cnn tensorflow pytorch"],
  [/makine ogrenme/, "machine learning scikit-learn"],
  [/veri muhendis|veri hatt|etl|pipeline/, "data etl dataiku pipelines pyspark"],
  [/pano|dashboard|raporlama/, "power bi dashboards reporting"],
  [/iletisim|ulas|telefon|e-?posta|mail|contact|phone|reach/, "e-mail linkedin github contact iletisim"],
  [/egitim|universite|mezun|okul|degree|university|graduat/, "education university degree gpa"],
  [/sertifika|certif/, "certifications sertifikalar"],
  [/dil bil|yabanci dil|ingilizce|almanca|language/, "languages english german"],
  [/staj|intern/, "intern stajyeri"],
  [/mobil|mobile|telefon uygulama|ios|android/, "flutter firebase mobile ios swiftui android"],
  [/test/, "testing selenium junit postman"],
];

export async function retrieve(query: string, lang: Lang, k = 5): Promise<Source[]> {
  // If the embedding API is unavailable (quota, network), fall back to keyword search only.
  let dense: number[];
  try {
    const [qv] = await embed([query], "query");
    dense = chunks.map((c) => dot(qv, c.vector));
  } catch (err) {
    console.error("[retrieve] embedding failed, using BM25 only:", err instanceof Error ? err.message : err);
    dense = chunks.map(() => 0);
  }
  const folded = fold(query);
  const expanded = [query, ...EXPANSIONS.filter(([re]) => re.test(folded)).map(([, terms]) => terms)].join(" ");
  const lex = bm25(expanded);
  const maxLex = Math.max(...lex);

  // Raw cosine (Gemini scores sit in a narrow ~0.6–0.75 band) plus a small lexical bonus.
  const scored = chunks.map((c, i) => ({ c, score: dense[i] + (maxLex > 0 ? 0.06 * (lex[i] / maxLex) : 0) }));

  // One copy per chunk: score = best of its TR/EN versions, text = visitor's language.
  const best = new Map<string, { c: IndexedChunk; score: number }>();
  for (const s of scored) {
    const prev = best.get(s.c.baseId);
    const c = !prev || s.c.lang === lang ? s.c : prev.c;
    best.set(s.c.baseId, { c, score: Math.max(s.score, prev?.score ?? -1) });
  }
  const ranked = [...best.values()].sort((a, b) => b.score - a.score);
  // Keep only chunks close to the best match, so weak matches don't pad the context.
  const cutoff = ranked[0].score - 0.045;
  const top = ranked.filter((r) => r.score >= cutoff).slice(0, 8);

  // Group chunks into citable sources (e.g. two TÜPRAŞ chunks → one source).
  const sources: Source[] = [];
  for (const { c, score } of top) {
    const s = sources.find((x) => x.sourceId === c.sourceId);
    if (s) s.text += `\n${c.text.split("\n").slice(1).join("\n")}`;
    else if (sources.length < k) sources.push({ n: sources.length + 1, sourceId: c.sourceId, anchor: c.anchor, title: c.title, text: c.text, score });
  }
  return sources;
}
