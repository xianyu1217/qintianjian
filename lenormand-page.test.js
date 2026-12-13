const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const engine = require("./lenormand-engine.js");

const page = fs.readFileSync(path.join(__dirname, "lenormand", "index.html"), "utf8");
const scripts = page.split("<script>").slice(1).map(part => part.split("</script>")[0]);
assert.equal(scripts.length, 1, "Lenormand page should have one inline controller script");
assert.doesNotThrow(() => new vm.Script(scripts[0]), "Lenormand page controller must remain valid JavaScript");

assert.ok(page.includes("pendingManualCardId"), "manual mode must support selecting a card before choosing its target slot");
assert.ok(page.includes("function selectCard(id){if(!manualDeck.some(c=>c.id===id))return;pendingManualCardId=id;renderFan()}"), "tapping a card should mark it as the pending selection");
assert.ok(page.includes("function selectInto(i){if(pendingManualCardId!==null){assignManual(pendingManualCardId,i);return}"), "tapping a slot should place the selected card into that exact position");
assert.ok(page.includes('const spreadId=r.spread||(r.type==="grand_tableau"?"grand_tableau":null)'), "legacy Grand Tableau history without spread metadata must still open");
assert.ok(page.includes("r.eventChainNarrative"), "Grand Tableau report must render its dedicated event-chain narrative");
assert.ok(page.includes('Array.from({length:36},(_,i)=>"大牌阵第"+(i+1)+"张")'), "manual Grand Tableau mode must create 36 named slots");

const report = engine.interpret({
  question: "我12月份能买到车吗？",
  spread: "grand_tableau",
  querent: "女人",
  cards: Array.from({ length: 36 }, (_, i) => i + 1)
});
assert.equal(report.spread, "grand_tableau");
assert.equal(report.cards.length, 36);
assert.equal(report.positions.length, 36);
assert.equal(report.houses.length, 36);
assert.equal(report.rows.length, 4);
assert.equal(report.columns.length, 9);
assert.ok(report.eventChain.length > 0, "Grand Tableau should provide a domain-specific event chain");
assert.ok(report.eventChainNarrative.length > 100, "Grand Tableau event-chain narrative should be available to the page");
assert.ok(report.tableauOutcomeAssessment.isApplicable, "a success question should activate the Tableau outcome assessment");

console.log("Lenormand page and Grand Tableau rendering tests passed.");
