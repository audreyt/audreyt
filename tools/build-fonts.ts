#!/usr/bin/env bun
/**
 *   bun tools/build-fonts.ts           # decode Latin woff2 (offline)
 *   bun tools/build-fonts.ts --regen   # render index (no font check) → fetch Iansui → meta
 *   bun tools/build-fonts.ts --display /path/to/HerbStudyModified-Bold.ttf
 */
import { createHash } from "crypto";
import { mkdir, readdir } from "fs/promises";
import { join } from "path";
import { $ } from "bun";
import { buildIansuiFromHtml } from "./build-iansui";
import {
  DISPLAY_FONT,
  DISPLAY_META,
  displayGlyphs,
  displayManifest,
} from "./iansui-manifest";

const SRC = "src/fonts";
const OUT = "fonts";
const GLYPH_HTML = ".weave/glyph-source.html";

async function buildDisplay(source: string) {
  // Keep the full TTF outside the checkout. Do not accidentally subset Regular.
  const data = await Bun.file(source).arrayBuffer();
  const digest = createHash("sha256").update(new Uint8Array(data)).digest("hex");
  if (digest !== "045bc02b20d92fcb1587a70131b4c95856750def67451221c6b1b34eff9cd1cc") {
    throw new Error("Expected HerbStudyModified-Bold.ttf (1.012)");
  }
  await mkdir(".weave", { recursive: true });
  await mkdir(OUT, { recursive: true });
  const snapshot = ".weave/display-source.html";
  await $`bun weave.ts --skip-font-check --check-fonts --glyph-out=${snapshot}`.quiet();
  const glyphs = await displayGlyphs(await Bun.file(snapshot).text());
  if (!glyphs) throw new Error("No zh-TW display headings found");
  await $`pyftsubset ${source} --text=${glyphs} --flavor=woff2 --output-file=${DISPLAY_FONT} --no-ignore-missing-unicodes --no-recalc-timestamp --layout-features+=halt,palt,vhal,vpal,vert --name-IDs+=13,14,16,17`;
  await Bun.write(DISPLAY_META, await displayManifest(glyphs));
  console.log(`${DISPLAY_FONT}: ${[...glyphs].length} characters, ${Bun.file(DISPLAY_FONT).size} bytes`);
}

if (process.argv[2] === "--display") {
  const source = process.argv[3];
  if (!source) throw new Error("Usage: bun tools/build-fonts.ts --display /path/to/HerbStudyModified-Bold.ttf");
  await buildDisplay(source);
  process.exit(0);
}

async function decodeLatin() {
  await mkdir(OUT, { recursive: true });
  for (const f of (await readdir(SRC)).filter((x) => x.endsWith(".woff2.b64"))) {
    const name = f.replace(/\.b64$/, "");
    const b64 = (await Bun.file(join(SRC, f)).text()).trim();
    await Bun.write(join(OUT, name), Buffer.from(b64, "base64"));
  }
  console.log("decode: Latin → fonts/");
}

await decodeLatin();

if (!process.argv.includes("--regen")) {
  console.log("build-fonts: skip Iansui (use --regen when zh copy changes)");
  process.exit(0);
}

await mkdir(".weave", { recursive: true });
await $`bun weave.ts --skip-font-check --glyph-out=${GLYPH_HTML}`.quiet();
const html = await Bun.file(GLYPH_HTML).text();
console.log(`build-fonts: harvest from ${GLYPH_HTML}`);
await buildIansuiFromHtml(html);
console.log("build-fonts: done — commit fonts/*.woff2 and iansui-index.meta.json");
