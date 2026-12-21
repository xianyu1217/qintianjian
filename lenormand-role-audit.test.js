const assert = require("node:assert/strict");
const L = require("./lenormand-engine.js");

assert.equal(L.version, "0.9.139");

const cases = {
  three: ["general", [1,6,27], ["neutral","trigger","outcome"], [0,1]],
  five: ["general", [24,21,27,1,31], ["neutral","support","risk","support","outcome"], [0,2]],
  seven: ["general", [1,6,9,21,27,12,31], ["neutral","neutral","trigger","neutral","risk","movement","outcome"], [0,1,4]],
  nine: ["general", [1,6,9,21,27,12,31,33,35], ["neutral","neutral","neutral","neutral","neutral","trigger","support","support","outcome"], [0,3,4]],
  relationship: ["love", [29,24,12,7,18,21,25], ["neutral","neutral","neutral","action","neutral","risk","outcome"], [1,4,5]],
  decision: ["general", [15,31,6,17,33], ["neutral","optionTrend","neutral","optionTrend","neutral"], []],
  timing: ["general", [1,27,21,12,31], ["neutral","trigger","risk","trigger","outcome"], [2]],
  lost: ["lost", [4,21,20,23,27,18,6,33,1], ["neutral","neutral","location","location","movement","person","location","risk","outcome"], [0,4,7]],
  work: ["work", [14,15,19,27,6,21,31,33,35], ["neutral","opportunity","motivation","risk","support","risk","action","contract","outcome"], [0,5]],
  money: ["money", [34,15,2,23,6,27,31,21,33], ["neutral","support","opportunity","expense","risk","collection","support","risk","outcome"], [0,4,5]],
  exam: ["exam", [26,16,31,11,6,12,27,33,31], ["neutral","support","support","risk","risk","action","support","support","outcome"], [0,3,4]],
  car: ["car", [15,34,3,6,14,19,27,21,31], ["neutral","support","opportunity","risk","person","contract","negotiation","trigger","outcome"], [0,3,5]],
  travel: ["travel", [3,17,18,19,21,27,31], ["neutral","risk","person","contract","risk","movement","outcome"], [1,4]],
  grand_tableau: ["love", Array.from({length:36},(_,i)=>i+1), [], []],
  feelings: ["love", [29,24,12,7,18], ["neutral","neutral","motivation","risk","action"], [2,3]],
  contact: ["love", [29,24,21,1,27], ["neutral","motivation","risk","trigger","outcome"], [2]],
  reconciliation: ["love", [29,24,7,18,21,25,31], ["neutral","neutral","neutral","risk","support","risk","outcome"], [3,5]],
  romance: ["love", [29,9,20,28,12,21,25], ["neutral","opportunity","location","person","trigger","risk","outcome"], [0,5]],
  thirdparty: ["love", [29,24,7,12,26,22,19,21,31], ["neutral","neutral","evidence","neutral","risk","risk","evidence","risk","outcome"], [4,5]],
  housing: ["home", [4,15,17,19,7,25,21,27,31], ["neutral","support","opportunity","risk","person","contract","risk","trigger","outcome"], [0,6]],
  investment: ["investment", [15,16,26,31,7,34,21,33,31], ["neutral","neutral","neutral","support","risk","risk","evidence","risk","outcome"], [4,5,7]],
  petlost: ["petlost", [5,4,20,7,18,3,27,21,33], ["neutral","neutral","location","location","person","movement","location","risk","outcome"], [2,7]]
};

assert.equal(Object.keys(cases).length, 22);
assert.deepEqual(Object.keys(cases).sort(), Object.keys(L.spreadDefinitions).sort());

const reports = {};
for (const [spread,[domain,cards,roles,causePositions]] of Object.entries(cases)) {
  const question = "这件事为什么一直没有进展？";
  const report = L.interpret({spread,question,domain,cards,querent:"女人"});
  reports[spread] = report;
  if (spread === "grand_tableau") continue;
  assert.deepEqual(report.positions.map(x=>x.role), roles, spread+" role map must match each position's declared duty");
  assert.deepEqual(report.spreadAnalysis.positionEvidence.map(x=>x.role), roles, spread+" scoring evidence must use the same role map");
  assert.deepEqual(report.spreadAnalysis.causeEvidence.map(x=>x.positionNumber), causePositions.map(x=>x+1),
    spread+" cause evidence must cite only its dedicated cause positions");
  const outcomeCount = roles.filter(x=>x==="outcome").length;
  assert.equal(report.spreadAnalysis.outcomeAssessment.hasDedicatedOutcomePosition, outcomeCount===1,
    spread+" must not invent a unique outcome slot");
  if (spread==="decision") {
    assert.deepEqual(roles.filter(x=>x==="optionTrend").length,2);
    assert.equal(report.spreadAnalysis.outcomeAssessment.outcomeCard,"无独立结果位");
  }
  assert.ok(report.answer.startsWith("直接回答："),spread+" answer must answer the question first");
  assert.ok(report.consultation.advice.length>40,spread+" advice must be substantive");
  // Every labelled card citation in the advice must resolve to that exact position.
  const citation=/「([^」]+)」的([^（；。]+)（/g;
  for (const match of report.consultation.advice.matchAll(citation)) {
    const [_,label,card] = match;
    const position = report.positions.find(x=>x.label===label);
    assert.ok(position,spread+" advice cites an unknown position label: "+label);
    assert.equal(position.card,card,spread+" advice cites a card that is not in its named position");
  }
}

// A dedicated action position is the only source of an actual-action claim.
// Contract, collection, negotiation and trigger positions remain prerequisites or corroboration.
const actionDomains = {
  three:"general",five:"general",seven:"general",nine:"general",relationship:"love",
  decision:"general",timing:"general",lost:"lost",work:"work",money:"money",exam:"exam",
  car:"car",travel:"travel",feelings:"love",contact:"love",reconciliation:"love",
  romance:"love",thirdparty:"love",housing:"home",investment:"investment",petlost:"petlost"
};
for (const [spread,domain] of Object.entries(actionDomains)) {
  const report=L.interpret({spread,domain,question:"这件事会不会推进？",cards:cases[spread][1],querent:"女人"});
  const expected=cases[spread][2].includes("action");
  if (spread==="contact") {
    assert.equal(report.spreadAnalysis.intentEvidence.hasDedicatedActionPosition,false);
    assert.equal(report.spreadAnalysis.intentEvidence.actionPositions.length,0);
  } else {
    assert.equal(report.spreadAnalysis.intentEvidence.hasDedicatedActionPosition,expected,
      spread+" must not mistake a trigger or contract slot for an action slot");
    assert.equal(report.spreadAnalysis.intentEvidence.actionPositions.length,expected?1:0);
  }
  if (!expected && spread!=="contact") {
    assert.match(report.spreadAnalysis.verdict,/没有单独设置实际行动位/,
      spread+" must explicitly disclose the absence of an action position");
  }
}

// A/B trend positions are not a single overall result; decision advice must preserve the two sides.
assert.match(reports.decision.answer,/A方案/);
assert.match(reports.decision.answer,/B方案/);
assert.doesNotMatch(reports.decision.answer,/唯一结果位已显示成功/);

// Domain-specific card interpretation must change with the actual topic.
const sameCards=[7,12,18];
const domainReports=["love","friendship","work","money","exam","car","lost"].map(domain=>
  L.interpret({spread:"three",domain,question:"这件事为什么一直没有进展？",cards:sameCards})
);
assert.equal(new Set(domainReports.map(x=>x.domain)).size,7);
assert.ok(new Set(domainReports.map(x=>x.positions[0].reading)).size>=5,
  "the same drawn cards must be translated through the selected domain, not one shared romance template");
const snake=L.cards.find(x=>x.id===7);
const loveImpact=L.cardImpact(snake,"love"),friendImpact=L.cardImpact(snake,"friendship"),workImpact=L.cardImpact(snake,"work");
assert.notEqual(loveImpact.note,friendImpact.note);
assert.notEqual(friendImpact.note,workImpact.note);

// A specialist spread must refuse to apply its position logic to a different domain.
const wrongDomain=L.interpret({spread:"romance",domain:"exam",question:"我这次考试能通过吗？",cards:cases.romance[1]});
assert.match(wrongDomain.consultation.direct,/牌位专门对应感情事项/);
assert.match(wrongDomain.consultation.advice,/选择与问题领域一致/);

// Grand Tableau: all 36 houses, all rows and columns, and the person-card cross-checks.
const gtCards=Array.from({length:36},(_,i)=>i+1);
const gt=L.interpret({spread:"grand_tableau",domain:"love",question:"我和他这段关系会怎样发展？",querent:"女人",cards:gtCards});
assert.equal(gt.houses.length,36);
assert.equal(gt.houseOfCard.length,36);
assert.ok(gt.houses.every((h,i)=>h.house===i+1&&h.occupantId===gtCards[i]&&h.match));
assert.ok(gt.houseOfCard.every((x,i)=>x.position===i+1&&x.fallsInHouse===i+1));
assert.equal(gt.rows.length,4);
assert.ok(gt.rows.every((r,i)=>r.row===i+1&&r.cards.length===9));
assert.equal(gt.columns.length,9);
assert.ok(gt.columns.every((c,i)=>c.column===i+1&&c.cards.length===4));
assert.equal(gt.houseNeighborhood.length,36,"each house must expose its own neighborhood");
const shuffledCards=gtCards.slice().reverse();
const shuffledGT=L.interpret({spread:"grand_tableau",domain:"love",question:"我和他这段关系会怎样发展？",querent:"女人",cards:shuffledCards});
assert.ok(shuffledGT.houses.every((h,i)=>h.house===i+1&&h.occupantId===shuffledCards[i]),
  "house occupancy must follow the card actually placed in that house, not the card's own number");
assert.ok(shuffledGT.houseOfCard.every((x,i)=>x.position===i+1&&x.fallsInHouse===i+1&&x.cardHomeHouse===x.cardId),
  "every shuffled card must be mapped to the house it actually occupies while retaining its own home-house identity separately");
assert.deepEqual(shuffledGT.rows[0].cards,shuffledCards.slice(0,9).map(id=>L.cards.find(c=>c.id===id).name));
assert.deepEqual(shuffledGT.columns[0].cards,[shuffledCards[0],shuffledCards[9],shuffledCards[18],shuffledCards[27]].map(id=>L.cards.find(c=>c.id===id).name));

assert.deepEqual(gt.personIdentities.map(x=>x.role).sort(),["love_object","querent"]);
for (const person of gt.personIdentities) {
  const {row,column}=person.gridPosition;
  const expectedMirror=[
    {axis:"横向",position:(row-1)*9+(10-column)},
    {axis:"纵向",position:(4-row)*9+column},
    {axis:"对角",position:(4-row)*9+(10-column)}
  ].filter(x=>x.position!==person.gridPosition.index);
  assert.deepEqual(person.positionEvidence.mirror.map(x=>({axis:x.axis,position:x.position})),expectedMirror,
    person.label+" mirror coordinates must reflect its current grid position");
  assert.ok(person.positionEvidence.knight.every(x=>{
    const rr=Math.floor((x.position-1)/9)+1,cc=(x.position-1)%9+1;
    return Math.abs(rr-row)*Math.abs(cc-column)===2;
  }),person.label+" knight positions must be true L-shaped offsets");
  assert.equal(person.positionEvidence.house.number,person.gridPosition.index);
}
const moved=gtCards.slice();
[moved[28],moved[4]]=[moved[4],moved[28]];
const movedReport=L.interpret({spread:"grand_tableau",domain:"love",question:"我和他这段关系会怎样发展？",querent:"女人",cards:moved});
const movedQuerent=movedReport.personIdentities.find(x=>x.role==="querent");
assert.equal(movedQuerent.gridPosition.index,5);
assert.equal(movedQuerent.positionEvidence.house.number,5);
const gtSuccess=L.interpret({spread:"grand_tableau",domain:"love",question:"我和他能不能最终在一起？",querent:"女人",cards:moved});
assert.equal(gtSuccess.tableauOutcomeAssessment.isApplicable,true,
  "the regression case must actually enter the Grand Tableau success-verdict branch");
assert.equal(gtSuccess.intentEvidenceAudit.topic,"success",
  "the success-intent audit must be generated by the success branch");
const gtFeelings=L.interpret({spread:"grand_tableau",domain:"love",question:"他对我到底是什么感受？",querent:"女人",cards:moved});
assert.equal(gtFeelings.intentEvidenceAudit.topic,"feelings",
  "the Grand Tableau feelings case must enter the feelings-intent branch");
assert.ok(["corroborated","limited","weak","unanchored"].includes(gtFeelings.intentEvidenceAudit.level));
assert.equal(new Set(gtFeelings.intentEvidenceAudit.evidence.map(x=>x.position)).size,
  gtFeelings.intentEvidenceAudit.evidence.length,
  "feelings evidence must count each physical card position once");
assert.ok(gtFeelings.intentEvidenceAudit.rule.includes("同一实体牌位只计一次"));
const gtThirdParty=L.interpret({spread:"grand_tableau",domain:"love",question:"她是不是还有别人？",querent:"女人",cards:moved});
assert.equal(gtThirdParty.intentEvidenceAudit.topic,"thirdparty",
  "natural-language questions asking whether another person exists must enter the third-party branch");
assert.ok(["person-plus-intimacy","person-candidate","ambiguous-social-or-information","no-independent-channel"].includes(gtThirdParty.intentEvidenceAudit.level));
assert.equal(new Set(gtThirdParty.intentEvidenceAudit.evidence.map(x=>x.position)).size,
  gtThirdParty.intentEvidenceAudit.evidence.length,
  "third-party evidence must count each physical card position once");
assert.ok(gtSuccess.tableauOutcomeAssessment.structuralEvidenceAudit,
  "success verdict must expose the structural person-axis evidence audit");
const structuralLedger=gtSuccess.tableauOutcomeAssessment.structuralEvidenceAudit.ledger;
assert.equal(new Set(structuralLedger.map(x=>x.position)).size,structuralLedger.length,
  "mirror/knight/around/row-column corroboration must be deduplicated by physical position");
assert.equal(gtSuccess.tableauOutcomeAssessment.structuralEvidenceAudit.uniquePhysicalPositions,structuralLedger.length);
assert.ok(gtSuccess.tableauOutcomeAssessment.structuralEvidenceAudit.rule.includes("不能单独推翻主结果宫位"),
  "structural evidence must remain corroborative and must not override the primary outcome house");
assert.ok(gtSuccess.intentEvidenceAudit.structuralEvidenceAudit,
  "the success intent audit must expose the exact structural evidence used by the verdict");
assert.ok(gtSuccess.tableauOutcomeAssessment.verdictLevel!=="supported"||
  gtSuccess.tableauOutcomeAssessment.structuralEvidenceAudit.supportPositions.length>=1,
  "a fully supported success verdict must have at least one distinct positive structural corroboration");
assert.ok(gtSuccess.tableauOutcomeAssessment.verdictLevel!=="blocked"||
  gtSuccess.tableauOutcomeAssessment.outcomeValue<0||gtSuccess.tableauOutcomeAssessment.outcomeRiskEvidence.length>=2,
  "structural evidence alone must not overturn the primary outcome into a blocked verdict");

assert.equal(new Set(movedReport.crossEvidence.physicalEvidenceLedger.map(x=>x.position)).size,
  movedReport.crossEvidence.physicalEvidenceLedger.length,
  "Grand Tableau cross evidence must count each physical card position once");
const movedAction=L.interpret({spread:"grand_tableau",domain:"love",question:"他会主动联系我吗？",querent:"女人",cards:moved});
assert.equal(new Set(movedAction.targetAnalysis.action.physicalEvidenceLedger.map(x=>x.position)).size,
  movedAction.targetAnalysis.action.physicalEvidenceLedger.length,
  "action conclusion must count each physical card position once across around/mirror/knight/house/row-column channels");
const actionRowPositions=movedAction.crossEvidence.rowColumnEvidence.filter(x=>x.person===movedAction.relatedPersonLabel&&[1,2,9,12,17,27,31,33].includes(x.cardId)).map(x=>x.position);
assert.ok(actionRowPositions.every(position=>movedAction.targetAnalysis.action.physicalEvidenceLedger.some(x=>x.position===position)),
  "person row/column evidence must flow into the action evidence ledger, not remain display-only");
assert.equal(movedReport.crossEvidence.weightedPhysicalEvidenceLedger.reduce((sum,x)=>sum+x.weightedContribution,0),
  movedReport.crossEvidence.evidenceWeightScore,
  "weighted evidence score must be calculated from the deduplicated physical-card ledger");
assert.ok(movedQuerent.positionEvidence.mirror.every(x=>x.position!==5),
  "a person card on the center column must not mirror to itself");
assert.ok(movedReport.crossEvidence.personAxes.find(x=>x.person==="问卜者").mirror.details.every(x=>x.position!==5),
  "cross-evidence mirror details must not treat the person card as its own corroborating card");
assert.equal(movedReport.personIdentities.find(x=>x.role==="querent").mirror.horizontal,null,
  "the public mirror helper must not return the person card itself on the center column");
assert.notDeepEqual(movedQuerent.positionEvidence.mirror,gt.personIdentities.find(x=>x.role==="querent").positionEvidence.mirror,
  "moving the woman/man card must recalculate mirror evidence from the new location");

// Person identity comes from the question role, not the gender symbol alone.
assert.equal(L.classifyPersonRole(L.cards.find(x=>x.id===28),{question:"我的朋友为什么不回复我？",domain:"friendship",spread:"grand_tableau"}).role,"friend");
assert.equal(L.classifyPersonRole(L.cards.find(x=>x.id===28),{question:"这件事为什么没有进展？",domain:"general",spread:"grand_tableau"}).role,"unknown");
assert.equal(L.classifyPersonRole(L.cards.find(x=>x.id===28),{question:"招聘方会录用我吗？",domain:"work",spread:"grand_tableau"}).role,"work_handler");

console.log(JSON.stringify({status:"PASS",version:L.version,spreadCount:22,grandTableauHouses:36,domainVariants:7}));
