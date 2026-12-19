const assert = require("node:assert/strict");
const REPORT = require("./liuyao-report.js");

const mainYao = [
  { position:1, relative:"父母", gan:"甲", branch:"子", element:"水", isShi:false, isYing:false },
  { position:2, relative:"兄弟", gan:"甲", branch:"寅", element:"木", isShi:true, isYing:false },
  { position:3, relative:"子孙", gan:"甲", branch:"辰", element:"土", isShi:false, isYing:false },
  { position:4, relative:"妻财", gan:"壬", branch:"午", element:"火", isShi:false, isYing:false },
  { position:5, relative:"官鬼", gan:"壬", branch:"申", element:"金", isShi:false, isYing:true },
  { position:6, relative:"兄弟", gan:"壬", branch:"戌", element:"土", isShi:false, isYing:false }
];
const input = {
  question:"这次考试能通过吗", topic:"", gender:"女",
  calendar:{
    monthJian:{name:"亥月",branch:"亥"},
    dayChen:{ganzhi:"己酉日",branch:"酉"},
    xunKong:{text:"寅卯空",branches:["寅","卯"]},
    liuShen:["青龙","朱雀","勾陈","螣蛇","白虎","玄武"].map((name,i)=>({position:i+1,name}))
  },
  data:{
    mainYao,
    changedYao:mainYao.map(x=>({...x})),
    movingLines:[4],
    fuShen:[],
    hexagram:{name:"测试主卦"},
    changedHexagram:{name:"测试变卦"},
    palace:{palace:"坎宫",type:"游魂"}
  },
  strengths:mainYao.map(y=>({
    position:y.position, seasonalStrength:"旺",
    monthElementEffect:"得生", dayElementEffect:"同五行",
    monthBranchEffect:"无直接关系", dayBranchEffect:"无直接关系",
    isVoid:false
  })),
  movingEffects:[{
    position:4, changedBranch:"未", elementEffect:"回头生",
    branchEffect:"六合", originalRelative:"妻财", changedRelative:"妻财"
  }],
  specialEffects:mainYao.map(y=>({
    position:y.position, monthBreak:false, dayClash:false,
    hiddenMovementCandidate:false, transformation:"无进退神",
    echo:"无伏吟反吟"
  }))
};

const cases = [
  ["我最近三个月有没有桃花","女","romance","single","官鬼"],
  ["我和前任能复合吗","女","romance","reconcile","官鬼"],
  ["我什么时候能结婚","女","romance","marriage","官鬼"],
  ["这次考试能通过吗","女","exam","exam","父母"],
  ["我什么时候能找到工作","女","career","job","官鬼"],
  ["我今年能升职吗","女","career","promotion","官鬼"],
  ["我12月能买车吗","女","purchase","vehicle","父母"],
  ["我什么时候能买到车","女","purchase","vehicle","父母"],
  ["我什么时候能谈恋爱","女","romance","single","官鬼"],
  ["欠款能收回来吗","女","money","receivable","妻财"],
  ["丢失的证件能找回来吗","女","lost","document","父母"],
  ["这次出差顺利吗","女","travel","journey","父母"],
  ["最近身体如何","女","health","health","官鬼"],
  ["我什么时候有孩子","女","children","children","子孙"]
];

for (const [question,gender,kind,subtype,useGod] of cases) {
  const result = REPORT.analyze({...input,question,gender});
  assert.equal(result.domainAnalysis.kind,kind,question+" category");
  assert.equal(result.domainAnalysis.subtype,subtype,question+" subtype");
  assert.equal(result.useGod,useGod,question+" use god");
  assert.ok(result.directAnswer && result.directAnswer.length>0,question+" direct answer");
  assert.ok(result.consultationNarrative.length>=4,question+" narrative");
  assert.ok(result.domainAnalysis.factors.length>0,question+" domain factors");
  assert.ok(Array.isArray(result.domainAnalysis.externalCauses)&&result.domainAnalysis.externalCauses.length>0,question+" external causes");
  assert.ok(Array.isArray(result.domainAnalysis.recommendations)&&result.domainAnalysis.recommendations.length>0,question+" practical advice");
}

const noGender = REPORT.analyze({...input,question:"我最近有桃花吗",gender:""});
assert.match(noGender.directAnswer,/先选择占问者性别/);

const multiple = REPORT.analyze({
  ...input,
  question:"考试能通过吗",
  data:{...input.data,mainYao:input.data.mainYao.map((y,i)=>i===5?{...y,relative:"父母"}:y)}
});
assert.equal(multiple.multiTarget,true);
assert.match(multiple.directAnswer,/暂不能明确断成败|证据不足/);
assert.equal(multiple.selectedCandidate,null,"multiple candidates are never silently auto-selected");
assert.ok(multiple.candidateSummary.every(x=>!Object.prototype.hasOwnProperty.call(x,"score")),"no invented score is used to pick a traditional use god");
const manualUse=REPORT.analyze({...input,question:"我最近三个月有没有桃花",gender:"女",useGodChoice:"妻财"});
assert.equal(manualUse.useGod,"妻财");
assert.match(manualUse.useGodReason,/手动指定妻财/);
const dayClashSpecial=input.specialEffects.map((x,i)=>i===0?{...x,dayClash:true,hiddenMovementCandidate:true}:x);
const dayClashReport=REPORT.analyze({...input,question:"这次考试能通过吗",specialEffects:dayClashSpecial});
assert.ok(dayClashReport.lineDetails[0].positive.includes("旺相静爻受日冲，暗动候选"),"旺相静爻日冲 is surfaced as an active candidate");

const evidenceAdviceReport=REPORT.analyze({
  ...input,
  question:"这次考试能通过吗",
  strengths:input.strengths.map((x,i)=>i===0?{...x,seasonalStrength:"囚",isVoid:true}:x)
});
assert.match(evidenceAdviceReport.domainAnalysis.recommendations[0],/这类占事真正需要核对的证据/,"Liuyao advice should prioritize actual chart evidence when a key line is weak or void");
assert.match(evidenceAdviceReport.domainAnalysis.recommendations[0],/父母.*第1爻/,"Liuyao advice should name the actual domain-relevant line instead of giving only generic advice");
assert.equal(evidenceAdviceReport.domainAnalysis.adviceEvidence.intent,"outcome");
assert.equal(evidenceAdviceReport.domainAnalysis.adviceEvidence.lines[0].role,"父母");

// Same six-line chart, different question domains/intents: advice evidence must be re-ranked.
const sameChartFriendship=REPORT.analyze({
  ...input,
  question:"她为什么突然不联系我？",
  topic:"友情",
  data:input.data,
  strengths:input.strengths.map((x,i)=>i===4?{...x,seasonalStrength:"囚",isVoid:true}:x)
});
assert.equal(sameChartFriendship.domainAnalysis.kind,"relationship");
assert.equal(sameChartFriendship.domainAnalysis.adviceEvidence.intent,"why","friendship-cause intent should be classified before recommendations are assembled");
assert.equal(sameChartFriendship.domainAnalysis.adviceEvidence.intent,"why");
assert.equal(sameChartFriendship.domainAnalysis.adviceEvidence.lines[0].role,"应爻",
  "friendship-cause advice should begin with the counterpart's 应爻, not whichever line is weakest");
assert.ok(sameChartFriendship.domainAnalysis.adviceEvidence.lines.some(line=>line.role==="兄弟"),
  "friendship advice evidence should retain the peer-relationship line even when it is static and not weak");
assert.ok(sameChartFriendship.domainAnalysis.adviceEvidence.rolePriority.includes("父母"),
  "friendship advice ranking should include communication/message evidence whenever a 父母 line is present");
assert.notEqual(sameChartFriendship.domainAnalysis.adviceEvidence.lines[0].position,
  evidenceAdviceReport.domainAnalysis.adviceEvidence.lines[0].position,
  "the same chart must surface different first evidence lines for exam outcome vs friendship cause");

const sameChartCar=REPORT.analyze({...input,question:"我这次能买到车吗？",topic:"购车"});
assert.equal(sameChartCar.domainAnalysis.kind,"purchase");
assert.equal(sameChartCar.domainAnalysis.adviceEvidence.lines[0].role,"父母",
  "vehicle purchase advice should prioritize vehicle/document evidence");
const sameChartAction=REPORT.analyze({...input,question:"她会不会主动联系我？",topic:"友情"});
assert.equal(sameChartAction.domainAnalysis.adviceEvidence.intent,"other_action");
assert.equal(sameChartAction.domainAnalysis.adviceEvidence.lines[0].role,"应爻",
  "other-person-action intent should prioritize 应爻");
assert.equal(sameChartFriendship.domainAnalysis.adviceEvidence.shiYingRelation,"受克",
  "the current fixture should identify the counterpart as controlling the querent");

const relationCases = [
  ["申","受克"],
  ["亥","得生"],
  ["巳","泄气"],
  ["丑","克制对方"]
];
for (const [yingBranch, expectedRelation] of relationCases) {
  const relationChart = input.data.mainYao.map(line =>
    line.isYing ? {...line, branch:yingBranch, element:({申:"金",亥:"水",巳:"火",丑:"土"})[yingBranch]} : line
  );
  const relationReport = REPORT.analyze({
    ...input,
    question:"这段友情目前适合继续维系吗？",
    topic:"友情",
    data:{...input.data,mainYao:relationChart,changedYao:relationChart.map(line=>({...line}))}
  });
  assert.equal(relationReport.domainAnalysis.adviceEvidence.shiYingRelation,expectedRelation,
    "shi-ying five-element relation should be calculated correctly for ying branch "+yingBranch);
}




assert.equal(REPORT.classifyDomain("我和前任能复合吗","").subtype,"reconcile");
assert.equal(REPORT.classifyDomain("我什么时候能买到车","").kind,"purchase");
assert.equal(REPORT.classifyDomain("我什么时候能谈恋爱","").subtype,"single");
assert.equal(REPORT.classifyDomain("她为什么这么久不联系我","友情").kind,"relationship","friendship questions must not fall into generic matters");
assert.equal(REPORT.inferRelative("她为什么这么久不联系我","友情","").relative,"兄弟","friendship questions should observe peer relationship and counterpart");
assert.equal(REPORT.classifyDomain("我能找回证件吗","").kind,"lost");
const petHealth=REPORT.analyze({...input,question:"我家猫最近生病了，身体情况怎么样？",gender:"女"});
assert.equal(petHealth.domainAnalysis.kind,"health","pet illness must be routed to health analysis");
assert.equal(petHealth.domainAnalysis.subtype,"pet_health");
assert.equal(petHealth.useGod,"子孙","pet health must observe the animal through 子孙");
assert.match(petHealth.useGodReason,/宠物本身的健康状态/);
const dogLost=REPORT.analyze({...input,question:"我家狗走丢了还能找回来吗？",gender:"女"});
assert.equal(dogLost.domainAnalysis.kind,"lost","dog loss must be classified as pet recovery");
assert.equal(dogLost.domainAnalysis.subtype,"pet");
assert.equal(dogLost.useGod,"子孙","lost dog must use 子孙 rather than generic lost-item use god");
const petLost=REPORT.analyze({...input,question:"走失的猫还能找回来吗？",gender:"女"});
assert.equal(petLost.domainAnalysis.kind,"lost");
assert.equal(petLost.domainAnalysis.subtype,"pet");
assert.equal(petLost.useGod,"子孙");
assert.match(petLost.useGodReason,/宠物寻回/);
assert.match(petLost.domainAnalysis.focus,/熟悉环境|活动范围/);
assert.ok(petLost.directAnswer.length>10);

for (const animal of ["乌龟","金鱼","刺猬","龙猫"]) {
  const lostAnimal=REPORT.analyze({...input,question:`我家的${animal}走丢了还能找回来吗？`,gender:"女"});
  assert.equal(lostAnimal.domainAnalysis.kind,"lost",animal+" loss must be classified as pet recovery");
  assert.equal(lostAnimal.domainAnalysis.subtype,"pet",animal+" loss must use pet-loss subtype");
  assert.equal(lostAnimal.useGod,"子孙",animal+" loss must use 子孙");
  assert.match(lostAnimal.useGodReason,/宠物寻回/);
}

assert.ok(input.question.length>0);
assert.ok(REPORT.analyze({...input,question:"这次考试能通过吗"}).readable.detail.length>20,
  "plain reading must preserve the complete multi-sentence evidence explanation rather than truncate after the first sentence");

console.log("Liuyao report tests passed:",cases.length+4);
