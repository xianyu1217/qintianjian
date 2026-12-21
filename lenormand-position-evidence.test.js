const assert = require("node:assert/strict");
const engine = require("./lenormand-engine.js");

const domainBySpread = {
  three: "general", five: "general", seven: "general", nine: "general",
  relationship: "love", decision: "general", timing: "general",
  lost: "lost", work: "work", money: "money", exam: "exam", car: "car",
  travel: "travel", feelings: "love", contact: "love", reconciliation: "love",
  romance: "love", thirdparty: "love", housing: "home", investment: "investment",
  petlost: "petlost"
};
const whyQuestions = {
  three: "这件事为什么一直没有进展？",
  five: "这件事为什么一直没有进展？",
  seven: "这件事为什么一直没有进展？",
  nine: "这件事为什么一直没有进展？",
  relationship: "我们的关系为什么一直没有进展？",
  decision: "为什么我一直不知道选哪个？",
  timing: "这件事为什么一直没有进展？",
  lost: "我的失物为什么一直没有找到？",
  work: "这份工作为什么一直没有进展？",
  money: "我的财务为什么一直没有改善？",
  exam: "这次考试为什么一直没有进展？",
  car: "我的购车计划为什么一直没有进展？",
  travel: "这次出行为什么一直没有落实？",
  feelings: "他为什么一直不表态？",
  contact: "他为什么一直没有联系我？",
  reconciliation: "我们为什么一直没有复合？",
  romance: "我的桃花为什么一直没有进展？",
  thirdparty: "我们的感情为什么一直不顺？",
  housing: "我买房为什么一直没有进展？",
  investment: "这笔投资为什么一直没有进展？",
  petlost: "我的宠物为什么一直没有找到？"
};
const successQuestions = {
  three: "这件事能顺利办成吗？",
  five: "这件事能顺利办成吗？",
  seven: "这件事能顺利办成吗？",
  nine: "这件事能顺利办成吗？",
  relationship: "这段感情能有结果吗？",
  decision: "这件事能顺利办成吗？",
  timing: "这件事能顺利办成吗？",
  lost: "我的失物能找回来吗？",
  work: "这次求职能成功吗？",
  money: "我的财务状况能改善吗？",
  exam: "这次考试能通过吗？",
  car: "我能顺利买到车吗？",
  travel: "这次出行能顺利吗？",
  feelings: "这段感情能有结果吗？",
  contact: "他近期会主动联系我吗？",
  reconciliation: "我和前任还有机会复合吗？",
  romance: "近期会遇到桃花并发展恋爱吗？",
  thirdparty: "这段感情能有结果吗？",
  housing: "我近期买房能落实吗？",
  investment: "这笔投资能赚钱吗？",
  petlost: "走失的猫还能找回来吗？"
};
const actionQuestions = {
  three: "他会主动联系我吗？",
  five: "他会主动联系我吗？",
  seven: "他会主动联系我吗？",
  nine: "他会主动联系我吗？",
  relationship: "他会主动联系我吗？",
  decision: "A方案会主动推进吗？",
  timing: "他会主动联系我吗？",
  lost: "经手人会帮我找回失物吗？",
  work: "招聘方会主动给我offer吗？",
  money: "对方会还钱吗？",
  exam: "考试老师会帮我复习吗？",
  car: "卖家会交付车辆吗？",
  travel: "同行人会配合我完成这次出行吗？",
  feelings: "他会主动联系我吗？",
  contact: "他近期会主动联系我吗？",
  reconciliation: "他会主动联系我吗？",
  romance: "他会主动联系我吗？",
  thirdparty: "他会主动联系我吗？",
  housing: "卖方会落实交房吗？",
  investment: "交易方会落实退出安排吗？",
  petlost: "邻居会帮我找回宠物吗？"
};

function cardsFor(def) {
  return Array.from({ length: def.count }, (_, i) => i + 1);
}
function assertAdviceCitationsMatchPositions(report, spread, intent) {
  const positions = report.spreadAnalysis.positionEvidence;
  const citations = [...report.consultation.advice.matchAll(/「([^」]+)」的([^（；。]+)(?:（|；|。)/g)];
  for (const [, label, card] of citations) {
    assert.ok(positions.some(x => x.position === label && x.card === card),
      spread + "/" + intent + " advice cited a card that does not occupy the named position: " + label + "/" + card);
  }
}

assert.equal(engine.version, "0.9.136");
// Position responsibility regressions: relationship action and option-specific trend are not interchangeable with outcome.
const relationshipRoles = engine.interpret({spread:"relationship",cards:[24,28,7,12,18,21,31],question:"他会主动联系我吗？"});
assert.equal(relationshipRoles.positions[3].role,"action","observable attitude is the dedicated action position");
assert.equal(relationshipRoles.positions[4].role,"neutral","interaction status is not an action slot");
const decisionRoles = engine.interpret({spread:"decision",cards:[1,6,27,15,31],question:"A和B哪个方案更好？"});
assert.deepEqual(decisionRoles.positions.map(x=>x.role),["neutral","optionTrend","neutral","optionTrend","neutral"]);
assert.equal(decisionRoles.spreadAnalysis.outcomeAssessment.hasDedicatedOutcomePosition,false,"two option trends must never be promoted to a unique overall outcome");
const fiveWhy = engine.interpret({spread:"five",cards:[1,6,27,15,31],question:"这件事为什么一直没有进展？"});
assert.doesNotMatch(fiveWhy.answer,/真正需要处理的卡点在第2张「云」/,"a negative support-position card is not a formal risk position");
assert.match(fiveWhy.answer,/第3张「信」/,"the designated risk position must be used for cause evidence");

const spreads = Object.entries(engine.spreadDefinitions).filter(([name]) => name !== "grand_tableau");
assert.equal(spreads.length, 21);

for (const [spread, def] of spreads) {
  const cards = cardsFor(def);
  const domain = domainBySpread[spread];

  const why = engine.interpret({ spread, cards, question: whyQuestions[spread], domain });
  assert.equal(why.positions.length, def.count, spread + " must preserve its full layout");
  assert.ok(why.answer.startsWith("直接回答："), spread + " why answer must be direct");
  for (const item of why.spreadAnalysis.causeEvidence || []) {
    assert.ok(item.positionNumber >= 1 && item.positionNumber <= def.count,
      spread + " cause evidence must point to an existing position");
    assert.ok(why.consultation.advice.includes("「" + item.position + "」的" + item.card),
      spread + " advice must cite the mapped cause position");
  }
  assertAdviceCitationsMatchPositions(why, spread, "why");
  if (spread === "decision") {
    assert.equal(why.spreadAnalysis.causeEvidence.length, 0,
      "A/B option conditions and trends must not be mislabelled as cause positions");
    assert.match(why.answer, /不是专门的原因牌位/);
  }

  const action = engine.interpret({ spread, cards, question: actionQuestions[spread], domain });
  const actionEvidence = action.spreadAnalysis.intentEvidence || {};
  for (const item of actionEvidence.actionPositions || []) {
    assert.ok(action.spreadAnalysis.positionEvidence.some(x =>
      x.positionNumber === item.position && x.role === "action"),
      spread + " action evidence must map to a designated action position");
  }
  for (const item of actionEvidence.fulfillmentPositions || []) {
    assert.ok(action.spreadAnalysis.positionEvidence.some(x =>
      x.positionNumber === item.position && x.role === item.role),
      spread + " fulfillment evidence must map to its own role");
  }
  for (const item of actionEvidence.triggerPositions || []) {
    assert.ok(action.spreadAnalysis.positionEvidence.some(x =>
      x.positionNumber === item.position && x.role === "trigger"),
      spread + " trigger evidence must map to a trigger position");
  }
  if (!(actionEvidence.actionPositions || []).length &&
      !(actionEvidence.fulfillmentPositions || []).length &&
      !(actionEvidence.triggerPositions || []).length &&
      !actionEvidence.desirePosition) {
    assert.equal(actionEvidence.total || 0, 0,
      spread + " must not infer action from unrelated positions");
  }
  assertAdviceCitationsMatchPositions(action, spread, "action");

  const success = engine.interpret({ spread, cards, question: successQuestions[spread], domain });
  const outcomeCount = success.spreadAnalysis.positionEvidence.filter(x => x.role === "outcome").length;
  assert.equal(success.spreadAnalysis.outcomeAssessment.hasDedicatedOutcomePosition, outcomeCount === 1,
    spread + " must only expose a unique result when exactly one outcome position exists");
  if (outcomeCount !== 1) {
    assert.match(success.answer, /没有单独设置成败结果位|没有唯一的成败结果位|没有单独设置一个成败结果位|没有独立结果位/,
      spread + " must not promote a process, option-trend or decision position into a unique final result");
  }
  assertAdviceCitationsMatchPositions(success, spread, "success");
}

const feelingsSpreads = ["three", "five", "seven", "nine", "relationship", "feelings", "contact", "reconciliation", "romance", "thirdparty"];
for (const spread of feelingsSpreads) {
  const cards = cardsFor(engine.spreadDefinitions[spread]);
  const report = engine.interpret({ spread, cards, question: "他对我真实想法是什么？", domain: "love" });
  const ie = report.spreadAnalysis.intentEvidence || {};
  if (ie.hasDedicatedFeelingsPositions) {
    for (const item of ie.evidencePositions || []) {
      assert.ok(report.spreadAnalysis.positionEvidence.some(x =>
        x.positionNumber === item.position && x.card === item.card),
        spread + " feelings evidence must map to a designated feelings position");
    }
  } else {
    assert.match(report.answer, /没有专门设置对方态度|没有专门的态度|不能把背景牌/,
      spread + " must not infer feelings from unrelated positions");
  }
  if (ie.hasDedicatedObservablePosition) {
    assert.ok(report.spreadAnalysis.positionEvidence.some(x =>
      x.positionNumber === ie.observableBehaviorPosition && x.role === "action"),
      spread + " observable behavior must come from an action position");
  }
  assertAdviceCitationsMatchPositions(report, spread, "feelings");
}

const tableauCards = cardsFor(engine.spreadDefinitions.grand_tableau);
const tableauSuccess = engine.interpret({ spread: "grand_tableau", cards: tableauCards, question: "这段感情能有结果吗？", querent: "女人" });
assert.equal(tableauSuccess.type, "grand_tableau");
assert.equal(tableauSuccess.positions.length, 36);
assert.equal(tableauSuccess.houses.length, 36);
assert.equal(tableauSuccess.rows.length, 4);
assert.equal(tableauSuccess.columns.length, 9);
assert.equal(tableauSuccess.tableauOutcomeAssessment.isApplicable, true);
assert.ok(tableauSuccess.tableauOutcomeAssessment.resultHouse >= 1 && tableauSuccess.tableauOutcomeAssessment.resultHouse <= 36);
assert.ok(tableauSuccess.intentConclusion.length > 30);

const tableauWhy = engine.interpret({ spread: "grand_tableau", cards: tableauCards, question: "这段感情为什么一直没有进展？", querent: "女人" });
assert.equal(tableauWhy.intentEvidenceAudit.topic, "why");
for (const item of tableauWhy.intentEvidenceAudit.causeHouses || []) {
  assert.ok(item.house >= 1 && item.house <= 36);
  assert.equal(tableauWhy.cards[item.house - 1].name, item.card);
}

const tableauAction = engine.interpret({ spread: "grand_tableau", cards: tableauCards, question: "他会主动联系我吗？", querent: "女人" });
assert.equal(tableauAction.intentEvidenceAudit.topic, "action");
for (const item of tableauAction.intentEvidenceAudit.evidence || []) {
  assert.ok(item.position >= 1 && item.position <= 36);
  assert.equal(tableauAction.cards[item.position - 1].id, item.cardId);
}
assert.equal(new Set((tableauAction.intentEvidenceAudit.evidence || []).map(x => x.position)).size,
  (tableauAction.intentEvidenceAudit.evidence || []).length,
  "tableau action evidence must not double-count the same physical card position");

const tableauFeelings = engine.interpret({ spread: "grand_tableau", cards: tableauCards, question: "他对我真实想法是什么？", querent: "女人" });
assert.equal(tableauFeelings.intentEvidenceAudit.topic, "feelings");
if (tableauFeelings.intentEvidenceAudit.targetPosition) {
  assert.ok(tableauFeelings.intentEvidenceAudit.around.every(x =>
    x.position >= 1 && x.position <= 36 && tableauFeelings.cards[x.position - 1].name === x.card));
}

console.log("Lenormand result/cause/action/advice position-evidence tests passed.");
