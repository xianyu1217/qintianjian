const assert = require("node:assert/strict");
const E = require("./astro-dice-engine.js");
require("./astro-dice-enhancements.js");
require("./astro-dice-quality.js");

const cases = [
  ["什么时候他会联系我？","对方心理与行动","timing"],
  ["我什么时候能买到车？","购车交易","timing"],
  ["我什么时候能收到这笔钱？","财务金钱","timing"],
  ["他会不会主动联系我？","对方心理与行动","action"],
  ["他是不是喜欢我？","感情关系","feelings"],
  ["我们能不能复合？","感情关系","success"],
  ["这次面试能通过吗？","事业工作","success"],
  ["我适合买这套房吗？","房产居住","suitability"]
];
for (const [question, domain, intent] of cases) {
  const r = E.interpret({question, planet:"mercury", sign:"gemini", house:"3"});
  assert.equal(r.domain, domain, question + " domain");
  assert.equal(r.intent, intent, question + " intent");
  assert.ok(r.sections.every(s => s.title && s.text), question + " sections");
  assert.ok(r.sections[6].text.length > 30, question + " practical advice");
}
for (const [planet, expected] of [
  ["moon","数日—3周"],["mercury","数日—2周"],["venus","2—6周"],
  ["jupiter","1—3个月"],["saturn","3—6个月或更久"]
]) {
  const r = E.interpret({question:"我什么时候能收到消息？",planet,sign:"aries",house:"3"});
  assert.match(r.sections[5].text, new RegExp(expected));
}
const timing = E.interpret({question:"我什么时候能买车？",planet:"saturn",sign:"taurus",house:"8"});
assert.match(timing.sections[0].text,/启动/);
assert.match(timing.sections[5].text,/第一阶段/);
assert.match(timing.sections[5].text,/第二阶段/);
assert.match(timing.sections[5].text,/不是保证发生的日期/);
const money = E.interpret({question:"这笔钱什么时候到账？",planet:"venus",sign:"taurus",house:"2"});
const love = E.interpret({question:"什么时候能谈恋爱？",planet:"venus",sign:"taurus",house:"2"});
assert.notEqual(money.sections[6].text, love.sections[6].text);

const sceneCases = [
  ["他会主动联系我吗？","对方心理与行动"],
  ["我这次能买到车吗？","购车交易"],
  ["这笔钱能顺利到账吗？","财务金钱"],
  ["这次面试能成功吗？","事业工作"],
  ["我适合买这套房吗？","房产居住"],
  ["这次考试能通过吗？","学习考试"],
  ["这次旅行能顺利成行吗？","出行安排"],
  ["丢失的东西能找回来吗？","寻找失物"],
  ["这段关系能修复吗？","感情关系"],
  ["这次合作能谈成吗？","人际合作"]
];
const sceneReports = sceneCases.map(([question]) =>
  E.interpret({question,planet:"saturn",sign:"virgo",house:"8"})
);
for (let i=0;i<sceneReports.length;i++) {
  assert.equal(sceneReports[i].domain,sceneCases[i][1],sceneCases[i][0]+" domain");
  const scene=sceneReports[i].sections.find(x=>x.title==="现实情景推演");
  assert.ok(scene && scene.text.length>80,sceneCases[i][0]+" needs a concrete scenario");
}
assert.equal(new Set(sceneReports.map(r=>r.sections.find(x=>x.title==="现实情景推演").text)).size,sceneReports.length,
  "same dice must produce domain-specific scenarios, not copied generic text");

const houseScenes=[2,3,4,5,6,7,8,9,10,11,12].map(house =>
  E.interpret({question:"我什么时候能买到车？",planet:"mercury",sign:"gemini",house:String(house)})
  .sections.find(x=>x.title==="现实情景推演").text
);
assert.ok(new Set(houseScenes).size>=9,"house changes should materially change the real-life scenario");
const intentScenes=[
  "他会主动联系我吗？","他是不是喜欢我？","我们能不能复合？",
  "我们适合继续发展吗？","什么时候他会联系我？","为什么他一直不联系我？"
].map(question=>E.interpret({question,planet:"venus",sign:"libra",house:"7"}));
assert.equal(new Set(intentScenes.map(r=>r.sections.find(x=>x.title==="现实情景推演").text)).size,6,
  "same dice must change the scenario responsibility with the question intent");
console.log("Astrology dice quality checks passed: domain, house and intent scenario contrasts.");
