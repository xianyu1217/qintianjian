const assert=require("node:assert/strict");
const tarot=require("./tarot-engine.js");
const deck=tarot.getDeck();
assert.equal(deck.length,78,"78-card deck");
assert.equal(new Set(deck.map(x=>x.id)).size,78,"unique card ids");
const spreads=tarot.getSpreads();
assert.ok(Object.keys(spreads).length>=65,"spread catalogue");
for(const [id,spread] of Object.entries(spreads)){
 const r=tarot.draw("我想了解"+spread.name+"的情况",id);
 assert.equal(r.cards.length,spread.positions.length,id+" exact card count");
 assert.ok(r.analysis&&r.analysis.specialized!==undefined&&Array.isArray(r.analysis.crossLinks),id+" native report analysis");
 assert.ok(r.conclusion.length>15&&r.analysis.synthesis!==undefined,id+" direct answer and whole-spread synthesis");
 assert.ok(typeof r.analysis.synthesis==="string",id+" synthesis field is present");
 assert.ok(r.cards.every(c=>c.detail&&c.detail.length>12&&!c.detail.includes("牌义核心")&&!c.detail.includes("结合主问题")),id+" each card reads naturally without boilerplate");
 assert.ok(r.cards.every(c=>c.detail&&c.detail.length>12),id+" card interpretation is present");
}
const minor=deck.filter(c=>c.arcana==="小阿尔卡那");
const meanings=minor.map(c=>tarot.draw("这张牌在我的问题中意味着什么？","one",[{cardId:c.id,reversed:false}]).cards[0].meaning);
assert.equal(new Set(meanings).size,56,"all 56 minor arcana receive differentiated interpretations");
const questions=[
 ["我什么时候能遇到桃花？","attraction"],
 ["她最近为什么突然对我冷淡？","communication"],
 ["前任会不会回来复合？","love"],
 ["我12月份能买到车吗？","five"],
 ["这次考试能通过吗？","study"],
 ["下一任伴侣大概是什么样？","nextPartner"]
];
for(const [q,s] of questions){
 const r=tarot.draw(q,s);
 assert.ok(r.analysis&&r.conclusion.length>=15&&Array.isArray(r.analysis.crossLinks),q+" direct report");
 assert.ok(r.cards.every(c=>c.detail&&c.detail.length>12),q+" question- and position-aware card details");
}
const manual=tarot.draw("我该如何处理目前的感情问题？","love",[
 {cardId:"M6",reversed:true},{cardId:"m1-5",reversed:false},{cardId:"m2-2",reversed:true},{cardId:"m3-4",reversed:false},{cardId:"M14",reversed:false}
]);
assert.equal(manual.cards.length,5,"manual card selection still works");
assert.ok(manual.advice,"manual selection includes action guidance");
assert.ok(manual.advice.split(/\n{2,}/).length<=2,"Tarot advice is limited to two non-repetitive practical paragraphs");
assert.ok(manual.advice.length>20&&manual.advice.length<320,"Tarot advice should remain concise and question-relevant");
assert.match(manual.advice,/观察对方|沟通|关系定位/,"relationship advice must include observable next steps");
assert.ok(!/把牌面提示转成现实|不要一次性把所有精力|每一步都设置可核实/.test(manual.advice),"generic appended advice blocks must not be included");
assert.ok(!manual.advice.includes("结果核对点")&&!manual.advice.includes("可利用的条件"),"internal evidence labels are not exposed as filler in the advice block");
assert.ok(manual.analysis.positionAnalysis&&manual.analysis.crossLinks,"manual selection includes full position and cross-card analysis");
assert.throws(()=>tarot.draw("","three"),/请先填写/);
const communication=tarot.draw("她最近为什么突然对我冷淡？","communication",["M0","M1","M2","M3","M4"].map(cardId=>({cardId,reversed:false})));
assert.ok(communication.conclusion.includes("主要原因是")&&!communication.conclusion.includes("牌义核心"),"coldness question receives a direct cause");
assert.ok(communication.analysis.synthesis.includes("最可能的起因")||communication.analysis.synthesis.includes("让问题持续的因素"),"why-question synthesis must explain causes instead of listing card roles");
const actionQuestion=tarot.draw("她会主动联系我吗？","contact",["M6","M2","M18","M1","M14"].map(cardId=>({cardId,reversed:false})));
assert.ok(/主动|联系|回应|行动/.test(actionQuestion.conclusion),"other-person action question must answer whether the person will act");
assert.ok(!/你应该主动联系|建议你先发消息/.test(actionQuestion.conclusion),"other-person action conclusion must not replace their action with advice to the querent");
assert.ok(communication.cards[0].detail.includes("你对这段关系")&&communication.cards[1].detail.includes("愿意沟通"),"communication spread distinguishes self and other");
const attractionReport=tarot.draw("我什么时候能遇到桃花？","attraction",["M3","M6","M17","M9","M14","M1"].map(cardId=>({cardId,reversed:false})));
assert.ok(attractionReport.cards[0].detail.includes("温柔体贴"),"attraction spread describes the user's presented traits");
assert.ok(attractionReport.cards[1].detail.includes("容易吸引")&&attractionReport.cards[2].detail.includes("相遇"),"attraction spread answers attraction type and meeting channel");
assert.ok(/不能.*硬报月份/.test(attractionReport.conclusion),"no invented timing without a timing position");
const carReport=tarot.draw("我12月份能买到车吗？","five",["M5","m3-1","M18","M10","M1"].map(cardId=>({cardId,reversed:false})));
assert.ok(/能成|不容易成|有机会|暂时不成|结果没有明显偏向|偏向肯定|偏向否定|机会与阻力并存/.test(carReport.conclusion),"purchase question receives an explicit success/failure direction or a clear undecided verdict");
assert.ok(!carReport.cards.some(x=>x.detail.includes("这段关系")),"non-relationship questions do not receive relationship boilerplate");
assert.ok(carReport.advice.includes("报价")||carReport.advice.includes("合同")||carReport.advice.includes("准备"),"purchase advice is practical");
const carSuitability=tarot.draw("这辆车适合我买吗？","five",["M5","m3-1","M18","M10","M1"].map(cardId=>({cardId,reversed:false})));
assert.ok(/适合|适配度/.test(carSuitability.conclusion),"suitability questions receive a fit assessment");
assert.ok(!/偏向能成|偏向不容易成|暂时不成/.test(carSuitability.conclusion),"suitability must not be answered as a purchase-success prediction");
assert.notEqual(carSuitability.conclusion,carReport.conclusion,"same cards must answer suitability differently from success");
const profileReport=tarot.draw("下一任伴侣大概是什么样？","nextPartner",["M0","M1","M3","M4","M5","M6","M7","M8","M9","M10","M11"].map(cardId=>({cardId,reversed:false})));
assert.ok(profileReport.conclusion.includes("外在：")&&profileReport.conclusion.includes("工作和生活：")&&profileReport.conclusion.includes("相遇场景："),"partner portrait answers concrete portrait dimensions");
assert.ok(!communication.conclusion.includes("本次不是只看单张牌")&&!communication.conclusion.includes("关键依据"),"reader-style conclusion avoids engine commentary");
assert.ok(!communication.cards.some(x=>x.detail.includes("【主问题】")||x.detail.includes("牌义核心")||x.detail.includes("现实核对：")),"card details avoid report-template labels");
assert.ok(!carReport.cards.some(x=>x.detail.includes("情绪容易放大猜测")&&x.detail.includes("购车前把预算")),"money obstacle does not append unrelated generic advice");
assert.ok(carReport.cards.every(x=>x.detail.includes("购车时")&&/预算|车况|贷款|保险|税费/.test(x.detail)),"every tarot position must apply the vehicle-specific question lens, including the obstacle position");
const affection=tarot.draw("他喜欢我吗？","one",[{cardId:"M6",reversed:false}]);
assert.ok(affection.conclusion.includes("有好感")&&affection.cards[0].detail.includes("有好感"),"affection question answers the other person's feelings directly");
assert.ok(!affection.advice.includes("把牌面指出的重点"),"single-card advice is not generic boilerplate");
assert.ok(!profileReport.conclusion.includes("。。")&&!profileReport.analysis.synthesis.includes("undefined"),"partner portrait report has clean wording and complete card references");
assert.ok(!profileReport.advice.includes("「识别与行动建议」"),"advice does not repeat the position label");

console.log("Tarot natural-language report tests passed.");

const personality=tarot.draw("这个人的性格特质怎么样？","one",[{cardId:"M3",reversed:false}]);
assert.ok(personality.conclusion.includes("温柔体贴")&&personality.conclusion.includes("整体感觉"),"personality questions return concrete traits");
assert.ok(!personality.cards[0].detail.includes("牌义核心"),"card details do not recite glossary labels");
const whyCold=tarot.draw("她最近为什么突然对我冷淡？","communication",["M0","M1","M2","M3","M4"].map(cardId=>({cardId,reversed:false})));
assert.ok(whyCold.conclusion.length>20&&whyCold.cards.some(x=>x.position.includes("误会来源")&&x.detail.length>12),"why questions explain causes in plain language");
const attraction=tarot.draw("他喜欢我吗？","one",[{cardId:"M6",reversed:false}]);
assert.ok(/好感|吸引|不明确|不够/.test(attraction.conclusion),"direct affection questions receive a verdict");
const partner=tarot.draw("下一任伴侣是什么性格？","nextPartner",["M0","M1","M3","M4","M5","M6","M7","M8","M9","M10","M11"].map(cardId=>({cardId,reversed:false})));
const personalitySlot=partner.cards.find(x=>x.position.includes("性格"));
assert.ok(personalitySlot&&/温柔|理性|内敛|热情|稳重|成熟|开朗|独立|聪明|责任感|体贴/.test(personalitySlot.detail),"next-partner personality slot returns plain traits");


// Domain regression: vehicle, property and investment questions must not collapse into generic money readings.
assert.equal(tarot.classify("我什么时候能买到车？"),"car");
assert.equal(tarot.classify("买房交易能落实吗？"),"home");
assert.equal(tarot.classify("这笔投资能赚钱吗？"),"investment");
assert.equal(tarot.classify("我和同事的关系最近怎么样？"),"work","workplace relationship wording must stay in work domain");
assert.equal(tarot.classify("我和家人的关系最近怎么样？"),"family","family relationship wording must stay in family domain");
const carDomain=tarot.draw("我什么时候能买到车？","one",[{cardId:"M0",reversed:false}]);
const homeDomain=tarot.draw("买房交易能落实吗？","one",[{cardId:"M0",reversed:false}]);
const investmentDomain=tarot.draw("这笔投资能赚钱吗？","one",[{cardId:"M0",reversed:false}]);
assert.equal(carDomain.topic,"car");
assert.equal(homeDomain.topic,"home");
assert.equal(investmentDomain.topic,"investment");
assert.ok(carDomain.cards[0].meaning.includes("购车与车辆层面"),"car reading must discuss vehicle-specific realities");
assert.ok(homeDomain.cards[0].meaning.includes("房产与居住层面"),"property reading must discuss title, contract and housing conditions");
assert.ok(investmentDomain.cards[0].meaning.includes("投资层面"),"investment reading must discuss liquidity, drawdown and exit conditions");
assert.ok(homeDomain.analysis.specialized.includes("房产与居住专项分析"),"property report must expose its dedicated decision checks");
assert.ok(investmentDomain.analysis.specialized.includes("投资专项分析"),"investment report must expose its dedicated risk checks");
