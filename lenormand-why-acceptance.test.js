const assert = require("node:assert/strict");
const engine = require("./lenormand-engine.js");

const cases = [
  ["three", [29, 9, 20]],
  ["five", [29, 9, 20, 15, 12]],
  ["seven", [29, 9, 20, 15, 12, 21, 25]]
];

for (const [spread, cards] of cases) {
  const report = engine.interpret({ question: "我为什么一直单身？", spread, cards });
  assert.equal(report.domain, "感情", spread + " must classify singlehood as a love question");
  assert.equal(report.intent, "why", spread + " must preserve why-question intent");
  assert.match(report.answer, /单身状态|发展关系的条件/, spread + " must answer the actual singlehood question");
  assert.match(report.summary, /^直接回答：/, spread + " summary must start with the actual question-specific answer");
  assert.doesNotMatch(report.summary, /重点核对原因位|时间判断以触发信号|适合与否要看长期条件/, spread + " summary must not use generic intent placeholders");
  assert.doesNotMatch(report.answer, /当前背景由|事情的核心问题是/, spread + " must not fall back to a generic position summary");
  assert.match(report.consultation.scenario, /原因脉络/, spread + " must explain how the current situation formed");
}

const three = engine.interpret({ question: "我为什么一直单身？", spread: "three", cards: [29, 9, 20] });
assert.match(three.answer, /邀约|示好|社交|朋友圈/, "three-card cause reading must combine the social opportunity sequence");
assert.match(three.consultation.scenario, /第1位.*第2位.*第3位/, "three-card cause narrative must preserve all three positions");

const five = engine.interpret({ question: "我为什么一直单身？", spread: "five", cards: [29, 9, 20, 15, 12] });
assert.match(five.answer, /卡点|条件|单身/, "five-card cause reading must include the position-specific obstacle or support");
const seven = engine.interpret({ question: "我为什么一直单身？", spread: "seven", cards: [29, 9, 20, 15, 12, 21, 25] });
assert.match(seven.answer, /山|距离|现实阻碍/, "seven-card cause reading must include a negative next-stage card even outside the formal risk position");
assert.match(seven.answer, /鸟|沟通|焦虑/, "seven-card cause reading must include its dedicated obstacle position");
assert.doesNotMatch(five.answer, /熊 → 鸟/, "five-card advice and outcome positions must not be forced into an event-chain pair");

const work = engine.interpret({ question: "我为什么一直找不到工作？", spread: "three", cards: [29, 9, 20] });
assert.equal(work.domain, "工作");
assert.equal(work.intent, "why");
assert.doesNotMatch(work.answer, /单身状态|桃花机会/, "work cause reading must not inherit relationship wording");


assert.equal(engine.detectDomain("我朋友为什么突然不回复我？"),"friendship");
const friendshipSpecific = engine.interpret({question:"我朋友为什么突然不回复我？",spread:"three",cards:[1,6,12]});
assert.equal(friendshipSpecific.domain,"友情");
assert.match(friendshipSpecific.answer,/朋友|友情|沟通|误会/);
assert.doesNotMatch(friendshipSpecific.answer,/单身状态|桃花机会|恋爱机会|恋爱对象/);
assert.match(friendshipSpecific.consultation.advice,/事实|误会|沟通/);
const friendshipPerson = engine.interpret({question:"我朋友会主动联系我吗？",spread:"relationship",cards:[24,28,7,12,18,21,31],querent:"女人"});
assert.equal(friendshipPerson.domain,"友情");
assert.equal(friendshipPerson.positions[1].personRole.role,"friend");
const friendshipCause = engine.interpret({ question: "她为什么突然不回复我？", spread: "three", cards: [1, 2, 3] });
assert.equal(friendshipCause.intent, "why");
assert.doesNotMatch(friendshipCause.answer, /单身状态|桃花机会|恋爱机会/, "a friendship/contact cause question must not inherit singlehood or romance templates");
assert.match(friendshipCause.answer, /核心原因|中间促成|最后一张/, "friendship cause reading must explain cause, contributing factor and consequence");

const moneyImprovement = engine.interpret({ question: "我今年财运会改善吗？", spread: "three", cards: [1, 2, 3] });
assert.equal(moneyImprovement.intent, "success", "financial improvement questions must be treated as outcome questions");

const workFound = engine.interpret({ question: "我今年能找到新工作吗？", spread: "three", cards: [1, 2, 3] });
assert.equal(workFound.domain, "工作");
assert.equal(workFound.intent, "success", "finding a job must be classified as an outcome question, not general");

const success = engine.interpret({ question: "我能不能脱单？", spread: "three", cards: [29, 9, 20] });
assert.equal(success.intent, "success", "success intent must remain distinct from why intent");

const successAdvice = engine.interpret({
  question:"我这次能顺利通过考试吗",
  spread:"five",
  cards:[1,2,3,4,5]
});
assert.equal(successAdvice.intent,"success");
assert.doesNotMatch(successAdvice.consultation.advice,/本次需要重点观察的行动位置/,
  "success advice must not cite an action slot as its primary evidence");
assert.match(successAdvice.consultation.advice,/结果位|实际牌位|现实卡点/,
  "success advice should point to result and relevant evidence positions");

const actionAdvice = engine.interpret({
  question:"对方会主动联系我吗",
  spread:"five",
  cards:[1,2,3,4,5]
});
assert.equal(actionAdvice.intent,"action");
assert.match(actionAdvice.consultation.advice,/没有专门的行动位|不拿其他职责的牌位代替/,
  "when a spread has no action position, advice must not infer action from unrelated slots");


console.log("Lenormand why-question acceptance tests passed.");
