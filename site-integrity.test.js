const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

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
  const refs = [...html.matchAll(/(?:src|href)\\s*=\\s*["']([^"']+)["']/gi)].map(match => match[1]);
  for (const ref of refs) {
    if (/^(?:https?:|data:|mailto:|tel:|#|javascript:)/i.test(ref)) continue;
    const pathname = decodeURIComponent(ref.split(/[?#]/)[0]);
    let target = path.resolve(path.dirname(page), pathname);
    if (fs.existsSync(target) && fs.statSync(target).isDirectory()) target = path.join(target, "index.html");
    if (!fs.existsSync(target)) broken.push({ page: path.relative(root, page), ref, target: path.relative(root, target) });
  }
}

assert.deepEqual(broken, [], "all local script, stylesheet, image and page links must resolve");
console.log(`Site integrity checks passed: ${pages.length} HTML pages and all local src/href references resolve.`);
