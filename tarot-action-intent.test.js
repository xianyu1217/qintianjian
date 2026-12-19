const assert = require("node:assert/strict");
const tarot = require("./tarot-engine.js");
const spreads = tarot.getSpreads();

const loveCards = [
  { cardId: "M0", reversed: false },
  { cardId: "M6", reversed: false },
  { cardId: "M2", reversed: false },
  { cardId: "M3", reversed: false },
  { cardId: "M4", reversed: false }
];

const action = tarot.draw("对方会主动联系我吗？", "love", loveCards);
const changedAdvice = tarot.draw("对方会主动联系我吗？", "love", [
  ...loveCards.slice(0, 4),
  { cardId: "M16", reversed: false }
]);
const changedCounterpart = tarot.draw("对方会主动联系我吗？", "love", [
  loveCards[0],
  { cardId: "M9", reversed: false },
  ...loveCards.slice(2)
]);

assert.match(action.conclusion, /主动|联系|回应/);
assert.match(action.advice, /对方表现/,"counterpart-action advice must cite the actual counterpart-behavior position");
assert.doesNotMatch(action.advice, /发展建议/,"counterpart-action advice must not use the advice position as evidence of the other person's actions");

assert.ok(!action.conclusion.includes("建议行动"), "counterpart action verdict must not be replaced by advice-position language");
assert.equal(action.conclusion, changedAdvice.conclusion, "changing only the advice card must not change the other person's action verdict");
assert.notEqual(action.conclusion, changedCounterpart.conclusion, "changing the counterpart behavior card must change or qualify the action verdict");

// A spread without a counterpart behavior position must not infer the other person's actions from advice/support cards.
const noCounterpartSlot = tarot.draw("对方会主动联系我吗？", "five", [
  { cardId: "M0", reversed: false },
  { cardId: "M6", reversed: false },
  { cardId: "M2", reversed: false },
  { cardId: "M3", reversed: false },
  { cardId: "M4", reversed: false }
]);
assert.match(noCounterpartSlot.conclusion, /没有设置对方主动联系或行动的专属位置/);
assert.doesNotMatch(noCounterpartSlot.conclusion, /偏向对方有一定主动|对方主动行动的信号偏弱/);
assert.match(noCounterpartSlot.advice,/没有设置对方现实行为的专属位置/,"advice must not infer counterpart actions when the spread has no counterpart-behavior position");
assert.doesNotMatch(noCounterpartSlot.advice,/本次建议优先依据与问题类型对应的实际牌位：.*建议行动/,"advice position must not be substituted for missing counterpart evidence");


// The ex spread has an explicit observable counterpart behavior position.
const ex = tarot.draw("前任会主动重新联系我吗？", "ex", [
  { cardId: "M0", reversed: false },
  { cardId: "M1", reversed: false },
  { cardId: "M2", reversed: false },
  { cardId: "M6", reversed: false },
  { cardId: "M3", reversed: false },
  { cardId: "M4", reversed: false },
  { cardId: "M5", reversed: false }
]);
assert.ok(ex.conclusion.includes("对方现实行为线索") || ex.conclusion.includes("对方"));
assert.match(ex.conclusion, /主动|联系|回应/);


// Implied counterpart subject: “会主动联系我吗” must be treated as an action question, not a generic yes/no outcome.
const impliedAction = tarot.draw("近期会主动联系我吗？", "love", [
  {cardId:"M0",reversed:false},{cardId:"M6",reversed:false},{cardId:"M2",reversed:false},{cardId:"M3",reversed:false},{cardId:"M4",reversed:false}
]);
assert.match(impliedAction.conclusion,/主动|联系|行动/);
assert.doesNotMatch(impliedAction.conclusion,/偏向肯定，有机会成/);
const impliedActionTiming=tarot.draw("对方什么时候会主动联系我？","love",[
  {cardId:"M0",reversed:false},{cardId:"M6",reversed:false},{cardId:"M2",reversed:false},{cardId:"M3",reversed:false},{cardId:"M4",reversed:false}
]);
assert.match(impliedActionTiming.conclusion,/对方|联系/);
assert.match(impliedActionTiming.conclusion,/时间节奏|日期|消息|延迟/,"action timing must address both counterpart action and timing");



 // A one-card spread has no dedicated result/support/obstacle slot for a suitability question.
 // Advice must not silently promote its generic theme card into evidence.
 const noRelevantAdviceSlot = tarot.draw("这件事适合我现在推进吗？", "one", [
   { cardId: "M6", reversed: false }
 ]);
 assert.match(noRelevantAdviceSlot.advice, /没有明确对应的专属牌位/);
 assert.doesNotMatch(noRelevantAdviceSlot.advice, /本次建议优先依据与问题类型对应的实际牌位：/);

console.log("Tarot counterpart-action acceptance tests passed.");
