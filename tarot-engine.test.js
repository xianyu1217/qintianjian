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
assert.ok(manual.analysis.positionAnalysis&&manual.analysis.crossLinks,"manual selection includes full position and cross-card analysis");
assert.throws(()=>tarot.draw("","three"),/请先填写/);
const communication=tarot.draw("她最近为什么突然对我冷淡？","communication",["M0","M1","M2","M3","M4"].map(cardId=>({cardId,reversed:false})));
assert.ok(communication.conclusion.includes("主要原因是")&&!communication.conclusion.includes("牌义核心"),"coldness question receives a direct cause");
assert.ok(communication.cards[0].detail.includes("你对这段关系")&&communication.cards[1].detail.includes("愿意沟通"),"communication spread distinguishes self and other");
const attractionReport=tarot.draw("我什么时候能遇到桃花？","attraction",["M3","M6","M17","M9","M14","M1"].map(cardId=>({cardId,reversed:false})));
assert.ok(attractionReport.cards[0].detail.includes("温柔体贴"),"attraction spread describes the user's presented traits");
assert.ok(attractionReport.cards[1].detail.includes("容易吸引")&&attractionReport.cards[2].detail.includes("相遇"),"attraction spread answers attraction type and meeting channel");
assert.ok(attractionReport.conclusion.includes("不能硬报月份"),"no invented timing without a timing position");
const carReport=tarot.draw("我12月份能买到车吗？","five",["M5","m3-1","M18","M10","M1"].map(cardId=>({cardId,reversed:false})));
assert.ok(/有机会|不容易成|条件还不齐/.test(carReport.conclusion),"purchase question receives a yes-no direction");
assert.ok(!carReport.cards.some(x=>x.detail.includes("这段关系")),"non-relationship questions do not receive relationship boilerplate");
assert.ok(carReport.advice.includes("报价")||carReport.advice.includes("合同")||carReport.advice.includes("准备"),"purchase advice is practical");
const profileReport=tarot.draw("下一任伴侣大概是什么样？","nextPartner",["M0","M1","M3","M4","M5","M6","M7","M8","M9","M10","M11"].map(cardId=>({cardId,reversed:false})));
assert.ok(profileReport.conclusion.includes("外在气质")&&profileReport.conclusion.includes("工作生活")&&profileReport.conclusion.includes("相遇场景"),"partner portrait answers concrete portrait dimensions");
console.log("Tarot natural-language report tests passed.");

const personality=tarot.draw("这个人的性格特质怎么样？","one",[{cardId:"M3",reversed:false}]);
assert.ok(personality.conclusion.includes("温柔体贴")&&personality.conclusion.includes("整体感觉"),"personality questions return concrete traits");
assert.ok(!personality.cards[0].detail.includes("牌义核心"),"card details do not recite glossary labels");
const whyCold=tarot.draw("她最近为什么突然对我冷淡？","communication",["M0","M1","M2","M3","M4"].map(cardId=>({cardId,reversed:false})));
assert.ok(whyCold.conclusion.length>20&&whyCold.cards.some(x=>x.position.includes("误会来源")&&x.detail.length>12),"why questions explain causes in plain language");
const attraction=tarot.draw("他喜欢我吗？","one",[{cardId:"M6",reversed:false}]);
assert.ok(/好感|吸引|不明确|不够/.test(attraction.conclusion),"direct affection questions receive a verdict");
const partner=tarot.draw("下一任伴侣是什么性格？","nextPartner");
const personalitySlot=partner.cards.find(x=>x.position.includes("性格"));
assert.ok(personalitySlot&&/温柔|理性|内敛|热情|稳重|成熟|开朗|独立|聪明|责任感|体贴/.test(personalitySlot.detail),"next-partner personality slot returns plain traits");
