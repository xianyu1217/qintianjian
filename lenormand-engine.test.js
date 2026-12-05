const assert=require("node:assert/strict");
const lenormand=require("./lenormand-engine.js");
const deck=lenormand.getDeck();
assert.equal(deck.length,36,"Lenormand has exactly 36 cards");
assert.equal(new Set(deck.map(x=>x.id)).size,36,"all 36 Lenormand card IDs are unique");
const domains=["love","work","money","study","travel","family"];
for(const card of deck){
 const meanings=domains.map(domain=>lenormand.cardReading(card,false,domain,"核心","测试问题"));
 assert.equal(new Set(meanings).size,6,card.name+" has distinct contextual readings in all six core domains");
}

assert.equal(deck[0].name,"骑士");
assert.equal(deck[35].name,"十字架");
const spreads=lenormand.getSpreads();
assert.deepEqual(Object.keys(spreads),["single","pair","three","five","nine","tableau"]);
for(const [id,spread] of Object.entries(spreads)){
 const selection=deck.slice(0,spread.positions.length).map(x=>x.id);
 const result=lenormand.draw("我想了解这件事的发展",id,selection);
 assert.equal(result.cards.length,spread.positions.length,id+" draws the correct number of cards");
 assert.ok(result.conclusion.length>20,id+" returns a direct answer");
 assert.ok(result.analysis.synthesis.length>20,id+" returns pair-based synthesis");
 assert.ok(result.cards.every(c=>c.detail.length>20),id+" gives every card a contextual reading");
}
assert.equal(lenormand.classify("她什么时候会联系我？"),"love");
assert.equal(lenormand.classify("我什么时候能拿到offer？"),"work");
assert.equal(lenormand.classify("我什么时候能涨工资？"),"work");
assert.equal(lenormand.classify("每个月工资什么时候到账？"),"money");
assert.equal(lenormand.classify("工作上的人际关系会改善吗？"),"work");
assert.equal(lenormand.classify("她什么时候会联系我？"),"love");

assert.equal(lenormand.classify("我什么时候能买到车？"),"money");
assert.equal(lenormand.classify("考试能通过吗？"),"study");
assert.equal(lenormand.classify("下个月去日本旅行顺利吗？"),"travel");
assert.equal(lenormand.classify("家里的关系会改善吗？"),"family");
const actor=lenormand.draw("她什么时候会联系我？","three",[1,24,27]);
assert.equal(actor.intent.actorAction,true,"timed contact question is recognized as another person’s action");
assert.equal(actor.intent.time,true,"timed contact question retains its timing intent");
assert.ok(actor.conclusion.includes("联系")||actor.conclusion.includes("互动"));
const actorNoEvidence=lenormand.draw("她什么时候会联系我？","three",[5,21,36]);
assert.ok(actorNoEvidence.conclusion.includes("不能直接断定"));
const money=lenormand.draw("我什么时候能买到车？","three",[34,21,27]);
assert.equal(money.topic,"money");
assert.ok(money.cards[0].detail.includes("现金")||money.cards[0].detail.includes("财务"));
const combinations=[
 [[24,9],"示好、邀约、浪漫互动"],
 [[24,25],"感情与承诺相连"],
 [[27,19],"官方、机构或公司发出的正式文件"],
 [[34,23],"资金流失"],
 [[31,33],"关键问题得到清楚解决"]
];
for(const [[a,b],expected] of combinations){
 const actual=lenormand.pairMeaning(deck[a-1],deck[b-1],"general");
 assert.ok(actual.includes(expected),a+"+"+b+" has a specific Lenormand combination");
}
const tableau=lenormand.draw("整体人生近况","tableau",deck.map(c=>c.id));
assert.equal(tableau.cards.length,36);
assert.ok(tableau.analysis.specialized.includes("人物牌"));
assert.equal(tableau.analysis.pairs.length,107,"4×9 Grand Tableau uses horizontal, vertical and diagonal adjacency without row-wrap errors");
assert.ok(tableau.analysis.specialized.includes("4×9布局"),"Grand Tableau report explains spatial layout");
assert.ok(tableau.analysis.specialized.includes("骑士跳位"),"Grand Tableau includes knight-move relations");
assert.ok(tableau.cards[0].house==="骑士","Grand Tableau cards are read in houses");
const nine=lenormand.draw("这件事的发展","nine",deck.slice(0,9).map(x=>x.id));
assert.equal(nine.analysis.pairs.length,20,"nine-box reads horizontal, vertical and diagonal neighbours only");
assert.ok(nine.analysis.synthesis.includes("三牌连读"),"nine-box includes row and column triplet lines");
const five=lenormand.draw("这件事的发展","five",deck.slice(0,5).map(x=>x.id));
assert.equal(five.analysis.pairs.length,4,"five-card cross reads the core against each arm, not a false straight line");
assert.ok(five.analysis.pairs.every(x=>x.cards[0]===five.cards[0].name),"five-card combinations anchor on the core card");
assert.ok(five.cards.every(x=>x.house===null),"small spreads do not receive Grand Tableau houses");

console.log("Lenormand engine tests passed: 36 cards, 6 spreads, domains, timing, actor evidence, combinations and tableau.");
