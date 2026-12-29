#!/usr/bin/env bun
/**
 * Sync strictly allowlisted public CC0 homepage/essay sources from audreyt/audreyt.org
 * into a clean target clone directory (audreyt/audreyt).
 *
 * Usage:
 *   bun tools/mirror-public.ts --dry-run
 *   bun tools/mirror-public.ts --target /tmp/audreyt-mirror [--keep-cname]
 */

import { $ } from "bun";
import { cp, mkdir, readdir, rm, writeFile } from "fs/promises";
import { dirname, join, resolve } from "path";

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const keepCname = args.includes("--keep-cname");
const targetIdx = args.indexOf("--target");
const targetArg = targetIdx >= 0 ? args[targetIdx + 1] : undefined;

if (!dryRun && !targetArg) {
  console.error("Usage: bun tools/mirror-public.ts [--dry-run] [--target <dir>] [--keep-cname]");
  process.exit(1);
}

const EXACT_FILES = new Set([
  ".weave/glyph-source.html",
  "404.html",
  "DESIGN.md",
  "LICENSE",
  "README.md",
  "README.zh-TW.md",
  "_routes.json",
  "apple-touch-icon.png",
  "bun.lock",
  "dev.ts",
  "favicon.ico",
  "favicon.svg",
  "index.html",
  "package.json",
  "pre-commit.ts",
  "vite.config.ts",
  "weave.ts",
  // Public essays & poems
  "collaborative-immune-system.html",
  "good-enough-ancestor.html",
  "transparent-horse.html",
  "humanist-review.html",
  "kami-mosaic.html",
  "trust-by-design.html",
  "pi-ds4.html",
  "ours.html",
  "ours.md",
  "ai-pass.html",
  "ai-pass.md",
  "rewilding-the-web.html",
  "rewilding-the-web.md",
  // Public OG cards
  "og-image.jpg",
  "og-image-en.jpg",
  "og-collaborative-immune-system.jpg",
  "og-humanist-review.jpg",
  "og-kami-mosaic.jpg",
  "og-senate-human-rights.jpg",
  "og-transparent-horse.jpg",
  "og-trust-by-design.jpg",
  "og-ours.jpg",
  "og-ai-pass.jpg",
  "og-rewilding-the-web.jpg",
  // Allowlisted build & mirror tools
  "tools/build-fonts.ts",
  "tools/build-footer-orrery.mjs",
  "tools/build-iansui.ts",
  "tools/build-image-variants.ts",
  "tools/build-monaspace.py",
  "tools/build-nameplate.py",
  "tools/build-og-kami-mosaic.mjs",
  "tools/build-og-trust-by-design.mjs",
  "tools/build-orrery-hero.mjs",
  "tools/build-people-arc.mjs",
  "tools/build-poetry.ts",
  "tools/decode-fonts.ts",
  "tools/glyph-harvest.ts",
  "tools/iansui-format.ts",
  "tools/iansui-manifest.ts",
  "tools/mirror-public.ts",
  "tools/cyberambassador-redirect/index.ts",
  "tools/cyberambassador-redirect/wrangler.jsonc",
]);

function isAllowed(path: string): boolean {
  if (path.endsWith(".DS_Store")) return false;
  if (/(?:^|\/)(AGENTS|CLAUDE)\.md$/i.test(path)) return false;
  if (EXACT_FILES.has(path)) return true;
  if (/^functions\/[^/]+\.ts$/.test(path)) return true;
  if (/^(src|fonts|thumbs|tests)\//.test(path)) return true;
  // Top-level files in assets/ ONLY (excludes assets/illustrations/)
  if (/^assets\/[^/]+$/.test(path)) return true;
  return false;
}

const PUBLIC_ASSET_MEDIA = new Set([
  "assets/GEA.av1.mp4",
  "assets/GEA.mp4",
  "assets/GEA.webm",
]);

function assertSafePublicPath(path: string): void {
  if (/(?:^|\/)(AGENTS|CLAUDE)\.md$/i.test(path)) {
    throw new Error(`Refusing to mirror private agent instruction file: ${path}`);
  }
  if (/\.(pdf|pptx|mp3|m4a|ttf)$/i.test(path)) {
    throw new Error(`Refusing to mirror private/binary media extension: ${path}`);
  }
  if (/\.(mp4|webm)$/i.test(path) && !PUBLIC_ASSET_MEDIA.has(path)) {
    throw new Error(`Refusing to mirror unallowlisted video path: ${path}`);
  }
  if (
    path.startsWith(".well-known/") ||
    path.startsWith("assets/illustrations/") ||
    path.includes("letter")
  ) {
    throw new Error(`Refusing to mirror private path: ${path}`);
  }
}

const trackedRaw = (await $`git ls-files`.text()).trim();
const tracked = trackedRaw ? trackedRaw.split("\n") : [];
const selected = tracked.filter(isAllowed).sort();

for (const p of selected) {
  assertSafePublicPath(p);
}

if (dryRun) {
  for (const p of selected) console.log(p);
  console.error(`mirror-public: dry-run verified ${selected.length} allowlisted files.`);
  process.exit(0);
}

const targetDir = resolve(targetArg!);
const selectedSet = new Set(selected);
selectedSet.add(".gitignore");
if (keepCname) selectedSet.add("CNAME");

async function walkRel(dir: string, prefix = ""): Promise<string[]> {
  const out: string[] = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.name === ".git") continue;
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      out.push(...(await walkRel(join(dir, entry.name), rel)));
    } else {
      out.push(rel);
    }
  }
  return out;
}

async function removeEmptyDirs(dir: string, isRoot = true): Promise<boolean> {
  let empty = true;
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.name === ".git") {
      empty = false;
      continue;
    }
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      const childEmpty = await removeEmptyDirs(full, false);
      if (childEmpty) await rm(full, { recursive: true, force: true });
      else empty = false;
    } else {
      empty = false;
    }
  }
  return !isRoot && empty;
}

// 1. Delete stale files in target not in allowlist
for (const rel of await walkRel(targetDir)) {
  if (!selectedSet.has(rel)) {
    await rm(join(targetDir, rel), { force: true });
  }
}
await removeEmptyDirs(targetDir);

// 2. Copy allowlisted tracked files
for (const rel of selected) {
  const dest = join(targetDir, rel);
  await mkdir(dirname(dest), { recursive: true });
  await cp(rel, dest);
}

// 3. Write clean public .gitignore
await writeFile(
  join(targetDir, ".gitignore"),
  "node_modules\n.DS_Store\n.claude/\n.cursor/\n.weave/*\n!.weave/glyph-source.html\n",
);

console.log(`mirror-public: synced ${selected.length} files (+ .gitignore) -> ${targetDir}`);
