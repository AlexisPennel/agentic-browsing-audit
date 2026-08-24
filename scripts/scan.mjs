#!/usr/bin/env node
// Heuristic scanner for Lighthouse "agentic browsing" readiness.
// Not a replacement for real Lighthouse/DevTools audit — flags candidates for manual review.

import { readdirSync, statSync, readFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const root = process.argv[2] || process.cwd();
const SRC_EXT = new Set([".astro", ".jsx", ".tsx", ".vue", ".svelte", ".html"]);
const SKIP_DIRS = new Set(["node_modules", ".git", "dist", ".astro", ".next", ".vercel"]);

function walk(dir, files = []) {
  for (const entry of readdirSync(dir)) {
    if (SKIP_DIRS.has(entry)) continue;
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) walk(full, files);
    else if (SRC_EXT.has(extname(entry))) files.push(full);
  }
  return files;
}

const report = {
  llmsTxt: null,
  imagesNoDimensions: [],
  formsWithoutToolAttrs: [],
  iconOnlyButtonsNoLabel: [],
  multipleH1: [],
};

// 1. llms.txt
const llmsPath = join(root, "public", "llms.txt");
report.llmsTxt = existsSync(llmsPath) ? "found" : "missing";

const files = walk(join(root, "src"));

for (const file of files) {
  const content = readFileSync(file, "utf8");
  const rel = file.replace(root, "").replace(/^[\\/]/, "");

  // 2. <img> without width/height/astro:assets Image
  const imgTags = content.match(/<img\b[^>]*>/gi) || [];
  for (const tag of imgTags) {
    if (!/width=/.test(tag) || !/height=/.test(tag)) {
      report.imagesNoDimensions.push({ file: rel, tag: tag.slice(0, 100) });
    }
  }

  // 3. <form> missing toolname/tooldescription
  const formTags = content.match(/<form\b[^>]*>/gi) || [];
  for (const tag of formTags) {
    if (!/toolname=/.test(tag)) {
      report.formsWithoutToolAttrs.push({ file: rel, tag: tag.slice(0, 120) });
    }
  }

  // 4. icon-only <button> without aria-label (heuristic: <button ...>...</button> with svg/Icon and no text and no aria-label)
  const buttonBlocks = content.match(/<button\b[^>]*>[\s\S]*?<\/button>/gi) || [];
  for (const block of buttonBlocks) {
    const openTag = block.match(/<button\b[^>]*>/i)?.[0] || "";
    const hasAriaLabel = /aria-label=/.test(openTag);
    const inner = block.replace(/<button\b[^>]*>/i, "").replace(/<\/button>/i, "");
    const hasText = /[A-Za-zÀ-ÿ]{2,}/.test(inner.replace(/<[^>]*>/g, "").trim());
    const hasIcon = /<svg|Icon/i.test(inner);
    if (!hasAriaLabel && !hasText && hasIcon) {
      report.iconOnlyButtonsNoLabel.push({ file: rel, block: block.slice(0, 100) });
    }
  }

  // 5. multiple h1 in same file
  const h1Count = (content.match(/<h1\b/gi) || []).length;
  if (h1Count > 1) {
    report.multipleH1.push({ file: rel, count: h1Count });
  }
}

console.log(JSON.stringify(report, null, 2));
