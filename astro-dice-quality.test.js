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
console.log("Astrology dice quality checks passed.");
