const assert=require("node:assert/strict");
const tarot=require("./tarot-engine.js");
require("./tarot-report-enhancer.js");
const deck=tarot.getDeck();
assert.equal(deck.length,78,"78-card deck");
assert.equal(new Set(deck.map(x=>x.id)).size,78,"unique card ids");
const spreads=tarot.getSpreads();
assert.ok(Object.keys(spreads).length>=65,"spread catalogue");
for(const [id,spread] of Object.entries(spreads)){
 const r=tarot.draw("我想了解"+spread.name+"的情况",id);
 assert.equal(r.cards.length,spread.positions.length,id+" exact card count");
 assert.ok(r.report&&r.report.headline&&r.report.verdict&&r.report.overall&&r.report.crossAnalysis,id+" complete structured plain-language report");
 assert.ok(r.conclusion.length>100&&r.conclusion.includes("主问题的直接回答")&&r.conclusion.includes("整组牌的综合判断"),id+" direct answer and synthesis");
 assert.ok(r.cards.every(c=>c.detail&&c.detail.length>100),id+" each card has a full explanation");
 assert.ok(r.cards.every(c=>c.detail.includes(c.card)&&c.detail.includes(c.position)),id+" card interpretation uses card and position");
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
 assert.ok(r.report&&r.conclusion.includes("主问题的直接回答")&&r.report.overall&&r.report.crossAnalysis,q+" direct report");
 assert.ok(r.cards.every(c=>c.detail.includes("你问的是")&&c.detail.includes(q)&&c.detail.includes("本位置小问题")),q+" question- and position-aware card details");
}
const manual=tarot.draw("我该如何处理目前的感情问题？","love",[
 {cardId:"M6",reversed:true},{cardId:"m1-5",reversed:false},{cardId:"m2-2",reversed:true},{cardId:"m3-4",reversed:false},{cardId:"M14",reversed:false}
]);
assert.equal(manual.cards.length,5,"manual card selection still works");
assert.ok(manual.report.actionLine,"manual selection includes action guidance");
assert.ok(manual.report.positionAnalysis&&manual.report.crossAnalysis,"manual selection includes full position and cross-card analysis");
assert.throws(()=>tarot.draw("","three"),/请先填写/);
console.log("Tarot natural-language report tests passed.");
