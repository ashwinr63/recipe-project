import { cp, mkdir, rm } from "node:fs/promises";
import { existsSync } from "node:fs";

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

await rm("dist", { recursive: true, force: true });
await mkdir("dist", { recursive: true });

for (const file of files) {
  if (!existsSync(file)) {
    throw new Error(`Missing required file: ${file}`);
  }
  await cp(file, `dist/${file}`, { recursive: true });
}

console.log("Built static site into dist/");
