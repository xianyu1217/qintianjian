const assert = require("node:assert/strict");
const E = require("./astro-dice-engine.js");
require("./astro-dice-enhancements.js");

const cases = [
  ["他会不会喜欢我？", "感情关系", "feelings"],
  ["他会主动联系我吗？", "对方心理与行动", "action"],
  ["他会回来找我吗？", "对方心理与行动", "action"],
  ["对方会不会和我复合？", "感情关系", "success"],
  ["我什么时候能买车？", "购车交易", "timing"],
  ["这次面试能拿到offer吗？", "事业工作", "success"],
  ["我适合买房吗？", "房产居住", "suitability"],
  ["为什么他一直不联系我？", "对方心理与行动", "why"]
];
for (const [question, domain, intent] of cases) {
  const out = E.interpret({question, planet:"venus", sign:"taurus", house:"5"});
  assert.equal(out.domain, domain, question + " domain");
  assert.equal(out.intent, intent, question + " intent");
  assert.ok(out.sections[0].text.length > 10);
  assert.ok(out.sections[1].text.includes("现实落点") || out.sections[1].text.includes("这组骰面"));
}
const action = E.interpret({question:"他会主动联系我吗？",planet:"mercury",sign:"gemini",house:"3"});
const feeling = E.interpret({question:"他是不是喜欢我？",planet:"mercury",sign:"gemini",house:"3"});
assert.notEqual(action.verdict, feeling.verdict);
assert.match(action.sections[2].text, /消息|联系|找话题/);
assert.match(feeling.sections[2].text, /感觉|好感|内心/);
const house3 = E.interpret({question:"他会主动联系我吗？",planet:"mercury",sign:"gemini",house:"3"});
const house12 = E.interpret({question:"他会主动联系我吗？",planet:"mercury",sign:"gemini",house:"12"});
assert.notEqual(house3.verdict, house12.verdict, "行动判断必须响应关键宫位差异");
const love = E.interpret({question:"这段感情能顺利发展吗？",topic:"感情婚恋",planet:"venus",sign:"taurus",house:"5"});
const money = E.interpret({question:"这笔钱能顺利赚到吗？",topic:"财务投资",planet:"venus",sign:"taurus",house:"5"});
assert.notEqual(love.domain, money.domain);
assert.notEqual(love.sections[1].text, money.sections[1].text);
console.log("Astrology dice refinement checks passed:", cases.length, "question-intent cases.");
