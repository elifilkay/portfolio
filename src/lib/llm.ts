// Answer generation. Provider order: Gemini (free tier) → Claude (paid, optional) →
// local Ollama in development. In production without any key the route answers with
// retrieved CV excerpts only ("extract" mode), and it also falls back to that on errors.

import Anthropic from "@anthropic-ai/sdk";

export type Turn = { role: "user" | "assistant"; content: string };

export type Provider = "gemini" | "anthropic" | "ollama" | "extract";

export function activeProvider(): Provider {
  const p = process.env.LLM_PROVIDER;
  if (p === "gemini" || p === "anthropic" || p === "ollama" || p === "extract") return p;
  if (process.env.GEMINI_API_KEY) return "gemini";
  if (process.env.ANTHROPIC_API_KEY) return "anthropic";
  // No key: local Ollama while developing, excerpts-only on a deployed site.
  return process.env.NODE_ENV === "production" ? "extract" : "ollama";
}

export class RefusalError extends Error {}

export async function* streamAnswer(system: string, messages: Turn[]): AsyncGenerator<string> {
  const p = activeProvider();
  if (p === "gemini") yield* streamGemini(system, messages);
  else if (p === "anthropic") yield* streamClaude(system, messages);
  else if (p === "ollama") yield* streamOllama(system, messages);
  else throw new Error("extract mode has no model");
}

// Google Gemini REST API (free tier via Google AI Studio key), streamed as SSE.
async function* streamGemini(system: string, messages: Turn[]): AsyncGenerator<string> {
  // Comma-separated list, tried in order until one accepts the request (free-tier
  // availability differs per model and per account; some return 404/429/503).
  const models = (process.env.GEMINI_MODEL ?? "gemini-3-flash-preview,gemini-flash-latest,gemini-3.5-flash")
    .split(",")
    .map((m) => m.trim())
    .filter(Boolean);
  const body = JSON.stringify({
    systemInstruction: { parts: [{ text: system }] },
    contents: messages.map((m) => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.content }] })),
    generationConfig: { temperature: 0.2, maxOutputTokens: 2048 },
  });
  // If Gemini hasn't produced text within 20 s, give up so the route can answer from the CV instead.
  const abort = new AbortController();
  const timer = setTimeout(() => abort.abort(new Error("Gemini timeout")), 20_000);
  let res: Response | null = null;
  const failures: string[] = [];
  for (const model of models) {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?alt=sse`, {
      method: "POST",
      signal: abort.signal,
      headers: { "content-type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY ?? "" },
      body,
    });
    if (r.ok && r.body) {
      res = r;
      break;
    }
    failures.push(`${model}: ${r.status} ${(await r.text().catch(() => "")).slice(0, 150)}`);
  }
  if (!res?.body) {
    clearTimeout(timer);
    throw new Error(`Gemini unavailable – ${failures.join(" | ")}`);
  }
  const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
  let buf = "";
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buf += value;
    let nl: number;
    while ((nl = buf.indexOf("\n")) >= 0) {
      const line = buf.slice(0, nl).trim();
      buf = buf.slice(nl + 1);
      if (!line.startsWith("data:")) continue;
      const ev = JSON.parse(line.slice(5)) as {
        candidates?: { content?: { parts?: { text?: string; thought?: boolean }[] }; finishReason?: string }[];
        promptFeedback?: { blockReason?: string };
        error?: { message?: string };
      };
      if (ev.error) throw new Error(`Gemini: ${ev.error.message}`);
      if (ev.promptFeedback?.blockReason) throw new RefusalError(ev.promptFeedback.blockReason);
      const cand = ev.candidates?.[0];
      for (const part of cand?.content?.parts ?? []) {
        if (part.text && !part.thought) {
          clearTimeout(timer);
          yield part.text;
        }
      }
      if (cand?.finishReason === "SAFETY") throw new RefusalError("safety");
    }
  }
}

let client: Anthropic | null = null;

async function* streamClaude(system: string, messages: Turn[]): AsyncGenerator<string> {
  client ??= new Anthropic();
  const stream = client.messages.stream({
    model: process.env.CLAUDE_MODEL ?? "claude-haiku-5-5",
    // Short, grounded answers; a hard cap keeps a public endpoint's cost bounded.
    max_tokens: 2048,
    output_config: { effort: "low" },
    system: [{ type: "text", text: system, cache_control: { type: "ephemeral" } }],
    messages,
  });
  for await (const event of stream) {
    if (event.type === "content_block_delta" && event.delta.type === "text_delta") yield event.delta.text;
  }
  const final = await stream.finalMessage();
  if (final.stop_reason === "refusal") throw new RefusalError("refusal");
}

async function* streamOllama(system: string, messages: Turn[]): AsyncGenerator<string> {
  const res = await fetch(`${process.env.OLLAMA_URL ?? "http://127.0.0.1:11434"}/api/chat`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      model: process.env.OLLAMA_MODEL ?? "gemma3:4b",
      stream: true,
      options: { temperature: 0.2 },
      messages: [{ role: "system", content: system }, ...messages],
    }),
  });
  if (!res.ok || !res.body) throw new Error(`Ollama error ${res.status}`);
  const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
  let buf = "";
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buf += value;
    let nl: number;
    while ((nl = buf.indexOf("\n")) >= 0) {
      const line = buf.slice(0, nl).trim();
      buf = buf.slice(nl + 1);
      if (!line) continue;
      const msg = JSON.parse(line) as { message?: { content?: string }; error?: string };
      if (msg.error) throw new Error(msg.error);
      if (msg.message?.content) yield msg.message.content;
    }
  }
}
