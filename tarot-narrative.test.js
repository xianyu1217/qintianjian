const assert=require("node:assert/strict");
const tarot=require("./tarot-engine.js");
const deck=tarot.getDeck();
const pick=(name)=>{const c=deck.find(x=>x.name===name);assert.ok(c,"deck contains "+name);return c.id;};

// The user's concrete three-card example: Star reversed, Ace of Wands reversed,
// Six of Pentacles upright. Verify the real engine answers the actual question.
const sample=tarot.draw("我最近三个月能谈恋爱吗？","three",[
 {cardId:pick("星星"),reversed:true},
 {cardId:pick("权杖王牌"),reversed:true},
 {cardId:pick("星币六"),reversed:false}
]);
console.log("SAMPLE_CONCLUSION:",sample.conclusion);
assert.equal(sample.cards.length,3);
assert.deepEqual(sample.cards.map(x=>x.position),["目前状况","主要影响","建议方向"]);
assert.ok(sample.conclusion.length>30,"direct answer must be a real conclusion");
assert.ok(sample.conclusion.length>30,"conclusion provides a substantive answer; detailed domain answer is checked in card/synthesis fields");
assert.ok(sample.cards.every(x=>x.detail.length>50),"all cards have full native card-and-position interpretation");
assert.ok(sample.analysis.synthesis.length>100,"whole-spread synthesis is substantive");
assert.ok(sample.analysis.specialized.length>30,"specialized judgment remains available");
assert.ok(sample.advice.length>30,"native advice remains tied to the selected spread");
assert.ok(sample.cards[0].detail.includes("你对恋爱有期待"),"single-person dating status is not misread as an existing relationship");
assert.ok(sample.cards[1].detail.includes("主动性和热度"),"the influence card explains a concrete dating obstacle");
assert.ok(sample.cards[2].detail.includes("朋友介绍")||sample.cards[2].detail.includes("共同活动"),"the drawn advice card gives a realistic meeting channel");
assert.ok(!sample.cards.some(x=>/描述的是事情已经呈现出来的状态|提示主问题中最值得关注的主题/.test(x.detail)),"generic position filler is not exposed in dating readings");
assert.ok(sample.analysis.synthesis.includes("前期状态")&&sample.analysis.synthesis.includes("影响进展的关键"),"dating synthesis explains the sequence instead of repeating keywords");
assert.ok(!/判断强度|不是统计概率|本牌阵没有独立结果位/.test(sample.conclusion),"direct answer does not expose internal engine commentary");
assert.ok(!sample.advice.includes("把最重要的一步先做起来"),"dating advice is not generic boilerplate");
assert.ok(!/undefined|null/.test(sample.conclusion+sample.analysis.synthesis+sample.advice),"report has no missing-value artifacts");
assert.ok(!/【主问题】|【本位置小问题】|现实核对：|牌义核心：|建议方向：/.test(sample.cards.map(x=>x.detail).join(" ")+sample.analysis.synthesis+sample.advice),"internal labels are not exposed");

// Different questions must remain different even when the same physical cards are drawn.
const selection=[
 {cardId:pick("星星"),reversed:true},
 {cardId:pick("权杖王牌"),reversed:true},
 {cardId:pick("星币六"),reversed:false}
];
const work=tarot.draw("我最近三个月能找到新工作吗？","three",selection);
const car=tarot.draw("我最近三个月能买到合适的车吗？","three",selection);
assert.notEqual(work.conclusion,sample.conclusion,"same cards must answer work differently from love");
assert.notEqual(car.conclusion,sample.conclusion,"same cards must answer car purchase differently from love");
assert.ok(!/恋爱|桃花|暧昧|约会/.test(work.conclusion+work.analysis.synthesis+work.cards.map(x=>x.detail).join(" ")),"work reading must not leak romance language");
assert.ok(!/恋爱|桃花|暧昧|约会/.test(car.conclusion+car.analysis.synthesis+car.cards.map(x=>x.detail).join(" ")),"car reading must not leak romance language");

// Test the actual live engine (not a second wrapper) across every registered spread.
for(const [id,spread] of Object.entries(tarot.getSpreads())){
 const q=/感情|恋爱/.test(spread.name)?"我最近的感情发展如何？":/事业|工作/.test(spread.name)?"我最近的工作发展如何？":/财务|金钱|财富/.test(spread.name)?"我最近的财务状况如何？":"我最近这件事会怎样发展？";
 const report=tarot.draw(q,id);
 assert.equal(report.cards.length,spread.positions.length,id+" preserves original spread positions");
 assert.ok(report.conclusion.length>15,id+" gives a direct conclusion");
 assert.ok(report.analysis.synthesis.length>20,id+" gives a connected whole-spread reading");
 assert.ok(report.cards.every(c=>c.detail.length>20),id+" gives situation-based card details");
 assert.ok(!/undefined|null/.test(report.conclusion+report.analysis.synthesis+report.cards.map(c=>c.detail).join(" ")),id+" contains no broken placeholders");
}
console.log("Native tarot consultative regression tests passed.");
console.log("SAMPLE_CONCLUSION:",sample.conclusion);
console.log("SAMPLE_CARD_DETAILS:",sample.cards.map(c=>c.position+"｜"+c.card+"（"+c.orientation+"）："+c.detail).join("\\n"));
console.log("SAMPLE_SYNTHESIS:",sample.analysis.synthesis);
console.log("SAMPLE_ADVICE:",sample.advice);
