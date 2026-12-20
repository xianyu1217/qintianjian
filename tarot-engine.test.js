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
assert.ok(/不能.*硬报月份/.test(attractionReport.conclusion),"no invented timing without a timing position");
const carReport=tarot.draw("我12月份能买到车吗？","five",["M5","m3-1","M18","M10","M1"].map(cardId=>({cardId,reversed:false})));
assert.ok(/有机会|不容易成|条件还不齐/.test(carReport.conclusion),"purchase question receives a yes-no direction");
assert.ok(!carReport.cards.some(x=>x.detail.includes("这段关系")),"non-relationship questions do not receive relationship boilerplate");
assert.ok(carReport.advice.includes("报价")||carReport.advice.includes("合同")||carReport.advice.includes("准备"),"purchase advice is practical");
const profileReport=tarot.draw("下一任伴侣大概是什么样？","nextPartner",["M0","M1","M3","M4","M5","M6","M7","M8","M9","M10","M11"].map(cardId=>({cardId,reversed:false})));
assert.ok(profileReport.conclusion.includes("外在：")&&profileReport.conclusion.includes("工作和生活：")&&profileReport.conclusion.includes("相遇场景："),"partner portrait answers concrete portrait dimensions");
assert.ok(!communication.conclusion.includes("本次不是只看单张牌")&&!communication.conclusion.includes("关键依据"),"reader-style conclusion avoids engine commentary");
assert.ok(!communication.cards.some(x=>x.detail.includes("【主问题】")||x.detail.includes("牌义核心")||x.detail.includes("现实核对：")),"card details avoid report-template labels");
assert.ok(!carReport.cards.some(x=>x.detail.includes("情绪容易放大猜测")&&x.detail.includes("购车前把预算")),"money obstacle does not append unrelated generic advice");
assert.ok(carReport.cards.find(x=>x.position==="关键阻碍").detail.includes("车况")||carReport.cards.find(x=>x.position==="关键阻碍").detail.includes("报价"),"car-purchase obstacle is interpreted in the car-buying context");
const affection=tarot.draw("他喜欢我吗？","one",[{cardId:"M6",reversed:false}]);
assert.ok(affection.conclusion.includes("有好感")&&affection.cards[0].detail.includes("有好感"),"affection question answers the other person's feelings directly");
assert.ok(!affection.advice.includes("把牌面指出的重点"),"single-card advice is not generic boilerplate");
assert.ok(!profileReport.conclusion.includes("。。")&&!profileReport.analysis.synthesis.includes("undefined"),"partner portrait report has clean wording and complete card references");
assert.ok(!profileReport.advice.includes("「识别与行动建议」"),"advice does not repeat the position label");

const financeTopicPriority=tarot.draw("我最近的钱财和对象方面的状况如何？","money",[
 {cardId:"M19",reversed:false},{cardId:"m3-4",reversed:false},{cardId:"M18",reversed:false},{cardId:"m3-8",reversed:false},{cardId:"M14",reversed:false}
]);
assert.equal(financeTopicPriority.topic,"money","explicit money question takes priority over ambiguous word 对象");
assert.ok(!financeTopicPriority.analysis.specialized.includes("关系分析专属结论"),"finance question must not receive a relationship-only conclusion");
assert.ok(!financeTopicPriority.conclusion.includes("对方："),"finance conclusion must not switch to partner-reading language");
assert.ok(!financeTopicPriority.cards.some(x=>/约会|暧昧|恋爱|好感/.test(x.detail)),"finance card details must not inherit romance scenarios");
const workObjectTopic=tarot.draw("我想了解对象最近的工作发展情况。","career",[
 {cardId:"M1",reversed:false},{cardId:"M4",reversed:false},{cardId:"m0-7",reversed:false},{cardId:"M18",reversed:false},{cardId:"M8",reversed:false}
]);
assert.equal(workObjectTopic.topic,"work","work question takes priority over ambiguous word 对象");
assert.ok(!workObjectTopic.analysis.specialized.includes("关系分析专属结论"),"work question must not receive a relationship-only conclusion");
assert.ok(!workObjectTopic.analysis.synthesis.includes("感情")&&!workObjectTopic.analysis.synthesis.includes("关系"),"work synthesis must not drift into relationship analysis");
assert.ok(!workObjectTopic.cards.some(x=>/约会|暧昧|恋爱|好感/.test(x.detail)),"work card details must not inherit romance scenarios");
const relationshipTopicStillWorks=tarot.draw("我和伴侣的感情接下来会怎样？","love",[
 {cardId:"M6",reversed:false},{cardId:"M14",reversed:false},{cardId:"M19",reversed:false},{cardId:"M2",reversed:false},{cardId:"M17",reversed:false}
]);
assert.equal(relationshipTopicStillWorks.topic,"love","explicit relationship questions retain relationship interpretation");

const timingThree=tarot.draw("我什么时候能收到录用通知？","three",[
 {cardId:"M1",reversed:false},{cardId:"M14",reversed:false},{cardId:"M19",reversed:false}
]);
assert.ok(/时间上看/.test(timingThree.conclusion)&&/约1—4周|约1—3个月|约3—6个月/.test(timingThree.conclusion),"ordinary three-card spread gives an approximate time window");
assert.ok(!/没有专门的时间位置，不能负责任地硬报月份/.test(timingThree.conclusion),"ordinary spread no longer refuses all timing guidance");
assert.ok(timingThree.analysis.specialized.includes("大致约")||timingThree.analysis.specialized.includes("参考范围为"),"specialized timing section must include an approximate window");
assert.ok(timingThree.analysis.synthesis.includes("大致约"),"whole-spread synthesis must agree with the direct timing answer");
const timingSpread=tarot.draw("我什么时候适合推进这件事？","timing",[
 {cardId:"M1",reversed:false},{cardId:"M14",reversed:false},{cardId:"M19",reversed:false}
]);
assert.ok(timingSpread.conclusion.includes("目前准备度")&&timingSpread.conclusion.includes("时机信号"),"timing spread interprets its dedicated time positions");
assert.ok(timingSpread.conclusion.includes("约"),"timing spread provides an approximate window");
const reversedTimingWindow=tarot.draw("我什么时候能看到结果？","timeline",[
 {cardId:"M19",reversed:true},{cardId:"M21",reversed:false},{cardId:"M14",reversed:false},{cardId:"M7",reversed:false}
]);
assert.ok(reversedTimingWindow.conclusion.includes("延迟或不稳定")&&reversedTimingWindow.conclusion.includes("约"),"reversed cards adjust the timing window instead of copying upright timing");
const moneyTiming=tarot.draw("我什么时候能存够买车的钱？","five",[
 {cardId:"M1",reversed:false},{cardId:"m3-4",reversed:false},{cardId:"M14",reversed:false},{cardId:"M19",reversed:false},{cardId:"M21",reversed:false}
]);
assert.ok(moneyTiming.conclusion.includes("现金流")||moneyTiming.cards.some(x=>/预算|资金|成本/.test(x.detail)),"financial timing remains tied to the asked money question");
for(const question of ["哪天能收到通知？","我几周内能落实这件事？","这件事多久以后会有结果？","我几月份能开始新工作？"]){
 const timed=tarot.draw(question,"one",[{cardId:"M19",reversed:false}]);
 assert.ok(timed.conclusion.includes("时间上看"),question+" must be recognized as a timing question");
 assert.ok(/大致约|大致先观察|大致接近|大致原本/.test(timed.conclusion),question+" must receive a qualified timing window");
}


const actorActionReading=tarot.draw("他会主动联系我吗？","love",[
 {cardId:"M19",reversed:false},
 {cardId:"M18",reversed:false},
 {cardId:"M6",reversed:false},
 {cardId:"M16",reversed:false},
 {cardId:"M21",reversed:false}
]);
assert.ok(actorActionReading.analysis.specialized.includes("对方行动判断"),"actor-action question gets its own judgment mode");
assert.ok(actorActionReading.analysis.specialized.includes("行动建议牌只说明你能做什么"),"advice card is explicitly excluded from claims about the other person's behavior");
assert.ok(!actorActionReading.analysis.specialized.includes("发展建议位世界（正位，提供正向支持"),"advice card cannot enter the other person's action evidence");
assert.ok(actorActionReading.analysis.specialized.includes("对方表现位月亮"),"the other person's behavior position is included as evidence");
assert.ok(actorActionReading.cards.length===5&&actorActionReading.cards.every(x=>x.detail&&x.detail.length>0),"every selected card retains a complete position-specific interpretation");
const noActorEvidence=tarot.draw("他会主动联系我吗？","one",[{cardId:"M19",reversed:false}]);
assert.ok(noActorEvidence.conclusion.includes("本牌阵没有设置对方表现位或结果位，不能判断对方是否会主动"),"a spread without an actor/result position does not invent an action prediction");
assert.equal(tarot.getQuestionIntent("对方什么时候会主动联系我？").actorAction,true,"timed contact questions retain the other-person action intent");
assert.equal(tarot.getQuestionIntent("她什么时候会回复我？").judgmentType,"timing","a timed reply question is classified as timing while retaining actor evidence");
assert.equal(tarot.getQuestionIntent("他什么时候会给我发消息？").actorAction,true,"timed message questions are recognized as another person's action");
const actorTiming=tarot.draw("对方什么时候会主动联系我？","love",[
 {cardId:"M19",reversed:false},
 {cardId:"M18",reversed:false},
 {cardId:"M6",reversed:false},
 {cardId:"M16",reversed:false},
 {cardId:"M21",reversed:false}
]);
assert.ok(actorTiming.conclusion.includes("时间上看")&&actorTiming.conclusion.includes("对方表现"),"actor-specific timing uses the other-person position");
assert.ok(!actorTiming.conclusion.includes("发展建议位的世界"),"the advice card cannot determine when the other person acts");
assert.ok(actorTiming.analysis.synthesis.includes("对方表现")&&!actorTiming.analysis.synthesis.includes("发展建议"),"timing synthesis excludes advice positions from actor timing evidence");
const actorTimingNoEvidence=tarot.draw("她什么时候会回复我？","self",[
 {cardId:"M19",reversed:false},{cardId:"M18",reversed:false},{cardId:"M6",reversed:false},{cardId:"M16",reversed:false},{cardId:"M21",reversed:false}
]);
assert.ok(actorTimingNoEvidence.conclusion.includes("没有设置对方表现位或结果位"),"actor timing without an actor/result position reports insufficient evidence");


const sameTimingCards=[
 {cardId:"M1",reversed:false},
 {cardId:"M14",reversed:false},
 {cardId:"M19",reversed:false}
];
const contactTimingDomain=tarot.draw("对方什么时候会主动联系我？","three",sameTimingCards);
const jobTimingDomain=tarot.draw("我什么时候能收到录用通知？","three",sameTimingCards);
const examTimingDomain=tarot.draw("我什么时候能看到考试成绩提升？","three",sameTimingCards);
const vehicleTimingDomain=tarot.draw("我什么时候能买到合适的车？","three",sameTimingCards);
assert.ok(/没有足够的时间线索|无法判断对方何时会主动|无法可靠判断对方何时会联系/.test(contactTimingDomain.analysis.specialized),"a three-card spread without an other-person or outcome position must not invent the other person’s contact date");
assert.ok(jobTimingDomain.analysis.specialized.includes("招聘")||jobTimingDomain.analysis.specialized.includes("面试"),"job timing translates the same cards into recruitment milestones");
assert.ok(examTimingDomain.analysis.specialized.includes("复习")||examTimingDomain.analysis.specialized.includes("模拟成绩"),"study timing translates the same cards into learning milestones");
assert.ok(vehicleTimingDomain.analysis.specialized.includes("看车")||vehicleTimingDomain.analysis.specialized.includes("车源"),"vehicle timing translates the same cards into purchase milestones");
assert.notEqual(contactTimingDomain.analysis.specialized,jobTimingDomain.analysis.specialized,"identical timing cards must not produce the same real-world timing explanation across domains");
assert.notEqual(jobTimingDomain.analysis.specialized,examTimingDomain.analysis.specialized,"job and study timing explanations must remain domain-specific");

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
const portraitPositions=["整体人物气质","外在形象与风格","工作与生活状态","感情经历与准备度","对你的吸引点","相遇渠道与场景","关系中的挑战","关系发展潜力"];
for(const position of portraitPositions){
 const card=partner.cards.find(x=>x.position===position);
 assert.ok(card&&card.detail.length>50&&/例如|现实中/.test(card.detail),position+" receives a concrete, position-specific life scenario");
}
assert.ok(partner.cards.find(x=>x.position==="相遇渠道与场景").detail.includes("朋友聚会")||partner.cards.find(x=>x.position==="相遇渠道与场景").detail.includes("工作合作")||partner.cards.find(x=>x.position==="相遇渠道与场景").detail.includes("课程培训"),"partner meeting scene gives realistic channels");
assert.ok(partner.cards.find(x=>x.position==="关系中的挑战").detail.includes("联系频率")||partner.cards.find(x=>x.position==="关系中的挑战").detail.includes("情绪表达"),"partner portrait describes concrete relationship friction");
const portraitSun=tarot.draw("下一任伴侣大概是什么样？","nextPartner",["M19","M9","M4","M1","M6","M8","M10","M14","M17","M20","M21"].map(cardId=>({cardId,reversed:false})));
assert.ok(partner.cards.find(x=>x.position==="整体人物气质").detail.includes("随性好奇"),"Fool portrait adds a card-specific character cue");
assert.ok(portraitSun.cards.find(x=>x.position==="整体人物气质").detail.includes("开朗直接"),"Sun portrait adds a different card-specific character cue");
assert.ok(!partner.cards.find(x=>x.position==="整体人物气质").detail.includes("开朗直接"),"portrait scenes do not reuse the same card-specific description");

const exam=tarot.draw("我能顺利通过这次考试吗？","study",[
 {cardId:"M19",reversed:false},
 {cardId:"m2-4",reversed:false},
 {cardId:"m3-8",reversed:false},
 {cardId:"M17",reversed:false},
 {cardId:"m1-5",reversed:false}
]);
assert.ok(exam.conclusion.includes("考试倾向于能通过"),"exam questions receive a direct pass/fail direction");
assert.ok(!exam.analysis.synthesis.includes("不是把牌义简单相加"),"synthesis avoids the same generic opening in every report");
assert.ok(exam.cards.every(x=>exam.analysis.positionAnalysis.includes(x.card+"（"+x.orientation+"）")),"the final position analysis includes every drawn card");
assert.ok(exam.cards.find(x=>x.position==="薄弱环节").detail.includes("基础知识")||exam.cards.find(x=>x.position==="薄弱环节").detail.includes("审题"),"study obstacle is interpreted as an academic weakness");
assert.ok(exam.cards.find(x=>x.position==="外部助力").detail.includes("教材")||exam.cards.find(x=>x.position==="外部助力").detail.includes("老师"),"study support is interpreted as learning resources");
assert.ok(!exam.cards.some(x=>/金钱|收入|资产|自我价值感/.test(x.detail)),"study reports do not drift into finance meanings");
const adviceLines=exam.advice.split("\n");
assert.equal(new Set(adviceLines).size,adviceLines.length,"repeated study advice is deduplicated");
assert.ok(!partner.analysis.synthesis.includes("\\n"),"partner synthesis uses real line breaks rather than literal slash-n text");

const interview=tarot.draw("我应该怎样准备面试？","career",[
 {cardId:"M1",reversed:false},{cardId:"M4",reversed:false},{cardId:"m0-7",reversed:false},{cardId:"M18",reversed:false},{cardId:"M8",reversed:false}
]);
assert.ok(interview.conclusion.includes("自我介绍")&&interview.conclusion.includes("工作案例"),"how-to career questions answer with concrete interview actions");
assert.ok(!interview.conclusion.includes("目前的情况是：目前的情况是："),"direct answers do not repeat introductory wording");
const family=tarot.draw("我和家人的矛盾怎么改善？","family",[
 {cardId:"M14",reversed:false},{cardId:"M4",reversed:false},{cardId:"m2-5",reversed:false},{cardId:"M18",reversed:false},{cardId:"M8",reversed:false},{cardId:"M6",reversed:false}
]);
assert.ok(family.conclusion.includes("家务")&&family.conclusion.includes("谁负责"),"family conflict advice gives a practical discussion point");
const travel=tarot.draw("这次旅行能顺利吗？","travel",[
 {cardId:"M7",reversed:false},{cardId:"m3-1",reversed:false},{cardId:"M19",reversed:false},{cardId:"M18",reversed:false},{cardId:"M14",reversed:false}
]);
assert.ok(travel.cards.find(x=>x.position==="潜在变数").detail.includes("天气")||travel.cards.find(x=>x.position==="潜在变数").detail.includes("交通"),"travel spread checks concrete itinerary risks");
const decision=tarot.draw("我该选择哪份工作？","decision",[
 {cardId:"M1",reversed:false},{cardId:"M19",reversed:false},{cardId:"M15",reversed:false},{cardId:"M18",reversed:false},{cardId:"M11",reversed:false}
]);
assert.ok(decision.cards.find(x=>x.position==="方案A的优势").detail.startsWith("方案A的优势在于"),"option A benefit is identified directly");
assert.ok(!decision.conclusion.includes("方案A的优势：方案A的优势在于"),"option labels are not repeated in the conclusion");

const scenarioMoney=tarot.draw("我12月份能买到车吗？","money",[
 {cardId:"M15",reversed:false},{cardId:"m3-4",reversed:false},{cardId:"m1-2",reversed:false},{cardId:"m3-6",reversed:false},{cardId:"M19",reversed:false}
]);
assert.ok(scenarioMoney.cards.every(x=>x.detail.includes("例如")),"financial cards include concrete purchase situations");
assert.ok(scenarioMoney.cards.find(x=>x.position==="主要支出压力").detail.includes("上牌")&&scenarioMoney.cards.find(x=>x.position==="主要支出压力").detail.includes("停车"),"car costs expand beyond the sticker price");
assert.ok(scenarioMoney.cards.find(x=>x.position==="潜在风险").detail.includes("事故维修记录")||scenarioMoney.cards.find(x=>x.position==="潜在风险").detail.includes("贷款手续费"),"purchase risks include concrete verification scenarios");
assert.ok(!scenarioMoney.cards.some(x=>/约会|恋爱|暧昧/.test(x.detail)),"financial scenarios do not drift into romance wording");
assert.ok(scenarioMoney.cards.find(x=>x.position==="稳妥行动").detail.includes("第三方检测")||scenarioMoney.cards.find(x=>x.position==="稳妥行动").detail.includes("总报价"),"purchase action expands into a realistic buying sequence");
assert.ok(communication.cards.find(x=>x.position==="对方的表现").detail.includes("主动开启话题")&&communication.cards.find(x=>x.position==="对方的表现").detail.includes("兑现约定"),"relationship scenarios describe observable behaviors");
assert.ok(exam.cards.find(x=>x.position==="准备方法").detail.includes("限时练习")&&exam.cards.find(x=>x.position==="准备方法").detail.includes("错题订正"),"study scenarios describe a usable revision routine");
assert.ok(family.cards.find(x=>x.position==="改善方向").detail.includes("试行一段时间"),"family scenarios give a realistic trial arrangement");
assert.ok(travel.cards.find(x=>x.position==="潜在变数").detail.includes("航班延误")||travel.cards.find(x=>x.position==="潜在变数").detail.includes("天气变化"),"travel scenarios include realistic disruptions");
const scenarioDeck=tarot.getDeck();
for(const c of scenarioDeck){
 const s=tarot.draw("我想了解这件事的情况","one",[{cardId:c.id,reversed:false}]);
 assert.ok(s.cards[0].detail.includes("放到现实")||s.cards[0].detail.includes("现实生活")||s.cards[0].detail.includes("问题可能")||s.cards[0].detail.includes("落实到行动"),c.name+" receives a scenario expansion");
}


const reversedMinor=minor.map(c=>tarot.draw("这张牌在我的问题中意味着什么？","one",[{cardId:c.id,reversed:true}]).cards[0].meaning);
assert.equal(new Set(reversedMinor).size,56,"all 56 minor arcana have card-specific reversed interpretations");
for(const c of minor){
 const up=tarot.draw("这张牌在我的问题中意味着什么？","one",[{cardId:c.id,reversed:false}]).cards[0];
 const rev=tarot.draw("这张牌在我的问题中意味着什么？","one",[{cardId:c.id,reversed:true}]).cards[0];
 assert.notEqual(up.meaning,rev.meaning,c.name+" upright and reversed meanings must differ");
 assert.ok(rev.meaning.length>20,c.name+" reversed meaning is substantive");
}
const timeCards=deck.map(c=>{
 const ids=[c.id,...deck.filter(x=>x.id!==c.id).slice(0,3).map(x=>x.id)];
 return tarot.draw("我什么时候能看到结果？","timeline",ids.map(cardId=>({cardId,reversed:false}))).analysis.specialized;
});
assert.equal(timeCards.length,78,"timing regression covers every card");
assert.ok(timeCards.every(x=>typeof x==="string"),"timing judgment returns a stable report value for every card");
for(const c of deck){
 const others=deck.filter(x=>x.id!==c.id).slice(0,3);
 const upright=tarot.draw("我什么时候能看到结果？","timeline",[
  {cardId:c.id,reversed:false},...others.map(x=>({cardId:x.id,reversed:false}))
 ]);
 const reversed=tarot.draw("我什么时候能看到结果？","timeline",[
  {cardId:c.id,reversed:true},...others.map(x=>({cardId:x.id,reversed:false}))
 ]);
 assert.ok(!upright.conclusion.includes("目前无法从牌面给出可靠时间范围"),c.name+" upright timing must map to a usable window");
 assert.ok(!reversed.conclusion.includes("目前无法从牌面给出可靠时间范围"),c.name+" reversed timing must map to a usable window");
 assert.ok(/大致约|大致先观察|大致短期|大致接近|大致旧事|大致原本/.test(upright.conclusion),c.name+" upright timing must include a concrete relative range");
 assert.ok(/大致约|大致先观察|大致短期|大致接近|大致旧事|大致原本/.test(reversed.conclusion),c.name+" reversed timing must include a concrete relative range");
}
const fastCardReversed=tarot.draw("我什么时候能收到消息？","timeline",[
 {cardId:"M19",reversed:true},{cardId:"M14",reversed:false},{cardId:"M1",reversed:false},{cardId:"M8",reversed:false}
]);
assert.ok(fastCardReversed.conclusion.includes("延迟或不稳定"),"reversed fast major arcana must adjust the timing rhythm");
const reversedTiming=tarot.draw("我什么时候能看到结果？","timeline",[
 {cardId:"M19",reversed:true},{cardId:"M21",reversed:false},{cardId:"M14",reversed:false},{cardId:"M7",reversed:false}
]);
assert.ok(reversedTiming.cards[0].reversed&&reversedTiming.cards[0].orientation==="逆位","reversed timing fixture preserves reversed orientation");
const mixedYesNo=tarot.draw("我能不能顺利完成这件事？","yesno",[
 {cardId:"M19",reversed:false},{cardId:"M16",reversed:false},{cardId:"M14",reversed:false}
]);
assert.ok(typeof mixedYesNo.analysis.specialized==="string"&&mixedYesNo.analysis.specialized.length>0,"yes/no questions produce a dedicated judgment section");
assert.ok(typeof mixedYesNo.conclusion==="string"&&mixedYesNo.conclusion.length>0,"yes/no questions receive a direct answer");

const personalityOneCard=tarot.draw("这个人的性格特质怎么样？","one",[{cardId:"m0-1",reversed:true}]);
assert.ok(personalityOneCard.conclusion.includes("逆位时"),"single-card personality question must use personality-specific reversed answer");
const majorReversalPersonality=deck.filter(c=>c.arcana==="大阿尔卡那");
for(const c of majorReversalPersonality){
 const up=tarot.draw("这个人的性格特质怎么样？","one",[{cardId:c.id,reversed:false}]).cards[0].detail;
 const rev=tarot.draw("这个人的性格特质怎么样？","one",[{cardId:c.id,reversed:true}]).cards[0].detail;
 assert.notEqual(up,rev,c.name+" reversed personality must be interpreted distinctly");
 assert.ok(/逆位时/.test(rev),c.name+" reversed personality includes a specific imbalance");
}
const minorReversedPersonalityDetails=[];
for(const c of minor){
 const up=tarot.draw("这个人的性格特质怎么样？","one",[{cardId:c.id,reversed:false}]).cards[0].detail;
 const rev=tarot.draw("这个人的性格特质怎么样？","one",[{cardId:c.id,reversed:true}]).cards[0].detail;
 assert.notEqual(up,rev,c.name+" minor reversed personality must differ from upright");
 assert.ok(/逆位时/.test(rev),c.name+" minor reversed personality explains its imbalance");
 minorReversedPersonalityDetails.push(rev);
}
assert.equal(new Set(minorReversedPersonalityDetails).size,56,"each minor card has its own reversed personality description");
assert.ok(personalityOneCard.conclusion.includes("逆位时"),"single-card personality conclusion includes the reversed interpretation");

const reversedScenarioTopics=[
 ["love","我和对方的关系接下来怎样？","love"],
 ["work","我最近的工作发展如何？","career"],
 ["money","我12月份能买到车吗？","money"],
 ["study","我能通过这次考试吗？","study"],
 ["family","我和家人的矛盾怎么改善？","family"],
 ["travel","这次旅行能顺利吗？","travel"],
 ["general","这件事接下来会怎样？","one"]
];
for(const [topic,question,spread] of reversedScenarioTopics){
 for(const c of deck){
  const spreadSize=spreads[spread].positions.length;
  const selected=[c,...deck.filter(x=>x.id!==c.id)].slice(0,spreadSize)
   .map(x=>({cardId:x.id,reversed:true}));
  const report=tarot.draw(question,spread,selected);
  assert.ok(report.cards[0].cardId===c.id&&report.cards[0].detail.includes("逆位"),c.name+" reversed "+topic+" reading must explain the reversed situation");
 }
}

const yesNoQuestions=["我能不能顺利完成这件事？","我能买到这辆车吗？","这份工作能拿到offer吗？"];
for(const q of yesNoQuestions){
 const r=tarot.draw(q,"yesno",[
  {cardId:"M19",reversed:false},{cardId:"M16",reversed:false},{cardId:"M14",reversed:false}
 ]);
 assert.ok(/偏向肯定|略偏肯定|偏向否定|略偏否定|机会与阻力并存|中性|有机会|不容易成|条件还不齐/.test(r.conclusion),"yes/no result uses weighted card judgment");
 assert.ok(r.analysis.specialized.includes("结果位是主依据")||r.analysis.specialized.includes("没有独立结果位"),"yes/no report explains position weighting");
}
for(const c of deck){
 const companions=deck.filter(x=>x.id!==c.id).slice(0,2);
 const r=tarot.draw("我能不能顺利完成这件事？","yesno",[
  {cardId:c.id,reversed:false},...companions.map(x=>({cardId:x.id,reversed:false}))
 ]);
 const rr=tarot.draw("我能不能顺利完成这件事？","yesno",[
  {cardId:c.id,reversed:true},...companions.map(x=>({cardId:x.id,reversed:false}))
 ]);
 assert.ok(r.analysis.specialized.includes(c.name)||r.conclusion.includes(c.name),c.name+" upright participates in a 78-card yes/no judgment");
 assert.ok(rr.analysis.specialized.includes(c.name)||rr.conclusion.includes(c.name),c.name+" reversed participates in a 78-card yes/no judgment");
}
const roleVocabulary=new Set(["现状","原因","内在","他人","外部","支持","阻碍","行动","结果","阶段","选项","主题"]);
for(const [spreadId,spread] of Object.entries(tarot.getSpreads())){
 for(const [position,guide] of spread.positions){
  const role=tarot.getPositionRole(position,guide);
  assert.ok(roleVocabulary.has(role),spreadId+" / "+position+" maps to a recognized semantic role");
 }
}
assert.equal(tarot.getPositionRole("外部限制","外部条件可能带来延误或成本"),"阻碍","external limitation is classified as an obstacle");
assert.equal(tarot.getPositionRole("外部助力","可以利用的外部支持"),"支持","external assistance is classified as support");
assert.equal(tarot.getPositionRole("潜在变数","可能造成延误的因素"),"阻碍","potential disruption is classified as an obstacle");
const judgmentTable=tarot.getJudgmentTable();
assert.equal(Object.keys(judgmentTable).length,78,"all 78 tarot cards have explicit yes/no values");
for(const [name,values] of Object.entries(judgmentTable)){
 assert.ok(Number.isFinite(values.upright)&&Number.isFinite(values.reversed),name+" has separate upright and reversed values");
 assert.ok(values.upright>=-1&&values.upright<=1&&values.reversed>=-1&&values.reversed<=1,name+" scores stay within bounded symbolic range");
}
const roleLogic=tarot.draw("我能不能顺利完成这件事？","yesno",[
 {cardId:"M19",reversed:false},{cardId:"M17",reversed:false},{cardId:"M14",reversed:false}
]);
assert.ok(roleLogic.conclusion.includes("结果位是主判断"),"outcome position is primary and support/obstacle positions modify it");
assert.ok(roleLogic.analysis.crossLinks.some(x=>x.includes("牌位因果链")),"cross-reading explains the causal order of spread positions");
assert.ok(roleLogic.analysis.crossLinks.some(x=>x.includes("结果位与支持位")),"cross-reading compares outcome and support cards");
assert.ok(roleLogic.analysis.crossLinks.some(x=>x.includes("结果位与阻碍位")),"cross-reading compares outcome and obstacle cards");
assert.ok(roleLogic.analysis.crossLinks.some(x=>x.includes("三方综合判断")),"cross-reading synthesizes outcome, support and obstacle together");


const timingQuestions=["我哪天能收到通知？","我几周内能落实这件事？","这件事多久以后会有结果？"];
for(const q of timingQuestions){
 const r=tarot.draw(q,"three",[
  {cardId:"M19",reversed:false},{cardId:"m0-11",reversed:false},{cardId:"m3-6",reversed:false}
 ]);
 assert.ok(r.conclusion.includes("时间上看"),"time conclusion has a direct timing answer");
 assert.ok(!r.conclusion.includes("undefined"),"time range must never be undefined");
 assert.ok(r.analysis.specialized.includes("约")||r.analysis.specialized.includes("观察"),"specialized timing includes an interpretable window");
}
for(const card of deck){
 const upright=tarot.draw("我什么时候能看到结果？","one",[{cardId:card.id,reversed:false}]);
 const reversed=tarot.draw("我什么时候能看到结果？","one",[{cardId:card.id,reversed:true}]);
 assert.ok(!upright.conclusion.includes("undefined"),card.name+" upright timing defined");
 assert.ok(!reversed.conclusion.includes("undefined"),card.name+" reversed timing defined");
}


/* Domain/intent regression: one card is evaluated differently by field and by question type. */
const sameCup={card:"圣杯五",suit:"圣杯",reversed:false};
assert.notEqual(
 tarot.getDomainAdjustment(sameCup,"love"),
 tarot.getDomainAdjustment(sameCup,"money"),
 "the same Cups card must not receive the same domain adjustment in love and money"
);
assert.notEqual(
 tarot.getDomainAdjustment({card:"星币八",suit:"星币",reversed:false},"study"),
 tarot.getDomainAdjustment({card:"星币八",suit:"星币",reversed:false},"love"),
 "Pentacles Eight must be more relevant to study/work-like accumulation than romance"
);
assert.equal(tarot.getQuestionIntent("这辆车适合我买吗？").judgmentType,"suitability","purchase suitability is not a success question");
assert.equal(tarot.getQuestionIntent("她会不会主动联系我？").judgmentType,"actor_action","another person's action is distinct from general success");
assert.equal(tarot.getQuestionIntent("我什么时候能买到车？").judgmentType,"timing","timing intent takes priority over success intent");
assert.equal(tarot.getQuestionIntent("这次考试能通过吗？").topic,"study","exam domain is identified");


/* Full deck coverage: every upright/reversed card has a finite, domain-aware profile. */
for(const card of tarot.getDeck()){
 for(const topic of ["love","work","money","study","travel","family"]){
  const upright=tarot.getDomainAdjustment({...card,reversed:false},topic);
  const reversed=tarot.getDomainAdjustment({...card,reversed:true},topic);
  assert.ok(Number.isFinite(upright)&&upright>=-0.24&&upright<=0.24,card.name+" "+topic+" upright domain profile");
  assert.ok(Number.isFinite(reversed)&&reversed>=-0.24&&reversed<=0.24,card.name+" "+topic+" reversed domain profile");
 }
}
assert.equal(tarot.getQuestionIntent("对方会不会主动推进这段关系？").judgmentType,"actor_action","actual other-person action is separated from relationship outcome");
assert.equal(tarot.getQuestionIntent("这份工作适合我长期做吗？").judgmentType,"suitability","work suitability is separated from job success");
assert.equal(tarot.getQuestionIntent("我能不能通过这次考试？").judgmentType,"success","exam pass question is classified as success");

/* Final-answer routing: suitability and another person's action must not be rewritten as purchase/pass success. */
const carSuitability=tarot.draw("这辆车适合我买吗？","yesno",[
 {cardId:"M19",reversed:false},{cardId:"M4",reversed:false},{cardId:"M15",reversed:true}
]);
assert.ok(/适合|适配度|利弊并存/.test(carSuitability.conclusion),"car purchase suitability receives an suitability verdict");
assert.ok(!/买成|买到|考试倾向|通过/.test(carSuitability.conclusion),"suitability answer is not overwritten by success wording");
const workSuitability=tarot.draw("这份工作适合我长期做吗？","yesno",[
 {cardId:"M4",reversed:false},{cardId:"M14",reversed:false},{cardId:"M16",reversed:true}
]);
assert.ok(/适合|适配度|利弊并存/.test(workSuitability.conclusion),"work suitability receives an suitability verdict");
assert.ok(!/考试倾向|通过/.test(workSuitability.conclusion),"work suitability is not rewritten as an exam result");
assert.equal(tarot.getQuestionIntent("她会不会主动联系我？").judgmentType,"actor_action","female pronoun action question is recognized");
assert.equal(tarot.getQuestionIntent("他是否会主动推进关系？").judgmentType,"actor_action","whether-he-will-act question is recognized");
assert.equal(tarot.getQuestionIntent("这辆车值不值得买？").yesno,true,"purchase suitability wording enters the direct judgment branch");
assert.equal(tarot.getQuestionIntent("这份工作适不适合我？").yesno,true,"nonstandard suitability wording enters the direct judgment branch");
assert.equal(tarot.getQuestionIntent("她愿不愿意主动联系我？").judgmentType,"actor_action","willingness-to-act wording is recognized as an action question");
const actorReport=tarot.draw("她会不会主动联系我？","love",[
 {cardId:"M19",reversed:false},{cardId:"M18",reversed:true},{cardId:"M2",reversed:false},{cardId:"M15",reversed:true},{cardId:"M14",reversed:false}
]);
assert.ok(actorReport.conclusion.includes("对方会不会把想法落实成行动"),"final relationship report uses the actor-action judgment path");
assert.ok(/实际行动|主动行动|行动倾向/.test(actorReport.conclusion),"actor-action report discusses observable action rather than generic relationship success");
const carWorth=tarot.draw("这辆车值不值得买？","yesno",[
 {cardId:"M19",reversed:false},{cardId:"M4",reversed:false},{cardId:"M15",reversed:true}
]);
assert.ok(carWorth.conclusion.includes("是否适合"),"worth-buying question is answered as suitability, not purchase success");



/* Explicit per-card minor arcana matrix: 56 unique cards x six independent domains. */
const minorProfiles=tarot.getMinorArcanaDomainProfile();
assert.equal(Object.keys(minorProfiles).length,56,"all 56 minor arcana have explicit individual domain profiles");
for(const card of minor){
 const profile=minorProfiles[card.name];
 assert.ok(profile,card.name+" has its own explicit domain profile");
 assert.deepEqual(Object.keys(profile).sort(),["family","love","money","study","travel","work"].sort(),card.name+" profile covers all six domains");
 for(const [domain,value] of Object.entries(profile)){
  assert.ok(Number.isFinite(value)&&value>=-0.1&&value<=0.1,card.name+" "+domain+" profile modifier is bounded");
 }
 assert.ok(new Set(Object.values(profile)).size>=3,card.name+" has meaningful cross-domain differentiation");
}
assert.notEqual(minorProfiles["权杖八"].travel,minorProfiles["权杖八"].love,"Wands Eight differentiates travel from love");
assert.ok(minorProfiles["星币王牌"].money>minorProfiles["星币王牌"].love,"Pentacles Ace emphasizes material resources");
assert.ok(minorProfiles["圣杯二"].love>minorProfiles["圣杯二"].money,"Cups Two emphasizes relationship connection");
assert.ok(minorProfiles["宝剑三"].love<minorProfiles["宝剑三"].study,"Swords Three distinguishes emotional hurt from study disruption");

/* Expanded natural-language intent recognition for real user phrasing. */
assert.equal(tarot.getQuestionIntent("这辆车适不适合买？").judgmentType,"suitability","colloquial vehicle suitability wording is recognized");
assert.equal(tarot.getQuestionIntent("这份工作是否应该继续做？").judgmentType,"suitability","whether-to-continue wording is treated as suitability");
assert.equal(tarot.getQuestionIntent("对方有没有可能主动联系我？").judgmentType,"actor_action","possibility of another person's initiative is an action question");
assert.equal(tarot.getQuestionIntent("她是否愿意主动推进关系？").judgmentType,"actor_action","willingness to take initiative is distinguished from relationship success");
assert.equal(tarot.getQuestionIntent("他会不会主动道歉？").judgmentType,"actor_action","specific observable action is recognized");


/* Final report semantics: advice positions must not be confused with another person's initiative. */
assert.equal(tarot.getPositionRole("行动建议","建议采取的行动"),"行动","an advice/action position is classified as an action role");
const suitabilityLensReport=tarot.draw("这辆车适不适合买？","yesno",[
 {cardId:"M19",reversed:false},{cardId:"M4",reversed:false},{cardId:"M15",reversed:true}
]);
assert.ok(/预算|全周期成本|资金余量/.test(suitabilityLensReport.conclusion),"vehicle suitability report translates suitability into concrete ownership costs");
const actionIntentReport=tarot.draw("对方有没有可能主动联系我？","love",[
 {cardId:"M19",reversed:false},{cardId:"M18",reversed:true},{cardId:"M2",reversed:false},{cardId:"M15",reversed:true},{cardId:"M14",reversed:false}
]);
assert.ok(/对方位置与结果位置|主动行动/.test(actionIntentReport.conclusion),"actor-action report distinguishes the other person's behavior from the querent's advice");


/* Explicit 78-card domain coverage: 22 Major + 56 Minor, all on the same six axes. */
const majorProfiles=tarot.getMajorArcanaDomainProfile();
assert.equal(Object.keys(majorProfiles).length,22,"all 22 Major Arcana have explicit individual domain profiles");
for(const name of ["愚人","魔术师","女祭司","皇后","皇帝","教皇","恋人","战车","力量","隐士","命运之轮","正义","倒吊人","死神","节制","恶魔","高塔","星星","月亮","太阳","审判","世界"]){
 const profile=majorProfiles[name];
 assert.ok(profile,name+" has a Major Arcana domain profile");
 assert.deepEqual(Object.keys(profile).sort(),["family","love","money","study","travel","work"].sort(),name+" profile covers all six domains");
 for(const [domain,value] of Object.entries(profile))assert.ok(Number.isFinite(value)&&value>=-0.1&&value<=0.1,name+" "+domain+" modifier is bounded");
 assert.ok(new Set(Object.values(profile)).size>=3,name+" has cross-domain differentiation");
}
assert.notEqual(tarot.getDomainAdjustment({card:"战车",reversed:false},"travel"),tarot.getDomainAdjustment({card:"战车",reversed:false},"money"),"Chariot has different practical modifiers for travel and money");
assert.notEqual(tarot.getDomainAdjustment({card:"恋人",reversed:false},"love"),tarot.getDomainAdjustment({card:"恋人",reversed:false},"work"),"Lovers differentiates relationship and work questions");



/* Money-domain narrative coverage across all 78 cards, five finance positions, and both orientations. */
for(const card of tarot.getDeck()){
 for(const position of ["当前财务基础","主要支出压力","潜在风险","可用资源","稳妥行动"]){
  const upright=tarot.getCardAnswer(card.name,"money",position,false);
  const reversed=tarot.getCardAnswer(card.name,"money",position,true);
  assert.ok(typeof upright==="string"&&upright.length>45,card.name+" money "+position+" upright narrative");
  assert.ok(typeof reversed==="string"&&reversed.length>45,card.name+" money "+position+" reversed narrative");
  assert.notEqual(upright,reversed,card.name+" money "+position+" orientation changes interpretation");
 }
}
assert.notEqual(tarot.getCardAnswer("权杖八","money","潜在风险"),tarot.getCardAnswer("星币八","money","潜在风险"),"same rank in different suits must have different financial implications");
assert.notEqual(tarot.getCardAnswer("太阳","money","当前财务基础"),tarot.getCardAnswer("高塔","money","当前财务基础"),"major arcana financial narratives must be individualized");

/* Study-domain narrative coverage: every card must produce an actual position-specific learning interpretation. */
for(const card of tarot.getDeck()){
 for(const [position,needle] of [["当前基础","基础"],["准备方法","复习"],["薄弱环节","补足"],["外部助力","助力"],["冲刺建议","执行"]]){
  const upright=tarot.getCardAnswer(card.name,"study",position,false);
  const reversed=tarot.getCardAnswer(card.name,"study",position,true);
  assert.ok(typeof upright==="string"&&upright.length>25,card.name+" study "+position+" upright narrative");
  assert.ok(typeof reversed==="string"&&reversed.length>25,card.name+" study "+position+" reversed narrative");
  assert.ok(upright.includes(needle),card.name+" study "+position+" is position-specific");
 }
}
assert.notEqual(tarot.getCardAnswer("战车","study","当前基础"),tarot.getCardAnswer("战车","travel","准备情况"),"same card must read differently in study and travel");
assert.match(tarot.getCardAnswer("宝剑三","study","薄弱环节"),/概念辨析|审题|逻辑步骤/,"Swords Three study interpretation identifies cognitive/answering weaknesses");
assert.match(tarot.getCardAnswer("星币八","study","准备方法"),/练习|训练|复习/,"Pentacles Eight study interpretation emphasizes deliberate practice");


/* Career-domain narrative coverage across the complete 78-card deck and distinct career spread positions. */
for(const card of tarot.getDeck()){
 for(const position of ["当前职业状态","机会与助力","阻力与风险","你可发挥的优势","行动策略"]){
  for(const reversed of [false,true]){
   const answer=tarot.getCardAnswer(card.name,"work",position,reversed);
   assert.ok(typeof answer==="string"&&answer.length>45,card.name+" work "+position+" narrative");
   assert.ok(/工作|职业|岗位|机会|职责|团队|能力|薪酬|求职|简历|项目|任务|专业/.test(answer),card.name+" work answer stays in career domain");
  }
 }
}
assert.notEqual(tarot.getCardAnswer("战车","work","当前职业状态"),tarot.getCardAnswer("战车","study","当前基础"),"same card must produce distinct career and study narratives");
assert.match(tarot.getCardAnswer("恶魔","work","阻力与风险"),/加班|职责|利益|工作量|绑定|限制/,"Devil career reading identifies exploitative work conditions");
assert.match(tarot.getCardAnswer("星币八","work","你可发挥的优势"),/技能|交付|专业|作品集/,"Eight of Pentacles career reading emphasizes craft and delivery");


/* Family and travel: every card gets a distinct, position-aware scenario in both orientations. */
const familyPositions=["你的家庭角色","对方/家人的表现","关系基础","未被表达的需求","冲突循环","改善方向"];
const travelPositions=["出行目的","准备情况","有利条件","潜在变数","稳妥建议"];
for(const card of tarot.getDeck()){
 for(const position of familyPositions){
  const up=tarot.getCardAnswer(card.name,"family",position,false);
  const rev=tarot.getCardAnswer(card.name,"family",position,true);
  assert.ok(up.length>65,card.name+" family "+position+" has a developed interpretation");
  assert.ok(rev.length>65,card.name+" reversed family "+position+" has a developed interpretation");
  assert.notEqual(up,rev,card.name+" family "+position+" changes with orientation");
  assert.ok(/家庭|家人|责任|相处|沟通|关系|需求|冲突/.test(up),card.name+" family answer stays in family context");
 }
 for(const position of travelPositions){
  const up=tarot.getCardAnswer(card.name,"travel",position,false);
  const rev=tarot.getCardAnswer(card.name,"travel",position,true);
  assert.ok(up.length>65,card.name+" travel "+position+" has a developed interpretation");
  assert.ok(rev.length>65,card.name+" reversed travel "+position+" has a developed interpretation");
  assert.notEqual(up,rev,card.name+" travel "+position+" changes with orientation");
  assert.ok(/出行|行程|交通|旅行|预算|证件|路线|预订/.test(up),card.name+" travel answer stays in travel context");
 }
}
for(const position of familyPositions){
 const outputs=tarot.getDeck().map(c=>tarot.getCardAnswer(c.name,"family",position,false));
 assert.equal(new Set(outputs).size,78,"family "+position+" distinguishes all 78 cards");
}
for(const position of travelPositions){
 const outputs=tarot.getDeck().map(c=>tarot.getCardAnswer(c.name,"travel",position,false));
 assert.equal(new Set(outputs).size,78,"travel "+position+" distinguishes all 78 cards");
}
assert.notEqual(tarot.getCardAnswer("圣杯二","family","关系基础"),tarot.getCardAnswer("圣杯五","family","关系基础"),"same suit family interpretation reflects card rank");
assert.notEqual(tarot.getCardAnswer("战车","travel","准备情况"),tarot.getCardAnswer("月亮","travel","准备情况"),"Major Arcana travel interpretation reflects individual card meaning");


/* Final judgment engine audit: all 78 cards feed domain-specific upright/reversed signals into real yes/no scoring. */
const judgmentDomains=[
 ["我和对方的关系会有进展吗？","love"],
 ["这份工作能顺利推进吗？","work"],
 ["近期财务状况会改善吗？","money"],
 ["这次考试能通过吗？","study"],
 ["这次旅行能顺利吗？","travel"],
 ["家里的矛盾能缓和吗？","family"]
];
for(const card of tarot.getDeck()){
 for(const [question,domain] of judgmentDomains){
  for(const reversed of [false,true]){
   const adjustment=tarot.getDomainAdjustment({card:card.name,reversed,suit:card.suit},""+domain);
   assert.ok(Number.isFinite(adjustment)&&adjustment>=-0.24&&adjustment<=0.24,card.name+" "+domain+" judgment adjustment is bounded");
  }
 }
}
const auditRows=[
 {card:"战车",suit:"权杖",reversed:false,position:"结果",role:"结果"},
 {card:"星币八",suit:"星币",reversed:false,position:"支持",role:"支持"},
 {card:"高塔",suit:"大阿尔卡那",reversed:true,position:"阻碍",role:"阻碍"}
];
const domainJudgments=judgmentDomains.map(([question])=>tarot.getJudgment(question,auditRows));
assert.equal(domainJudgments.length,6,"all six domains pass through the final judgment function");
assert.equal(new Set(domainJudgments.map(x=>x.topic)).size,6,"the final judgment function retains the question domain");
assert.equal(new Set(domainJudgments.map(x=>x.net.toFixed(5))).size>1,true,"the same cards produce domain-sensitive weighted judgments");
const travelJudgment=tarot.getJudgment("这次旅行能顺利吗？",auditRows);
const moneyJudgment=tarot.getJudgment("近期财务状况会改善吗？",auditRows);
assert.notEqual(travelJudgment.evidence[0].domainAdjustment,moneyJudgment.evidence[0].domainAdjustment,"the same card has a distinct travel and money effect in final scoring");
assert.ok(travelJudgment.evidence.every(x=>Number.isFinite(x.contribution)),"travel result includes weighted evidence contributions");


/* Family/travel rank-stage and domain-specific timing checkpoints. */
const familyAce=tarot.getCardAnswer("圣杯王牌","family","改善方向",false);
const familyTen=tarot.getCardAnswer("圣杯十","family","改善方向",false);
assert.notEqual(familyAce,familyTen,"family reading distinguishes a new arrangement from long-term responsibility");
assert.match(familyAce,/阶段细节：.*家庭中的新安排/,"family Ace includes a rank-specific practical scene");
const travelTwo=tarot.getCardAnswer("宝剑二","travel","准备情况",false);
const travelEight=tarot.getCardAnswer("宝剑八","travel","准备情况",false);
assert.notEqual(travelTwo,travelEight,"travel reading distinguishes route selection from movement");
assert.match(travelTwo,/阶段细节：.*两种路线/,"travel Two explains a concrete route choice");
const timingFixtures=[
 ["我什么时候能和对方确定关系？","love","稳定主动联系"],
 ["我什么时候能拿到工作结果？","work","书面 offer"],
 ["我什么时候能收到款项？","money","款项到账"],
 ["我什么时候能知道考试结果？","study","成绩公布"],
 ["我什么时候可以出发旅行？","travel","证件核验"],
 ["我什么时候能和家人缓和关系？","family","责任分工"]
];
for(const [question,topic,trigger] of timingFixtures){
 const report=tarot.draw(question,"timeline",["M19","M6","M14","M2"].map(cardId=>({cardId,reversed:false})));
 assert.equal(report.topic,topic,question+" classified into expected timing domain");
 assert.ok(report.analysis.synthesis.includes("现实触发点"),question+" includes a real-world timing checkpoint in synthesis");
 assert.ok(report.analysis.synthesis.includes(trigger),question+" uses domain-specific observable milestones in synthesis");
 assert.ok(report.conclusion.includes("现实触发点"),question+" includes timing checkpoints in the actual conclusion");
 assert.ok(report.conclusion.includes(trigger),question+" exposes the domain-specific milestone in the actual conclusion");
}


/* End-to-end spread report must include the new rank lens in the rendered position analysis. */
const familySpread=tarot.draw("我和家人的相处怎么改善？","family",[
 {cardId:"m1-0",reversed:false},{cardId:"m2-1",reversed:false},{cardId:"m3-2",reversed:true},
 {cardId:"m0-3",reversed:false},{cardId:"m1-4",reversed:false},{cardId:"m2-5",reversed:true}
]);
assert.ok(familySpread.analysis.positionAnalysis.includes("阶段细节："),"family spread exposes rank-specific reading in the report");
const travelSpread=tarot.draw("这次旅行准备得怎么样？","travel",[
 {cardId:"m2-1",reversed:false},{cardId:"m3-7",reversed:false},{cardId:"M7",reversed:false},
 {cardId:"m1-4",reversed:true},{cardId:"m0-5",reversed:false}
]);
assert.ok(travelSpread.analysis.positionAnalysis.includes("阶段细节："),"travel spread exposes rank-specific reading in the report");


/* Classifier vocabulary coverage: everyday money, employment, study and travel wording. */
const classifierFixtures=[
 ["我什么时候能拿到退款？","money"],
 ["这笔欠款什么时候能收回来？","money"],
 ["年底奖金能发下来吗？","money"],
 ["我这份实习能不能转正？","work"],
 ["今年有机会加薪或晋升吗？","work"],
 ["试用期结束后能顺利入职吗？","work"],
 ["今年考研能不能上岸？","study"],
 ["雅思考试能达到目标分数吗？","study"],
 ["毕业答辩能顺利通过吗？","study"],
 ["我的签证什么时候能下来？","travel"],
 ["这次航班和酒店安排会顺利吗？","travel"],
 ["这次回国行程能按计划完成吗？","travel"],
 ["这辆车适不适合我买？","money"],
 ["二手车值得入手吗？","money"],
 ["我什么时候可以提车？","money"],
 ["车贷能不能顺利批下来？","money"],
 ["我什么时候能涨工资？","work"],
 ["这次和老板谈加薪能成功吗？","work"],
 ["每个月工资什么时候到账？","money"]
];
for(const [question,domain] of classifierFixtures){
 assert.equal(tarot.classify(question),domain,question+" maps to the intended domain");
}


/* Actor-action judgment must not use the querent's advice/support cards as evidence about another person's initiative. */
const adviceOnlyAction=tarot.getJudgment("对方会不会主动联系我？",[
 {card:"太阳",suit:"大阿尔卡那",reversed:false,position:"行动建议",role:"行动"},
 {card:"恋人",suit:"大阿尔卡那",reversed:false,position:"有利条件",role:"支持"},
 {card:"星币十",suit:"星币",reversed:false,position:"资源支持",role:"支持"}
]);
assert.equal(adviceOnlyAction.evidence.length,0,"actor-action scoring does not infer the other person's initiative from advice or support cards");
assert.equal(adviceOnlyAction.confidence,"较低","actor-action question with no person/result evidence remains low confidence");
const carIntentVehicle=tarot.getQuestionIntent("这辆车能不能买？");
assert.equal(carIntentVehicle.topic,"money","vehicle suitability retains the money/vehicle domain");
assert.equal(carIntentVehicle.suitability,true,"whether a specific car is worth buying is treated as suitability, not purchase success");
const carSuitabilityReport=tarot.draw("这辆车适不适合我买？","yesno",[
 {cardId:"M19",reversed:false},{cardId:"m3-8",reversed:false},{cardId:"m2-4",reversed:true}
]);
const carSuitabilityJudgment=tarot.getJudgment("这辆车适不适合我买？",[
 {card:"太阳",suit:"大阿尔卡那",reversed:false,position:"最终结果",role:"结果"},
 {card:"星币八",suit:"星币",reversed:false,position:"现实条件",role:"支持"},
 {card:"高塔",suit:"大阿尔卡那",reversed:true,position:"主要风险",role:"阻碍"}
]);
assert.equal(carSuitabilityJudgment.judgmentType,"suitability","vehicle suitability uses the suitability scoring path");
assert.ok(carSuitabilityReport.analysis.specialized.includes("购车专项分析"),"vehicle suitability report includes concrete purchase checks");
const carSuccessReport=tarot.draw("我12月份能买到车吗？","five",["M5","m3-1","M18","M10","M1"].map(cardId=>({cardId,reversed:false})));
assert.ok(/购车计划|贷款审批|车况|交付条款/.test(carSuccessReport.conclusion),"vehicle acquisition success uses purchase-specific judgment instead of generic money wording");
const usedCarReport=tarot.draw("二手车值得入手吗？","yesno",[
 {cardId:"M8",reversed:false},{cardId:"m3-4",reversed:true},{cardId:"m2-7",reversed:false}
]);
assert.ok(usedCarReport.analysis.specialized.includes("购车专项分析"),"used-car report applies the same practical vehicle lens");
const carAcquisition=tarot.getQuestionIntent("我什么时候能买到车？");
assert.equal(carAcquisition.suitability,false,"when the car will be acquired remains a timing/acquisition question");
assert.equal(carAcquisition.time,true,"when the car will be acquired is classified as a timing question");
assert.equal(carAcquisition.judgmentType,"timing","vehicle acquisition timing does not fall into suitability or generic success");
const salaryTiming=tarot.getQuestionIntent("我什么时候能涨工资？");
assert.equal(salaryTiming.topic,"work","salary increase timing remains a work-domain question");
assert.equal(salaryTiming.time,true,"salary increase phrased as when is recognized as timing");
const adviceOnlyReport=tarot.draw("对方会不会主动联系我？","yesno",[
 {cardId:"M19",reversed:false},{cardId:"M6",reversed:false},{cardId:"m3-9",reversed:false}
]);
assert.ok(adviceOnlyReport.analysis.specialized.includes("对方行动判断"),"specialized report labels actor-action analysis separately");


/* Full 78-card × six-domain × twelve-position-role interpretation matrix. */
const interpretationDomains=["love","work","money","study","travel","family"];
const interpretationRoles=["现状","原因","他人","外部","内在","支持","阻碍","行动","结果","阶段","选项","主题"];
for(const card of deck){
 const roleAnswers=interpretationRoles.map(role=>tarot.getCardAnswer(card.name,"love",role,false));
 assert.equal(new Set(roleAnswers).size,interpretationRoles.length,card.name+" must change meaning across all spread roles");
 for(const role of interpretationRoles){
  const domainAnswers=interpretationDomains.map(domain=>tarot.getCardAnswer(card.name,domain,role,false));
  assert.equal(new Set(domainAnswers).size,interpretationDomains.length,card.name+" in "+role+" must change across all six domains");
 }
 for(const domain of interpretationDomains){
  const upright=tarot.getDomainAdjustment({card:card.name,suit:card.suit,reversed:false},domain);
  const reversed=tarot.getDomainAdjustment({card:card.name,suit:card.suit,reversed:true},domain);
  assert.ok(Number.isFinite(upright)&&Number.isFinite(reversed),card.name+" has finite upright/reversed domain modifiers in "+domain);
 }
}

/* Spread-position labels must express their actual decision function before time words are considered. */
const roleFixtures=[
 ["本月建议","行动"],["下一阶段机会","支持"],["下一阶段挑战","阻碍"],
 ["过去一年的收获","支持"],["需要告别的旧模式","阻碍"],["适合释放的部分","行动"],
 ["仍需看清的问题","阻碍"],["最终建议","行动"],["近期结果","结果"],
 ["采取行动后的可能趋势","结果"],["对方近期表现","他人"],["周三","阶段"]
];
for(const [position,expected] of roleFixtures){
 assert.equal(tarot.getPositionRole(position,""),expected,position+" maps to its real spread role");
}

/* Timed questions about another person's action may only use the other-person or outcome position. */
/* Colloquial calendar wording and named-person contact timing must activate actor-action timing logic. */
const colloquialContactTiming=tarot.getQuestionIntent("哪天她会给我发消息？");
assert.equal(colloquialContactTiming.time,true,"哪天 is recognized as a timing question");
assert.equal(colloquialContactTiming.actorAction,true,"a named person's message is recognized as their action");
const explicitContactTiming=tarot.getQuestionIntent("对方什么时候会主动联系我？");
assert.equal(explicitContactTiming.time,true,"explicit contact timing is recognized");
assert.equal(explicitContactTiming.actorAction,true,"explicit other-person initiative is recognized");
const receivedMessageTiming=tarot.getQuestionIntent("什么时候能收到她的消息？");
assert.equal(receivedMessageTiming.time,true,"received-message wording is recognized as timing");
assert.equal(receivedMessageTiming.actorAction,true,"waiting to receive her message is recognized as her action");
const querentInitiatedContact=tarot.getQuestionIntent("我什么时候联系她比较合适？");
assert.equal(querentInitiatedContact.actorAction,false,"the querent initiating contact is not misclassified as the other person’s action");
const messageTimingIntent=tarot.getQuestionIntent("哪天她会给我发消息？");
assert.equal(messageTimingIntent.topic,"love","message/contact timing is classified as relationship");
assert.equal(messageTimingIntent.actorAction,true,"message/contact timing is an actor-action question");
assert.equal(messageTimingIntent.time,true,"colloquial '哪天' is recognized as timing");
const timingOnlySpread=tarot.draw("哪天她会给我发消息？","timeline",[
 {cardId:"M19",reversed:false},{cardId:"M6",reversed:false},{cardId:"M14",reversed:false},{cardId:"M2",reversed:false}
]);
assert.ok(timingOnlySpread.conclusion.includes("无法判断对方何时会主动"),"time-stage cards cannot predict another person's initiative");
assert.match(timingOnlySpread.analysis.synthesis,/没有(?:设置)?对方表现位或结果位/,"narrative synthesis applies the same actor-evidence restriction");
const personEvidenceTiming=tarot.draw("哪天她会给我发消息？","love",[
 {cardId:"M19",reversed:false},{cardId:"M6",reversed:false},{cardId:"M14",reversed:false},{cardId:"M2",reversed:false},{cardId:"M17",reversed:false}
]);
assert.ok(personEvidenceTiming.conclusion.includes("对方表现"),"timed actor-action conclusion identifies the only eligible person-evidence position");
assert.ok(personEvidenceTiming.analysis.synthesis.includes("对方表现"),"timed actor-action synthesis uses the other-person position");
assert.ok(!personEvidenceTiming.analysis.synthesis.includes("有好感"),"actor-action timing does not substitute feelings for observable behavior");
assert.ok(personEvidenceTiming.analysis.synthesis.includes("实际发起联系"),"actor-action timing requires observable contact or a concrete arrangement");
assert.equal(tarot.classify("我什么时候能拿到offer？"),"work","offer acquisition belongs to the work domain");
/* When actor-action evidence exists, timing/current/obstacle positions still cannot score whether the other person will act. */
const actorEvidenceIsolation=tarot.getJudgment("对方什么时候会主动联系我？",[
 {card:"太阳",suit:"大阿尔卡那",reversed:false,position:"对方表现",role:"他人"},
 {card:"高塔",suit:"大阿尔卡那",reversed:false,position:"近期阶段",role:"阶段"},
 {card:"恶魔",suit:"大阿尔卡那",reversed:false,position:"现实阻碍",role:"阻碍"},
 {card:"星币十",suit:"星币",reversed:false,position:"当前状况",role:"现状"},
 {card:"月亮",suit:"大阿尔卡那",reversed:false,position:"最终结果",role:"结果"}
],{actorAction:true});
assert.deepEqual(actorEvidenceIsolation.evidence.map(x=>x.card.role).sort(),["他人","结果"],"actor-action scoring uses only other-person and outcome positions, even when other contextual positions are present");


/* The same difficult card must have distinct outcome, obstacle, other-person and advice readings. */
const towerRoleAnswers=["最终结果","主要阻碍","对方表现","最终建议"].map(position=>tarot.getCardAnswer("高塔","money",position,false));
assert.equal(new Set(towerRoleAnswers).size,4,"The Tower has four materially different role readings");
assert.ok(towerRoleAnswers[0].includes("结果")&&towerRoleAnswers[1].includes("卡住")&&towerRoleAnswers[2].includes("外在互动")&&towerRoleAnswers[3].includes("下一步做法"),"role readings state their distinct practical function");

/* Position-role precedence: temporal modifiers must not erase the actual decision function of a spread position. */
assert.equal(tarot.getPositionRole("近期结果","判断这件事在近期的最终走向"),"结果","a near-term result remains an outcome position");
assert.equal(tarot.getPositionRole("过去的阻碍","回看此前造成延误的困难"),"阻碍","a past obstacle remains an obstacle position");
assert.equal(tarot.getPositionRole("近期","未来两周的时间节奏"),"阶段","a pure time-window position remains a timing stage");
assert.equal(tarot.getPositionRole("未来三个月","观察未来三个月的阶段变化"),"阶段","a future time window is a timing stage, not an outcome position");
assert.equal(tarot.getPositionRole("未来结果","判断最终会落到什么局面"),"结果","an explicitly named future result remains an outcome position");
assert.equal(tarot.getPositionRole("对方近期表现","对方最近在现实互动中的行动"),"他人","a person's recent behavior remains an other-person evidence position");
assert.equal(tarot.getPositionRole("最终建议","接下来应采取的行动策略"),"行动","an advice position remains an action position");
