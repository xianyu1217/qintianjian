const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = __dirname;
function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

const pages = walk(root).filter(file => file.endsWith(".html"));
assert.ok(pages.includes(path.join(root, "index.html")), "homepage exists");
assert.ok(pages.includes(path.join(root, "tarot", "index.html")), "tarot page exists");
assert.ok(pages.includes(path.join(root, "lenormand", "index.html")), "Lenormand page exists");
assert.ok(pages.includes(path.join(root, "liuyao", "index.html")), "Liuyao page exists");

const broken = [];
for (const page of pages) {
  const html = fs.readFileSync(page, "utf8");
  const refs = [...html.matchAll(/(?:src|href)\s*=\s*["']([^"']+)["']/gi)].map(match => match[1]);
  for (const ref of refs) {
    if (/^(?:https?:|data:|mailto:|tel:|#|javascript:)/i.test(ref)) continue;
    const pathname = decodeURIComponent(ref.split(/[?#]/)[0]);
    let target = path.resolve(path.dirname(page), pathname);
    if (fs.existsSync(target) && fs.statSync(target).isDirectory()) target = path.join(target, "index.html");
    if (!fs.existsSync(target)) broken.push({ page: path.relative(root, page), ref, target: path.relative(root, target) });
  }
}

assert.deepEqual(broken, [], "all local script, stylesheet, image and page links must resolve");

for (const relative of ["astro-dice/index.html", "tarot/index.html", "lenormand/index.html", "liuyao/index.html"]) {
  const html = fs.readFileSync(path.join(root, relative), "utf8");
  const start = html.indexOf("function cleanReportText(value){");
  const end = html.indexOf("\nfunction ", start + 10);
  assert.ok(start >= 0 && end > start, relative + " has a report text normalizer");
  const normalizer = vm.runInNewContext(html.slice(start, end) + "\ncleanReportText");
  const slashN = normalizer("第一行\\n第二行");
  assert.equal(slashN, "第一行\n第二行", relative + " converts literal backslash-n into a real line break");
  const slashSlashN = normalizer("第一行\\\\n第二行");
  assert.equal(slashSlashN, "第一行\n第二行", relative + " converts double-escaped line breaks");
  for (let depth = 1; depth <= 8; depth++) {
    const escaped = "第一行" + "\\".repeat(depth) + "n第二行";
    assert.equal(normalizer(escaped), "第一行\n第二行", relative + " converts " + depth + "-slash escaped line breaks");
  }
  const slashNText = normalizer("第一行/n第二行");
  assert.equal(slashNText, "第一行\n第二行", relative + " removes visible /n artifacts");
  assert.equal(normalizer("重复段落。\n\n重复段落。"), "重复段落。", relative + " removes repeated paragraphs");
}

const tarotPage = fs.readFileSync(path.join(root, "tarot", "index.html"), "utf8");
assert.match(tarotPage, /function render\(r,fromHistory=false\)[\s\S]*?white-space:\s*pre-line/, "Tarot card readings and report blocks preserve line breaks");

const astroPage = fs.readFileSync(path.join(root, "astro-dice", "index.html"), "utf8");
assert.match(astroPage, /\.block p\s*\{[^}]*white-space:\s*pre-line/, "Astrology dice report paragraphs preserve line breaks");

const liuyaoPage = fs.readFileSync(path.join(root, "liuyao", "index.html"), "utf8");
assert.match(liuyaoPage, /white-space:\s*pre-line[\s\S]*?items\.map\(x=>'<li>'/, "Liuyao narrative lists preserve line breaks");

const lenormandPage = fs.readFileSync(path.join(root, "lenormand", "index.html"), "utf8");
assert.match(lenormandPage, /function block\(title,body\)[\s\S]*?white-space:\s*pre-line/, "Lenormand report paragraphs preserve line breaks");
assert.match(lenormandPage, /p\?\.reading[\s\S]*?white-space:\s*pre-line|white-space:\s*pre-line[\s\S]*?p\?\.reading/, "Lenormand card readings preserve line breaks");

const productionScripts = walk(root).filter(file =>
  /\.(?:js|html)$/.test(file) && !/\.test\.js$/.test(file)
);
const insecureRandom = [];
for (const file of productionScripts) {
  const source = fs.readFileSync(file, "utf8");
  if (/\bMath\s*\.\s*random\s*\(/.test(source)) {
    insecureRandom.push(path.relative(root, file));
  }
}
assert.deepEqual(
  insecureRandom,
  [],
  "production draw/shuffle/coin-toss code must not fall back to Math.random"
);

console.log(`Site integrity checks passed: ${pages.length} HTML pages, local references, report line breaks, and cryptographic-randomness guardrails.`);
