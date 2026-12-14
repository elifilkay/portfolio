// Builds src/data/rag-index.json: every chunk + its embedding vector.
// Run with:  npm run build:index   (re-run whenever profile.ts or content/knowledge changes)

import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { buildChunks, chunksFromMarkdown, type Chunk } from "../src/lib/chunks.ts";
import { embed, EMBED_MODEL } from "../src/lib/embed.ts";

const knowledgeDir = join(process.cwd(), "content", "knowledge");
const notes: Chunk[] = [];
for (const f of readdirSync(knowledgeDir)) {
  const m = f.match(/^(.+)\.(tr|en)\.md$/);
  if (!m) continue;
  notes.push(...chunksFromMarkdown(m[1], m[2] as "tr" | "en", readFileSync(join(knowledgeDir, f), "utf8")));
}

const chunks = buildChunks(notes);
console.log(`Embedding ${chunks.length} chunks with ${EMBED_MODEL} …`);

const vectors: number[][] = [];
for (let i = 0; i < chunks.length; i += 16) {
  vectors.push(...(await embed(chunks.slice(i, i + 16).map((c) => c.text), "passage")));
}

const index = {
  model: EMBED_MODEL,
  builtAt: new Date().toISOString(),
  chunks: chunks.map((c, i) => ({ ...c, vector: vectors[i].map((v) => Math.round(v * 1e5) / 1e5) })),
};

mkdirSync(join(process.cwd(), "src", "data"), { recursive: true });
writeFileSync(join(process.cwd(), "src", "data", "rag-index.json"), JSON.stringify(index));
console.log(`Wrote src/data/rag-index.json (${chunks.length} chunks, dim ${vectors[0].length}).`);
