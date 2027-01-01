import { cp, mkdir, readdir, rm, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

process.env.GENERATE_SOURCEMAP = "false";

const files = [
  "index.html",
  "recipes.html",
  "recipe.html",
  "print.html",
  "404.html",
  "favicon.svg",
  "css",
  "js",
  "img",
];

const blockedNames = new Set([
  "README.md",
  "readme.md",
  ".env",
  ".env.local",
  ".env.production",
  "netlify.toml",
  "package.json",
  "package-lock.json",
  "CNAME",
]);

const blockedExtensions = new Set([".map", ".env", ".md"]);

await rm("dist", { recursive: true, force: true });
await mkdir("dist", { recursive: true });

for (const file of files) {
  if (!existsSync(file)) {
    throw new Error(`Missing required file: ${file}`);
  }
  await cp(file, `dist/${file}`, { recursive: true });
}

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const found = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      found.push(...(await walk(fullPath)));
    } else {
      found.push(fullPath);
    }
  }
  return found;
}

const published = await walk("dist");
const leaks = published.filter((file) => {
  const name = path.basename(file);
  const ext = path.extname(name).toLowerCase();
  return blockedNames.has(name) || blockedExtensions.has(ext) || name.startsWith(".env");
});

if (leaks.length) {
  throw new Error(`Refusing to publish non-site files: ${leaks.join(", ")}`);
}

for (const file of published) {
  const info = await stat(file);
  if (!info.isFile()) {
    throw new Error(`Unexpected non-file in publish dir: ${file}`);
  }
}

console.log(`Built static site into dist/ (${published.length} files, source maps off)`);
