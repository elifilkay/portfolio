# Elif İlkay Özkan — LLM-Powered Portfolio

An interactive portfolio with an **LLM-powered RAG assistant**: visitors can ask questions about my CV
("Which projects used LLMs?", "What did she do at Tüpraş?") and get answers grounded **only** in my CV
and project data, with clickable source citations. Turkish / English.

**Live demo:** [elif-ilkay-ozkan-portfolio.vercel.app](https://elif-ilkay-ozkan-portfolio.vercel.app) · **Author:** [Elif İlkay Özkan](https://www.linkedin.com/in/elif-ilkay-%C3%B6zkan) · [GitHub](https://github.com/elifilkay)

![Portfolio hero](docs/screenshot-hero.jpg)

![RAG assistant answering with citations](docs/screenshot-assistant.jpg)

## Highlights

- **Retrieval-Augmented Generation** over my own CV: chunking → embeddings → hybrid retrieval → grounded generation.
- **Hybrid search:** dense cosine similarity (Gemini multilingual embeddings) + **BM25** keyword scoring, with Turkish→English term expansion and a relevance cutoff.
- **Grounded & cited:** the model sees only retrieved sources, cites them as `[n]`, and says "not in the CV" instead of guessing. Citations link to the matching section of the page.
- **Resilient:** model fallback chain, 20 s timeout, keyword-only retrieval if embeddings fail, and an extractive "CV excerpts" answer if no LLM is available — the site never breaks.
- **Safe by design:** phone numbers and references are never in the data; prompt-injection rules, input limits and per-IP rate limiting.
- **Streaming UI:** answers stream token by token (NDJSON) into a terminal-style chat.
- **Animated design:** canvas neural-network hero, aurora background, scroll reveals, 3D-tilt cards, responsive, `prefers-reduced-motion` aware.

## Architecture

```
src/content/profile.ts ─► src/lib/chunks.ts ─► scripts/build-index.ts ─► src/data/rag-index.json
 (single source of truth,   (TR + EN chunks with     (Gemini embeddings,         (72 chunks ×
  CV + projects, TR/EN)      section headers)          gemini-embedding-001)       768-dim vectors)

Question ─► /api/chat ─► retrieve.ts   cosine + BM25, TR→EN expansion, cutoff, ≤5 sources
                     ─► prompt.ts     "answer only from <sources>, cite [n], no guessing"
                     ─► llm.ts        Gemini Flash (free tier) → fallback models → CV excerpts
                     ─► NDJSON stream  sources + text → UI renders [n] as links to page sections
```

| Layer | Tech |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| LLM | Google Gemini Flash (free tier); optional Claude / local Ollama providers |
| Embeddings | `gemini-embedding-001` (multilingual, 768 dims) |
| Retrieval | Cosine similarity + BM25, query expansion, relevance cutoff |
| UI | Hand-written CSS, HTML Canvas animation, Space Grotesk / Inter / JetBrains Mono |

## Run locally

```bash
npm install
cp .env.example .env.local      # add your free GEMINI_API_KEY from https://aistudio.google.com
npm run build:index             # embeds the CV chunks → src/data/rag-index.json
npm run dev                     # http://localhost:3000
```

Without a key the assistant uses a local Ollama model in development, or answers with CV excerpts in production.

## Updating content

Edit `src/content/profile.ts` (or add notes under `content/knowledge/`), then run `npm run build:index`
and commit the regenerated `src/data/rag-index.json`.

## Deploy (Vercel)

1. Import this repository on [vercel.com](https://vercel.com) (framework is detected automatically).
2. Add the environment variable `GEMINI_API_KEY`.
3. Deploy. Link previews (Open Graph image), sitemap and robots are generated automatically.

---

### Türkçe özet

CV'm hakkında soru sorulabilen, **LLM tabanlı RAG asistanı** içeren portfolyo sitesi. CV ve proje bilgileri
parçalara bölünüp Gemini embedding'leriyle vektörleştiriliyor; anlamsal arama + BM25 ile ilgili parçalar
bulunuyor ve Gemini yalnızca bu kaynaklardan, `[n]` atıflarıyla yanıt veriyor. Bilgi yoksa uydurmuyor;
telefon ve referans bilgileri hiç yayımlanmıyor.
