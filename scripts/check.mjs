// Checks the handbook: same files in az/en/ru, working local links and anchors, closed code blocks.
// Run: node scripts/check.mjs            Add --web to also check external links (slower).
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const langs = ["az", "en", "ru"];
const problems = [];
const report = (file, text) => problems.push(`${relative(root, file).replaceAll("\\", "/")}: ${text}`);

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });

// 1. The three languages hold the same files
const trees = Object.fromEntries(
  langs.map((lang) => [lang, new Set(walk(join(root, lang)).map((f) => relative(join(root, lang), f).replaceAll("\\", "/")))]),
);
const all = new Set(langs.flatMap((lang) => [...trees[lang]]));
for (const file of all) for (const lang of langs) if (!trees[lang].has(file)) problems.push(`${lang}/${file}: missing`);

// 2. Each page: links, anchors, code fences, same structure in every language
const pages = [
  ...readdirSync(root).filter((f) => f.endsWith(".md")).map((f) => join(root, f)),
  ...langs.flatMap((lang) => walk(join(root, lang))).filter((f) => f.endsWith(".md")),
];
const slug = (text) =>
  text.trim().toLowerCase().replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/[^\p{L}\p{M}\p{N}\s_-]/gu, "").replace(/\s/g, "-");
const withoutCode = (text) => text.replace(/^(`{3,})[^\n]*\n[\s\S]*?^\1`*\s*$/gm, "").replace(/`[^`\n]*`/g, "");
const anchors = new Map();
const anchorsOf = (file) => {
  if (!anchors.has(file)) {
    const text = withoutCode(readFileSync(file, "utf8"));
    const ids = [...text.matchAll(/<a id="([^"]+)"/g)].map((m) => m[1]);
    const heads = [...text.matchAll(/^#{1,6} (.+)$/gm)].map((m) => slug(m[1]));
    anchors.set(file, new Set([...ids, ...heads]));
  }
  return anchors.get(file);
};

const web = new Map();
const shape = new Map();
for (const page of pages) {
  const raw = readFileSync(page, "utf8");
  if ((raw.match(/^```/gm) ?? []).length % 2) report(page, "a code block is not closed");
  const text = withoutCode(raw);
  for (const [, target] of text.matchAll(/\]\(([^)\s]+)\)/g)) {
    if (/^https?:/.test(target)) { web.set(target, page); continue; }
    if (/^mailto:/.test(target)) continue;
    const [path, hash] = target.split("#");
    const file = path ? resolve(dirname(page), decodeURIComponent(path)) : page;
    if (!existsSync(file)) report(page, `broken link ${target}`);
    else if (hash && file.endsWith(".md") && !anchorsOf(file).has(decodeURIComponent(hash))) report(page, `no such heading ${target}`);
  }
  const rel = relative(root, page).replaceAll("\\", "/");
  const lang = rel.slice(0, 2);
  if (langs.includes(lang) && rel[2] === "/") {
    const key = rel.slice(3);
    const count = [(raw.match(/^#{1,6} /gm) ?? []).length, (raw.match(/^```/gm) ?? []).length].join("/");
    if (!shape.has(key)) shape.set(key, {});
    shape.get(key)[lang] = count;
  }
}
// The az tree may have one extra heading for Azerbaijani videos, so only en and ru must match exactly
for (const [key, s] of shape) if (s.en !== s.ru) problems.push(`${key}: en and ru have a different structure (${s.en} vs ${s.ru})`);

// 3. External links, only when asked
if (process.argv.includes("--web")) {
  const queue = [...web];
  const check = async () => {
    for (let item; (item = queue.pop()); ) {
      const [url, page] = item;
      try {
        const res = await fetch(url, { signal: AbortSignal.timeout(12000), headers: { "User-Agent": "Mozilla/5.0" } });
        if (res.status === 404 || res.status === 410) report(page, `${res.status} ${url}`);
        await res.body?.cancel();
      } catch (error) {
        console.log(`could not check ${url} (${error.name})`);
      }
    }
  };
  await Promise.all(Array.from({ length: 24 }, check));
}

console.log(`${pages.length} pages, ${all.size} files per language, ${web.size} external links`);
if (problems.length) {
  console.log(problems.join("\n"));
  console.log(`${problems.length} problems`);
  process.exit(1);
}
console.log("No problems found");
