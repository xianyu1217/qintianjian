const assert = require("node:assert/strict");
const L = require("./lenormand-engine.js");

assert.equal(L.version, "0.9.114");

// Regression coverage for annual relationship questions using the three-card event sequence.
// Same cards as the reference consultation: Ship -> Clouds -> Stork.
// The output must answer the annual relationship question as one coherent event sequence.
const annual = L.interpret({
  question: "我明年能谈恋爱吗？",
  spread: "three",
  cards: [3, 6, 17]
});
assert.equal(annual.domain, "感情");
assert.equal(annual.intent, "success");
assert.match(annual.answer, /^直接回答：/);
assert.match(annual.answer, /明年有机会谈恋爱/);
assert.match(annual.answer, /新的社交圈|线上交流|出行/);
assert.match(annual.answer, /态度.*不够明朗|不明朗/);
assert.match(annual.answer, /状态转换|新阶段/);
assert.match(annual.scenario, /先出现接触机会/);
assert.match(annual.scenario, /船.*云.*鹳鸟/);
assert.match(annual.consultation.advice, /新的社交场合/);
assert.match(annual.consultation.advice, /持续主动|实际行动/);
assert.doesNotMatch(annual.answer, /上半年|下半年|具体月份|某月/,
  "three sequential cards without explicit month positions must not invent calendar halves or a month");

// The result position must still control the direction: a negative outcome cannot reuse the positive template.
const blocked = L.interpret({
  question: "我明年能谈恋爱吗？",
  spread: "three",
  cards: [3, 6, 8]
});
assert.match(blocked.answer, /落实的条件暂时偏弱/);
assert.doesNotMatch(blocked.answer, /整体倾向是：明年有机会谈恋爱/);
assert.match(blocked.scenario, /棺材/);
assert.doesNotMatch(blocked.scenario, /鹳鸟/);
assert.match(blocked.consultation.advice, /不要为了脱单而勉强推进/);

// The wording of the direct answer must follow the actual question, not reuse a single romance sentence.
const meeting = L.interpret({
  question: "我明年会遇到对象吗？",
  spread: "three",
  cards: [3, 6, 17]
});
assert.match(meeting.answer, /遇到新对象的机会偏高/);

const peachBlossom = L.interpret({
  question: "我明年桃花怎么样？",
  spread: "three",
  cards: [3, 6, 17]
});
assert.match(peachBlossom.answer, /桃花机会偏向会有变化/);

// Other three-card annual readings must not inherit the romance-specific sequence.
const workAnnual = L.interpret({
  question: "我明年事业能有起色吗？",
  spread: "three",
  domain: "work",
  cards: [3, 6, 17]
});
assert.doesNotMatch(workAnnual.answer, /明年有机会谈恋爱/);

// The annual-love specialization must not leak into other domains or non-annual readings.
const ordinary = L.interpret({
  question: "我这件事能成功吗？",
  spread: "three",
  cards: [3, 6, 17]
});
assert.doesNotMatch(ordinary.answer, /明年有机会谈恋爱/);

const relationship = L.interpret({
  question: "我和对方接下来会怎样发展？",
  spread: "three",
  cards: [3, 6, 17]
});
assert.doesNotMatch(relationship.answer, /明年有机会谈恋爱/);

console.log("Lenormand yearly romance consultation tests passed.");
