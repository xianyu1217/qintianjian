const assert=require("node:assert/strict");
const tarot=require("./tarot-engine.js");
require("./tarot-narrative.js");
const sample=tarot.draw("我最近三个月能谈恋爱吗？","three",[
 {cardId:"m3-4",reversed:false},
 {cardId:"m1-6",reversed:true},
 {cardId:"m2-5",reversed:false}
]);
assert.equal(sample.cards.length,3,"three-card spread keeps its original three positions");
assert.deepEqual(sample.cards.map(x=>x.position),tarot.getSpreads().three.positions.map(x=>x[0]),"narrative layer does not alter spread positions");
assert.ok(sample.conclusion.length>30,"direct answer is substantive");
assert.ok(sample.conclusion.includes("恋爱")||sample.conclusion.includes("感情"),"direct answer addresses the asked relationship question");
assert.ok(sample.cards.every(x=>x.detail.length>25),"each card receives a readable situation-based interpretation");
assert.ok(sample.analysis.synthesis.length>80,"cross-card synthesis explains the development");
assert.ok(sample.advice.length>50,"advice is specific and actionable");
assert.ok(!/【主问题】|【本位置小问题】|现实核对：|牌义核心：|建议方向/.test(sample.cards.map(x=>x.detail).join(" ")+sample.advice),"report does not expose internal labels or generic advice headings");
assert.ok(!sample.analysis.synthesis.includes("undefined"),"synthesis has no missing values");
const work=tarot.draw("我最近三个月能找到新工作吗？","three",[
 {cardId:"m3-4",reversed:false},{cardId:"m1-6",reversed:true},{cardId:"m2-5",reversed:false}
]);
assert.ok(work.conclusion!==sample.conclusion,"same cards answer different domains differently");
assert.ok(work.advice!==sample.advice,"advice follows the actual question domain");
const why=tarot.draw("她为什么突然不联系我？","communication",[
 {cardId:"M18",reversed:false},{cardId:"M5",reversed:true},{cardId:"M6",reversed:false},{cardId:"M14",reversed:false},{cardId:"M17",reversed:false}
]);
assert.ok(why.conclusion.includes("原因")||why.conclusion.includes("事情"),"why question receives a cause-oriented answer");
assert.ok(why.cards.length===5,"five-card spread remains five cards");
const one=tarot.draw("他喜欢我吗？","one",[{cardId:"M6",reversed:false}]);
assert.equal(one.cards.length,1,"single-card spread remains single card");
assert.ok(one.analysis.synthesis.length>30,"single-card reading explains the limits of one card without inventing a spread");
console.log("Tarot consultative narrative tests passed.");
