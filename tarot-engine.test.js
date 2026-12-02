const assert=require("node:assert/strict");
const tarot=require("./tarot-engine.js");
const deck=tarot.getDeck();
assert.equal(deck.length,78,"complete 78-card deck");
assert.equal(new Set(deck.map(x=>x.id)).size,78,"unique card ids");
assert.equal(new Set(deck.map(x=>x.name)).size,78,"unique card names");
for(const [spread,count] of [["one",1],["three",3],["five",5]]){
 const result=tarot.draw("未来三个月我的感情发展如何？",spread);
 assert.equal(result.cards.length,count,spread+" card count");
 assert.equal(new Set(result.cards.map(x=>x.cardId)).size,count,spread+" no duplicate draw");
 assert.ok(result.conclusion.includes("【主问题的直接回答】")&&result.conclusion.includes("【关键依据】")&&result.conclusion.includes("【行动重点】"),spread+" answer-first synthesis");
 assert.ok(result.analysis && result.analysis.positionAnalysis.length>20,spread+" structured analysis");
 assert.ok(result.cards.every(c=>c.detail.includes("【主问题】")&&c.detail.includes("【本位置小问题】")&&c.detail.includes("【本位置如何回答主问题】")),spread+" main question and sub-question interpretation");
 assert.ok(result.cards.every(c=>typeof c.reversed==="boolean"),spread+" explicit orientation flag");
 assert.ok(result.external.length>10,spread+" external context compatibility");
 assert.ok(result.advice.length>20,spread+" actionable advice");
}

const car=tarot.draw("我12月份能买到车吗？","five");
assert.ok(car.conclusion.includes("【购车专项分析】"),"car purchase question receives dedicated synthesis");
assert.ok(car.cards.every(c=>c.detail.includes("【购车问题落点】"),"each car reading card uses the car-specific lens");
const reconciliation=tarot.draw("前任会不会回来复合？","love");
assert.ok(reconciliation.cards.every(c=>c.detail.includes("【复合问题落点】"),"reconciliation cards distinguish repair from nostalgia");
const interview=tarot.draw("我这次面试能拿到offer吗？","career");
assert.ok(interview.conclusion.includes("【求职面试专项分析】"),"job interview receives dedicated synthesis");
const exam=tarot.draw("这次考试能通过吗？","study");
assert.ok(exam.conclusion.includes("【考试学业专项分析】"),"exam question receives dedicated synthesis");
\nconst spreadLibrary=tarot.getSpreads();
const minorDraws=deck.filter(c=>c.arcana==="小阿尔卡那").map(c=>tarot.draw("细化小阿尔卡那牌义","one",[{cardId:c.id,reversed:false}]).cards[0].meaning);
assert.equal(new Set(minorDraws).size,56,"all minor arcana cards have differentiated suit-rank meanings");
assert.ok(Object.keys(spreadLibrary).length>=65,"large searchable spread library");
for(const [id,definition] of Object.entries(spreadLibrary)){
 const result=tarot.draw("测试问题："+definition.name,id);
 assert.equal(result.cards.length,definition.positions.length,id+" exact position count");
 assert.ok(definition.fit.length>8,id+" suitable question guidance");
 assert.ok(definition.desc.length>8,id+" spread description");
 assert.ok(definition.positions.every(p=>p[0]&&p[1]),id+" every position explained");
 assert.ok(result.cards.every(c=>c.positionGuide&&c.positionGuide.length>0&&!c.positionGuide.includes("本位置聚焦")),id+" draw resolves every generic position placeholder");
 assert.ok(result.analysis && result.analysis.suitCounts && Array.isArray(result.analysis.crossLinks) && result.analysis.crossLinks.length===0,id+" no adjacent-card linking");
 assert.ok(result.cards.every(c=>c.detail.includes("【主问题】"+result.question)&&c.detail.includes("【本位置小问题】"+c.position)&&typeof c.positionRole==="string"),id+" interprets each spread sub-question against main question");
}
assert.equal(tarot.classify("我什么时候能谈恋爱"),"love");
assert.equal(tarot.classify("我什么时候能找到工作"),"work");
assert.equal(tarot.classify("我什么时候能买车"),"money");
assert.equal(tarot.classify("我和父母的关系怎么改善"),"family");
assert.equal(tarot.classify("这次旅行是否顺利"),"travel");
const partner=tarot.draw("下一任伴侣大概是什么样？","nextPartner");
assert.equal(partner.cards.find(c=>/相遇/.test(c.position)).positionRole,"支持","meeting-scene position recognized");
assert.equal(partner.cards.find(c=>c.position==="关系中的挑战").positionRole,"阻碍","relationship challenge recognized");
assert.equal(partner.cards.find(c=>c.position==="关系发展潜力").positionRole,"结果","relationship potential recognized");

const apple=tarot.draw("如何改善双方的亲密沟通与体验？","apple");
assert.ok(apple.conclusion.includes("【吃苹果牌阵专项综合】"),"apple spread produces dedicated synthesis");
assert.ok(apple.analysis.specialized.includes("明确、自愿、持续的同意"),"apple synthesis prioritizes consent and safety");
const nextPartner=tarot.draw("下一任伴侣大概是什么样？","nextPartner");
assert.ok(nextPartner.conclusion.includes("【下一任伴侣画像专项综合】"),"next partner spread produces a complete profile synthesis");
assert.ok(nextPartner.analysis.specialized.includes("相遇渠道与场景"),"next partner synthesis includes meeting context");

const ex=tarot.draw("前任现在会不会联系我？","ex");
assert.equal(ex.cards.find(c=>/对方/.test(c.position)).positionRole,"他人","other-person behavior position recognized");
const repair=tarot.draw("这段关系还适合继续修复吗？","reconciliation");
assert.equal(repair.cards.at(-1).positionRole,"结果","repair suitability position recognized");

const timeResult=tarot.draw("我什么时候能买到车？","timeline");
assert.ok(timeResult.conclusion.includes("【时间判断专属结论】"),"time questions receive dedicated timing analysis");
assert.ok(timeResult.analysis.specialized.includes("不换算成确定月份"),"timing avoids fabricated exact dates");
const loveResult=tarot.draw("他还喜欢我吗？","love");
assert.ok(loveResult.conclusion.includes("【关系分析专属结论】"),"relationship questions receive dedicated relationship analysis");
assert.ok(loveResult.analysis.specialized.includes("不能替代直接沟通"),"relationship analysis avoids claiming mind-reading");
const choiceResult=tarot.draw("方案A还是方案B更适合我？","decision");
assert.ok(choiceResult.conclusion.includes("【方案比较专属结论】"),"choice questions receive dedicated comparison analysis");
const yesNoResult=tarot.draw("我三个月内能不能脱单？","three");
assert.ok(yesNoResult.conclusion.includes("【是非判断专属结论】"),"yes/no questions receive dedicated decision analysis");
assert.ok(yesNoResult.analysis.specialized.includes("不是统计概率"),"yes/no output does not misrepresent a score as probability");

const deep=tarot.draw("我该如何判断这段关系的真实发展？","love",[
 {cardId:"M6",reversed:true},{cardId:"m1-5",reversed:false},{cardId:"m2-2",reversed:true},{cardId:"m3-4",reversed:false},{cardId:"M14",reversed:false}
]);
assert.ok(deep.cards.every(c=>c.detail.includes("【本位置的牌面解读】")&&c.detail.includes("牌义核心：")&&c.detail.includes("现实核验：")),"each card includes applied interpretation and reality check");
assert.ok(deep.cards.every(c=>c.detail.length>260),"each card interpretation has substantive detail");
assert.ok(!deep.conclusion.includes("专属判断已结合对应牌位单独给出"),"no empty specialized-answer placeholder");
\n
const cross=tarot.draw("我该如何处理目前的感情问题？","love",[
 {cardId:"m1-0",reversed:false},{cardId:"m1-1",reversed:true},{cardId:"M6",reversed:false},{cardId:"m2-4",reversed:true},{cardId:"M14",reversed:false}
]);
assert.ok(cross.analysis.crossLinks.length>0,"cross-check analysis is generated");
assert.ok(cross.analysis.polarity&&cross.analysis.majorTheme,"overall structure includes polarity and major arcana themes");
\nassert.throws(()=>tarot.draw("","three"),/请先填写/);
assert.throws(()=>tarot.draw("测试","unknown"),/有效的牌阵/);

const manual=tarot.draw("手动选牌测试","three",[{cardId:"M0",reversed:false},{cardId:"M1",reversed:true},{cardId:"M2",reversed:false}]);
assert.deepEqual(manual.cards.map(x=>x.cardId),["M0","M1","M2"]);
assert.deepEqual(manual.cards.map(x=>x.orientation),["正位","逆位","正位"]);
assert.throws(()=>tarot.draw("重复选牌","three",[{cardId:"M0"},{cardId:"M0"},{cardId:"M2"}]),/不能重复/);
const yesno=tarot.draw("我能不能顺利通过这次面试？","yesno");
assert.ok(yesno.conclusion.includes("【是非判断专属结论】"),"yes/no spread gives a focused tendency");
const genericYesNo=tarot.draw("我三个月内能不能脱单？","three");
assert.ok(genericYesNo.conclusion.includes("没有独立结果位")&&genericYesNo.conclusion.includes("【是非判断专属结论】"),"yes/no questions receive a cautious tendency even in a non-outcome spread");
const year=tarot.draw("我今年整体发展如何？","year");
assert.ok(year.cards.length===13&&year.cards.every(c=>c.detail.includes("我今年整体发展如何")),"annual spread keeps the main question in every monthly sub-question");
console.log("Tarot tests passed: 78 cards, all spread positions, main/sub-question interpretation, no adjacent links, manual selection and validation.");
