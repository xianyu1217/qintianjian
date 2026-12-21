const assert = require("node:assert/strict");
const engine = require("./lenormand-engine.js");

const spreads = Object.entries(engine.spreadDefinitions).filter(([name]) => name !== "grand_tableau");

for (const [spread, def] of spreads) {
  const cards = Array.from({ length: def.count }, (_, i) => i + 1);

  const questionBySpread = {
    work: "这份工作为什么一直没有进展？",
    money: "我的财务为什么一直没有改善？",
    exam: "这次考试为什么一直没有进展？",
    car: "我的购车计划为什么一直没有进展？",
    travel: "这次出行为什么一直没有落实？",
    lost: "我的失物为什么一直没有找到？",
    petlost: "我的宠物走失了，为什么一直没有找回？",
    housing: "我买房为什么一直没有进展？",
    investment: "这笔投资为什么一直没有进展？",
    romance: "我的桃花为什么一直没有进展？",
    reconciliation: "我们为什么一直没有复合？",
    thirdparty: "我们的感情为什么一直不顺？",
    feelings: "对方为什么一直不表态？",
    contact: "对方为什么一直没有联系我？",
    relationship: "我们的感情为什么一直没有进展？"
  };
  const why = engine.interpret({ spread, cards, question: questionBySpread[spread] || "这件事为什么一直没有进展？" });
  assert.equal(why.positions.length, def.count, spread + " must preserve every position");
  assert.equal(why.spreadAnalysis.causeEvidence.every(x => x.positionNumber >= 1 && x.positionNumber <= def.count), true,
    spread + " cause evidence must point to valid positions");
  for (const item of why.spreadAnalysis.causeEvidence) {
    assert.ok(why.consultation.advice.includes("「" + item.position + "」的" + item.card),
      spread + " advice must cite the mapped cause position");
  }

  const action = engine.interpret({ spread, cards, question: "对方会主动联系我吗？" });
  const actionSlots = action.spreadAnalysis.positionEvidence.filter(x => x.role === "action");
  const triggerSlots = action.spreadAnalysis.positionEvidence.filter(x => x.role === "trigger");
  assert.equal(action.spreadAnalysis.intentEvidence.actionPositions.every(x =>
    actionSlots.some(slot => slot.positionNumber === x.position)), true,
    spread + " action evidence must come from action positions");
  if (!actionSlots.length && !triggerSlots.length) {
    assert.equal(action.spreadAnalysis.intentEvidence.total, 0,
      spread + " must not infer action from unrelated or outcome-only positions");
  }
  for (const item of actionSlots.concat(triggerSlots)) {
    assert.ok(action.consultation.advice.includes("「" + item.position + "」的" + item.card),
      spread + " action advice must cite action or trigger positions accurately");
  }

  const feelings = engine.interpret({ spread, cards, question: "对方对我真实想法是什么？" });
  for (const item of feelings.spreadAnalysis.feelingsEvidence || []) {
    assert.ok(feelings.consultation.advice.includes("「" + item.position + "」的" + item.card),
      spread + " feelings advice must cite the designated attitude or motive positions");
  }

  const success = engine.interpret({ spread, cards, question: "这件事能顺利办成吗？" });
  const outcomeCount = success.spreadAnalysis.positionEvidence.filter(x => x.role === "outcome").length;
  assert.equal(success.spreadAnalysis.outcomeAssessment.hasDedicatedOutcomePosition, outcomeCount === 1,
    spread + " must only claim a single outcome when exactly one outcome position exists");
  if (outcomeCount !== 1) {
    assert.match(success.answer, /没有单独设置成败结果位|没有独立结果位|不能把.*当成最终结果/,
      spread + " must not treat non-outcome slots as a success result");
  }
}

const mismatchedRomance = engine.interpret({
  spread: "romance",
  cards: [1, 2, 3, 4, 5, 6, 7],
  question: "我今年财运会改善吗？"
});
assert.match(mismatchedRomance.answer, /问的是财运.*不能把这些位置硬套/,
  "romance spread must not answer a financial question");

const friendshipWhy = engine.interpret({
  spread: "three",
  cards: [1, 2, 3],
  question: "她为什么突然不回复我？"
});
assert.equal(friendshipWhy.intent, "why");
assert.doesNotMatch(friendshipWhy.answer, /单身状态|桃花机会|恋爱机会/);

console.log("Lenormand position-evidence acceptance tests passed.");
