const assert = require("node:assert/strict");
const fs = require("node:fs");
const html = fs.readFileSync(require("node:path").join(__dirname, "index.html"), "utf8");

assert.match(html, /const availableSystems\s*=\s*\{/);
assert.match(html, /divination:new Set\(\["塔罗","六爻","雷诺曼","占星骰子"\]\)/);
assert.match(html, /natal:new Set\(\)/);
assert.match(html, /const crossEngineReady\s*=\s*\{divination:false,natal:false\}/);
assert.match(html, /available\?"已接入":"开发中"/);
assert.match(html, /available\?"":"disabled"/);
assert.match(html, /if\(mode==="cross"&&!crossEngineReady\[type\]\)/);
assert.match(html, /if\(type==="natal"\)\s*\{/);
assert.match(html, /if\(type==="divination"&&!availableSystems\.divination\.has\(selected\[0\]\)\)/);

assert.match(html, /const output=document\.getElementById\(type==="divination"\?"divReport":"natalReport"\)/);
assert.match(html, /output\.innerHTML=""/);
assert.match(html, /navIndex=type==="divination"\?1:2/);
const showHomeStart = html.indexOf("function showHome()");
const showHomeEnd = html.indexOf("function generateReport", showHomeStart);
const showHomeBody = html.slice(showHomeStart, showHomeEnd);
assert.ok(showHomeBody.includes('querySelectorAll(".nav-btn").forEach(b=>b.classList.remove("active"))'),
  "returning home must clear the previous center navigation state");
assert.ok(showHomeBody.includes('querySelectorAll(".nav-btn")[0]?.classList.add("active")'),
  "returning home must activate only the home navigation item");
const crossGuard = html.indexOf('if(mode==="cross"&&!crossEngineReady[type])');
const natalGuard = html.indexOf('if(type==="natal")', crossGuard);
const fakeTemplate = html.indexOf("此处将展示");
assert.ok(crossGuard > 0 && natalGuard > crossGuard && fakeTemplate > natalGuard,
  "真实功能拦截必须先于原型报告模板，避免把占位内容当作真实推演");
console.log("Homepage readiness checks passed: only connected engines are selectable; unsupported natal and cross reports are blocked.");

const dicePage = fs.readFileSync(require("node:path").join(__dirname, "astro-dice", "index.html"), "utf8");
assert.match(dicePage, /astro-dice-engine\.js/);
assert.match(dicePage, /function rollDice\(\)/);
assert.match(dicePage, /function interpretManual\(\)/);
assert.match(dicePage, /qintianjian_astro_dice_history/);
console.log("Astrology dice page readiness checks passed.");
