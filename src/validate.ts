import { readDotEnv, readExample } from "./profiles.js";

export function validate(): { missing: string[]; extra: string[]; ok: boolean } {
  const example = readExample();
  const env = readDotEnv();
  const exampleKeys = new Set(example.split("\n").map(l => l.split("=")[0].trim()).filter(k => k && !k.startsWith("#")));
  const envKeys = new Set(env.split("\n").map(l => l.split("=")[0].trim()).filter(k => k && !k.startsWith("#")));
  const missing = [...exampleKeys].filter(k => !envKeys.has(k));
  const extra = [...envKeys].filter(k => !exampleKeys.has(k));
  return { missing, extra, ok: missing.length === 0 };
}