import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync, unlinkSync } from "node:fs";
import { join } from "node:path";
const DIR = ".envm";
function ensureDir() { if (!existsSync(DIR))
    mkdirSync(DIR, { recursive: true }); }
export function listProfiles() {
    if (!existsSync(DIR))
        return [];
    return readdirSync(DIR).filter(f => f.endsWith(".env")).map(f => f.replace(/\.env$/, ""));
}
export function readProfile(name) {
    const p = join(DIR, `${name}.env`);
    if (!existsSync(p))
        throw new Error(`Profile not found: ${name}`);
    return readFileSync(p, "utf8");
}
export function writeProfile(name, content) {
    ensureDir();
    writeFileSync(join(DIR, `${name}.env`), content);
}
export function deleteProfile(name) {
    const p = join(DIR, `${name}.env`);
    if (existsSync(p))
        unlinkSync(p);
}
export function readDotEnv() {
    return existsSync(".env") ? readFileSync(".env", "utf8") : "";
}
export function writeDotEnv(content) {
    writeFileSync(".env", content);
}
export function readExample() {
    return existsSync(".env.example") ? readFileSync(".env.example", "utf8") : "";
}
