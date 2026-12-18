import { readFileSync, writeFileSync, existsSync } from "fs";

// Punctuation preference: convert trailing em-dashes to colons for English when appropriate
function formatParagraph(text: string): string {
  let formatted = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, linkText, url) => {
    if (url.startsWith("https://au.civic.ai") || url.startsWith("https://archive.tw/2026-")) {
      return `<a href="${url}">${linkText}</a>`;
    }
    return `<a href="${url}" target="_blank" rel="noopener">${linkText}</a>`;
  });
  formatted = formatted.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  const lines = formatted.split("\n").map(line => line.trim());
  return lines.join("<br>");
}

function formatChapterBody(blocks: string[], indent: string): string {
  return blocks.map(b => `${indent}<p>${formatParagraph(b)}</p>`).join("\n");
}

interface PoemConfig {
  name: string;
  pageTitleZh: string;
  pageTitleEn: string;
  titleZh: string;
  titleEn: string;
  subtitleZh?: string;
  subtitleEn?: string;
  descZh: string;
  descEn: string;
  getHeroLedeZh: (blocks: string[]) => string;
  getHeroLedeEn: (blocks: string[]) => string;
  getInterlude0Zh: (blocks: string[]) => string;
  getInterlude0En: (blocks: string[]) => string;
  getInterlude1Zh: (blocks: string[]) => string;
  getInterlude1En: (blocks: string[]) => string;
  getChapterBlocksZh: (blocks: string[]) => string[][];
  getChapterBlocksEn: (blocks: string[]) => string[][];
  getClosingFinalZh: (blocks: string[]) => string;
  getClosingFinalEn: (blocks: string[]) => string;
}

const configs: Record<string, PoemConfig> = {
  "ai-pass": {
    name: "ai-pass",
    pageTitleZh: "AI 通行證被收回，召集眾智",
    pageTitleEn: "Pass Pulled, Convene the Ensemble",
    titleZh: "召集眾智",
    titleEn: "Convene the ensemble.",
    subtitleZh: "AI 通行證被收回",
    subtitleEn: "Pass pulled,",
    descZh: "一首改寫自 2026 年 6 月 17 日商周專訪的雙語詩：Fable 5 被收回之後，三個不同的臭皮匠、不要偏聽的習慣，以及 SiliconMind 的資料土壤。",
    descEn: "A bilingual poem adapted from the 17 June 2026 Business Weekly interview: after Fable 5 was pulled, different model minds, the habit of not listening to only one, and SiliconMind's data soil.",
    getHeroLedeZh: () => `            <p>Fable 5 可以接下指令，八個多小時不用回來問你。不是因為你解釋得更多，而是因為它理解得更多。</p>
            <p>然後，它不能用了。</p>
            <p>不要妄自菲薄。召集眾智。</p>`,
    getHeroLedeEn: () => `            <p>Fable 5 could take one instruction and not come back for more than eight hours. Not because you explained more, but because it understood more.</p>
            <p>Then it was gone.</p>
            <p>Do not sell yourself short. Convene the ensemble.</p>`,
    getInterlude0Zh: (blocks) => `    <blockquote lang="zh-TW">${blocks[24].replace(/。/g, "，").replace(/，\s*$/, "。").replace(/\s*\n\s*/g, "")}</blockquote>`,
    getInterlude0En: (blocks) => `    <blockquote lang="en-GB">${blocks[24].replace(/\s*\n\s*/g, " ")}</blockquote>`,
    getInterlude1Zh: (blocks) => `    <blockquote lang="zh-TW">${blocks[7].replace(/\s*\n\s*/g, "")}</blockquote>`,
    getInterlude1En: (blocks) => `    <blockquote lang="en-GB">${blocks[7].replace(/\s*\n\s*/g, " ")}</blockquote>`,
    getChapterBlocksZh: (blocks) => [
      blocks.slice(1, 7),
      blocks.slice(8, 13),
      blocks.slice(13, 16),
      blocks.slice(16, 21),
      blocks.slice(21, 24)
    ],
    getChapterBlocksEn: (blocks) => [
      blocks.slice(1, 7),
      blocks.slice(8, 13),
      blocks.slice(13, 16),
      blocks.slice(16, 21),
      blocks.slice(21, 24)
    ],
    getClosingFinalZh: (blocks) => `        <p class="closing-final" lang="zh-TW">${formatParagraph(blocks[24])}</p>`,
    getClosingFinalEn: (blocks) => `        <p class="closing-final" lang="en-GB">${formatParagraph(blocks[24])}</p>`
  },
  "rewilding-the-web": {
    name: "rewilding-the-web",
    pageTitleZh: "野化網路",
    pageTitleEn: "Rewilding the Web",
    titleZh: "野化網路",
    titleEn: "Rewilding the Web",
    subtitleZh: "一個詞：遷徙",
    subtitleEn: "One word: “Migrate.”",
    descZh: "一首關於網路生態重建與野性的雙語詩：從 Bluesky 到 W 的遷徙，核心區、廊道，與重新排列流域的狼群。",
    descEn: "A bilingual poem on network ecology and rewilding: the migration from Bluesky to W, redoubts, paths, and the wolves that rearrange the rivers.",
    getHeroLedeZh: (blocks) => `            <p>${formatParagraph(blocks[1])}</p>
            <p>${formatParagraph(blocks[2])}</p>`,
    getHeroLedeEn: (blocks) => `            <p>${formatParagraph(blocks[1])}</p>
            <p>${formatParagraph(blocks[2])}</p>`,
    getInterlude0Zh: (blocks) => `    <blockquote lang="zh-TW">${blocks[blocks.length - 1].replace(/。/g, "，").replace(/，\s*$/, "。").replace(/\s*\n\s*/g, "")}</blockquote>`,
    getInterlude0En: (blocks) => `    <blockquote lang="en-GB">${blocks[blocks.length - 1].replace(/\s*\n\s*/g, " ")}</blockquote>`,
    getInterlude1Zh: (blocks) => `    <blockquote lang="zh-TW">${blocks[8].replace(/\s*\n\s*/g, "")}</blockquote>`,
    getInterlude1En: (blocks) => `    <blockquote lang="en-GB">${blocks[8].replace(/\s*\n\s*/g, " ")}</blockquote>`,
    getChapterBlocksZh: (blocks) => [
      blocks.slice(3, 8),
      blocks.slice(9, 12),
      blocks.slice(12, 17),
      blocks.slice(17, 21),
      blocks.slice(21, -1)
    ],
    getChapterBlocksEn: (blocks) => [
      blocks.slice(3, 8),
      blocks.slice(9, 12),
      blocks.slice(12, 17),
      blocks.slice(17, 21),
      blocks.slice(21, -1)
    ],
    getClosingFinalZh: (blocks) => `        <p class="closing-final" lang="zh-TW">${formatParagraph(blocks[blocks.length - 1])}</p>`,
    getClosingFinalEn: (blocks) => `        <p class="closing-final" lang="en-GB">${formatParagraph(blocks[blocks.length - 1])}</p>`
  },
  "ours": {
    name: "ours",
    pageTitleZh: "我們的",
    pageTitleEn: "Ours",
    titleZh: "我們的",
    titleEn: "Ours",
    descZh: "關於合作土壤的雙語詩：資料不是石油，而是眾人參與、信任共創的土壤；不是我的，不是你的，是我們的。",
    descEn: "A bilingual recital poem: I tend the listening that crosses divides — data as soil, not oil; the future grows where we keep tending it together; ours.",
    getHeroLedeZh: (blocks) => `            <p>${formatParagraph(blocks[1])}</p>`,
    getHeroLedeEn: (blocks) => `            <p>${formatParagraph(blocks[1])}</p>`,
    getInterlude0Zh: (blocks) => `    <blockquote lang="zh-TW">${blocks[2].replace(/。/g, "，").replace(/，\s*$/, "。").replace(/\s*\n\s*/g, "")}</blockquote>`,
    getInterlude0En: (blocks) => `    <blockquote lang="en-GB">${blocks[2].replace(/\s*\n\s*/g, " ")}</blockquote>`,
    getInterlude1Zh: (blocks) => `    <blockquote lang="zh-TW">${blocks[10].replace(/\s*\n\s*/g, "")}</blockquote>`,
    getInterlude1En: (blocks) => `    <blockquote lang="en-GB">${blocks[10].replace(/\s*\n\s*/g, " ")}</blockquote>`,
    getChapterBlocksZh: (blocks) => [
      blocks.slice(3, 5),
      blocks.slice(5, 7),
      blocks.slice(7, 10),
      blocks.slice(11, 12),
      blocks.slice(12, 14)
    ],
    getChapterBlocksEn: (blocks) => [
      blocks.slice(3, 5),
      blocks.slice(5, 7),
      blocks.slice(7, 10),
      blocks.slice(11, 12),
      blocks.slice(12, 14)
    ],
    getClosingFinalZh: (blocks) => `        <p class="closing-final" lang="zh-TW">${formatParagraph(blocks[14])}</p>`,
    getClosingFinalEn: (blocks) => `        <p class="closing-final" lang="en-GB">${formatParagraph(blocks[14])}</p>`
  }
};

function buildPoem(config: PoemConfig) {
  const mdFile = `${config.name}.md`;
  const templateFile = `src/${config.name}.template.html`;
  const htmlFile = `${config.name}.html`;

  if (!existsSync(mdFile)) {
    console.error(`Error: Source file ${mdFile} does not exist.`);
    return;
  }
  if (!existsSync(templateFile)) {
    console.error(`Error: Template file ${templateFile} does not exist.`);
    return;
  }

  const mdText = readFileSync(mdFile, "utf-8");
  const template = readFileSync(templateFile, "utf-8");

  const parts = mdText.split(/\n+---\n+/);
  const zhPart = parts[0];
  const enPart = parts[1] || "";

  const getBlocks = (part: string) => {
    return part.split(/\n\n+/).map(b => b.trim()).filter(Boolean);
  };

  const zhBlocks = getBlocks(zhPart);
  const enBlocks = getBlocks(enPart);

  // 1. Core Meta
  const titleZh = config.titleZh;
  const titleEn = config.titleEn;
  const zhSubtitle = config.subtitleZh ?? "";
  const heroSubtitleEn = config.subtitleEn ?? "";
  const descZh = config.descZh;
  const descEn = config.descEn;

  // 2. Hero lede
  const heroLedeZh = config.getHeroLedeZh(zhBlocks);
  const heroLedeEn = config.getHeroLedeEn(enBlocks);

  // 3. Interludes
  const interlude0Zh = config.getInterlude0Zh(zhBlocks);
  const interlude0En = config.getInterlude0En(enBlocks);
  const interlude1Zh = config.getInterlude1Zh(zhBlocks);
  const interlude1En = config.getInterlude1En(enBlocks);

  // 4. Chapters
  const chBlocksZh = config.getChapterBlocksZh(zhBlocks);
  const chBlocksEn = config.getChapterBlocksEn(enBlocks);

  const chapter1Zh = formatChapterBody(chBlocksZh[0], "        ");
  const chapter1En = formatChapterBody(chBlocksEn[0], "        ");
  const chapter2Zh = formatChapterBody(chBlocksZh[1], "        ");
  const chapter2En = formatChapterBody(chBlocksEn[1], "        ");
  const chapter3Zh = formatChapterBody(chBlocksZh[2], "        ");
  const chapter3En = formatChapterBody(chBlocksEn[2], "        ");
  const chapter4Zh = formatChapterBody(chBlocksZh[3], "        ");
  const chapter4En = formatChapterBody(chBlocksEn[3], "        ");
  const chapter5Zh = formatChapterBody(chBlocksZh[4], "            ");
  const chapter5En = formatChapterBody(chBlocksEn[4], "            ");

  // 5. Closing Final
  const closingFinalZh = config.getClosingFinalZh(zhBlocks);
  const closingFinalEn = config.getClosingFinalEn(enBlocks);

  // Substitution
  const essayCss = readFileSync("src/styles/essay.css", "utf-8").trimEnd();
  const displayCss = readFileSync("src/styles/iansui-display.css", "utf-8").trimEnd();
  let output = template.replace("{{essay_css}}", () => essayCss);
  output = output.replace("{{style:iansui-display}}", () => displayCss);
  output = output.replace(/\{\{title_zh\}\}/g, config.pageTitleZh);
  output = output.replace(/\{\{title_en\}\}/g, config.pageTitleEn);
  output = output.replace(/\{\{desc_zh\}\}/g, descZh);
  output = output.replace(/\{\{desc_en\}\}/g, descEn);
  output = output.replace(/\{\{hero_subtitle_zh\}\}/g, zhSubtitle);
  output = output.replace(/\{\{hero_subtitle_en\}\}/g, heroSubtitleEn);
  output = output.replace(/\{\{hero_title_zh\}\}/g, titleZh);
  output = output.replace(/\{\{hero_title_en\}\}/g, titleEn);
  output = output.replace(/\{\{hero_lede_zh\}\}/g, heroLedeZh);
  output = output.replace(/\{\{hero_lede_en\}\}/g, heroLedeEn);
  output = output.replace(/\{\{interlude_0_zh\}\}/g, interlude0Zh);
  output = output.replace(/\{\{interlude_0_en\}\}/g, interlude0En);
  output = output.replace(/\{\{interlude_1_zh\}\}/g, interlude1Zh);
  output = output.replace(/\{\{interlude_1_en\}\}/g, interlude1En);
  output = output.replace(/\{\{chapter_1_zh\}\}/g, chapter1Zh);
  output = output.replace(/\{\{chapter_1_en\}\}/g, chapter1En);
  output = output.replace(/\{\{chapter_2_zh\}\}/g, chapter2Zh);
  output = output.replace(/\{\{chapter_2_en\}\}/g, chapter2En);
  output = output.replace(/\{\{chapter_3_zh\}\}/g, chapter3Zh);
  output = output.replace(/\{\{chapter_3_en\}\}/g, chapter3En);
  output = output.replace(/\{\{chapter_4_zh\}\}/g, chapter4Zh);
  output = output.replace(/\{\{chapter_4_en\}\}/g, chapter4En);
  output = output.replace(/\{\{chapter_5_zh\}\}/g, chapter5Zh);
  output = output.replace(/\{\{chapter_5_en\}\}/g, chapter5En);
  output = output.replace(/\{\{closing_final_zh\}\}/g, closingFinalZh);
  output = output.replace(/\{\{closing_final_en\}\}/g, closingFinalEn);
  output = output.replace(/’/g, "&rsquo;");

  writeFileSync(htmlFile, output);
  console.log(`${htmlFile} generated successfully!`);
}

function main() {
  const args = process.argv.slice(2);
  const target = args[0] || "all";

  if (target === "all") {
    Object.values(configs).forEach(buildPoem);
  } else {
    const config = configs[target];
    if (!config) {
      console.error(`Error: Unknown target "${target}". Available targets: ${Object.keys(configs).join(", ")}, all`);
      process.exit(1);
    }
    buildPoem(config);
  }
}

main();
