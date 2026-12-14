// POST /api/chat → NDJSON stream:
//   {"type":"sources","sources":[...]}  then  {"type":"delta","text":"..."}*  then  {"type":"done"} | {"type":"error",...}

import Anthropic from "@anthropic-ai/sdk";
import { retrieve } from "@/lib/retrieve";
import { SYSTEM_PROMPT, buildUserMessage } from "@/lib/prompt";
import { streamAnswer, RefusalError, activeProvider, type Turn } from "@/lib/llm";
import type { Lang } from "@/content/profile";
import type { Source } from "@/lib/retrieve";

export const maxDuration = 60;

const MAX_QUESTION = 500;
const MAX_HISTORY = 6;

// Best-effort, per-instance rate limit: 20 questions / 10 minutes / IP.
const hits = new Map<string, number[]>();
function limited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > 20;
}

const MSG = {
  tr: {
    bad: "Lütfen 1–500 karakterlik bir soru yazın.",
    rate: "Çok fazla soru gönderildi. Lütfen birkaç dakika sonra tekrar deneyin.",
    refusal: "Bu soruya yanıt veremiyorum. Elif'in deneyimi, projeleri veya becerileri hakkında sorabilirsiniz.",
    fail: "Asistan şu anda yanıt veremiyor. Lütfen daha sonra tekrar deneyin ya da e-posta ile iletişime geçin.",
  },
  en: {
    bad: "Please enter a question of 1–500 characters.",
    rate: "Too many questions. Please try again in a few minutes.",
    refusal: "I can't help with that. Feel free to ask about Elif's experience, projects or skills.",
    fail: "The assistant is unavailable right now. Please try again later or reach out by e-mail.",
  },
};

// Model-free answer: the most relevant CV excerpts, verbatim, with citations.
function extractAnswer(sources: Source[], lang: Lang): string {
  const intro =
    lang === "tr"
      ? "CV'de sorunuzla en ilgili bölümler:"
      : "The parts of the CV most relevant to your question:";
  const parts = sources.slice(0, 3).map((s) => {
    const lines = s.text.split("\n").map((l) => l.trim()).filter(Boolean);
    const [head, ...rest] = lines;
    const bullets = rest.filter((l) => l.startsWith("- ")).slice(0, 4);
    const body = bullets.length ? bullets.join("\n") : rest.slice(0, 3).join(" ");
    const lead = head.includes(s.title[lang]) ? "" : head; // project chunks repeat the title
    return [`**${s.title[lang]}** [${s.n}]`, lead, body].filter(Boolean).join("\n");
  });
  return parts.length ? `${intro}\n\n${parts.join("\n\n")}` : lang === "tr" ? "CV'de bu konuyla ilgili bilgi bulunamadı." : "The CV has no information on this.";
}

const stripCitations = (s: string) => s.replace(/\s*\[\d+(?:\s*,\s*\d+)*\]/g, "");

export async function POST(req: Request) {
  let body: { question?: unknown; history?: unknown; lang?: unknown };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: MSG.en.bad }, { status: 400 });
  }
  const lang: Lang = body.lang === "en" ? "en" : "tr";
  const question = typeof body.question === "string" ? body.question.trim() : "";
  if (!question || question.length > MAX_QUESTION) return Response.json({ error: MSG[lang].bad }, { status: 400 });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip)) return Response.json({ error: MSG[lang].rate }, { status: 429 });

  const history: Turn[] = (Array.isArray(body.history) ? body.history : [])
    .filter((t): t is Turn => !!t && (t.role === "user" || t.role === "assistant") && typeof t.content === "string")
    .slice(-MAX_HISTORY)
    .map((t) => ({ role: t.role, content: stripCitations(t.content).slice(0, 2000) }));
  while (history.length && history[0].role !== "user") history.shift();
  if (history.length && history[history.length - 1].role === "user") history.pop();

  // Follow-ups ("what tools did she use there?") need the previous question for retrieval.
  const prevQuestion = [...history].reverse().find((t) => t.role === "user")?.content ?? "";
  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      const send = (obj: unknown) => controller.enqueue(encoder.encode(JSON.stringify(obj) + "\n"));
      let sources: Source[] = [];
      let streamed = false;
      try {
        sources = await retrieve(prevQuestion ? `${prevQuestion}\n${question}` : question, lang);
        const provider = activeProvider();
        send({
          type: "sources",
          provider,
          sources: sources.map(({ n, sourceId, anchor, title, score }) => ({ n, sourceId, anchor, title: title[lang], score: Math.round(score * 100) / 100 })),
        });
        if (provider === "extract") {
          send({ type: "delta", text: extractAnswer(sources, lang) });
        } else {
          const messages: Turn[] = [...history, { role: "user", content: buildUserMessage(question, sources, lang) }];
          for await (const text of streamAnswer(SYSTEM_PROMPT, messages)) {
            streamed = true;
            send({ type: "delta", text });
          }
        }
        send({ type: "done" });
      } catch (err) {
        if (err instanceof RefusalError) {
          send({ type: "error", message: MSG[lang].refusal });
        } else {
          if (err instanceof Anthropic.AuthenticationError) console.error("[chat] Anthropic authentication failed – check ANTHROPIC_API_KEY");
          else if (err instanceof Anthropic.RateLimitError) console.error("[chat] Anthropic rate limit");
          else if (err instanceof Anthropic.APIError) console.error(`[chat] Anthropic API error ${err.status}: ${err.message}`);
          else console.error("[chat]", err);
          // Model unavailable (quota used up, no key, Ollama off…): answer from the CV excerpts instead.
          if (!streamed && sources.length) {
            send({ type: "fallback" });
            send({ type: "delta", text: extractAnswer(sources, lang) });
            send({ type: "done" });
          } else {
            send({ type: "error", message: MSG[lang].fail });
          }
        }
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: { "content-type": "application/x-ndjson; charset=utf-8", "cache-control": "no-store" },
  });
}
