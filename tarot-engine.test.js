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
 assert.ok(r.conclusion.length>100&&r.conclusion.includes("主问题的直接回答")&&r.conclusion.includes("整组牌的连贯解读"),id+" direct answer and whole-spread synthesis");
 assert.ok(r.analysis.synthesis&&r.analysis.synthesis.length>100,id+" narrative synthesis");
 assert.ok(r.cards.every(c=>c.detail&&c.detail.length>60&&c.detail.includes("【直接回答】")),id+" each card directly answers its position");
 assert.ok(r.cards.every(c=>c.detail.includes(c.position)&&c.detail.includes(c.positionGuide)&&c.detail.includes("【直接回答】")),id+" card interpretation answers its position");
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
 assert.ok(r.analysis&&r.conclusion.includes("主问题的直接回答")&&Array.isArray(r.analysis.crossLinks),q+" direct report");
 assert.ok(r.cards.every(c=>c.detail.includes("【主问题】"+q)&&c.detail.includes("【本位置小问题】")),q+" question- and position-aware card details");
}
const manual=tarot.draw("我该如何处理目前的感情问题？","love",[
 {cardId:"M6",reversed:true},{cardId:"m1-5",reversed:false},{cardId:"m2-2",reversed:true},{cardId:"m3-4",reversed:false},{cardId:"M14",reversed:false}
]);
assert.equal(manual.cards.length,5,"manual card selection still works");
assert.ok(manual.advice,"manual selection includes action guidance");
assert.ok(manual.analysis.positionAnalysis&&manual.analysis.crossLinks,"manual selection includes full position and cross-card analysis");
assert.throws(()=>tarot.draw("","three"),/请先填写/);
console.log("Tarot natural-language report tests passed.");

const personality=tarot.draw("这个人的性格特质怎么样？","one",[{cardId:"M3",reversed:false}]);
assert.ok(personality.conclusion.includes("温柔体贴")&&personality.conclusion.includes("性格整体"),"personality questions return concrete traits");
assert.ok(!personality.cards[0].detail.includes("牌义核心"),"card details do not recite glossary labels");
const whyCold=tarot.draw("她最近为什么突然对我冷淡？","communication",["M0","M1","M2","M3","M4"].map(cardId=>({cardId,reversed:false})));\nassert.ok(whyCold.conclusion.includes("主要原因")&&whyCold.cards.some(x=>x.position.includes("误会来源")&&x.detail.includes("直接回答")),"why questions explain causes in plain language");\nconst attraction=tarot.draw("他喜欢我吗？","one",[{cardId:"M6",reversed:false}]);
assert.ok(/偏向|倾向|机会/.test(attraction.conclusion),"direct affection questions receive a verdict");
const partner=tarot.draw("下一任伴侣是什么性格？","nextPartner");
const personalitySlot=partner.cards.find(x=>x.position.includes("性格"));
assert.ok(personalitySlot&&/温柔|理性|内敛|热情|稳重|成熟|开朗|独立|聪明|责任感|体贴/.test(personalitySlot.detail),"next-partner personality slot returns plain traits");
