// Multilingual sentence embeddings, computed in-process with transformers.js (ONNX).
// The same model embeds the CV chunks at build time and the visitor's question at
// request time, so no embedding API key is needed.

import { env, pipeline, type FeatureExtractionPipeline } from "@huggingface/transformers";

export const EMBED_MODEL = "Xenova/multilingual-e5-small"; // 384 dims, TR + EN

let extractor: Promise<FeatureExtractionPipeline> | null = null;

function getExtractor(): Promise<FeatureExtractionPipeline> {
  if (!extractor) {
    // Serverless hosts (e.g. Vercel) only allow writes under /tmp.
    if (process.env.VERCEL) env.cacheDir = "/tmp/hf-cache";
    extractor = pipeline("feature-extraction", EMBED_MODEL, { dtype: "q8" }) as Promise<FeatureExtractionPipeline>;
    extractor.catch(() => (extractor = null));
  }
  return extractor;
}

// e5 models expect "query: " / "passage: " prefixes.
export async function embed(texts: string[], kind: "query" | "passage"): Promise<number[][]> {
  const ex = await getExtractor();
  const out = await ex(texts.map((t) => `${kind}: ${t}`), { pooling: "mean", normalize: true });
  return out.tolist() as number[][];
}
