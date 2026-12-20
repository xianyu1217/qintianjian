const assert = require("node:assert/strict");
const L = require("./lenormand-engine.js");

const cases = {
  three: ["这件事能成功吗？","general",[1,6,27]],
  five: ["这件事适合我吗？","general",[24,21,27,1,31]],
  seven: ["这件事接下来会怎样发展？","general",[1,6,9,21,27,12,31]],
  nine: ["我的工作接下来会怎样？","work",[14,15,19,27,6,21,31,33,35]],
  relationship: ["他对我真实想法是什么？","love",[29,24,12,7,18,21,25]],
  decision: ["A和B哪个更适合我？","general",[15,31,6,17,33]],
  timing: ["这件事什么时候发生？","general",[1,27,21,12,31]],
  lost: ["丢失的钥匙在哪里？","lost",[4,21,20,23,27,18,6,33,1]],
  work: ["我这次求职能成功吗？","work",[14,15,19,27,6,21,31,33,35]],
  money: ["我这个月的财务收支如何？","money",[34,15,2,23,6,27,31,21,33]],
  exam: ["这次考试能通过吗？","exam",[26,16,31,11,6,12,27,33,31]],
  car: ["我这个月能买到车吗？","car",[15,34,3,6,14,19,27,21,31]],
  travel: ["这次出行能顺利吗？","travel",[3,17,18,19,21,27,31]],
  grand_tableau: ["对方是否有第三者？","love",Array.from({length:36},(_,i)=>i+1)],
  feelings: ["他对我真实想法是什么？","love",[29,24,12,7,18]],
  contact: ["他近期会主动联系我吗？","love",[29,24,21,1,27]],
  reconciliation: ["我和前任还有机会复合吗？","love",[29,24,7,18,21,25,31]],
  romance: ["近期会遇到桃花并发展恋爱吗？","love",[29,9,20,15,12,21,25]],
  thirdparty: ["对方是否有第三者？","love",[29,24,7,12,26,22,19,21,31]],
  housing: ["我近期买房能落实吗？","home",[4,15,17,19,7,25,21,27,31]],
  investment: ["这笔投资能赚钱吗？","investment",[15,16,26,31,7,34,21,33,31]],
  petlost: ["走失的猫还能找回来吗？","petlost",[5,4,20,7,18,3,27,21,33]]
};

assert.equal(L.version,"0.9.112");
assert.equal(Object.keys(cases).length,Object.keys(L.spreadDefinitions).length,
  "acceptance cases must cover every registered spread");

const reports = {};
for (const [spread,[question,domain,cards]] of Object.entries(cases)) {
  const def=L.spreadDefinitions[spread];
  assert.ok(def, spread+" must be registered");
  assert.equal(cards.length,def.count,spread+" must receive its exact card count");
  const report=L.interpret({spread,question,domain,cards,querent:"女人"});
  reports[spread]=report;
  assert.equal(report.spread,spread);
  assert.equal(report.positions.length,def.count,spread+" must render every position");
  assert.ok(report.positions.every((p,i)=>p.position===i+1&&p.label&&p.reading&&p.reading.length>10),
    spread+" must give every position its own responsibility and reading");
  assert.ok(report.answer&&report.answer.length>60,spread+" must give a substantive answer");
  assert.ok(report.scenario&&report.scenario.length>100,spread+" must provide a spread-level scenario");
  assert.ok(report.positions.every(p=>!/(塔罗|正位|逆位)/.test(p.reading)),
    spread+" must retain Lenormand logic rather than Tarot orientation language");
  if(spread==="grand_tableau"){
    assert.equal(report.cards.length,36);
    assert.equal(report.houses.length,36);
    assert.ok(report.intentConclusion);
    assert.ok(report.answer.startsWith(report.intentConclusion),
      "Grand Tableau answer must answer the asked intent before the general tableau summary");
  }
  if(["three","five","seven"].includes(spread)){
    assert.ok(report.pairReadings.some(x=>x.sequence),
      spread+" should use ordered three-card sequences where applicable");
  }else{
    assert.ok(!report.pairReadings.some(x=>x.sequence),
      spread+" must not inherit the line-spread event-chain method");
  }
}

// Same five cards, four intents: all four must answer different questions.
const sameCards=[24,21,27,1,31];
const intentCases=[
  ["这件事能成功吗？","success"],
  ["这件事适合我吗？","suitability"],
  ["对方会主动采取行动吗？","action"],
  ["这件事什么时候会发生？","timing"]
].map(([question,intent])=>L.interpret({question,spread:"five",cards:sameCards}));
assert.deepEqual(intentCases.map(x=>x.intent),["success","suitability","action","timing"]);
assert.equal(new Set(intentCases.map(x=>x.answer)).size,4);
assert.equal(new Set(intentCases.map(x=>x.scenario)).size,4);

// A/B option comparison must keep each option's condition and outcome separate.
assert.match(reports.decision.answer,/A方案/);
assert.match(reports.decision.answer,/B方案/);
assert.match(reports.decision.answer,/B方案/);
// Reversing the two option pairs must reverse the comparative preference, not keep favoring slot A.
const decisionA=L.interpret({question:"A和B哪个更适合我？",spread:"decision",cards:[31,33,36,8,15]});
const decisionB=L.interpret({question:"A和B哪个更适合我？",spread:"decision",cards:[36,8,31,33,15]});
assert.equal(decisionA.spreadAnalysis.crossPosition.decisionOptions.preferred,"A");
assert.equal(decisionB.spreadAnalysis.crossPosition.decisionOptions.preferred,"B");
assert.match(decisionA.answer,/A方案/);
assert.match(decisionB.answer,/B方案/);


// Grand Tableau intent must not be buried under a generic love/work summary.
const gt=L.interpret({question:"对方是否有第三者？",spread:"grand_tableau",domain:"love",querent:"女人",cards:cases.grand_tableau[2]});
assert.match(gt.answer,/第三者|第三方|第三人|关系/);
assert.equal(gt.intentEvidenceAudit.topic,"thirdparty");

// Romance wording must be recognized as an outcome question, not left as generic.
const romanceQuestion="近期会遇到桃花并发展恋爱吗？";
assert.equal(L.questionIntent(romanceQuestion,"romance"),"success");
assert.equal(L.questionIntent(romanceQuestion,"five"),"general");
const romanceReport=L.interpret({spread:"romance",question:romanceQuestion,domain:"love",cards:[29,9,20,28,12,21,25],querent:"女人"});
assert.equal(romanceReport.intent,"success");
const romanceAction=L.interpret({spread:"romance",question:"桃花会主动联系我吗？",domain:"love",cards:[29,9,20,28,12,21,25],querent:"女人"});
assert.equal(romanceAction.intent,"action","explicit action intent must outrank the romance spread default");
assert.match(romanceAction.consultation.advice,/判断对方行动时|主动发起联系/,"romance spread advice must follow the action question, not generic romance advice");
const romanceFeelings=L.interpret({spread:"romance",question:"桃花对象对我是什么感觉？",domain:"love",cards:[24,12,18,6,25,21,31],querent:"女人"});
assert.equal(romanceFeelings.intent,"feelings","specific feelings intent must outrank romance spread fallback");
const romanceSuitability=L.interpret({spread:"romance",question:"这段桃花关系适合我吗？",domain:"love",cards:[24,12,18,6,25,21,31],querent:"女人"});
assert.equal(romanceSuitability.intent,"suitability","suitability intent must outrank romance spread fallback");


assert.match(romanceReport.answer,/遇到人|桃花|恋爱/);
assert.equal(romanceReport.positions[0].personRole.role,"querent");
assert.equal(romanceReport.positions[3].personRole.role,"future_love_object");
assert.match(romanceReport.answer,/问卜者本人/);
assert.doesNotMatch(romanceReport.answer,/女性当事人或女性相关人物成为焦点/);

// A questioner's own Person card must not be described as an unidentified woman/man.
const feelingsReport=L.interpret({spread:"feelings",question:"他对我真实想法是什么？",domain:"love",cards:[29,24,12,7,18],querent:"女人"});
assert.equal(feelingsReport.positions[0].personRole.role,"querent");
assert.match(feelingsReport.answer,/问卜者作为其关注对象|你本人/);
assert.doesNotMatch(feelingsReport.answer,/女性当事人或女性相关人物成为焦点/);

// Moving key cards between positions must change position-aware judgement.
for(const spread of ["three","five","seven","nine","decision","reconciliation","contact","work","car","investment"]){
  const [question,domain,cards]=cases[spread];
  const swapped=cards.slice();
  [swapped[0],swapped[swapped.length-1]]=[swapped[swapped.length-1],swapped[0]];
  const a=L.interpret({spread,question,domain,cards,querent:"女人"});
  const b=L.interpret({spread,question,domain,cards:swapped,querent:"女人"});
  assert.notDeepEqual(a.spreadAnalysis.positionEvidence,b.spreadAnalysis.positionEvidence,
    spread+" must respond to position swaps rather than merely reuse card keywords");
}

console.log(JSON.stringify({status:"PASS",version:L.version,spreads:Object.keys(cases).length,intentVariants:4,positionSwapSpreads:10}));
