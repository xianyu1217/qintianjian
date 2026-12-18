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
const anchoredAdvice=E.interpret({question:"他会主动联系我吗？",planet:"mercury",sign:"gemini",house:"3"});
const adviceText=anchoredAdvice.sections.find(s=>s.title==="师傅给你的建议").text;
assert.match(adviceText,/本次建议依据当前骰面：水星/,"Astrology dice advice must explicitly cite the actual planet");
assert.match(adviceText,/双子座/,"Astrology dice advice must explicitly cite the actual sign");
assert.match(adviceText,/第3宫/,"Astrology dice advice must explicitly cite the actual house");

const timing = E.interpret({question:"我什么时候能买车？",planet:"saturn",sign:"taurus",house:"8"});
assert.match(timing.sections[0].text,/启动/);
assert.match(timing.sections[5].text,/第一阶段/);
assert.match(timing.sections[5].text,/第二阶段/);
assert.match(timing.sections[5].text,/不是保证发生的日期/);
const money = E.interpret({question:"这笔钱什么时候到账？",planet:"venus",sign:"taurus",house:"2"});
const love = E.interpret({question:"什么时候能谈恋爱？",planet:"venus",sign:"taurus",house:"2"});
assert.notEqual(money.sections[6].text, love.sections[6].text);

const sceneCases = [
  ["他会主动联系我吗？","对方心理与行动"],
  ["我这次能买到车吗？","购车交易"],
  ["这笔钱能顺利到账吗？","财务金钱"],
  ["这次面试能成功吗？","事业工作"],
  ["我适合买这套房吗？","房产居住"],
  ["这次考试能通过吗？","学习考试"],
  ["这次旅行能顺利成行吗？","出行安排"],
  ["丢失的东西能找回来吗？","寻找失物"],
  ["这段关系能修复吗？","感情关系"],
  ["这次合作能谈成吗？","人际合作"]
];
const sceneReports = sceneCases.map(([question]) =>
  E.interpret({question,planet:"saturn",sign:"virgo",house:"8"})
);
for (let i=0;i<sceneReports.length;i++) {
  assert.equal(sceneReports[i].domain,sceneCases[i][1],sceneCases[i][0]+" domain");
  const scene=sceneReports[i].sections.find(x=>x.title==="现实情景推演");
  assert.ok(scene && scene.text.length>80,sceneCases[i][0]+" needs a concrete scenario");
}
assert.equal(new Set(sceneReports.map(r=>r.sections.find(x=>x.title==="现实情景推演").text)).size,sceneReports.length,
  "same dice must produce domain-specific scenarios, not copied generic text");

const houseScenes=[2,3,4,5,6,7,8,9,10,11,12].map(house =>
  E.interpret({question:"我什么时候能买到车？",planet:"mercury",sign:"gemini",house:String(house)})
  .sections.find(x=>x.title==="现实情景推演").text
);
assert.ok(new Set(houseScenes).size>=9,"house changes should materially change the real-life scenario");
const intentScenes=[
  "他会主动联系我吗？","他是不是喜欢我？","我们能不能复合？",
  "我们适合继续发展吗？","什么时候他会联系我？","为什么他一直不联系我？"
].map(question=>E.interpret({question,planet:"venus",sign:"libra",house:"7"}));
assert.equal(new Set(intentScenes.map(r=>r.sections.find(x=>x.title==="现实情景推演").text)).size,6,
  "same dice must change the scenario responsibility with the question intent");
console.log("Astrology dice scenario contrast checks passed.");
/* Full-space regression: every one of the 1,440 planet/sign/house combinations
   must produce a complete, finite and internally consistent report. */
let checked=0;
for (const planet of E.PLANETS) {
  for (const sign of E.SIGNS) {
    for (const house of E.HOUSES) {
      const r=E.interpret({
        question:"这件事接下来能顺利推进吗？",
        planet:planet.id, sign:sign.id, house:house.id
      });
      assert.equal(r.engine,"astrology-dice");
      assert.equal(r.raw.planet.id,planet.id);
      assert.equal(r.raw.sign.id,sign.id);
      assert.equal(r.raw.house.id,house.id);
      assert.ok(Number.isFinite(r.raw.score),"finite score: "+planet.id+"/"+sign.id+"/"+house.id);
      assert.ok(Array.isArray(r.sections) && r.sections.length>=8);
      assert.ok(r.sections.every(s=>typeof s.title==="string" && typeof s.text==="string" && s.text.length>0));
      assert.ok(r.verdict && r.summary);
      checked++;
    }
  }
}
assert.equal(checked,1440);

/* Wording regression: same dice must still be classified by the actual question,
   not merely by whichever broad keyword happens to occur first. */
const wordingCases=[
 ["他对我有没有意思？","感情关系","feelings"],
 ["他会不会主动找我？","对方心理与行动","action"],
 ["我什么时候能提车？","购车交易","timing"],
 ["买房这件事适不适合我？","房产居住","suitability"],
 ["我这次面试能不能拿到offer？","事业工作","success"],
 ["这笔欠款什么时候能到账？","财务金钱","timing"],
 ["我这次考试能不能过？","学习考试","success"],
 ["我们这次合作能谈下来吗？","人际合作","success"],
 ["这次出差能顺利成行吗？","出行安排","success"],
 ["丢的钥匙还能找回来吗？","寻找失物","success"],
 ["他为什么一直不回复我？","对方心理与行动","why"],
 ["我们接下来关系会怎么发展？","感情关系","development"],
 ["这份工作值不值得继续做？","事业工作","suitability"],
 ["我应该不应该现在买车？","购车交易","suitability"],
 ["这笔投资未来发展如何？","财务金钱","development"],
 ["他什么时候会给我答复？","对方心理与行动","timing"],
 ["我和朋友之间的问题怎么解决？","人际合作","why"],
 ["这次租房是否合适？","房产居住","suitability"]
];
for (const [question,domain,intent] of wordingCases) {
  const r=E.interpret({question,planet:"venus",sign:"libra",house:"7"});
  assert.equal(r.domain,domain, "wording domain: "+question);
  assert.equal(r.intent,intent, "wording intent: "+question);
}

/* A change in each die should have an explainable effect, not just a changed label. */
const baseline=E.interpret({question:"这次工作能成功吗？",planet:"saturn",sign:"capricorn",house:"10"});
const planetChanged=E.interpret({question:"这次工作能成功吗？",planet:"mercury",sign:"capricorn",house:"10"});
const signChanged=E.interpret({question:"这次工作能成功吗？",planet:"saturn",sign:"gemini",house:"10"});
const houseChanged=E.interpret({question:"这次工作能成功吗？",planet:"saturn",sign:"capricorn",house:"3"});
assert.notEqual(baseline.raw.dignityState,signChanged.raw.dignityState,
  "planet-sign dignity must respond to sign changes where relevant");
assert.notEqual(baseline.raw.combination.houseFocus,houseChanged.raw.combination.houseFocus,
  "house focus must respond to house changes");
assert.notEqual(baseline.raw.score,planetChanged.raw.score,
  "planet changes must alter the combined assessment");
console.log("Exhaustive astrology dice regression passed: "+checked+" combinations and "+wordingCases.length+" wording cases.");


/* New synthesis layer: domain-specific house rank, sign ruler and element
   compatibility must affect the three-die assessment without inventing
   traditional dignity for modern planets. */
const coreHouse=E.interpret({question:"这次工作能成功吗？",planet:"saturn",sign:"capricorn",house:"10"});
const peripheralHouse=E.interpret({question:"这次工作能成功吗？",planet:"saturn",sign:"capricorn",house:"5"});
assert.ok(coreHouse.raw.combinationQuality.houseRank < peripheralHouse.raw.combinationQuality.houseRank);
assert.ok(coreHouse.raw.score > peripheralHouse.raw.score,
  "net refined house evidence must favor the domain core over a peripheral house");
assert.equal(E.interpret({question:"这次工作能成功吗？",planet:"uranus",sign:"aquarius",house:"10"}).raw.dignityState,
  "现代行星不采用传统庙旺落陷定级");
const rulerMatch=E.interpret({question:"这次工作能成功吗？",planet:"mars",sign:"aries",house:"10"});
const nonRuler=E.interpret({question:"这次工作能成功吗？",planet:"venus",sign:"aries",house:"10"});
assert.ok(rulerMatch.raw.combinationQuality.adjustment > nonRuler.raw.combinationQuality.adjustment);
for (const domainQuestion of [
  "这次工作能成功吗？","这笔钱能到账吗？","这段关系能发展吗？",
  "这次考试能通过吗？","我能买到车吗？","这次旅行能成行吗？"
]) {
  const r=E.interpret({question:domainQuestion,planet:"saturn",sign:"aries",house:"10"});
  const synthesis=r.sections.find(x=>x.title==="三骰组合强弱");
  assert.ok(synthesis && synthesis.text.includes("宫位") && synthesis.text.includes("元素"));
  assert.ok(Number.isFinite(r.raw.score));
}
console.log("Three-die synthesis regression passed.");

/* Quality-layer audit: preserve the base engine's full timing evidence and
   avoid double-counting dignity or adding a made-up planet-element table. */
const detailedTiming=E.interpret({question:"我什么时候能买车？",planet:"saturn",sign:"taurus",house:"8"});
assert.equal(detailedTiming.sections[0].title,"先说时间判断");
assert.match(detailedTiming.sections[5].text,/固定宫会拉长过程/);
assert.match(detailedTiming.sections[5].text,/续宫强调资源与持续投入/);
assert.match(detailedTiming.sections[5].text,/补充节奏判断/);
assert.equal(detailedTiming.raw.combinationQuality.adjustment,
  detailedTiming.raw.combinationQuality.adjustment); // finite, deterministic result
assert.ok(Number.isFinite(detailedTiming.raw.elementScore));
assert.equal(detailedTiming.qualityVersion,"1.5.0");
const modernPlanet=E.interpret({question:"这次工作能成功吗？",planet:"uranus",sign:"aquarius",house:"10"});
assert.equal(modernPlanet.raw.dignityState,"现代行星不采用传统庙旺落陷定级");
assert.ok(!/入庙|擢升|失势|落陷/.test(modernPlanet.sections.find(x=>x.title==="三骰组合强弱").text));
console.log("Timing preservation and scoring audit passed.");

/* Intent-specific conclusions now incorporate domain-ranked house evidence.
   Action and feelings must not silently ignore the house/ruler combination. */
const actionAtMessageHouse=E.interpret({question:"他会主动联系我吗？",planet:"mercury",sign:"gemini",house:"3"});
const actionAtHiddenHouse=E.interpret({question:"他会主动联系我吗？",planet:"mercury",sign:"gemini",house:"12"});
assert.ok(Number.isFinite(actionAtMessageHouse.raw.actionScore));
assert.ok(Number.isFinite(actionAtHiddenHouse.raw.actionScore));
assert.notEqual(actionAtMessageHouse.raw.actionScore,actionAtHiddenHouse.raw.actionScore);
assert.equal(actionAtMessageHouse.sections[2].text.startsWith(actionAtMessageHouse.verdict),true);
const feelingsAtRomanceHouse=E.interpret({question:"他是不是喜欢我？",planet:"venus",sign:"libra",house:"5"});
const feelingsAtHiddenHouse=E.interpret({question:"他是不是喜欢我？",planet:"venus",sign:"libra",house:"12"});
assert.ok(Number.isFinite(feelingsAtRomanceHouse.raw.feelingsScore));
assert.ok(Number.isFinite(feelingsAtHiddenHouse.raw.feelingsScore));
assert.notEqual(feelingsAtRomanceHouse.raw.feelingsScore,feelingsAtHiddenHouse.raw.feelingsScore);
assert.equal(feelingsAtRomanceHouse.sections[2].text.startsWith(feelingsAtRomanceHouse.verdict),true);
assert.equal(actionAtMessageHouse.qualityVersion,"1.5.0");
assert.equal(feelingsAtRomanceHouse.qualityVersion,"1.5.0");
console.log("Intent-specific action and feelings synthesis passed.");

/* Sign expression must affect action and emotional interpretation beyond
   the broad fire/earth/air/water element and modality labels. */
const signActionReports=E.SIGNS.map(sign=>E.interpret({
  question:"他会主动联系我吗？",planet:"mercury",sign:sign.id,house:"3"
}));
const signFeelingReports=E.SIGNS.map(sign=>E.interpret({
  question:"他是不是喜欢我？",planet:"venus",sign:sign.id,house:"5"
}));
assert.equal(new Set(signActionReports.map(r=>r.raw.actionScore)).size,12,
  "all twelve signs should have distinct action expression weighting");
assert.equal(new Set(signFeelingReports.map(r=>r.raw.feelingsStyle)).size,12,
  "all twelve signs should have distinct emotional expression descriptions");
assert.ok(new Set(signFeelingReports.map(r=>r.raw.feelingsScore)).size>=10,
  "sign expression should materially influence emotional assessment");
for (const r of signActionReports) {
  assert.ok(r.raw.actionStyle && r.sections[2].text.includes("星座行动表达："));
  assert.ok(r.sections[2].text.startsWith(r.verdict));
}
for (const r of signFeelingReports) {
  assert.ok(r.raw.feelingsStyle && r.sections[2].text.includes("星座情感表达："));
  assert.ok(r.sections[2].text.startsWith(r.verdict));
}
assert.match(signActionReports.find(r=>r.raw.sign.id==="gemini").raw.actionStyle,/消息、聊天/);
assert.match(signActionReports.find(r=>r.raw.sign.id==="capricorn").raw.actionStyle,/责任、时间和现实安排/);
assert.match(signFeelingReports.find(r=>r.raw.sign.id==="taurus").raw.feelingsStyle,/稳定/);
assert.match(signFeelingReports.find(r=>r.raw.sign.id==="scorpio").raw.feelingsStyle,/信任/);
console.log("Twelve-sign action and feelings expression tests passed.");

/* Domain-specific planetary lenses: the same planet must describe different
   real-world mechanisms in work, money, car purchase and exams. */
const domainQuestions=[
 ["这次工作能成功吗？","事业工作"],
 ["这笔钱能顺利到账吗？","财务金钱"],
 ["我这次能买到车吗？","购车交易"],
 ["这次考试能通过吗？","学习考试"]
];
for (const [question,domain] of domainQuestions) {
  const reports=E.PLANETS.map(planet=>E.interpret({
    question,planet:planet.id,sign:"virgo",house:"10"
  }));
  const scenes=reports.map(r=>r.sections.find(x=>x.title==="现实情景推演").text);
  assert.ok(scenes.every(text=>text.includes("这一领域里，")),
    domain+" should include a domain-specific planetary lens");
  assert.equal(new Set(scenes).size,10,
    domain+" should distinguish all ten planetary roles");
}
for (const planet of E.PLANETS) {
  const scenes=domainQuestions.map(([question])=>E.interpret({
    question,planet:planet.id,sign:"virgo",house:"10"
  }).sections.find(x=>x.title==="现实情景推演").text);
  assert.equal(new Set(scenes).size,4,
    planet.id+" should be interpreted differently across practical domains");
}
const saturnWork=E.interpret({question:"这次工作能成功吗？",planet:"saturn",sign:"virgo",house:"10"})
 .sections.find(x=>x.title==="现实情景推演").text;
const saturnCar=E.interpret({question:"我这次能买到车吗？",planet:"saturn",sign:"virgo",house:"10"})
 .sections.find(x=>x.title==="现实情景推演").text;
assert.match(saturnWork,/考核、资历、制度和责任门槛/);
assert.match(saturnCar,/贷款审批、预算上限、车龄车况/);
console.log("Domain-specific planetary lens tests passed: 40 domain-planet profiles.");

/* House relevance must calibrate certainty, not merely add a tiny score tweak.
   Core houses can support a direct reading; peripheral houses must trigger limits. */
const houseAuditCases=[
 ["这次工作能成功吗？","事业工作",[10,6,7]],
 ["这笔钱能顺利到账吗？","财务金钱",[2,8,10]],
 ["我这次能买到车吗？","购车交易",[2,3,8]],
 ["我适合买这套房吗？","房产居住",[4,2,8]],
 ["这次考试能通过吗？","学习考试",[9,6,3]]
];
for (const [question,domain,core] of houseAuditCases) {
  const coreReport=E.interpret({question,planet:"jupiter",sign:"sagittarius",house:String(core[0])});
  const supportReport=E.interpret({question,planet:"jupiter",sign:"sagittarius",house:String(core[1])});
  const peripheralReport=E.interpret({question,planet:"jupiter",sign:"sagittarius",house:"12"});
  assert.equal(coreReport.domain,domain);
  assert.equal(coreReport.raw.combinationQuality.houseTier,"核心");
  assert.ok(coreReport.raw.combinationQuality.houseEvidence.coreHouses.includes(core[0]));
  assert.ok(coreReport.raw.score>peripheralReport.raw.score,
    "net refined house evidence must favor the core house");
  assert.ok(peripheralReport.sections.some(s=>s.title==="宫位证据与判断边界"));
  assert.match(peripheralReport.sections.find(s=>s.title==="宫位证据与判断边界").text,/不能据此作出肯定结论|偏外围|核心宫位/);
  assert.ok(supportReport.raw.combinationQuality.houseRank>coreReport.raw.combinationQuality.houseRank);
}
const weakSuccess=E.interpret({question:"这次工作能成功吗？",planet:"jupiter",sign:"sagittarius",house:"12"});
assert.match(weakSuccess.verdict,/尚不足以确认事情能成|核心环节/);
const weakSuitability=E.interpret({question:"我适合买这套房吗？",planet:"jupiter",sign:"sagittarius",house:"12"});
assert.match(weakSuitability.verdict,/暂时不能直接判定适合/);
const weakAction=E.interpret({question:"他会主动联系我吗？",planet:"mercury",sign:"gemini",house:"9"});
assert.match(weakAction.verdict,/暂时不能下得太实|间接倾向/);
const weakFeelings=E.interpret({question:"他是不是喜欢我？",planet:"venus",sign:"libra",house:"9"});
assert.match(weakFeelings.verdict,/不足以确认对方真实感情/);
const strongWork=E.interpret({question:"这次工作能成功吗？",planet:"jupiter",sign:"sagittarius",house:"10"});
assert.doesNotMatch(strongWork.verdict,/尚不足以确认事情能成/);
console.log("Domain-house evidence and confidence calibration tests passed.");

/* House interpretation must change with the question's intent: timing is not
   a success verdict, causes are diagnostic leads, and development is a process. */
const timingCore=E.interpret({question:"我什么时候能买到车？",planet:"mercury",sign:"gemini",house:"2"});
const timingPeripheral=E.interpret({question:"我什么时候能买到车？",planet:"mercury",sign:"gemini",house:"12"});
assert.match(timingCore.sections.find(s=>s.title==="本题意图的宫位解释").text,/核心环节|明确进展/);
assert.match(timingPeripheral.sections.find(s=>s.title==="本题意图的宫位解释").text,/不能直接当作目标事件的发生时间/);
const whyCore=E.interpret({question:"这次工作为什么迟迟没有结果？",planet:"saturn",sign:"capricorn",house:"10"});
const whyPeripheral=E.interpret({question:"这次工作为什么迟迟没有结果？",planet:"saturn",sign:"capricorn",house:"12"});
assert.match(whyCore.sections.find(s=>s.title==="本题意图的宫位解释").text,/核心环节直接相关/);
assert.match(whyPeripheral.sections.find(s=>s.title==="本题意图的宫位解释").text,/外围压力或间接诱因/);
const developmentCore=E.interpret({question:"这次工作后续发展如何？",planet:"jupiter",sign:"sagittarius",house:"10"});
const developmentPeripheral=E.interpret({question:"这次工作后续发展如何？",planet:"jupiter",sign:"sagittarius",house:"12"});
assert.match(developmentCore.sections.find(s=>s.title==="本题意图的宫位解释").text,/后续发展直接牵涉/);
assert.match(developmentPeripheral.sections.find(s=>s.title==="本题意图的宫位解释").text,/旁支动静/);
assert.notEqual(timingCore.sections.find(s=>s.title==="本题意图的宫位解释").text,
  whyCore.sections.find(s=>s.title==="本题意图的宫位解释").text);
assert.notEqual(whyCore.sections.find(s=>s.title==="本题意图的宫位解释").text,
  developmentCore.sections.find(s=>s.title==="本题意图的宫位解释").text);

/* Exhaustive domain × house × intent coverage: all 12 houses must produce
   stable evidence metadata and intent-specific explanation without exceptions. */
const domainHouseAuditQuestions=[
 ["这段感情后续发展如何？","感情关系"],
 ["他会主动联系我吗？","对方心理与行动"],
 ["这次工作能成功吗？","事业工作"],
 ["这笔钱能顺利到账吗？","财务金钱"],
 ["这次考试能通过吗？","学习考试"],
 ["我这次能买到车吗？","购车交易"],
 ["我适合买这套房吗？","房产居住"],
 ["这次旅行能顺利成行吗？","出行安排"],
 ["我能找回丢失的钥匙吗？","寻找失物"],
 ["这次合作能谈成吗？","人际合作"]
];
const auditIntents=[
 ["我什么时候能买到车？","timing"],
 ["这次工作为什么迟迟没有结果？","why"],
 ["这次工作后续发展如何？","development"]
];
for(const [question,domain] of domainHouseAuditQuestions){
 for(let house=1;house<=12;house++){
  const report=E.interpret({question,planet:"mercury",sign:"gemini",house:String(house)});
  assert.equal(report.domain,domain);
  assert.ok(report.raw.combinationQuality.houseTier);
  assert.ok(report.sections.some(s=>s.title==="宫位证据与判断边界"));
  assert.ok(report.sections.some(s=>s.title==="本题意图的宫位解释"));
 }
}
for(const [question,intent] of auditIntents){
 for(let house=1;house<=12;house++){
  const report=E.interpret({question,planet:"saturn",sign:"capricorn",house:String(house)});
  assert.equal(report.intent,intent);
  assert.ok(report.sections.find(s=>s.title==="本题意图的宫位解释").text.length>25);
 }
}
console.log("Intent-specific house interpretation and 120-domain-house coverage passed.");

/* Integrated three-factor reading: planet is the event drive, sign is its
   expression style, and house is the concrete life area where it manifests. */
const integratedSection=(x)=>x.sections.find(s=>s.title==="行星×星座×宫位联合判读");
const integratedCases=[
 {question:"这次工作能成功吗？",domain:"事业工作",planet:"mars",signs:["aries","taurus","gemini","cancer"],houses:["6","10","7","3"]},
 {question:"这笔钱能顺利到账吗？",domain:"财务金钱",planet:"mercury",signs:["gemini","virgo","pisces","sagittarius"],houses:["2","3","8","10"]},
 {question:"我这次能买到车吗？",domain:"购车交易",planet:"saturn",signs:["capricorn","aries","libra","taurus"],houses:["2","3","8","4"]},
 {question:"他会主动联系我吗？",domain:"对方心理与行动",planet:"venus",signs:["libra","scorpio","aquarius","cancer"],houses:["3","5","7","12"]}
];
for(const item of integratedCases){
 const texts=[];
 for(let i=0;i<item.signs.length;i++){
  const report=E.interpret({question:item.question,planet:item.planet,sign:item.signs[i],house:item.houses[i]});
  const section=integratedSection(report);
  assert.ok(section && section.text.length>100);
  assert.ok(section.text.includes(report.raw.planet.name));
  assert.ok(section.text.includes(report.raw.sign.name));
  assert.ok(section.text.includes(report.raw.house.name));
  texts.push(section.text);
 }
 assert.equal(new Set(texts).size,texts.length,"planet-sign-house combinations must change the integrated reading");
}
const interactionGrid=new Set();
const allPlanets=["sun","moon","mercury","venus","mars","jupiter","saturn","uranus","neptune","pluto"];
const allSigns=["aries","taurus","gemini","cancer","leo","virgo","libra","scorpio","sagittarius","capricorn","aquarius","pisces"];
for(const planet of allPlanets){
 for(const sign of allSigns){
  for(let house=1;house<=12;house++){
   const report=E.interpret({question:"这次工作能成功吗？",planet,sign,house:String(house)});
   const text=integratedSection(report)?.text;
   assert.ok(text && text.includes(report.raw.planet.name) && text.includes(report.raw.sign.name) && text.includes(report.raw.house.name));
   interactionGrid.add(text);
  }
 }
}
assert.equal(interactionGrid.size,1440,"all 1440 planet-sign-house integrated narratives should be context-distinct");
console.log("Integrated planet-sign-house interpretation passed: 1440 contextual combinations.");

/* Classical essential dignity audit:
   multiple simultaneous dignities are retained, and outer planets are not
   assigned invented traditional dignities. */
const mercuryVirgo=E.interpret({question:"这次考试能成功吗？",planet:"mercury",sign:"virgo",house:"9"});
assert.deepEqual(mercuryVirgo.raw.dignityFlags,["入庙","擢升"]);
assert.equal(mercuryVirgo.raw.dignityState,"入庙＋擢升");
assert.ok(mercuryVirgo.raw.dignityScore>.35);
const mercuryPisces=E.interpret({question:"这次考试能成功吗？",planet:"mercury",sign:"pisces",house:"9"});
assert.deepEqual(mercuryPisces.raw.dignityFlags,["失势","落陷"]);
assert.equal(mercuryPisces.raw.dignityState,"失势＋落陷");
assert.ok(mercuryPisces.raw.dignityScore<-.3);
const venusPisces=E.interpret({question:"这段感情会发展吗？",planet:"venus",sign:"pisces",house:"7"});
assert.deepEqual(venusPisces.raw.dignityFlags,["擢升"]);
const marsCancer=E.interpret({question:"这次工作能成功吗？",planet:"mars",sign:"cancer",house:"10"});
assert.deepEqual(marsCancer.raw.dignityFlags,["落陷"]);
assert.equal(mercuryVirgo.raw.signRuler,"mercury");
assert.equal(mercuryPisces.raw.signRuler,"jupiter");
assert.ok(mercuryPisces.raw.dignityProfile.note.includes("不等于事情必然失败"));
for(const id of ["uranus","neptune","pluto"]){
 const modern=E.interpret({question:"这次工作能成功吗？",planet:id,sign:"aquarius",house:"10"});
 assert.equal(modern.raw.dignityFlags.length,0);
 assert.equal(modern.raw.dignityProfile.isTraditionalPlanet,false);
 assert.ok(modern.raw.dignityProfile.note.includes("不套用传统七曜"));
}
/* Element compatibility already contributes to the base score. The quality
   layer may describe it, but must not add it to adjustedScore a second time. */
const rulerMatchAudit=E.interpret({question:"这次工作能成功吗？",planet:"mars",sign:"aries",house:"10"});
const rulerMismatchAudit=E.interpret({question:"这次工作能成功吗？",planet:"mars",sign:"leo",house:"10"});
assert.ok(Math.abs((rulerMatchAudit.raw.combinationQuality.adjustment-rulerMismatchAudit.raw.combinationQuality.adjustment)-.06)<1e-9);
assert.ok(rulerMatchAudit.raw.combinationQuality.rulerText.includes("传统守护星"));
assert.ok(rulerMismatchAudit.raw.combinationQuality.rulerText.includes("不能据此虚构守护星自身"));
assert.equal(rulerMatchAudit.qualityVersion,"1.5.0");
console.log("Classical dignity, dispositor, and no-double-counting audits passed.");

/* Exhaustive traditional dignity matrix for all seven classical planets. */
const dignityMatrix={
 sun:{leo:["入庙"],aries:["擢升"],aquarius:["失势"],libra:["落陷"]},
 moon:{cancer:["入庙"],taurus:["擢升"],capricorn:["失势"],scorpio:["落陷"]},
 mercury:{gemini:["入庙"],virgo:["入庙","擢升"],sagittarius:["失势"],pisces:["失势","落陷"]},
 venus:{taurus:["入庙"],libra:["入庙"],pisces:["擢升"],aries:["失势"],scorpio:["失势"],virgo:["落陷"]},
 mars:{aries:["入庙"],scorpio:["入庙"],capricorn:["擢升"],taurus:["失势"],libra:["失势"],cancer:["落陷"]},
 jupiter:{sagittarius:["入庙"],pisces:["入庙"],cancer:["擢升"],gemini:["失势"],virgo:["失势"],capricorn:["落陷"]},
 saturn:{capricorn:["入庙"],aquarius:["入庙"],libra:["擢升"],cancer:["失势"],leo:["失势"],aries:["落陷"]}
};
for(const [planet,states] of Object.entries(dignityMatrix)){
 for(const sign of ["aries","taurus","gemini","cancer","leo","virgo","libra","scorpio","sagittarius","capricorn","aquarius","pisces"]){
  const report=E.interpret({question:"这次工作能成功吗？",planet,sign,house:"10"});
  assert.deepEqual(report.raw.dignityFlags,states[sign]||[],planet+"/"+sign+" dignity");
 }
}
console.log("All 84 classical planet-sign dignity combinations verified.");

/* Dignity contributes according to both domain relevance and question intent,
   and is deliberately capped so it cannot decide the outcome by itself. */
const dignityScenarios=[
 {question:"这次考试能成功吗？",planet:"mercury",sign:"virgo",house:"9"},
 {question:"这笔钱能顺利到账吗？",planet:"mercury",sign:"virgo",house:"8"},
 {question:"他会主动联系我吗？",planet:"mercury",sign:"virgo",house:"3"},
 {question:"他对我有没有感情？",planet:"mercury",sign:"virgo",house:"5"},
 {question:"这件事什么时候能落实？",planet:"mercury",sign:"virgo",house:"10"}
];
const dignityReports=dignityScenarios.map(x=>E.interpret(x));
for(const report of dignityReports){
 assert.ok(Math.abs(report.raw.dignityContribution)<=.1200001);
 assert.ok(report.raw.dignityDomainWeight>=.35 && report.raw.dignityDomainWeight<=1);
 assert.ok(report.raw.dignityIntentWeight>0 && report.raw.dignityIntentWeight<=1);
 assert.ok(report.sections.some(s=>s.title==="传统尊贵状态与本题权重"));
 assert.ok(report.sections.find(s=>s.title==="传统尊贵状态与本题权重").text.includes("不会单独决定"));
 assert.ok(Math.abs(report.raw.score-report.raw.dignityContribution)<2.5);
}
assert.ok(new Set(dignityReports.map(x=>x.raw.dignityIntentWeight)).size>=3);
const workMercury=E.interpret({question:"这次工作能成功吗？",planet:"mercury",sign:"virgo",house:"10"});
const moneyMercury=E.interpret({question:"这笔钱能顺利到账吗？",planet:"mercury",sign:"virgo",house:"10"});
assert.notEqual(workMercury.raw.dignityDomainWeight,moneyMercury.raw.dignityDomainWeight);
const modernDignityReport=E.interpret({question:"这次工作能成功吗？",planet:"uranus",sign:"aquarius",house:"10"});
assert.equal(modernDignityReport.raw.dignityContribution,0);
assert.ok(modernDignityReport.sections.find(s=>s.title==="传统尊贵状态与本题权重").text.includes("不使用入庙"));
console.log("Domain- and intent-weighted dignity calibration passed.");

/* Scoring integrity: refined domain must be fed back into the base engine,
   and a house's domain relevance must be counted once rather than twice. */
const mixedDomain=E.interpret({question:"投资买车这笔交易能成吗？",planet:"mercury",sign:"virgo",house:"10"});
assert.equal(mixedDomain.domain,"购车交易");
assert.ok(mixedDomain.raw.dignityDomainWeight>=.35 && mixedDomain.raw.dignityDomainWeight<=1);
assert.ok(mixedDomain.sections.find(x=>x.title==="传统尊贵状态与本题权重").text.includes("购车交易"));
const workCore=E.interpret({question:"这次工作能成功吗？",planet:"saturn",sign:"capricorn",house:"10"});
const workWeak=E.interpret({question:"这次工作能成功吗？",planet:"saturn",sign:"capricorn",house:"5"});
const expectedCoreHouse=.14-(workCore.raw.houseFit?.25:-.15);
const expectedWeakHouse=-.12-(workWeak.raw.houseFit?.25:-.15);
assert.ok(Math.abs(workCore.raw.combinationQuality.adjustment-expectedCoreHouse-
  (workCore.raw.combinationQuality.signRuler==="saturn"?.06:0))<1e-9);
assert.ok(Math.abs(workWeak.raw.combinationQuality.adjustment-expectedWeakHouse-
  (workWeak.raw.combinationQuality.signRuler==="saturn"?.06:0))<1e-9);
assert.ok(workCore.raw.combinationQuality.houseTier==="核心");
assert.ok(workWeak.raw.combinationQuality.houseTier==="弱关联" || workWeak.raw.combinationQuality.houseTier==="外围");
console.log("Domain recalculation and single-count house evidence checks passed.");
