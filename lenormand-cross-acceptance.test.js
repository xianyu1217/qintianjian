const assert = require("node:assert/strict");
const page = require("node:fs").readFileSync(require("node:path").join(__dirname,"lenormand/index.html"),"utf8");
const L = require("./lenormand-engine.js");

// Cross-question acceptance: identical cards, same spread, different user intent.
const cards = [24, 21, 27, 1, 31];
const questions = [
  ["success", "这件事能成功吗？"],
  ["suitability", "这件事适合我吗？"],
  ["action", "对方会主动采取行动吗？"],
  ["timing", "这件事什么时候会发生？"]
];
const reports = questions.map(([intent, question]) =>
  L.interpret({ question, spread: "five", cards })
);
for (let i = 0; i < questions.length; i++) {
  assert.equal(reports[i].intent, questions[i][0], "question intent must be classified correctly");
  assert.ok(reports[i].answer.startsWith("直接回答："), "answer must lead with a direct answer");
  assert.ok(reports[i].answer.length > 70, "answer must explain the situation, not just label cards");
}
assert.equal(new Set(reports.map(x => x.intent)).size, 4, "same cards must preserve four distinct question intents");
assert.equal(new Set(reports.map(x => x.answer)).size, 4, "same cards must produce four intent-specific conclusions");
assert.match(reports[0].answer, /成功|结果|落实|条件/);
assert.match(reports[1].answer, /适合|承受|长期|成本/);
assert.match(reports[2].answer, /行动|对方|采取|意愿/);
assert.match(reports[3].answer, /时间|触发|延迟|窗口/);
assert.equal(new Set(reports.map(x => x.scenario)).size, 4, "same cards must produce intent-specific scenario narratives");
assert.ok(reports.every(x => x.scenario.includes("情景") || x.scenario.includes("推演")), "scenario must read like an event, not a card dictionary");

// Domain-specific romance scene: meeting channel, person clues, interaction trigger and relationship outcome are separate.
const romance = L.interpret({ question: "近期会遇到桃花并发展吗？", spread: "romance", cards: [29, 9, 20, 15, 12, 21, 25] });
assert.match(romance.scenario, /相识场景|社交|邀约|对象|关系/);
assert.match(romance.answer, /聚会|社交|邀约|见面|聊天/);
assert.match(romance.answer, /结果|恋爱|关系/);

// Grand Tableau must return a full scenario layer and all 36 house interpretations.
const tableauScenario = L.interpret({
  question: "近期工作能否落实？",
  spread: "grand_tableau",
  querent: "女人",
  cards: Array.from({ length: 36 }, (_, i) => i + 1)
});
assert.equal(tableauScenario.positions.length, 36);
assert.equal(tableauScenario.houses.length, 36);
assert.ok(tableauScenario.scenario && tableauScenario.scenario.length > 100);
assert.match(tableauScenario.scenario, /工作机会|正式沟通|合同条件/);
assert.ok(tableauScenario.summary.includes(tableauScenario.scenario));


// Position swap acceptance: move the outcome card into the risk slot and the risk card to outcome.
const original = L.interpret({ question: "这件事能成功吗？", spread: "five", cards: [24, 21, 27, 1, 31] });
const swapped = L.interpret({ question: "这件事能成功吗？", spread: "five", cards: [24, 21, 31, 1, 27] });
assert.equal(original.positions[2].role, "risk");
assert.equal(original.positions[4].role, "outcome");
assert.notEqual(
  original.spreadAnalysis.positionEvidence[4].value,
  swapped.spreadAnalysis.positionEvidence[4].value,
  "moving a card into the outcome position must change outcome evidence"
);
assert.notEqual(
  original.spreadAnalysis.verdict,
  swapped.spreadAnalysis.verdict,
  "swapping the key risk/outcome cards must be able to change the verdict"
);

// Field-specific interpretation: same cards in love, work and finance cannot collapse to one script.
const fieldQuestions = [
  ["感情", "我们的感情接下来会怎样？"],
  ["工作", "我的工作接下来会怎样？"],
  ["财运", "我的财运接下来会怎样？"]
];
const fieldReports = fieldQuestions.map(([_, question]) =>
  L.interpret({ question, spread: "five", cards: [7, 14, 34, 23, 31] })
);
assert.equal(new Set(fieldReports.map(x => x.domain)).size, 3);
assert.equal(new Set(fieldReports.map(x => x.positions[0].reading)).size, 3);
assert.equal(new Set(fieldReports.map(x => x.answer)).size, 3);

// Scenario depth is required in every spread: not a card dictionary, but a human-readable event.
for (const [spread, def] of Object.entries(L.spreadDefinitions)) {
  if (spread === "grand_tableau") continue;
  const drawn = Array.from({ length: def.count }, (_, i) => (i * 7) % 36 + 1);
  const report = L.interpret({ question: "近期会遇到桃花并发展吗？", spread, cards: drawn });
  assert.ok(report.answer && report.answer.length > 70, spread + " needs a developed consultation answer");
  assert.ok(report.positions.every(p => p.reading && p.reading.length > 20), spread + " must explain every position");
  assert.doesNotMatch(report.answer, /undefined|null|本牌位负责核对|本领域对应/);
  assert.doesNotMatch(report.scenario || "", /undefined|null/);
  assert.ok(report.spreadAnalysis.roleCrossCheck, spread + " must cross-check action/trigger/risk/outcome roles");
  assert.ok(report.spreadAnalysis.roleCrossNarrative, spread + " must explain cross-position evidence");
}

const tableau = L.interpret({
  question: "近期桃花和感情发展如何？",
  spread: "grand_tableau",
  querent: "女人",
  cards: Array.from({ length: 36 }, (_, i) => i + 1)
});
assert.equal(tableau.positions.length, 36);
assert.ok(tableau.positions.every(p => p.reading && p.reading.length > 20));
assert.ok(tableau.answer.length > 100);
assert.ok(tableau.counterpartProfile, "Grand Tableau must expose an evidence-based counterpart profile");
assert.ok(Array.isArray(tableau.counterpartProfile.signals));
assert.ok(tableau.scenario.includes("对象线索"), "love Tableau narrative must explain counterpart clues");
assert.ok(tableau.scenario.includes("相识渠道"), "love Tableau narrative must distinguish meeting channel from relationship outcome");
assert.ok(!/外貌|身高|具体职业/.test(tableau.counterpartProfile.temperament), "counterpart profile must not invent unsupported identity details");

const thirdParty = L.interpret({
  question: "对方是否有第三者？",
  spread: "thirdparty",
  cards: [29, 24, 7, 20, 26, 12, 27, 23, 31]
});
assert.equal(thirdParty.intent, "thirdparty");
assert.equal(thirdParty.spreadAnalysis.intentEvidence.proofRequired, true);
assert.ok(thirdParty.spreadAnalysis.intentEvidence.independentChannels >= 2);
assert.ok(!("hardEvidence" in thirdParty.spreadAnalysis.intentEvidence), "no Lenormand card should be labeled as proof of infidelity");
assert.match(thirdParty.spreadAnalysis.verdict, /核实|不能|不足/);

const reconciliation = L.interpret({
  question: "我们还有机会复合吗？",
  spread: "reconciliation",
  cards: [24, 29, 28, 11, 18, 21, 12]
});
assert.equal(reconciliation.intent, "reconciliation");
assert.ok("rootObstructed" in reconciliation.spreadAnalysis.intentEvidence);
assert.ok("contactEvidence" in reconciliation.spreadAnalysis.intentEvidence);
assert.ok("outcomeSupport" in reconciliation.spreadAnalysis.intentEvidence);

const cardMeaningAudit=L.interpret({question:"这段感情会怎样发展？",spread:"three",cards:[7,24,25]});
assert.ok(cardMeaningAudit.positions.every(x=>!x.reading.includes("牌意深层")),"card panels must omit standalone card meanings");
assert.match(cardMeaningAudit.positions[0].reading,/隐瞒|复杂|利益|竞争/,"Snake meaning must retain its shadow nuance instead of being flattened into a third-party verdict");


// Same cards must change their real-world reading across domains and positions.
const sameCardsWork=L.interpret({question:"我能拿到工作录用吗？",spread:"three",cards:[14,27,35]});
const sameCardsLove=L.interpret({question:"我能确定恋爱关系吗？",spread:"three",cards:[14,27,35]});
assert.equal(sameCardsWork.domain,"工作");
assert.equal(sameCardsLove.domain,"感情");
assert.notEqual(sameCardsWork.positions[0].reading,sameCardsLove.positions[0].reading,"identical cards must be interpreted through the requested domain");
assert.notEqual(sameCardsWork.answer,sameCardsLove.answer,"domain-specific conclusions must not collapse into generic wording");
const positionSwapA=L.interpret({question:"我能拿到工作录用吗？",spread:"work",cards:[14,27,35,19,21,31,15,33,25]});
const positionSwapB=L.interpret({question:"我能拿到工作录用吗？",spread:"work",cards:[27,14,35,19,21,31,15,33,25]});
assert.notEqual(positionSwapA.positions[0].reading,positionSwapB.positions[0].reading,"moving a card to a different role must change its position-specific reading");
assert.ok(positionSwapA.eventModel.stages.some(x=>x.reading.length>100),"spread stages must explain concrete events rather than merely rename positions");

const contactIntentAudit=L.interpret({question:"她会主动联系我吗？",spread:"contact",cards:[29,24,6,1,27]});
assert.equal(contactIntentAudit.positions[1].role,"motivation");
assert.equal(contactIntentAudit.spreadAnalysis.roleCrossCheck.action.some(x=>x.position===2),false);
assert.equal(contactIntentAudit.spreadAnalysis.roleCrossCheck.trigger.some(x=>x.position===4),true);

const tableauLove = L.interpret({
  question: "我近期桃花和感情发展如何？",
  spread: "grand_tableau",
  querent: "女人",
  cards: Array.from({ length: 36 }, (_, i) => (i * 7) % 36 + 1)
});
assert.ok(tableauLove.crossEvidence);
assert.ok(tableauLove.crossEvidence.personAxes.length > 0);
assert.ok(Array.isArray(tableauLove.crossEvidence.relevantHouses));
assert.ok(tableauLove.crossEvidenceNarrative.includes("人物之间的间接呼应"));
assert.ok(JSON.stringify(tableauLove.crossEvidence).includes("knight"),"knight-jump evidence remains in internal structural data");
assert.ok(tableauLove.scenario.includes("从牌面看"));
assert.ok(!tableauLove.summary.includes("骑士跳位"),"technical reading method must not leak into the public summary");
const tableauAction = L.interpret({
  question: "对方会主动联系我吗？",
  spread: "grand_tableau",
  querent: "女人",
  cards: Array.from({ length: 36 }, (_, i) => i + 1)
});
assert.equal(tableauAction.intent, "action");
assert.ok(tableauAction.targetAnalysis.action.evidenceChannels >= 0);
assert.ok(Array.isArray(tableauAction.targetAnalysis.action.mirrorSignals));
assert.ok(Array.isArray(tableauAction.targetAnalysis.action.knightSignals));
assert.match(tableauAction.intentConclusion, /行动|联系|不能/);

const tableauThirdParty = L.interpret({
  question: "对方是否有第三者？",
  spread: "grand_tableau",
  querent: "女人",
  cards: Array.from({ length: 36 }, (_, i) => i + 1)
});
assert.equal(tableauThirdParty.intent, "thirdparty");
assert.match(tableauThirdParty.intentConclusion, /不能|核对|认定/);
assert.ok(tableauThirdParty.crossEvidence.relevantHouses.some(h => h.house === 20));
assert.ok(tableauThirdParty.crossEvidence.relevantHouses.some(h => h.house === 27));

const tableauReconciliation = L.interpret({
  question: "我们还有机会复合吗？",
  spread: "grand_tableau",
  querent: "女人",
  cards: Array.from({ length: 36 }, (_, i) => i + 1)
});
assert.equal(tableauReconciliation.intent, "reconciliation");
assert.match(tableauReconciliation.intentConclusion, /复合|联系|牵挂|阻碍/);
assert.ok(tableauReconciliation.crossEvidence.mirrorSignals);
assert.ok(tableauReconciliation.crossEvidence.knightSignals);


const structuralTableau = L.interpret({
  question: "我们关系接下来会怎样？",
  spread: "grand_tableau",
  querent: "女人",
  cards: Array.from({ length: 36 }, (_, i) => (i * 11 + 7) % 36 + 1)
});
assert.ok(structuralTableau.eventStructure, "Grand Tableau must expose a structural event model");
assert.ok(structuralTableau.eventStructure.focal.row.cards.length >= 9);
assert.equal(structuralTableau.eventStructure.focal.column.cards.length, 4);
assert.ok(structuralTableau.eventStructure.focal.diagonalDown.cards.length >= 1);
assert.ok(structuralTableau.eventStructure.focal.diagonalUp.cards.length >= 1);
assert.equal(structuralTableau.eventStructure.cornerFrame.topEdge.length, 9);
assert.ok(structuralTableau.scenario.includes("全盘结构链"));
assert.ok(structuralTableau.eventStructure.focal.row.pairs.every(x => x.reading && x.positions.length === 2));
const reversedTableau = L.interpret({
  question: "我们关系接下来会怎样？",
  spread: "grand_tableau",
  querent: "女人",
  cards: Array.from({ length: 36 }, (_, i) => (i * 11 + 7) % 36 + 1).reverse()
});
assert.notDeepEqual(structuralTableau.eventStructure.focal.row.cards, reversedTableau.eventStructure.focal.row.cards);
assert.equal(L.version, "0.9.116");


const houseSpecificLove = L.interpret({
  question: "我的桃花和恋爱发展如何？",
  spread: "grand_tableau",
  querent: "女人",
  cards: Array.from({ length: 36 }, (_, i) => (i * 5 + 9) % 36 + 1)
});
assert.equal(houseSpecificLove.houseQuestionReport.length, 36);
assert.equal(houseSpecificLove.positions.length, 36);
assert.ok(houseSpecificLove.positions.every(p => p.reading.length > 90 && p.domainRole && Array.isArray(p.neighbors)));
assert.equal(houseSpecificLove.eventChain.length, 4);
assert.ok(houseSpecificLove.eventChainNarrative.includes("事情的发展脉络"));
assert.ok(houseSpecificLove.scenario.includes("事情的发展脉络"));
assert.ok(houseSpecificLove.houseQuestionReport.every(h => h.domainRole && !h.domainRole.includes("外围背景与相关条件")), "all 36 houses must receive a domain-specific role, not a generic fallback");
assert.ok(houseSpecificLove.houseQuestionReport.some(h => h.house === 25 && h.reading.includes("关系定位和承诺")));
assert.ok(houseSpecificLove.houseQuestionReport.some(h => h.house === 27 && h.reading.includes("消息、聊天与明确答复")));
assert.ok(houseSpecificLove.houseReport.split("\n").length === 36);
const houseSpecificWork = L.interpret({
  question: "我的工作能否落实？",
  spread: "grand_tableau",
  querent: "女人",
  cards: Array.from({ length: 36 }, (_, i) => (i * 5 + 9) % 36 + 1)
});
assert.ok(houseSpecificWork.houseQuestionReport.some(h => h.house === 19 && h.domainRole.includes("公司")));
assert.notEqual(houseSpecificLove.positions[18].reading, houseSpecificWork.positions[18].reading);
assert.equal(houseSpecificWork.eventChain.length, 4);
assert.equal(houseSpecificLove.eventChain.length, 4);
const standardWork = L.interpret({question:"工作能否落实？",spread:"work",cards:[14,15,19,21,18,23,27,25,35]});
assert.equal(standardWork.spreadAnalysis.structural.evidenceLedger.length, 9);
assert.ok(standardWork.spreadAnalysis.structural.relations.length >= 8);
assert.equal(standardWork.spreadAnalysis.structural.tripletChains.length, 0, "domain-specific work spread must not inherit generic triplet chains");
assert.ok(standardWork.positions.every(p => p.reading.includes("牌位关系")));


assert.ok(houseSpecificWork.eventChain[0].reading.includes("岗位"));
const tableauDomains = [
  ["我的财运如何？", "money"], ["考试能通过吗？", "exam"],
  ["我能买到车吗？", "car"], ["这套房子能买成吗？", "home"],
  ["这笔投资结果如何？", "investment"]
];
for (const [question, domain] of tableauDomains) {
  const report = L.interpret({ question, spread: "grand_tableau", querent: "女人", cards: Array.from({ length: 36 }, (_, i) => (i * 7 + 3) % 36 + 1) });
  assert.equal(report.eventChain.length, 4, domain + " must have a four-stage domain event chain");
  assert.ok(report.eventChain.every(stage => stage.houses.length > 0), domain + " event stages must be backed by actual house occupants");
  assert.ok(report.scenario.includes("事情的发展脉络"), domain + " event chain must be integrated into the visible scenario");
}

 // Intent must override the layout's default summary without erasing its position-specific reading.
 const specialSameCards=[
  ["success","这件事能成功吗？"],
  ["suitability","这件事适合我吗？"],
  ["action","对方会主动采取行动吗？"],
  ["timing","这件事什么时候发生？"]
 ];
 const specialReports=specialSameCards.map(([_,question])=>L.interpret({question,spread:"feelings",cards:[24,6,15,21,27]}));
 assert.equal(new Set(specialReports.map(x=>x.intent)).size,4);
 assert.equal(new Set(specialReports.map(x=>x.answer)).size,4,"specialized spread summary must still answer four different intents");
 assert.ok(specialReports.every(x=>x.answer.startsWith("直接回答：")));
 assert.match(specialReports[0].answer,/能否办成|成功条件|结果位/);
 assert.match(specialReports[1].answer,/是否适合|现实成本|长期稳定/);
 assert.match(specialReports[2].answer,/实际行动|主动联系|行动线索/);
 assert.match(specialReports[3].answer,/什么时候|启动信号|具体日期/);
 assert.match(specialReports[0].answer,/真实关注点|内在动机|顾虑/,"the feelings spread must retain its own position reading");

 // Romance is a dual meeting-and-timing spread: its own sixth/seventh positions already answer timing.
 // Do not append a second generic timing verdict on top of that native reading.
 const romanceTiming=L.interpret({question:"我什么时候会遇到桃花？",spread:"romance",cards:[29,9,20,15,12,21,25]});
 assert.equal(romanceTiming.intent,"timing");
 assert.match(romanceTiming.answer,/相识渠道|真正让双方接上|时间上先观察/);
 assert.equal((romanceTiming.answer.match(/按「什么时候发生」来回答/g)||[]).length,0,
   "romance timing must not receive a duplicated generic timing overlay");
assert.equal(L.version, "0.9.116");


 // v0.9.43: Grand Tableau verdict is driven by domain result houses and hard blockers,
 // not by a global good-card count or duplicated mirror/knight references.
 const baseTableauDeck=Array.from({length:36},(_,i)=>i+1);
 const swapAt=(deck,a,b)=>{const out=deck.slice();[out[a-1],out[b-1]]=[out[b-1],out[a-1]];return out;};
 const workTableau=L.interpret({question:"我能拿到这份工作吗？",spread:"grand_tableau",domain:"work",querent:"女人",cards:baseTableauDeck});
 const workOutcomeBlocked=L.interpret({question:"我能拿到这份工作吗？",spread:"grand_tableau",domain:"work",querent:"女人",cards:swapAt(baseTableauDeck,35,21)});
 assert.equal(workTableau.tableauOutcomeAssessment.resultHouse,35);
 assert.equal(workTableau.tableauOutcomeAssessment.outcomeCard,"锚");
 assert.equal(workTableau.tableauOutcomeAssessment.verdictLevel,"conditional");
 assert.equal(workOutcomeBlocked.tableauOutcomeAssessment.outcomeCard,"山");
 assert.equal(workOutcomeBlocked.tableauOutcomeAssessment.verdictLevel,"blocked");
 assert.notEqual(workTableau.answer,workOutcomeBlocked.answer,"changing the domain outcome house must change the final answer");
 assert.equal(workTableau.tableauOutcomeAssessment.duplicateEvidenceAudit.uniquePhysicalCards,36);
 assert.equal(workTableau.tableauOutcomeAssessment.physicalEvidenceLedger.length,36);
 assert.equal(workTableau.tableauOutcomeAssessment.duplicateEvidenceAudit.uniqueStageHouses,
   new Set(workTableau.tableauOutcomeAssessment.stageEvidence.flatMap(x=>x.positions)).size);
 assert.match(workTableau.tableauOutcomeAssessment.duplicateEvidenceAudit.rule,/不叠加成额外分数/);
 assert.ok(workTableau.tableauOutcomeAssessment.criticalBlockers.every(x=>x.value<0));
 assert.ok(workTableau.scenario.includes(workTableau.tableauOutcomeAssessment.verdictText));
 const homeTableau=L.interpret({question:"这套房子能买下来吗？",spread:"grand_tableau",domain:"home",querent:"女人",cards:baseTableauDeck});
 const homeOutcomeBlocked=L.interpret({question:"这套房子能买下来吗？",spread:"grand_tableau",domain:"home",querent:"女人",cards:swapAt(baseTableauDeck,25,6)});
 assert.equal(homeTableau.tableauOutcomeAssessment.resultHouse,25);
 assert.equal(homeTableau.tableauOutcomeAssessment.outcomeCard,"戒指");
 assert.equal(homeOutcomeBlocked.tableauOutcomeAssessment.outcomeCard,"云");
 assert.equal(homeOutcomeBlocked.tableauOutcomeAssessment.verdictLevel,"blocked");
 const examTableau=L.interpret({question:"这次考试能考过吗？",spread:"grand_tableau",domain:"exam",querent:"女人",cards:baseTableauDeck});
 const moneyTableau=L.interpret({question:"我的财运如何？",spread:"grand_tableau",domain:"money",querent:"女人",cards:baseTableauDeck});
 assert.equal(examTableau.tableauOutcomeAssessment.resultHouse,31);
 assert.equal(moneyTableau.tableauOutcomeAssessment.resultHouse,34);
 assert.notEqual(examTableau.tableauOutcomeAssessment.outcomeCard,moneyTableau.tableauOutcomeAssessment.outcomeCard);
 assert.ok(workTableau.tableauOutcomeAssessment.stageEvidence.length===4);
 assert.ok(workTableau.tableauOutcomeAssessment.stageEvidence.every(x=>new Set(x.positions).size===x.positions.length));
 assert.ok(workTableau.positions.length===36&&workTableau.houseQuestionReport.length===36);
 // v0.9.43: secondary outcome houses and unique stage risks must participate in the verdict.
 assert.equal(workTableau.tableauOutcomeAssessment.isApplicable,true);
 assert.equal(workTableau.tableauOutcomeAssessment.outcomeSupportEvidence.length,3);
 assert.ok(Array.isArray(workTableau.tableauOutcomeAssessment.stageRiskEvidence));
 assert.ok(workTableau.tableauOutcomeAssessment.outcomeEvidence.length===3);
 const secondaryOutcomeRisk=L.interpret({question:"我能拿到这份工作吗？",spread:"grand_tableau",domain:"work",querent:"女人",cards:swapAt(baseTableauDeck,27,21)});
 assert.equal(secondaryOutcomeRisk.tableauOutcomeAssessment.outcomeCard,"锚");
 assert.ok(secondaryOutcomeRisk.tableauOutcomeAssessment.outcomeRiskEvidence.some(x=>x.house===27));
 assert.equal(secondaryOutcomeRisk.tableauOutcomeAssessment.verdictLevel,"conditional",
   "a favorable main result cannot erase a negative secondary outcome check");
 const nonSuccessTableau=L.interpret({question:"我的工作发展情况如何？",spread:"grand_tableau",domain:"work",querent:"女人",cards:baseTableauDeck});
 assert.equal(nonSuccessTableau.tableauOutcomeAssessment.isApplicable,false);
 assert.equal(nonSuccessTableau.tableauOutcomeAssessment.verdictLevel,"not_applicable");
 assert.match(nonSuccessTableau.tableauOutcomeAssessment.verdictText,/并非直接的成败判断/);
 
 

 // v0.9.45: every non-tableau spread must use a spread-specific event model,
 // cover its positions, and surface coherent two-/three-card event sequences.
 const spreadCases=[
  ["three",[1,27,33],"这件事接下来会怎样？",3],
  ["five",[14,21,27,33,31],"这件事接下来会怎样？",5],
  ["seven",[1,14,21,27,33,17,31],"这件事接下来会怎样？",7],
  ["nine",[4,16,20,27,31,21,18,33,9],"这件事接下来会怎样？",9],
  ["relationship",[29,28,24,27,18,21,31],"我们关系会如何发展？",7],
  ["decision",[15,34,21,27,33],"买车还是继续等，哪个更好？",5],
  ["timing",[14,1,21,27,31],"这件事什么时候发生？",5],
  ["lost",[23,4,21,25,17,18,27,6,33],"丢失的物品能找回来吗？",9],
  ["work",[14,15,19,7,31,21,27,25,33],"我能拿到这份工作吗？",9],
  ["money",[34,15,2,23,21,27,33,6,31],"我的财务状况如何？",9],
  ["exam",[26,16,31,6,21,32,27,33,31],"这次考试能考过吗？",9],
  ["car",[15,34,3,21,14,27,22,17,31],"我能顺利买到车吗？",9],
  ["travel",[3,21,18,27,6,17,31],"这次旅行能顺利吗？",7],
  ["feelings",[24,6,15,21,27],"他对我真实想法是什么？",5],
  ["contact",[28,24,21,27,1],"他会主动联系我吗？",5],
  ["reconciliation",[24,29,28,21,25,36,31],"我们还能复合吗？",7],
  ["romance",[29,2,20,15,27,21,25],"我什么时候会遇到桃花？",7],
  ["thirdparty",[24,28,7,12,6,21,27,36,31],"他是否有第三者？",9],
  ["housing",[4,15,2,21,18,25,23,27,31],"这套房子能买下来吗？",9],
  ["investment",[15,34,16,31,21,23,26,33,31],"这笔投资风险如何？",9],
  ["petlost",[6,4,5,21,18,17,27,23,33],"我的宠物在哪里？",9]
 ];
 for(const [spread,cards,question,count] of spreadCases){
  const report=L.interpret({spread,cards,question});
  const isDedicatedLine=["three","five","seven"].includes(spread);
  assert.ok(report.eventModel,spread+" must have its own position-aware report model");
  assert.ok(report.spreadAnalysis.eventModel,spread+" must retain its own report model in spread analysis");
  if(!isDedicatedLine){
    assert.doesNotMatch(report.scenario,/事情的发展脉络|第1段「|所有牌位均已进入至少一条事件关系链/,spread+" must not prepend a generic multi-stage event chain");
    assert.equal(report.pairReadings.filter(x=>x.cards.length===3).length,0,spread+" must not receive generic triplet chains");
    assert.doesNotMatch(report.answer,/逐位推演|第1步|起点、转折和落点的连续关系/,spread+" must not inherit a generic continuous-event paragraph");
  }else{
    assert.ok(report.eventModel.stages.length>0,spread+" must use its own stage layout");
    assert.equal(report.pairReadings.filter(x=>x.cards.length===3).length,count-2,spread+" must interpret its own ordered triplets");
  }
  assert.ok(!report.answer.includes("具体事件推演"),spread+" answer must stay focused on its own spread positions");
  assert.equal(report.positions.length,count,spread+" must interpret every position through its own spread definition");
  assert.ok(report.positions.every(p=>p.label&&p.reading),spread+" every position must retain its own label and reading");

 }
 const tripletSequence=L.tripletRead(L.cards[13],L.cards[20],L.cards[26],"work",0);
 assert.match(tripletSequence.reading,/事情先从.+开始，.+，最后/);
 assert.match(tripletSequence.flow,/→/);
 const reversedTriplet=L.tripletRead(L.cards[26],L.cards[20],L.cards[13],"work",0);
 assert.notEqual(reversedTriplet.reading,tripletSequence.reading,"reversing three cards must change the event sequence");
 const pairForward=L.pairRead(L.cards[13],L.cards[26],"work");
 const pairReverse=L.pairRead(L.cards[26],L.cards[13],"work");
 assert.notEqual(pairForward.meaning,pairReverse.meaning,"reversing two cards must change cause and outcome");

 // v0.9.62: the five-card cross spread is evidence/position based, not a false chronological chain.
 const fiveCrossTriplet=L.interpret({question:"这件事接下来会怎样？",spread:"five",cards:[14,21,27,33,31]});
 const fiveTriplet=fiveCrossTriplet.pairReadings.find(x=>x.cards.length===3);
 assert.deepEqual(fiveTriplet.positions,["核心现状","有利因素","阻碍因素"]);
 assert.deepEqual(fiveTriplet.roles,["neutral","support","risk"]);
 assert.match(fiveTriplet.reading,/不是按时间先后排列的事件链/);
 assert.match(fiveTriplet.reading,/有利条件/);
 assert.match(fiveTriplet.reading,/主要阻力/);
 assert.doesNotMatch(fiveTriplet.reading,/事情先从/);
 // v0.9.62: three-card sequences inherit the actual spread slots, while Grand Tableau geometry stays exclusive.
 const threeTriplet=L.interpret({question:"考试能通过吗？",spread:"three",cards:[26,21,31]});
 const threeSequence=threeTriplet.pairReadings.find(x=>x.cards.length===3);
 assert.deepEqual(threeSequence.positions,["起因／当前背景","过程／关键变化","结果／近期走向"]);
 assert.deepEqual(threeSequence.roles,["neutral","trigger","outcome"]);
 assert.match(threeSequence.reading,/起因／当前背景.*过程／关键变化.*结果／近期走向/);
 const tableauOnly=["houses","houseOfCard","crossEvidence","eventStructure","counterpartProfile","proximity"];
 for(const spread of Object.keys(L.spreadDefinitions).filter(x=>x!=="grand_tableau")){
  const def=L.spreadDefinitions[spread];
  const ordinary=L.interpret({question:"测试牌阵结构",spread,cards:Array.from({length:def.count},(_,i)=>i+1)});
  for(const key of tableauOnly) assert.equal(ordinary[key],undefined,spread+" must not inherit Grand Tableau field "+key);
 }
 const tableauIsolation=L.interpret({question:"近期工作能否落实？",spread:"grand_tableau",querent:"女人",cards:Array.from({length:36},(_,i)=>i+1)});
 assert.equal(tableauIsolation.houses.length,36);
 assert.ok(tableauIsolation.eventStructure);
 
 // v0.9.62: detailed 36-card meanings must reach the visible consultation positions,
 // and the same card must change its real-world reading by domain.
 for(const id of Array.from({length:36},(_,i)=>i+1)){
  const love=L.interpret({question:"感情发展如何？",spread:"three",cards:[id,24,25]});
  const work=L.interpret({question:"工作发展如何？",spread:"three",cards:[id,14,35]});
  assert.match(love.cards[0].core,/建设性一面/);
  assert.match(love.cards[0].core,/需要防的是/);
  assert.match(love.cards[0].core,/实际判断应核对/);
  assert.notEqual(love.cards[0].core,work.cards[0].core,"card "+id+" must carry domain-specific context");
 }
 // v0.9.62: domain-sensitive pair classes must not turn work/finance/exam cards into romance.
 const v0959PairHeartLove=L.pairRead(L.cards[23],L.cards[30],"love");
 const v0959PairHeartWork=L.pairRead(L.cards[23],L.cards[30],"work");
 assert.equal(v0959PairHeartLove.classes[0],"relationship");
 assert.equal(v0959PairHeartWork.classes[0],"interest");
 const v0959PairMaturityLove=L.pairRead(L.cards[29],L.cards[34],"love");
 const v0959PairMaturityMoney=L.pairRead(L.cards[29],L.cards[34],"money");
 assert.equal(v0959PairMaturityLove.classes[0],"relationship");
 assert.equal(v0959PairMaturityMoney.classes[0],"maturity");
 const v0959PairFoxLove=L.pairRead(L.cards[13],L.cards[23],"love");
 const v0959PairFoxWork=L.pairRead(L.cards[13],L.cards[34],"work");
 assert.equal(v0959PairFoxLove.classes[0],"complication");
 assert.equal(v0959PairFoxWork.classes[0],"strategy");
 const v0959PairRecognitionWork=L.pairRead(L.cards[31],L.cards[34],"work");
 const v0959PairRecognitionExam=L.pairRead(L.cards[31],L.cards[34],"exam");
 assert.equal(v0959PairRecognitionWork.classes[0],"opportunity");
 assert.equal(v0959PairRecognitionExam.classes[0],"opportunity");

 assert.equal(L.version,"0.9.116");

 // Every non-tableau spread must expose its own complete position-based analysis.
 const allSpreadPositionCases={
  three:[1,9,24],five:[1,9,24,27,33],seven:[1,9,24,27,31,33,35],
  nine:[1,9,24,27,31,33,35,18,25],decision:[1,9,24,27,33],
  timing:[1,9,24,27,33],lost:[1,4,5,20,3,18,27,21,33],
  work:[14,19,15,7,31,21,27,25,35],money:[15,34,31,23,6,21,27,33,35],
  exam:[26,16,31,23,21,11,27,33,35],car:[15,34,3,5,14,19,27,25,33],
  travel:[3,17,18,27,21,2,33],relationship:[29,28,24,15,27,21,31],
  feelings:[28,6,24,21,27],contact:[28,24,21,27,33],
  reconciliation:[29,28,24,6,18,21,31],romance:[29,9,20,28,27,21,24],
  thirdparty:[29,28,7,18,6,15,27,21,31],housing:[4,34,17,5,15,25,21,27,33],
  investment:[34,16,7,31,23,21,27,25,33],petlost:[5,4,21,20,18,3,27,23,33]
 };
 for(const [spread,ids] of Object.entries(allSpreadPositionCases)){
  const report=L.interpret({question:"请分析这件事的具体发展和结果",domain:spread==="petlost"?"petlost":undefined,spread,cards:ids});
  assert.ok(report.eventModel,spread+" must have a spread-specific analysis model");
  assert.equal(report.eventModel.spread,spread);
  assert.equal(report.eventModel.uncoveredPositions.length,0,spread+" must cover every card position");
  assert.ok(report.eventModel.stages.length>=1,spread+" must have at least one dedicated analysis group");
 }
 const fiveModel=L.interpret({question:"我能拿到工作录用吗",spread:"five",cards:[14,19,27,15,35]}).eventModel;
 assert.equal(fiveModel.independentPositions,true,"five-card cross spread is positional, not a chronological story");
 assert.match(fiveModel.narrative,/并列核对/);
 const decisionModel=L.interpret({question:"A和B哪个更适合我",spread:"decision",cards:[14,19,15,34,33]}).eventModel;
 assert.equal(decisionModel.independentPositions,true,"decision options must not be merged into one event chain");
 assert.ok(decisionModel.stages.some(x=>/A方案/.test(x.name))&&decisionModel.stages.some(x=>/B方案/.test(x.name)));
 const swappedA=L.interpret({question:"我能拿到工作录用吗",spread:"work",cards:[14,19,15,7,31,21,27,25,35]});
 const swappedB=L.interpret({question:"我能拿到工作录用吗",spread:"work",cards:[19,14,15,7,31,21,27,25,35]});
 assert.notEqual(swappedA.positions[0].reading,swappedB.positions[0].reading,"swapping cards between distinct positions must change the position-specific interpretation");
 assert.doesNotMatch(page,/传统牌义：|class="card-key"|class="card-core"/,"card panels must not repeat standalone meanings");


 // v0.9.88: ordered combinations must produce domain-specific real-life scenarios,
 // and reversing the same cards must change the event direction.
 const loveMeet=L.pairRead(L.cards[19],L.cards[8],"love"); // Garden -> Bouquet
 const loveReverse=L.pairRead(L.cards[8],L.cards[19],"love");
 const workMeet=L.pairRead(L.cards[19],L.cards[8],"work");
 assert.match(loveMeet.meaning,/聚会|活动|社交场合/);
 assert.notEqual(loveMeet.meaning,loveReverse.meaning);
 assert.notEqual(loveMeet.meaning,workMeet.meaning);
 const workProcess=L.pairRead(L.cards[13],L.cards[18],"work"); // Fox -> Tower
 assert.match(workProcess.meaning,/单位制度|正式流程/);
 const examGap=L.pairRead(L.cards[25],L.cards[22],"exam"); // Book -> Mice
 assert.match(examGap.meaning,/知识|复习|遗漏/);
 const travelChange=L.tripletRead(L.cards[26],L.cards[2],L.cards[20],"travel",0,"three");
 assert.match(travelChange.reading,/出行|行程|交通|改期/);
 const moneyLeak=L.tripletRead(L.cards[33],L.cards[22],L.cards[26],"money",0,"three");
 assert.match(moneyLeak.reading,/资金|账单|扣款|支出/);
 const roleSpecificFive=L.interpret({question:"我能拿到这份工作吗？",spread:"five",cards:[14,19,27,15,35]});
 assert.ok(roleSpecificFive.positions.every(p=>p.reading&&p.reading.length>40));
 assert.equal(roleSpecificFive.eventModel.stages.length,2);

assert.doesNotMatch(page,/传统牌义：|class="card-key"|class="card-core"/,"individual card panel must show the position-specific answer, not repeat standalone card meanings");


// Each spread must summarize according to its own layout and responsibilities,
// rather than reusing a single event-chain template.
const fiveReport=L.interpret({question:"这件事接下来会怎样？",spread:"five",cards:[14,21,27,33,31]});
assert.match(fiveReport.answer,/核心问题|有利条件|阻碍因素|应对方向|最终趋势/);
assert.doesNotMatch(fiveReport.answer,/第1步|第2步|第3步|起点、转折和落点/);
const nineReport=L.interpret({question:"这件事接下来会怎样？",spread:"nine",cards:[4,16,20,27,31,21,18,33,9]});
assert.match(nineReport.answer,/中心牌|左列|中列|右列/);
const carReport=L.interpret({question:"我能顺利买到车吗？",spread:"car",cards:[15,34,3,21,14,27,22,17,31]});
assert.match(carReport.answer,/预算|车源|车况|贷款手续|价格谈判|交付/);
const examReport=L.interpret({question:"这次考试能考过吗？",spread:"exam",cards:[26,16,31,6,21,32,27,33,31]});
assert.match(examReport.answer,/知识掌握|薄弱|临场|成绩/);
assert.ok(L.cards.every(c=>c.core&&c.core.length>25),"all 36 cards must expose expanded traditional meanings");
assert.ok(carReport.cards.every(c=>c.core&&c.core.length>25),"card meanings must reach user-facing reports");

 // v0.9.62: all 36x35 ordered pairs must have substantial, domain-specific and directional readings.
 const pairDomains=["love","work","money","exam","car","home","investment","timing","lost","petlost","travel"];
 for(const domain of pairDomains){
   for(let first=1;first<=36;first++)for(let second=1;second<=36;second++){
     if(first===second)continue;
     const forward=L.pairRead(L.cards[first-1],L.cards[second-1],domain);
     const reverse=L.pairRead(L.cards[second-1],L.cards[first-1],domain);
     assert.ok(forward.meaning.length>=78,domain+" pair "+first+"-"+second+" needs a developed reading");
     assert.ok(reverse.meaning.length>=78,domain+" reverse pair "+second+"-"+first+" needs a developed reading");
     assert.notEqual(forward.meaning,reverse.meaning,domain+" pair order must change the event direction");
   }
 }
 const workFoxAnchor=L.pairRead(L.cards[13],L.cards[34],"work");
 const loveFoxAnchor=L.pairRead(L.cards[13],L.cards[34],"love");
 assert.match(workFoxAnchor.meaning,/岗位|工作|职业/);
 assert.doesNotMatch(loveFoxAnchor.meaning,/工作安排|岗位职责|招聘流程/,
   "a legacy work-specific pair must not leak into a love reading");
 assert.notEqual(workFoxAnchor.meaning,loveFoxAnchor.meaning,
   "the same ordered pair must be interpreted through the selected domain's event frame");


// v0.9.62: nine-grid must report all three rows, three columns and both diagonals;
// its middle row is the current event sequence, not a generic blank score.
const gridRegression=L.interpret({question:"这件事接下来会怎样？",spread:"nine",cards:[4,16,20,27,24,21,18,33,31]});
assert.equal(gridRegression.spreadAnalysis.gridAnalysis.rowReadings.length,3);
assert.equal(gridRegression.spreadAnalysis.gridAnalysis.columnReadings.length,3);
assert.equal(gridRegression.spreadAnalysis.gridAnalysis.diagonalReadings.length,2);
assert.deepEqual(gridRegression.spreadAnalysis.gridAnalysis.rowReadings[1].positions,[4,5,6]);
assert.match(gridRegression.spreadAnalysis.gridAnalysis.rowReadings[1].reading,/已经发生的情况/);
assert.match(gridRegression.spreadAnalysis.gridAnalysis.reading,/三排、三列和两条对角线/);
assert.match(gridRegression.scenario,/中排把已经发生/);
assert.equal(L.version,"0.9.116");


 // v0.9.62: third-party evidence must be position-specific and independently corroborated.
 const loneSnake=L.interpret({
  question:"对方是否有第三者？",spread:"thirdparty",
  cards:[29,24,7,4,5,9,2,23,31]
 });
 assert.equal(loneSnake.intent,"thirdparty");
 assert.equal(loneSnake.spreadAnalysis.intentEvidence.coreChannels,1);
 assert.equal(loneSnake.spreadAnalysis.intentEvidence.corroboratedPattern,false);
 assert.match(loneSnake.spreadAnalysis.verdict,/单一位置|不足/);
 const misplacedSnake=L.interpret({
  question:"对方是否有第三者？",spread:"thirdparty",
  cards:[7,24,4,5,9,2,23,27,31]
 });
 assert.equal(misplacedSnake.spreadAnalysis.intentEvidence.coreChannels,0,
  "a Snake outside its dedicated external-person slot must not count as third-party evidence");
 assert.equal(misplacedSnake.spreadAnalysis.intentEvidence.thirdPartySignals.length,0);
 const corroboratedThirdParty=L.interpret({
  question:"对方是否有第三者？",spread:"thirdparty",
  cards:[29,24,7,20,26,22,27,23,31]
 });
 assert.equal(corroboratedThirdParty.spreadAnalysis.intentEvidence.coreChannels,4);
 assert.equal(corroboratedThirdParty.spreadAnalysis.intentEvidence.corroboratedPattern,true);
 assert.equal(corroboratedThirdParty.spreadAnalysis.intentEvidence.proofRequired,true);
 assert.match(corroboratedThirdParty.spreadAnalysis.verdict,/值得谨慎核实/);
 assert.equal(L.version,"0.9.116");

console.log("Lenormand cross-question acceptance tests passed.");


// Decision spread regression: each position must return a structured, domain-aware reading.
const decisionRegression = L.interpret({
  question: "买这辆车还是继续等？",
  spread: "decision",
  cards: [15, 34, 21, 27, 33]
});
assert.equal(decisionRegression.positions.length, 5);
assert.ok(decisionRegression.positions.every(p => typeof p.reading === "string" && p.reading.length > 30));
assert.match(decisionRegression.positions[0].reading, /A方案/);
assert.match(decisionRegression.positions[1].reading, /A方案/);
assert.match(decisionRegression.positions[2].reading, /B方案/);
assert.match(decisionRegression.positions[3].reading, /B方案/);
assert.ok(decisionRegression.positions.every(p => !/undefined|null/.test(p.reading)));
assert.ok(decisionRegression.positions[0].reading.includes("横向比较"));


// Real-world process roles must be interpreted as their own concrete checks.
const housingRoles = L.interpret({
  question: "这套房子能顺利买下来吗？",
  spread: "housing",
  cards: [4, 15, 2, 21, 18, 25, 23, 27, 31]
});
assert.match(housingRoles.positions[5].reading, /正式条款|手续|合同/);
const investmentRoles = L.interpret({
  question: "这笔投资交易风险如何？",
  spread: "investment",
  cards: [15, 34, 16, 31, 21, 23, 26, 33, 31]
});
assert.match(investmentRoles.positions[6].reading, /核查|记录|信息/);
const moneyRoles = L.interpret({
  question: "我的财务状况如何？",
  spread: "money",
  cards: [34, 15, 2, 23, 21, 27, 33, 21, 31]
});
assert.match(moneyRoles.positions[3].reading, /成本|支出|收费/);


// v0.9.43: distinguish a positive final trend from a genuinely cleared process.
const houseSuccess = L.interpret({
  question: "这套房子能顺利买下来吗？",
  spread: "housing",
  cards: [4, 15, 2, 21, 18, 25, 23, 27, 31]
});
assert.equal(houseSuccess.intent, "success", "natural phrasing '买下来' must be recognized as a success question");
assert.equal(houseSuccess.domain, "房产／居住");
assert.equal(houseSuccess.spreadAnalysis.outcomeAssessment.outcomeCard, "太阳");
assert.ok(houseSuccess.spreadAnalysis.outcomeAssessment.criticalBlockers.length > 0);
assert.match(houseSuccess.answer, /有机会，但不能说稳成|真正卡点/);

const houseBlocked = L.interpret({
  question: "这套房子能顺利买下来吗？",
  spread: "housing",
  cards: [4, 15, 2, 21, 18, 25, 23, 27, 6]
});
assert.equal(houseBlocked.spreadAnalysis.outcomeAssessment.outcomeCard, "云");
assert.ok(houseBlocked.answer.includes("目前偏向不顺"));
assert.notEqual(houseSuccess.spreadAnalysis.verdict, houseBlocked.spreadAnalysis.verdict);

const workSuccess = L.interpret({
  question: "我能拿到这份工作吗？",
  spread: "work",
  cards: [14, 15, 19, 7, 31, 21, 27, 25, 33]
});
assert.equal(workSuccess.intent, "success");
assert.equal(workSuccess.domain, "工作");
assert.ok(workSuccess.spreadAnalysis.outcomeAssessment.positiveProcess.length > 0);
assert.match(workSuccess.answer, /不能说稳成|真正卡点/);

// A positive final card must not erase a negative card occupying a non-critical but explicit risk position.
const workProcessRisk = L.interpret({
  question: "我能拿到这份工作吗？",
  spread: "work",
  cards: [14, 15, 19, 7, 31, 27, 25, 25, 33]
});
assert.equal(workProcessRisk.spreadAnalysis.outcomeAssessment.outcomeCard, "钥匙");
assert.equal(workProcessRisk.spreadAnalysis.outcomeAssessment.stageRiskEvidence.length, 1);
assert.equal(workProcessRisk.spreadAnalysis.outcomeAssessment.stageRiskEvidence[0].position, 4);
assert.match(workProcessRisk.spreadAnalysis.verdict, /过程风险|需带条件推进/);
assert.match(workProcessRisk.spreadAnalysis.verdict, /过程风险|需带条件推进/);

const examSuccess = L.interpret({
  question: "这次考试能考过吗？",
  spread: "exam",
  cards: [26, 16, 31, 6, 21, 32, 27, 33, 31]
});
assert.equal(examSuccess.intent, "success");
assert.equal(examSuccess.domain, "考试");
assert.ok(examSuccess.spreadAnalysis.outcomeAssessment.riskProcess.length > 0);
assert.ok(examSuccess.answer.includes("成绩"));



 // v0.9.62: person cards must be contextual actors, not automatic romantic rivals
 // or unsupported identity claims; the second card describes their domain action.
 for(const [domain,question] of [["love","感情发展如何？"],["work","工作进展如何？"],["money","财务情况如何？"],["exam","考试结果如何？"],["car","购车进展如何？"],["home","房产交易如何？"],["investment","投资风险如何？"],["timing","事情何时推进？"],["lost","物品能否找回？"],["petlost","宠物在哪里？"],["travel","出行是否顺利？"]]){
  for(const personId of [28,29]){
   const personPair=L.pairRead(L.cards[personId-1],L.cards[26],domain);
   assert.match(personPair.meaning,/人物牌|当事方/);
   assert.ok(personPair.meaning.includes("人物") && personPair.meaning.length > 40,domain+" person-card pair must explain the actor in context");
   const reverse=L.pairRead(L.cards[26],L.cards[personId-1],domain);
   assert.notEqual(reverse.meaning,personPair.meaning,domain+" person-card order must change event direction");
  }
 }
 assert.equal(L.version,"0.9.116");

// v0.9.62: caution language must never turn symbolic third-party signals into factual accusations.


// Person-card identity regression: explicit querent metadata binds only the selected
// significator; grammatical gender and a first-person question must not assign identity.
const femaleQuerent=L.classifyPersonRole(L.cards[28],{question:"我的工作进展如何？",domain:"work",spread:"work",querent:"女人",position:"当前状态"});
const maleOther=L.classifyPersonRole(L.cards[27],{question:"我的工作进展如何？",domain:"work",spread:"work",querent:"女人",position:"外部相关人物"});
assert.equal(femaleQuerent.role,"querent");
assert.equal(femaleQuerent.confidence,"explicit-setting");
assert.equal(maleOther.role,"unknown","the other gendered person card must not automatically become a counterpart");
const maleQuerent=L.classifyPersonRole(L.cards[27],{question:"我的工作进展如何？",domain:"work",querent:"男人"});
assert.equal(maleQuerent.role,"querent");
const explicitOverride=L.classifyPersonRole(L.cards[28],{question:"我的工作进展如何？",domain:"work",querent:"女人",personRole:"customer"});
assert.equal(explicitOverride.role,"customer","an explicit per-card role must override the general querent setting");
const workHandler=L.classifyPersonRole(L.cards[27],{question:"我能拿到这份工作吗？",domain:"work",spread:"work",position:"招聘方／面试官"});
assert.equal(workHandler.role,"work_handler");
const customer=L.classifyPersonRole(L.cards[28],{question:"客户会按时付款吗？",domain:"money",position:"客户／交易对手"});
assert.equal(customer.role,"customer");
const rival=L.classifyPersonRole(L.cards[28],{question:"对方是否有第三者？",domain:"love",spread:"thirdparty",position:"第三方线索"});
assert.equal(rival.role,"rival");
const futureObject=L.classifyPersonRole(L.cards[28],{question:"我什么时候会遇到桃花？",domain:"love",spread:"romance",position:"未来对象线索"});
assert.equal(futureObject.role,"future_love_object");
const loveCounterpart28=L.classifyPersonRole(L.cards[27],{question:"她会主动联系我吗？",domain:"love",position:"相关人物"});
const loveCounterpart29=L.classifyPersonRole(L.cards[28],{question:"她会主动联系我吗？",domain:"love",position:"相关人物"});
assert.equal(loveCounterpart28.role,"unknown","a female pronoun must not assign the male person card as the counterpart");
assert.equal(loveCounterpart29.role,"love_object","the female person card matches the explicitly referenced female counterpart");
const boundReport=L.interpret({question:"我的工作进展如何？",spread:"three",querent:"女人",cards:[29,28,1]});
assert.equal(boundReport.cards[0].personRole.role,"querent");
assert.equal(boundReport.positions[0].personRole.role,"querent");
assert.equal(boundReport.cards[1].personRole.role,"unknown");


// Chinese role aliases and buyer/seller wording must resolve to the intended real-world actor.
assert.equal(L.classifyPersonRole(L.cards[27],{personRole:"问卜者"}).role,"querent");
assert.equal(L.classifyPersonRole(L.cards[28],{personRole:"客户"}).role,"customer");
assert.equal(L.classifyPersonRole(L.cards[27],{question:"这位买家会按时付款吗？",domain:"money",position:"买家"}).role,"customer");
assert.equal(L.classifyPersonRole(L.cards[28],{question:"这位卖家会按时交付吗？",domain:"money",position:"卖家"}).role,"customer");
assert.equal(L.classifyPersonRole(L.cards[27],{question:"我的工作进展如何？",domain:"work",position:"同事"}).role,"colleague");


// v0.9.88: the dedicated line-spread event model must be exposed at the report root.
// Previously it existed inside spreadAnalysis but the public report hard-coded eventModel:null,
// so consumers could not render the actual spread-specific event progression.
for (const spread of ["three", "five", "seven"]) {
  const def = L.spreadDefinitions[spread];
  const report = L.interpret({
    question: "这件事接下来会怎样？",
    spread,
    cards: Array.from({ length: def.count }, (_, i) => [14, 21, 27, 33, 31, 17, 9][i])
  });
  assert.ok(report.spreadAnalysis.eventModel, spread + " must build its own event model");
  assert.deepEqual(report.eventModel, report.spreadAnalysis.eventModel,
    spread + " report root must expose the same event model used by its analysis");
  assert.equal(report.eventModel.spread, spread);
  assert.ok(report.eventModel.stages.length > 0);
  assert.ok(report.eventModel.coveredPositions.length > 0);
}
for (const spread of ["five", "seven"]) {
  const report = L.interpret({
    question: "这件事接下来会怎样？",
    spread,
    cards: Array.from({ length: L.spreadDefinitions[spread].count }, (_, i) => i + 1)
  });
  assert.ok(report.eventModel.stages.every(stage => stage.positions.length >= 3),
    spread + " stages must preserve their own three-position responsibilities");
}
const nonLineEventSpreads = ["nine", "relationship", "decision", "timing", "feelings", "contact", "reconciliation", "romance", "work", "money", "exam", "car", "travel", "investment", "petlost"];
for (const spread of nonLineEventSpreads) {
  const def = L.spreadDefinitions[spread];
  if (!def) continue;
  const report = L.interpret({
    question: "测试牌阵结构",
    spread,
    cards: Array.from({ length: def.count }, (_, i) => (i % 36) + 1)
  });
  assert.ok(report.eventModel, spread + " must expose its own independent position report");
  assert.equal(report.eventModel.spread, spread);
  assert.equal(report.eventModel.uncoveredPositions.length, 0, spread + " must cover every position");
  assert.equal(report.eventModel.independentPositions, ["nine","decision"].includes(spread), spread + " must preserve its own structural method");
}
assert.equal(L.version, "0.9.116");


// v0.9.88: domain-curated three-card sequences must be ordered, concrete, and field-specific.
const curatedTripletCases = [
  ["love", [28, 24, 25], /情感|好感|关系承诺/],
  ["work", [14, 19, 27], /工作策略|求职策略|工作方案|机构制度|单位审核|正式流程|正式通知|机构通知/],
  ["money", [23, 34, 36], /现金流|债务|固定支出/],
  ["exam", [26, 11, 33], /知识储备|反复训练|解题方法/],
  ["car", [3, 10, 27], /异地车源|突发变更|改期/],
  ["home", [15, 21, 25], /购房资金|贷款条件|合同约定/],
  ["travel", [3, 10, 27], /远行|突发变更|改期/],
  ["lost", [4, 21, 23], /固定住所|隔开|杂物遮挡/],
  ["investment", [26, 7, 21], /研究资料|信息不透明|退出障碍/]
];
for (const [domain, ids, pattern] of curatedTripletCases) {
  const [a,b,c] = ids.map(id => L.cards[id-1]);
  const forward = L.tripletRead(a,b,c,domain,0,"three");
  const reverse = L.tripletRead(c,b,a,domain,0,"three");
  assert.equal(forward.source, "domain-curated", domain + " must use its own curated three-card rule");
  assert.match(forward.reading, pattern, domain + " must describe a concrete domain event");
  assert.notEqual(forward.reading, reverse.reading,
    domain + " must change its event interpretation when the three-card order is reversed");
}
const loveOnlyTriplet = L.tripletRead(L.cards[27],L.cards[23],L.cards[24],"work",0,"three");
assert.doesNotMatch(loveOnlyTriplet.reading,/关系承诺|情感投入/,
  "love-specific triplet language must not leak into a work reading");
assert.equal(L.version, "0.9.116");


// v0.9.88: romance spread position 3 is a concrete meeting-place answer, not a generic card definition.
const romanceCross = L.interpret({
  question: "我的桃花会在哪里出现？",
  spread: "romance",
  cards: [17, 9, 36, 28, 12, 21, 24]
});
assert.match(romanceCross.positions[2].reading, /单位办公室|学校／培训机构|办事大厅|项目现场/);
assert.match(romanceCross.answer, /桃花出现地点|责任、任务|先谈正事/);
assert.doesNotMatch(romanceCross.positions[2].reading, /责任、负担、考验、义务与压力与压力/);
const romanceGarden = L.interpret({
  question: "我会在哪里遇到桃花？",
  spread: "romance",
  cards: [17, 9, 20, 28, 12, 21, 24]
});
assert.match(romanceGarden.positions[2].reading, /商场活动|展会|音乐节|社团活动|社区节庆/);
assert.notEqual(romanceCross.positions[2].reading, romanceGarden.positions[2].reading,
  "the romance location slot must produce card-specific real-world scenes");
assert.equal(L.version, "0.9.116");

// v0.9.88: every Lenormand spread position receives a readable, concrete real-life scene expansion.
for (const [spread, def] of Object.entries(L.spreadDefinitions)) {
 if (spread === "grand_tableau") continue;
 const cards = Array.from({length:def.count},(_,i)=>([24,18,20,27,31,21,25,14,33,9,12,4,16,35,36,1,22,26,28,29,30,34][i%22]));
 const report = L.interpret({question:"这件事接下来会怎么发展？",spread,cards});
 assert.equal(report.positions.length,def.count,spread+" must interpret every position");
 assert.ok(report.positions.every(p=>p.reading.length>180),spread+" every position must include a developed explanation");
 assert.ok(report.positions.every(p=>/比如|现实中|现实里|例如/.test(p.reading)),spread+" every position must contain a concrete scenario cue");
 assert.ok(report.scenario.length>180,spread+" must provide an overall readable scenario");
}
assert.equal(L.version,"0.9.116");

// v0.9.88: every spread uses card-specific real-life scenes, not the same domain boilerplate.
for (const [spread, def] of Object.entries(L.spreadDefinitions)) {
 if (spread === "grand_tableau") continue;
 const cards = Array.from({length:def.count},(_,i)=>([9,36,18,27,14,21,24,33,5][i%9]));
 const report = L.interpret({question:"这件事接下来会怎么发展？",spread,cards});
 assert.ok(report.positions.every(p=>p.reading.includes("现实场景：")),
   spread+" every position must translate the card into a real-life scene");
 assert.ok(report.positions.every(p=>p.reading.length>160),
   spread+" every position must explain the concrete situation");
 assert.ok(new Set(report.positions.map(p=>p.reading)).size>1,
   spread+" positions must not repeat the same canned explanation");
 assert.ok(report.scenario.length>def.count*100,
   spread+" overall narrative must develop the actual cards and positions");
}
const workScene = L.interpret({question:"我能找到工作吗？",spread:"work",cards:[14,18,15,7,31,21,27,25,33]});
assert.match(workScene.positions[6].reading,/书面通知|录用邮件|正式工作文件/);
const moneyScene = L.interpret({question:"这笔钱能到账吗？",spread:"money",cards:[34,27,31,23,36,27,15,6,33]});
assert.match(moneyScene.positions[5].reading,/银行流水|实际到账|付款截图/);
assert.equal(L.version,"0.9.116");

// v0.9.88: location questions must receive real-world scene answers in every layout.
for (const [spread, def] of Object.entries(L.spreadDefinitions)) {
 const cards = Array.from({length:def.count},(_,i)=>(i%36)+1);
 const report = L.interpret({question:"桃花出现的地点在哪里？",spread,cards});
 assert.equal(report.intent,"location",spread+" must preserve location intent");
 if(spread==="grand_tableau") assert.match(report.answer,/大牌阵地点判断/,spread+" must retain its independent Tableau location analysis");
 else assert.match(report.answer,/直接回答：/,spread+" must lead with a direct answer");
 assert.match(report.answer,/优先核查|重点场景包括|场景线索/,spread+" must name real-world scenes");
 assert.match(report.answer,/家中|办公室|车站|咖啡馆|学校|商场|银行|朋友|工作场所|公共空间/,spread+" must contain concrete place descriptions");
}
const cafeScene=L.interpret({question:"桃花出现的地点在哪里？",spread:"romance",cards:[4,18,20,24,27,21,31]});
assert.match(cafeScene.answer,/朋友家|熟人聚会|聚会|咖啡馆|餐厅|约会活动/);
const lostScene=L.interpret({question:"丢失的东西可能在哪里？",spread:"lost",cards:[4,23,27,20,21,18,33,6,31]});
assert.match(lostScene.answer,/家中固定收纳处|包袋夹层|文件袋|公共活动场所/);
const workLocation=L.interpret({question:"我在哪里能找到工作机会？",spread:"work",cards:[14,19,27,35,15,21,18,25,31]});
assert.match(workLocation.answer,/办公室|公司|人事部门|招聘平台|固定办公地点/);
assert.equal(L.version,"0.9.116");

// v0.9.88: every non-Tableau spread must answer the question intent at each card position.
const intentCases=[
 ["success","我能拿到工作录用吗？","针对当前问的成败"],
 ["action","他会主动联系我吗？","针对你问的会不会行动"],
 ["feelings","他对我真实的想法是什么？","针对你问的真实态度"],
 ["suitability","这份工作适合我吗？","针对你问的是否适合"],
 ["why","我为什么一直找不到工作？","针对你问的原因"],
 ["timing","我什么时候能收到录用通知？","针对你问的时间"],
 ["comparison","这两个工作机会哪个更好？","针对你问的方案比较"],
 ["reconciliation","我们还有机会复合吗？","针对你问的能否复合"],
 ["thirdparty","他有没有第三者？","针对你问的第三方问题"]
];
for (const [intent,question,marker] of intentCases) {
 for (const [spread,def] of Object.entries(L.spreadDefinitions)) {
  if(spread==="grand_tableau") continue;
  const cards=Array.from({length:def.count},(_,i)=>([9,36,18,27,14,21,24,33,5,31,7,25][i%12]));
  const report=L.interpret({question,spread,cards});
  assert.equal(report.intent,intent,spread+" must correctly identify "+intent+" intent");
  assert.ok(report.positions.every(p=>p.reading.includes(marker)),
   spread+" every card position must answer "+intent+" intent");
  assert.ok(report.positions.every(p=>p.reading.length>180),
   spread+" every card position must provide an understandable real-world explanation");
 }
}
assert.equal(L.version,"0.9.116");

// v0.9.88: natural phrasing for real-world actions should not fall back to general.
for (const question of ["他会不会主动约我见面？","她会不会来找我？","对方会不会把关系确定下来？","他是否会采取实际行动？"]) {
 const report=L.interpret({question,spread:"three",cards:[1,12,31]});
 assert.equal(report.intent,"action","action intent should recognize: "+question);
 assert.ok(report.positions.every(p=>p.reading.includes("针对你问的会不会行动")),"all positions must answer the action question");
}
assert.equal(L.version,"0.9.116");


// v0.9.89: generic pair composition must use each card's domain event,
// never leak the card's romance keyword into work/finance/exam/car readings.
for (const domain of ["work","money","exam","car","home","investment"]) {
  const heartCloud = L.pairRead(L.cards[23], L.cards[5], domain);
  const cloudHeart = L.pairRead(L.cards[5], L.cards[23], domain);
  assert.notEqual(heartCloud.meaning, cloudHeart.meaning,
    domain + " must preserve directional meaning for heart/cloud");
  assert.doesNotMatch(heartCloud.meaning, /恋爱|暧昧|桃花|伴侣|第三者/,
    domain + " must not import romantic interpretation");
  assert.doesNotMatch(cloudHeart.meaning, /恋爱|暧昧|桃花|伴侣|第三者/,
    domain + " reversed pair must not import romantic interpretation");
  assert.ok(heartCloud.meaning.includes(L.domains[domain][0]),
    domain + " pair report must name its active domain");
  assert.ok(heartCloud.meaning.length > 100,
    domain + " pair must provide a concrete domain event");
}
const workHeartCloud = L.pairRead(L.cards[23], L.cards[5], "work").meaning;
const moneyHeartCloud = L.pairRead(L.cards[23], L.cards[5], "money").meaning;
assert.notEqual(workHeartCloud, moneyHeartCloud,
  "the same pair must produce genuinely different work and money scenarios");
assert.equal(L.version, "0.9.116");


// v0.9.96: exhaustive cross-domain guard for all pair/triplet sequences.
// Structural symbols must not collapse into the generic "person" class,
// and non-love domains must not inherit romance-specific interpretations.
const auditDomains = ["work","money","exam","car","home","investment","lost","travel","timing","general"];
for (const domain of auditDomains) {
  for (const a of L.cards) {
    for (const b of L.cards) {
      const pair = L.pairRead(a,b,domain);
      assert.ok(pair.meaning.length >= 45, domain + " pair output must be substantive");
      assert.doesNotMatch(pair.meaning,/恋爱|桃花|伴侣|第三者|暧昧|表白|复合/,
        domain + " pair must not import romance language");
    }
  }
  for (let a=1;a<=36;a++) for (let b=1;b<=36;b++) for (let c=1;c<=36;c++) {
    const tri = L.tripletRead(L.cards[a-1],L.cards[b-1],L.cards[c-1],domain,0,"three");
    assert.ok(tri.reading.length >= 100, domain + " triplet output must be substantive");
    assert.doesNotMatch(tri.reading,/恋爱|桃花|伴侣|第三者|暧昧|表白|复合/,
      domain + " triplet must not import romance language");
  }
}
assert.equal(L.version,"0.9.116");


// Grand Tableau evidence-weight regression: a physical card is counted once,
// even when the house, local, mirror, knight and row/column structures all see it.
const evidenceBoard = Array.from({length:36},(_,i)=>i+1);
const evidenceBase = L.interpret({
  question:"对方会主动联系我吗？",
  spread:"grand_tableau",
  querent:"女人",
  cards:evidenceBoard
});
const evidenceAudit = evidenceBase.crossEvidence;
assert.ok(evidenceAudit.channelAudit.some(x=>x.channel==="人物行列"),
  "Grand Tableau must audit row/column evidence as its own channel");
assert.ok(Array.isArray(evidenceAudit.rowColumnEvidence));
assert.ok(Array.isArray(evidenceAudit.weightedPhysicalEvidenceLedger));
assert.equal(evidenceAudit.weightedPhysicalEvidenceLedger.length,evidenceAudit.uniquePhysicalCardCount,
  "weighted evidence must contain one entry per physical card position");
assert.equal(new Set(evidenceAudit.weightedPhysicalEvidenceLedger.map(x=>x.position)).size,
  evidenceAudit.weightedPhysicalEvidenceLedger.length,
  "a physical card must never be counted twice in the weighted ledger");
assert.equal(
  evidenceAudit.weightedPhysicalEvidenceLedger.reduce((sum,x)=>sum+x.weightedContribution,0),
  evidenceAudit.evidenceWeightScore,
  "the reported weight score must equal the sum of deduplicated physical-card contributions"
);
for (const item of evidenceAudit.weightedPhysicalEvidenceLedger) {
  assert.equal(item.cardId,evidenceBoard[item.position-1],
    "weighted evidence must follow the actual card at its physical position");
  assert.equal(item.weight,Math.max(...item.channels.map(ch=>evidenceAudit.evidenceChannelWeights[ch]||0)),
    "overlapping structures must retain only the highest evidence weight for the same physical card");
}
assert.match(evidenceBase.crossEvidenceNarrative,/同一环境与事件脉络中的相关牌/);
assert.doesNotMatch(evidenceBase.summary,/权重|去重后|最高一档|证据分配/,"internal evidence scoring must remain in audit data, not the reader-facing summary");
assert.ok(evidenceAudit.weightedPhysicalEvidenceLedger.length>0,"internal evidence audit remains available to the engine");
assert.equal(evidenceAudit.channelAudit.length,5,
  "the audit must keep house, local, mirror, knight and row/column channels distinct");

// Moving a relevant card out of a significator's row/column must recalculate
// the evidence map and the actual Grand Tableau report, not just its labels.
const evidenceMovedBoard=evidenceBoard.slice();
[evidenceMovedBoard[19],evidenceMovedBoard[20]]=[evidenceMovedBoard[20],evidenceMovedBoard[19]];
const evidenceMoved=L.interpret({
  question:"对方会主动联系我吗？",
  spread:"grand_tableau",
  querent:"女人",
  cards:evidenceMovedBoard
});
assert.notDeepEqual(
  evidenceAudit.rowColumnEvidence.map(x=>[x.position,x.cardId,x.axis]).sort(),
  evidenceMoved.crossEvidence.rowColumnEvidence.map(x=>[x.position,x.cardId,x.axis]).sort(),
  "moving a card must recalculate the row/column evidence"
);
assert.notEqual(evidenceBase.summary,evidenceMoved.summary,
  "a meaningful card-position change must alter the actual report");
assert.notEqual(evidenceAudit.evidenceWeightScore,evidenceMoved.crossEvidence.evidenceWeightScore,
  "moving a relevant card must change the deduplicated evidence weight when its evidence role changes");

// Action evidence also needs physical-position deduplication across its channels.
const actionAudit=evidenceBase.targetAnalysis.action;
assert.ok(Array.isArray(actionAudit.evidenceAudit));
assert.ok(Array.isArray(actionAudit.physicalEvidenceLedger));
assert.equal(new Set(actionAudit.physicalEvidenceLedger.map(x=>x.position)).size,
  actionAudit.physicalEvidenceLedger.length,
  "action evidence must not count one physical card through multiple channels");
for (const channel of actionAudit.evidenceAudit) {
  assert.equal(new Set(channel.uniquePositions).size,channel.uniquePositions.length,
    "each action channel must expose unique physical positions only");
}


// v0.9.97: action verdicts use weighted, deduplicated physical evidence,
// and expose the actual card positions so a changed layout changes the explanation.
const actionBaseBoard=Array.from({length:36},(_,i)=>i+1);
const actionBaseReport=L.interpret({
 question:"对方会主动联系我吗？",
 spread:"grand_tableau",
 querent:"女人",
 cards:actionBaseBoard
});
const actionBaseAudit=actionBaseReport.targetAnalysis.action;
assert.ok(Number.isFinite(actionBaseAudit.evidenceWeightScore));
assert.ok(Number.isFinite(actionBaseAudit.blockWeightScore));
assert.equal(
 actionBaseAudit.physicalEvidenceLedger.reduce((sum,x)=>sum+x.weightedContribution,0),
 actionBaseAudit.evidenceWeightScore,
 "action support score must equal its unique physical-card weights"
);
assert.equal(
 actionBaseAudit.blockEvidenceLedger.reduce((sum,x)=>sum+x.weightedContribution,0),
 actionBaseAudit.blockWeightScore,
 "action blocker score must equal its unique physical-card weights"
);
assert.equal(
 new Set(actionBaseAudit.physicalEvidenceLedger.map(x=>x.position)).size,
 actionBaseAudit.physicalEvidenceLedger.length,
 "action support ledger must not duplicate physical positions"
);
assert.equal(
 new Set(actionBaseAudit.blockEvidenceLedger.map(x=>x.position)).size,
 actionBaseAudit.blockEvidenceLedger.length,
 "action blocker ledger must not duplicate physical positions"
);
assert.ok(actionBaseAudit.text.includes("支持行动的线索包括：")&&actionBaseAudit.text.includes("需要留意的阻碍包括："),
  "action conclusion must name the supporting and blocking card evidence");
assert.doesNotMatch(actionBaseAudit.text,/净差|权重|\\d+分/,
  "internal scoring values must not appear in the reader-facing action conclusion");
assert.equal(typeof actionBaseAudit.evidenceWeightScore,"number","numeric scoring remains available in internal audit data");

// Swap two cards that alter the person's row/column evidence. The report must
// update the evidence details and weights, not merely change a generic label.
const actionMovedBoard=actionBaseBoard.slice();
[actionMovedBoard[19],actionMovedBoard[20]]=[actionMovedBoard[20],actionMovedBoard[19]];
const actionMovedReport=L.interpret({
 question:"对方会主动联系我吗？",
 spread:"grand_tableau",
 querent:"女人",
 cards:actionMovedBoard
});
assert.notEqual(actionBaseAudit.text,actionMovedReport.targetAnalysis.action.text,
 "moving a relevant card must change the actual action explanation");
assert.notEqual(actionBaseAudit.blockWeightScore,actionMovedReport.targetAnalysis.action.blockWeightScore,
 "moving a relevant card must recalculate blocker weights");
assert.notEqual(actionBaseReport.summary,actionMovedReport.summary,
 "moving a relevant card must change the overall report");
assert.equal(L.version,"0.9.116");


// v0.9.98: physical identity integrity across varied layouts and domains.
// A physical slot must always resolve to the card actually occupying that slot;
// channel overlap may corroborate it but must never create a second card count.
const identityCases = [
  ["love","对方会主动联系我吗？","女人"],
  ["work","客户会按时付款吗？",""],
  ["money","这笔钱能到账吗？",""],
  ["work","招聘方会给我录用通知吗？",""],
  ["love","他对我真实的想法是什么？","女人"],
  ["love","我们还有机会复合吗？","女人"]
];
for (const [domain,question,querent] of identityCases) {
  const board = Array.from({length:36},(_,i)=>i+1);
  for (let turn=0; turn<8; turn++) {
    const moved=board.slice();
    const a=(turn*5+3)%36, b=(turn*11+17)%36;
    [moved[a],moved[b]]=[moved[b],moved[a]];
    const report=L.interpret({question,domain,spread:"grand_tableau",querent,cards:moved});
    const ledger=report.crossEvidence.weightedPhysicalEvidenceLedger;
    assert.equal(new Set(ledger.map(x=>x.position)).size,ledger.length,
      "cross-evidence ledger must count each physical slot once");
    for (const item of ledger) {
      assert.equal(moved[item.position-1],item.cardId,
        "cross-evidence card identity must match the physical slot after permutation");
      assert.equal(item.weightedContribution,item.weight,
        "the physical card contributes only its highest channel weight");
    }
    const action=report.targetAnalysis.action;
    for (const item of [...action.physicalEvidenceLedger,...action.blockEvidenceLedger]) {
      assert.equal(moved[item.position-1],item.cardId,
        "action evidence identity must match the physical slot after permutation");
    }
    assert.equal(action.physicalEvidenceLedger.reduce((n,x)=>n+x.weightedContribution,0),action.evidenceWeightScore);
    assert.equal(action.blockEvidenceLedger.reduce((n,x)=>n+x.weightedContribution,0),action.blockWeightScore);
    assert.equal(report.crossEvidence.corroborationCount,report.crossEvidence.independentChannelPairs.length,
      "corroboration count must represent independent channel pairs, not raw channel count");
  }
}
assert.equal(L.version,"0.9.116");


// v0.9.99: role proximity must use the nearest relevant house, and action
// conclusions must identify domain-specific real-world completion criteria.
const domainActionChecks = [
  ["money","付款方会把钱打过来吗？","款项实际到账"],
  ["car","卖方会按时交车吗？","贷款审批"],
  ["work","招聘方会给我正式通知吗？","招聘流程"],
  ["investment","交易执行方会完成结算吗？","结算到账"],
  ["home","中介会推进签约吗？","现实流程与执行条件"]
];
for (const [domain,question,expected] of domainActionChecks) {
  const board=Array.from({length:36},(_,i)=>i+1);
  const report=L.interpret({question,domain,spread:"grand_tableau",cards:board,querent:"女人"});
  assert.ok(report.targetAnalysis.action.text.includes(expected),
    "action text must use the domain-specific completion criterion: "+domain);
}
assert.equal(L.version,"0.9.116");


// v0.9.111: Grand Tableau reconciliation blockers must be relationship-scoped,
// and timing must expose its key-house tempo evidence rather than a generic label.
const reconciliationBoard=Array.from({length:36},(_,i)=>i+1);
const reconciliationReport=L.interpret({
 question:"我和前任还有机会复合吗？",
 spread:"grand_tableau",
 querent:"女人",
 cards:reconciliationBoard
});
assert.equal(reconciliationReport.intentEvidenceAudit.topic,"reconciliation");
const relationshipHouseSlots=new Set([6,7,12,18,20,24,25,26,27,28,29,30,32]);
for(const blocker of reconciliationReport.intentEvidenceAudit.blockerHouses){
 assert.ok(relationshipHouseSlots.has(blocker.house),
  "reconciliation blockers must come only from relationship-relevant houses");
 assert.equal(reconciliationBoard[blocker.house-1],blocker.cardId,
  "reconciliation blocker evidence must match its physical house slot");
}
const movedUnrelatedBlocker=reconciliationBoard.slice();
[movedUnrelatedBlocker[20],movedUnrelatedBlocker[0]]=[movedUnrelatedBlocker[0],movedUnrelatedBlocker[20]];
const movedReconciliation=L.interpret({
 question:"我和前任还有机会复合吗？",
 spread:"grand_tableau",
 querent:"女人",
 cards:movedUnrelatedBlocker
});
assert.ok(movedReconciliation.intentEvidenceAudit.blockerHouses.every(x=>relationshipHouseSlots.has(x.house)),
 "moving an obstacle card into an unrelated house must not make it a relationship blocker");

const tableauTiming=L.interpret({
 question:"这件事什么时候会发生？",
 spread:"grand_tableau",
 cards:Array.from({length:36},(_,i)=>i+1)
});
assert.equal(tableauTiming.intentEvidenceAudit.topic,"timing");
assert.ok(["fast","slow","mixed"].includes(tableauTiming.intentEvidenceAudit.pace));
assert.ok(tableauTiming.intentEvidenceAudit.window.length>5);
assert.match(tableauTiming.intentConclusion,/约|时间偏|时间节奏/);
assert.ok(Array.isArray(tableauTiming.intentEvidenceAudit.keyHouses));
assert.equal(L.version,"0.9.116");


// v0.9.111: Grand Tableau third-party analysis must use all five structures,
// deduplicate physical cards, and expose the actual querent/counterpart anchors.
const tableauThirdPartyAudit=L.interpret({
 question:"对方是否有第三者？",
 spread:"grand_tableau",
 querent:"女人",
 cards:Array.from({length:36},(_,i)=>i+1)
});
const tpAudit=tableauThirdPartyAudit.intentEvidenceAudit;
assert.equal(tpAudit.topic,"thirdparty");
assert.ok(tpAudit.independentChannelCount>=0);
assert.ok(tpAudit.independentCardCount>=0);
assert.ok(Array.isArray(tpAudit.evidence));
assert.ok(Array.isArray(tpAudit.overlapEvidence));
assert.ok(tpAudit.personAnchors.some(x=>x.person==="问卜者"&&x.card==="女人"));
assert.ok(tpAudit.personAnchors.some(x=>x.person==="对方"&&x.card==="男人"));
for(const item of tpAudit.evidence){
 assert.ok([7,12,20,26,27,32].includes(item.cardId),
  "third-party evidence must be limited to the defined relationship-complexity cards");
 assert.equal(item.cardId,tableauThirdPartyAudit.cards.find(x=>x.position===item.position)?.id,
  "third-party evidence must preserve the physical card-position identity");
}
const auditedPositions=tpAudit.evidence.map(x=>x.position);
assert.equal(new Set(auditedPositions).size,auditedPositions.length,
 "one physical card position must appear only once in the third-party evidence ledger");
for(const channel of tpAudit.channels){
 assert.ok(channel.cards.every(x=>channel.physicalPositions.includes(x.position)));
}
assert.equal(L.version,"0.9.116");


// v0.9.111: social / message / privacy cards cannot independently establish
// a third person; a Snake candidate needs nearby or structurally linked
// intimacy evidence before the report can elevate the finding.
const thirdPartyBaseline=L.interpret({
 question:"对方是否有第三者？",
 spread:"grand_tableau",
 querent:"女人",
 cards:Array.from({length:36},(_,i)=>i+1)
});
assert.notEqual(thirdPartyBaseline.intentEvidenceAudit.level,"person-plus-intimacy",
 "a distant Snake and unrelated Heart/Ring/Lily must not be treated as a corroborated third-party relationship");
assert.ok([
 "person-plus-intimacy","person-candidate","ambiguous-social-or-information","no-independent-channel"
].includes(thirdPartyBaseline.intentEvidenceAudit.level));
assert.ok(Array.isArray(thirdPartyBaseline.intentEvidenceAudit.thirdPersonCandidates));
assert.ok(Array.isArray(thirdPartyBaseline.intentEvidenceAudit.intimacyEvidence));
assert.ok(Array.isArray(thirdPartyBaseline.intentEvidenceAudit.auxiliaryEvidence));
assert.match(thirdPartyBaseline.intentEvidenceAudit.rule,/不得单独升级为第三者/);
assert.match(thirdPartyBaseline.intentConclusion,/不能|不足|核实/);
assert.equal(L.version,"0.9.116");


// v0.9.116: meeting-channel descriptions must combine independent clues
// instead of letting one nearby card silently override the others.
assert.equal(L.version,"0.9.116");
const meetingAuditBoard=Array.from({length:36},(_,i)=>i+1);
const meetingAudit=L.interpret({question:"明年我会遇到什么样的对象？",spread:"grand_tableau",querent:"女人",cards:meetingAuditBoard});
assert.ok(meetingAudit.counterpartProfile);
assert.ok(typeof meetingAudit.counterpartProfile.meeting==="string");
assert.ok(!/一定通过|必然通过/.test(meetingAudit.counterpartProfile.meeting),"meeting channel remains evidence-led, not deterministic");

// v0.9.116: independent cross-channel corroboration counts distinct cards.
assert.equal(L.version,"0.9.116");
const evidenceBoard=Array.from({length:36},(_,i)=>i+1);
const evidenceReport=L.tableau(L.cards.slice().reverse(),"love",{question:"我和对方的关系会如何发展？",querent:"女人"});
assert.ok(Array.isArray(evidenceReport.crossEvidence.independentChannelPairs));
for(const pair of evidenceReport.crossEvidence.independentChannelPairs){
 assert.ok(pair.distinctPhysicalCards>=2,"corroboration requires at least two distinct physical cards");
 assert.ok(pair.positions.length>=2,"corroboration must cite independent physical positions");
}
assert.equal(evidenceReport.crossEvidence.independentChannelCount,evidenceReport.crossEvidence.independentChannels.length);
