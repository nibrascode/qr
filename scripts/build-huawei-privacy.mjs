#!/usr/bin/env node
/**
 * Generates store/huawei/privacy-policy.html from src/mobile/privacy-huawei.ts
 * (the same text the Huawei app shows in Account › Privacy policy).
 *
 *   node --experimental-strip-types scripts/build-huawei-privacy.mjs          # write
 *   node --experimental-strip-types scripts/build-huawei-privacy.mjs --check  # fail if out of date
 *
 * Host the file as a plain static page (not GitHub/blog/PDF, no login, no
 * redirects) and paste its URL into AppGallery Connect › App information ›
 * Privacy policy URL. Keep VITE_HUAWEI_PRIVACY_URL / HUAWEI_PRIVACY_URL equal to it.
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const { HUAWEI_PRIVACY } = await import(resolve(root, "src/mobile/privacy-huawei.ts"));
const OUT = resolve(root, "store/huawei/privacy-policy.html");

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const linkify = (s) => esc(s).replace(/https:\/\/[^\s<]+[^\s<.,;:)）。]/g, (u) => `<a href="${u}">${u}</a>`);

function section(id, lang, policy) {
  const out = [`<section id="${id}" lang="${lang}">`, `<h1>${esc(policy.title)}</h1>`, `<p class="meta">${esc(policy.updated)}</p>`];
  let list = false;
  for (const p of policy.paragraphs) {
    const isItem = p.startsWith("• ");
    if (list && !isItem) {
      out.push("</ul>");
      list = false;
    }
    if (/^\d+\.\s/.test(p)) out.push(`<h2>${esc(p)}</h2>`);
    else if (isItem) {
      if (!list) {
        out.push("<ul>");
        list = true;
      }
      out.push(`<li>${linkify(p.slice(2))}</li>`);
    } else if (p.startsWith("!")) out.push(`<p class="sensitive"><strong>${linkify(p.slice(1))}</strong></p>`);
    else out.push(`<p>${linkify(p)}</p>`);
  }
  if (list) out.push("</ul>");
  out.push("</section>");
  return out.join("\n");
}

const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Nibras QR 隐私政策 / Privacy Policy — Mahir Aliyev</title>
<meta name="description" content="Nibras QR privacy policy. Developer: Mahir Aliyev.">
<style>
body{font-family:-apple-system,"PingFang SC","Microsoft YaHei","Noto Sans SC",Roboto,Arial,sans-serif;font-size:16px;line-height:1.7;color:#1a1a1a;background:#fff;max-width:820px;margin:0 auto;padding:24px 18px 64px}
h1{font-size:26px;margin:8px 0 4px}h2{font-size:19px;margin:28px 0 8px}
p,li{margin:8px 0}.meta{color:#555;font-size:14px}.sensitive{color:#000}
nav{font-size:15px;margin-bottom:12px}nav a{margin-right:14px}a{color:#0b57d0;word-break:break-all}
section{border-top:1px solid #ddd;padding-top:12px;margin-top:28px}
</style>
</head>
<body>
<nav><a href="#zh">简体中文</a><a href="#en">English</a><a href="#az">Azərbaycan</a></nav>
${section("zh", "zh-CN", HUAWEI_PRIVACY.zh)}
${section("en", "en", HUAWEI_PRIVACY.en)}
${section("az", "az", HUAWEI_PRIVACY.az)}
</body>
</html>
`;

if (process.argv.includes("--check")) {
  let current = "";
  try {
    current = readFileSync(OUT, "utf8");
  } catch {
    /* missing */
  }
  if (current !== html) {
    console.error("store/huawei/privacy-policy.html is out of date: run node --experimental-strip-types scripts/build-huawei-privacy.mjs");
    process.exit(1);
  }
  console.log("privacy-policy.html is up to date");
} else {
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, html);
  console.log("wrote", OUT);
}
