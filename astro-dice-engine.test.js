const assert=require("node:assert/strict");
const E=require("./astro-dice-engine.js");
assert.equal(E.PLANETS.length,10);
assert.equal(E.SIGNS.length,12);
assert.equal(E.HOUSES.length,12);
assert.equal(E.PLANETS.length*E.SIGNS.length*E.HOUSES.length,1440);
assert.deepEqual(E.roll(()=>0),{planet:"sun",sign:"aries",house:"1"});
const action=E.interpret({question:"他会主动联系我吗？",planet:"mercury",sign:"gemini",house:"3"});
const feelings=E.interpret({question:"他对我的真实想法是什么？",topic:"对方心理与行动",planet:"mercury",sign:"gemini",house:"3"});
assert.equal(action.intent,"action");
assert.equal(feelings.intent,"feelings");
assert.notEqual(action.verdict,feelings.verdict,"想法与行动必须使用不同判断责任");
assert.match(action.verdict,/消息|联系|沟通/);
assert.match(feelings.verdict,/内心|感受|对方/);
const love=E.interpret({question:"这段感情会如何发展？",topic:"感情婚恋",planet:"venus",sign:"libra",house:"7"});
const money=E.interpret({question:"这笔钱会如何发展？",topic:"财务投资",planet:"venus",sign:"libra",house:"7"});
const career=E.interpret({question:"这份工作会如何发展？",topic:"事业工作",planet:"venus",sign:"libra",house:"7"});
assert.notEqual(love.sections[1].text,money.sections[1].text);
assert.notEqual(money.sections[1].text,career.sections[1].text);
assert.notEqual(love.sections[1].text,career.sections[1].text);
const buy=E.interpret({question:"我适合现在买车吗？",planet:"saturn",sign:"capricorn",house:"2"});
assert.equal(buy.domain,"购车交易");
assert.equal(buy.intent,"suitability");
assert.match(buy.verdict,/适合|条件/);
const exam=E.interpret({question:"我这次考试能通过吗？",planet:"jupiter",sign:"sagittarius",house:"9"});
assert.equal(exam.domain,"学习考试");
assert.equal(exam.intent,"success");
assert.match(exam.verdict,/有利|阻力|机会/);
const timing=E.interpret({question:"什么时候会收到工作消息？",planet:"mercury",sign:"gemini",house:"3"});
assert.equal(timing.intent,"timing");
assert.match(timing.sections.find(x=>x.title==="时间与进展阶段").text,/启动：/);
assert.match(timing.sections.find(x=>x.title==="时间与进展阶段").text,/消息：/);
assert.match(timing.sections.find(x=>x.title==="时间与进展阶段").text,/落实：/);
const swapped=E.interpret({question:"我能顺利拿到工作吗？",topic:"事业工作",planet:"saturn",sign:"capricorn",house:"10"});
const other=E.interpret({question:"我能顺利拿到工作吗？",topic:"事业工作",planet:"saturn",sign:"capricorn",house:"2"});
assert.notEqual(swapped.sections[1].text,other.sections[1].text);
assert.throws(()=>E.interpret({question:"",planet:"sun",sign:"aries",house:"1"}),/具体问题/);
assert.throws(()=>E.interpret({question:"测试",planet:"x",sign:"aries",house:"1"}),/选择/);
console.log("Astrology dice cross-domain and intent checks passed.");

const carSuccess=E.interpret({question:"我能买到这辆车吗？",topic:"购车买房",planet:"venus",sign:"taurus",house:"2"});
assert.equal(carSuccess.domain,"购车交易");
assert.equal(carSuccess.intent,"success");
const interpersonal=E.interpret({question:"朋友之间的合作会顺利吗？",planet:"venus",sign:"libra",house:"11"});
assert.equal(interpersonal.domain,"人际合作");
const dignity=E.interpret({question:"这份工作能成功吗？",topic:"事业工作",planet:"sun",sign:"leo",house:"10"});
assert.equal(dignity.raw.dignityState,"入庙");
assert.match(dignity.sections.find(x=>x.title==="有利条件").text,/入庙/);
assert.ok(dignity.raw.planet.core,"UI所需的行星简述字段必须存在");
const domainTexts=new Set([love,money,career,buy,exam,carSuccess,interpersonal].map(x=>x.sections[1].text));
assert.equal(domainTexts.size,7,"不同领域必须生成各自的领域判断");
const timingText=timing.sections.find(x=>x.title==="时间与进展阶段").text;
assert.match(timingText,/启动：/);
assert.match(timingText,/消息：/);
assert.match(timingText,/最终落实：/);
let checked=0;
const uniqueReports=new Set(),verdictCounts=new Map();
for(const p of E.PLANETS) for(const s of E.SIGNS) for(const h of E.HOUSES){
  const out=E.interpret({question:"这件事接下来会如何发展？",planet:p.id,sign:s.id,house:h.id});
  assert.equal(out.dice.planet.id,p.id);
  assert.equal(out.dice.sign.id,s.id);
  assert.equal(out.dice.house.id,h.id);
  assert.ok(out.sections.length>=7);
  uniqueReports.add(out.sections.map(x=>x.text).join("|"));
  verdictCounts.set(out.verdict,(verdictCounts.get(out.verdict)||0)+1);
  checked++;
}
assert.equal(checked,1440,"全部1440种骰面组合必须可正常生成报告");
assert.equal(uniqueReports.size,1440,"1440组骰面不能只生成完全相同的套话报告");
assert.ok(verdictCounts.size>=3,"1440组合必须覆盖偏有利、中性和偏受阻三种结果倾向");
assert.ok([...verdictCounts.keys()].some(x=>x.startsWith("整体条件偏有利")),"必须存在有依据的偏有利结果");
assert.ok([...verdictCounts.keys()].some(x=>x.startsWith("有机会")),"必须保留条件交错的中间结果");
assert.ok([...verdictCounts.keys()].some(x=>x.startsWith("目前阻力较明显")),"必须存在明确受阻的结果");
console.log("1440 report uniqueness:",uniqueReports.size,"verdict distribution:",Object.fromEntries(verdictCounts));
console.log("All 1440 astrology-dice combinations generated successfully.");

const sameDiceLove=E.interpret({question:"这段感情能顺利发展吗？",topic:"感情婚恋",planet:"venus",sign:"taurus",house:"5"});
const sameDiceMoney=E.interpret({question:"这笔钱能顺利赚到吗？",topic:"财务投资",planet:"venus",sign:"taurus",house:"5"});
const sameDiceCareer=E.interpret({question:"这份工作能顺利发展吗？",topic:"事业工作",planet:"venus",sign:"taurus",house:"5"});
assert.notEqual(sameDiceLove.raw.domainScore,sameDiceMoney.raw.domainScore);
assert.notEqual(sameDiceMoney.raw.domainScore,sameDiceCareer.raw.domainScore);
const property=E.interpret({question:"我适合买房吗？",topic:"购车买房",planet:"saturn",sign:"capricorn",house:"4"});
assert.equal(property.domain,"房产居住");
const actionAgain=E.interpret({question:"他会不会联系我？",planet:"mercury",sign:"gemini",house:"3"});
const feelingsAgain=E.interpret({question:"他真实想法是什么？",topic:"对方心理与行动",planet:"mercury",sign:"gemini",house:"3"});
assert.notEqual(actionAgain.intent,feelingsAgain.intent);
assert.notEqual(actionAgain.verdict,feelingsAgain.verdict);

const actionPlain=E.interpret({question:"他会主动吗？",planet:"mars",sign:"aries",house:"7"});
assert.equal(actionPlain.intent,"action","简短的主动行动问法也必须识别为行动判断");
const actionNotFeelings=E.interpret({question:"他会不会联系我？",planet:"moon",sign:"cancer",house:"3"});
const feelingsNotAction=E.interpret({question:"他心里到底怎么想我？",planet:"moon",sign:"cancer",house:"3"});
assert.equal(actionNotFeelings.intent,"action");
assert.equal(feelingsNotAction.intent,"feelings");
assert.notEqual(actionNotFeelings.sections[2].text,feelingsNotAction.sections[2].text);
const explicitProperty=E.interpret({question:"我适合买房吗？",topic:"购车买房",planet:"saturn",sign:"capricorn",house:"4"});
assert.equal(explicitProperty.domain,"房产居住","购车买房选项必须按问题内容二次分流");
const solarFall=E.interpret({question:"这件事后续如何发展？",planet:"sun",sign:"libra",house:"10"});
assert.equal(solarFall.raw.dignityState,"落陷");
const solarDetriment=E.interpret({question:"这件事后续如何发展？",planet:"sun",sign:"aquarius",house:"10"});
assert.equal(solarDetriment.raw.dignityState,"失势");
const fastTiming=E.interpret({question:"什么时候会有消息？",planet:"mercury",sign:"aries",house:"1"});
const slowTiming=E.interpret({question:"什么时候会有消息？",planet:"saturn",sign:"taurus",house:"8"});
assert.notEqual(fastTiming.verdict,slowTiming.verdict,"时间判断需结合星座模式和宫位类型");
assert.match(fastTiming.verdict,/偏快|中等/);
assert.match(slowTiming.verdict,/偏慢|中等/);

const actionFast=E.interpret({question:"他会主动联系我吗？",topic:"对方心理与行动",planet:"mercury",sign:"aries",house:"3"});
const actionBlocked=E.interpret({question:"他会主动联系我吗？",topic:"对方心理与行动",planet:"saturn",sign:"taurus",house:"12"});
assert.notEqual(actionFast.sections[2].text,actionBlocked.sections[2].text);
assert.match(actionFast.sections[2].text,/主动行动的倾向较明显|存在行动可能/);
assert.match(actionBlocked.sections[2].text,/主动性偏弱/);
const warmFeelings=E.interpret({question:"他真实想法是什么？",topic:"对方心理与行动",planet:"venus",sign:"cancer",house:"5"});
const guardedFeelings=E.interpret({question:"他真实想法是什么？",topic:"对方心理与行动",planet:"saturn",sign:"capricorn",house:"12"});
assert.notEqual(warmFeelings.sections[2].text,guardedFeelings.sections[2].text);
assert.match(warmFeelings.sections[2].text,/情感关注度偏高|并非完全没有感觉/);
assert.match(guardedFeelings.sections[2].text,/情感表达偏收敛/);
for(const domain of ["感情婚恋","对方心理与行动","事业工作","财务投资","学习考试","购车买房","出行旅行","人际关系"]){
 const houseTexts=new Set();
 for(let h=1;h<=12;h++){
  const out=E.interpret({question:"这件事后续如何发展？",topic:domain,planet:"venus",sign:"taurus",house:String(h)});
  houseTexts.add(out.sections[1].text);
  assert.match(out.sections[1].text,/现实落点/);
 }
 assert.equal(houseTexts.size,12,domain+"必须逐宫给出不同的领域证据");
}
const actionByHouse=new Set();
for(let h=1;h<=12;h++){
 const out=E.interpret({question:"他会主动联系我吗？",topic:"对方心理与行动",planet:"mercury",sign:"gemini",house:String(h)});
 actionByHouse.add(out.sections[2].text);
}
assert.equal(actionByHouse.size,12,"对方行动判断必须响应12宫位的不同现实落点");

const quickWindow=E.interpret({question:"什么时候会有消息？",planet:"mercury",sign:"aries",house:"1"}).sections.find(x=>x.title==="时间与进展阶段").text;
const slowWindow=E.interpret({question:"什么时候会有消息？",planet:"saturn",sign:"taurus",house:"8"}).sections.find(x=>x.title==="时间与进展阶段").text;
assert.match(quickWindow,/数日到两周/);
assert.match(slowWindow,/数月或更久/);
assert.match(quickWindow,/启动：/);
assert.match(quickWindow,/消息：/);
assert.match(quickWindow,/最终落实：/);
assert.match(quickWindow,/相对时间窗口/);
const cardinalTiming=E.interpret({question:"事情什么时候推进？",planet:"venus",sign:"aries",house:"10"}).sections.find(x=>x.title==="时间与进展阶段").text;
const fixedTiming=E.interpret({question:"事情什么时候推进？",planet:"venus",sign:"taurus",house:"10"}).sections.find(x=>x.title==="时间与进展阶段").text;
assert.notEqual(cardinalTiming,fixedTiming,"星座模式必须改变阶段时间判断");

const solarFallCorrect=E.interpret({question:"这件事后续如何发展？",planet:"sun",sign:"libra",house:"10"});
assert.equal(solarFallCorrect.raw.dignityState,"落陷","太阳天秤应为落陷");
const marsDetriment=E.interpret({question:"这件事后续如何发展？",planet:"mars",sign:"libra",house:"7"});
const marsFall=E.interpret({question:"这件事后续如何发展？",planet:"mars",sign:"cancer",house:"7"});
assert.equal(marsDetriment.raw.dignityState,"失势","火星天秤应为失势");
assert.equal(marsFall.raw.dignityState,"落陷","火星巨蟹应为落陷");
assert.notEqual(marsDetriment.raw.dignityScore,marsFall.raw.dignityScore,"失势与落陷应有不同权重");
assert.ok(typeof marsFall.raw.elementScore==="number","元素呼应必须进入实际评分");
assert.notEqual(
 E.interpret({question:"事情会怎样？",planet:"mars",sign:"aries",house:"1"}).raw.elementScore,
 E.interpret({question:"事情会怎样？",planet:"mars",sign:"cancer",house:"1"}).raw.elementScore,
 "行星与星座元素关系必须影响评分"
);
for(const [q,domain,intent] of [
 ["我这次面试能过吗？","事业工作","success"],
 ["我会拿到offer吗？","事业工作","success"],
 ["这次考试会被录取吗？","学习考试","success"],
 ["这笔投资会盈利吗？","财务金钱","success"],
 ["我什么时候能买车？","购车交易","timing"],
 ["他会不会主动找我？","对方心理与行动","action"]
]){
 const out=E.interpret({question:q,planet:"jupiter",sign:"sagittarius",house:"10"});
 assert.equal(out.domain,domain,q+"领域识别错误");
 assert.equal(out.intent,intent,q+"提问意图识别错误");
}
for(const [topic,expected] of [
 ["感情关系","感情关系"],["财务金钱","财务金钱"],["购车交易","购车交易"],
 ["房产居住","房产居住"],["寻找失物","寻找失物"],["人际合作","人际合作"]
]){
 assert.equal(E.infer("这件事接下来如何发展？",topic).domain.name,expected,"下拉框使用领域全称时不能回退到综合事项");
}

const affectionQuestion=E.interpret({question:"他会不会喜欢我？",planet:"venus",sign:"cancer",house:"5"});
assert.equal(affectionQuestion.domain,"感情关系","询问对方是否喜欢应归入感情领域");
assert.equal(affectionQuestion.intent,"feelings","是否喜欢属于内心感受，不应误判为行动");
const reconciliationQuestion=E.interpret({question:"对方会不会和我复合？",planet:"jupiter",sign:"libra",house:"7"});
assert.equal(reconciliationQuestion.domain,"感情关系","复合问题应归入感情领域");
assert.equal(reconciliationQuestion.intent,"success","是否复合属于关系结果判断");
const returnActionQuestion=E.interpret({question:"他会回来找我吗？",planet:"mercury",sign:"gemini",house:"3"});
assert.equal(returnActionQuestion.intent,"action","回来找我属于可观察的实际行动");
assert.equal(returnActionQuestion.domain,"对方心理与行动");
const feelingQuestion=E.interpret({question:"他是不是对我有感觉？",planet:"moon",sign:"cancer",house:"5"});
assert.equal(feelingQuestion.intent,"feelings","是否有感觉必须识别为内心想法");

for(const q of ["他是不是喜欢我？","他对我有意思吗？","她对我有好感吗？","对方是不是在意我？","他心里有我吗？"]){
 const out=E.interpret({question:q,planet:"venus",sign:"cancer",house:"5"});
 assert.equal(out.domain,"感情关系",q+"应识别为感情领域");
 assert.equal(out.intent,"feelings",q+"应识别为内心感受");
}

const expandedIntentCases=[
 ["他会来找我吗？","action"],
 ["他会主动示好吗？","action"],
 ["她会回消息吗？","action"],
 ["他对我认真吗？","feelings"],
 ["他到底把我当什么？","feelings"],
 ["他对我是什么态度？","feelings"],
 ["这件事能成吗？","success"],
 ["我们会在一起吗？","success"],
 ["这次谈判能谈下来吗？","success"],
 ["对方会不会和我确定关系？","success"]
];
for(const [question,intent] of expandedIntentCases){
 const out=E.interpret({question,planet:"venus",sign:"libra",house:"7"});
 assert.equal(out.intent,intent,question+"必须识别为正确的问题意图");
}
const intentContrast=[
 ["他会来找我吗？","action"],
 ["他会想我吗？","feelings"],
 ["我们会在一起吗？","success"],
 ["什么时候会联系我？","timing"]
].map(([question])=>E.interpret({question,planet:"moon",sign:"cancer",house:"7"}));
assert.deepEqual(intentContrast.map(x=>x.intent),["action","feelings","success","timing"]);
assert.equal(new Set(intentContrast.map(x=>x.sections[0].text)).size,4,"同一骰面面对行动、感受、关系结果和时间问题必须给出不同结论责任");
console.log("Expanded natural-language intent recognition checks passed.");

for(const question of ["我们会在一起吗？","他对我认真吗？","我们能确定关系吗？"]){
 const out=E.interpret({question,planet:"venus",sign:"libra",house:"7"});
 assert.equal(out.domain,"感情关系",question+"必须识别为感情关系领域");
}
console.log("Relationship-domain wording regression checks passed.");

for(const question of ["什么时候会联系我？","他什么时候会主动找我？","几月份会收到对方消息？"]){
 const out=E.interpret({question,planet:"mercury",sign:"gemini",house:"3"});
 assert.equal(out.intent,"timing",question+"明确询问时间时必须优先判为时间问题");
}
console.log("Timing intent priority regression checks passed.");

const page=require("node:fs").readFileSync(require("node:path").join(__dirname,"astro-dice/index.html"),"utf8");
assert.match(page,/sections\.filter/,"public report must filter internal methodology sections");
assert.doesNotMatch(page,/判断依据.{0,40}r\.method/,"internal method notes must not be rendered");
assert.doesNotMatch(page,/r\.method/,"copyable report must not include internal method notes");
