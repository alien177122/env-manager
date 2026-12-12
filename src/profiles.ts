import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync, unlinkSync } from "node:fs";
import { join } from "node:path";

const DIR = ".envm";

function ensureDir(): void { if (!existsSync(DIR)) mkdirSync(DIR, { recursive: true }); }

export function listProfiles(): string[] {
  if (!existsSync(DIR)) return [];
  return readdirSync(DIR).filter(f => f.endsWith(".env")).map(f => f.replace(/\.env$/, ""));
}

export function readProfile(name: string): string {
  const p = join(DIR, `${name}.env`);
  if (!existsSync(p)) throw new Error(`Profile not found: ${name}`);
  return readFileSync(p, "utf8");
}

export function writeProfile(name: string, content: string): void {
  ensureDir();
  writeFileSync(join(DIR, `${name}.env`), content);
}

export function deleteProfile(name: string): void {
  const p = join(DIR, `${name}.env`);
  if (existsSync(p)) unlinkSync(p);
}

export function readDotEnv(): string {
  return existsSync(".env") ? readFileSync(".env", "utf8") : "";
}

export function writeDotEnv(content: string): void {
  writeFileSync(".env", content);
}

export function readExample(): string {
  return existsSync(".env.example") ? readFileSync(".env.example", "utf8") : "";
}