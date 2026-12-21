const assert=require("node:assert/strict");const fs=require("node:fs");const vm=require("node:vm");const L=require("./lenormand-engine.js");
const page=fs.readFileSync(require("node:path").join(__dirname,"lenormand/index.html"),"utf8");
const inlineScripts=[...page.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]);
assert.equal(inlineScripts.length,1,"Lenormand page must have one inline application script");
new vm.Script(inlineScripts[0],{filename:"lenormand/index.html"});
assert.equal(L.cards.length,36);assert.equal(Object.keys(L.spreadDefinitions).length,22);assert.equal(L.detectDomain("我12月能买到车吗？"),"car");assert.equal(L.detectDomain("考试能通过吗？"),"exam");assert.equal(L.detectDomain("她会主动联系我吗？"),"general","a bare contact question must not be assumed romantic");
assert.equal(L.detectDomain("她是我女朋友，她会主动联系我吗？"),"love","explicit partner context should classify as love");
assert.equal(L.detectDomain("走失的猫还能找回来吗？"),"petlost");
assert.equal(L.detectDomain("我家猫最近身体状态怎么样？"),"general","ordinary pet-care questions must not be misclassified as lost-pet searches");
const r=L.interpret({question:"我能顺利通过考试吗？",spread:"three",cards:[26,31,33]});assert.equal(r.domain,"考试");assert.equal(r.cards.length,3);assert.ok(r.pairReadings.length>=3);assert.match(r.answer,/考试|成绩|知识/);
assert.ok(!r.positions[0].reading.includes("牌意深层"),"position report must omit standalone card meaning");
assert.ok(r.cards[0].core.includes("建设性一面")&&r.cards[0].core.includes("需要防的是"),"card summary must retain balanced deep meaning");
for(let id=1;id<=36;id++){
 const audit=L.interpret({question:"这段感情会怎样发展？",spread:"three",cards:[id,31,33]});
 assert.ok(!audit.positions[0].reading.includes("牌意深层"),"all 36 card panels must omit standalone meanings: "+id);
 assert.ok(audit.cards[0].core.length>70,"all 36 cards must provide substantive domain-aware card meanings: "+id);
 assert.ok(audit.positions[0].reading.includes(audit.cards[0].domainEvent),"position reading must ground the card in a concrete domain event: "+id);
 assert.ok(audit.positions[0].reading.length>100,"all 36 card positions must retain developed question-focused readings: "+id);
}
const gt=L.interpret({question:"感情发展如何？",spread:"grand_tableau",querent:"女人",cards:Array.from({length:36},(_,i)=>i+1)});assert.equal(gt.type,"grand_tableau");assert.equal(gt.rows.length,4);assert.equal(gt.columns.length,9);assert.ok(gt.person.knight.length>0);assert.equal(gt.houses.length,36);

 // v0.9.45: browser report and copied report must both expose the same event model.
 assert.match(page,/具体事件推演｜整体发展脉络/);
 assert.match(page,/r\.eventModel\?\.narrative/);
 assert.ok(page.includes("r.eventModel.stages"),"event stages must render in the browser report");
assert.ok(page.includes("结果与过程分析"),"regular spread result/process audit must render");
assert.ok(page.includes("stageRiskEvidence"),"process risk evidence must be visible and copyable");


 // v0.9.62: reports expose the expanded traditional meaning and domain event for every drawn card.
 for(const [domain,question] of [["love","感情发展如何？"],["work","工作进展如何？"],["money","财务情况如何？"],["exam","考试能通过吗？"],["car","我能顺利买到车吗？"],["investment","这笔投资风险如何？"],["home","买房交易能落实吗？"],["travel","这次出行顺利吗？"],["lost","物品能找回来吗？"]]){
  const report=L.interpret({question,domain,spread:"three",cards:[1,27,31]});
  assert.ok(report.cards.every(c=>c.core.length>70),domain+" must expose expanded card meanings in report");
  assert.ok(report.cards.every(c=>c.domainEvent&&c.domainEvent.length>4),domain+" must expose domain-specific event meanings");
 }
 const workSequence=L.interpret({question:"工作能落实吗？",domain:"work",spread:"three",cards:[1,12,27]});
 assert.match(workSequence.pairReadings.find(x=>x.cards.join("-")==="骑士-鸟").meaning,/工作消息|招聘|沟通|确认/);
 assert.match(workSequence.pairReadings.find(x=>x.cards.join("-")==="鸟-信").meaning,/沟通|书面|通知|文件/);
 const loveSequence=L.interpret({question:"会遇到合适的人吗？",domain:"love",spread:"three",cards:[18,27,24]});
 assert.match(loveSequence.pairReadings.find(x=>x.cards.join("-")==="狗-信").meaning,/朋友|熟人/);
 assert.match(loveSequence.pairReadings.find(x=>x.cards.join("-")==="信-心").meaning,/消息|情感|好感/);
 assert.match(loveSequence.pairReadings.find(x=>x.cards.join("-")==="狗-信").meaning,/朋友|熟人/);

// 0.9.62: the same card must express a different concrete event in each domain,
 // and the position text must not collapse to one repeated generic paragraph.
 const domainEventSamples=["love","work","money","exam","car","investment","home","lost","travel","timing","general"];
 for(let id=1;id<=36;id++){
  const samples=domainEventSamples.map(domain=>L.interpret({question:"交叉检查",domain,spread:"three",cards:[id,31,33]}));
  const events=samples.map(x=>x.cards[0].domainEvent);
  assert.equal(new Set(events).size,domainEventSamples.length,"card "+id+" must have domain-specific event meanings");
  const readings=samples.map(x=>x.positions[0].reading);
  assert.equal(new Set(readings).size,domainEventSamples.length,"card "+id+" position reading must vary by domain");
 }

console.log("Lenormand engine tests passed.");
for(const [spread,def] of Object.entries(L.spreadDefinitions)){
 if(spread==="grand_tableau") continue;
 const cards=Array.from({length:def.count},(_,i)=>i+1);
 const report=L.interpret({question:"测试"+def.name,spread,cards});
 assert.equal(report.positions.length,def.count,spread+" positions");
 assert.equal(report.spreadName,def.name);
}
assert.equal(L.interpret({question:"他会联系我吗？",spread:"relationship",cards:[1,12,24,28,6,21,31]}).positions[3].label,"对方可观察的态度");
assert.equal(L.interpret({question:"我的车能顺利买到吗？",spread:"car",cards:[15,34,3,5,14,27,22,31,33]}).domain,"购车");
assert.throws(()=>L.interpret({question:"失物在哪里？",spread:"lost",cards:[1,2,3]}),/需要9张牌/);

assert.equal(L.questionIntent("他会主动联系我吗？"),"action");
assert.equal(L.questionIntent("这份工作适不适合我？"),"suitability");
const action=L.interpret({question:"她会主动联系我吗？",spread:"three",cards:[1,12,31]});
assert.equal(action.spreadAnalysis.intent,"action");
assert.match(action.spreadAnalysis.verdict,/没有单独设置实际行动位/);
assert.equal(action.spreadAnalysis.intentEvidence.hasDedicatedActionPosition,false);
assert.equal(action.spreadAnalysis.intentEvidence.total,0,"a trigger and outcome must not be used to infer a real action when the spread has no action slot");
const decision=L.interpret({question:"我应该选哪个方案？",spread:"decision",cards:[31,33,21,8,15]});
assert.ok(decision.spreadAnalysis.special.includes("方案"));
const car=L.interpret({question:"我能顺利买到车吗？",spread:"car",cards:[15,34,3,5,14,27,22,31,33]});
assert.ok(car.spreadAnalysis.special.includes("车况"));

for(const [spread,def] of Object.entries(L.spreadDefinitions)){
 if(spread==="grand_tableau") continue;
 const cards=Array.from({length:def.count},(_,i)=>i+1);
 const report=L.interpret({question:"测试"+def.name,spread,cards});
 assert.equal(report.positions.length,def.count,spread+" positions");
 assert.equal(report.spreadName,def.name);
}
assert.ok(L.interpret({question:"她会联系我吗？",spread:"contact",cards:[29,24,6,1,27]}).spreadAnalysis.special.includes("联系意愿"));
assert.ok(L.interpret({question:"我们还有机会复合吗？",spread:"reconciliation",cards:[24,29,28,8,18,21,31]}).spreadAnalysis.special.includes("分开根源"));
assert.ok(L.interpret({question:"我什么时候会遇到桃花？",spread:"romance",cards:[24,9,20,28,12,21,31]}).spreadAnalysis.special.includes("桃花时间"));
assert.ok(L.interpret({question:"对方是不是有第三者？",spread:"thirdparty",cards:[24,28,7,12,6,22,27,21,31]}).spreadAnalysis.special.includes("证据链"));

assert.equal(L.detectDomain("对方是不是有第三者？"),"love");
assert.equal(L.detectDomain("我什么时候可以买房？"),"home");
assert.equal(L.detectDomain("这笔投资能赚钱吗？"),"investment");

const composed=L.pairRead(L.cards[4],L.cards[20],"love");
assert.ok(composed.meaning.length>12);
assert.ok(["curated","compositional"].includes(composed.source));
assert.equal(L.pairRead(L.cards[0],L.cards[26],"work").source,"curated");
const triplet=L.tripletRead(L.cards[0],L.cards[5],L.cards[26],"love",0);
assert.equal(triplet.cards.length,3);
assert.ok(triplet.reading.includes("核对"));
const gt2=L.interpret({question:"我的感情发展如何？",spread:"grand_tableau",querent:"女人",cards:Array.from({length:36},(_,i)=>i+1)});
assert.equal(gt2.corners.length,4);
assert.equal(gt2.diagonals.length,2);
assert.equal(gt2.person.around.length,5);
assert.equal(gt2.houses.length,36);
assert.equal(gt2.houseOfCard.length,36);
assert.ok(gt2.evidence.length>=5);
assert.ok(gt2.proximity);
assert.ok(gt2.person.nearestOpportunities.length>0);

assert.equal(L.detectDomain("我想买一套房子"),"home");
const feelings=L.interpret({question:"他对我是什么想法？",spread:"feelings",cards:[28,24,18,6,31]});
assert.equal(feelings.spreadAnalysis.intent,"feelings");
assert.match(feelings.spreadAnalysis.verdict,/好感|顾虑|态度/);
assert.equal(L.interpret({question:"我什么时候买房？",spread:"housing",cards:[4,15,17,19,25,27,21,1,31]}).domain,"房产／居住");
assert.equal(L.interpret({question:"我什么时候能买到车？",spread:"car",cards:[15,34,3,5,14,27,22,31,33]}).spreadAnalysis.positionEvidence[8].weight,1,"outcome position is doubled once, not again by the final-card multiplier");

const forward=L.pairRead(L.cards[0],L.cards[26],"work");
const reverse=L.pairRead(L.cards[26],L.cards[0],"work");
assert.equal(forward.source,"curated");
assert.equal(reverse.source,"compositional");
assert.notEqual(forward.meaning,reverse.meaning,"Lenormand pair order must change the reading");
assert.equal(L.pairRead(L.cards[14],L.cards[33],"money").classes[0],"resource");
assert.equal(L.pairRead(L.cards[24],L.cards[18],"love").classes[0],"relationship");
assert.equal(L.pairRead(L.cards[24],L.cards[18],"work").classes[0],"agreement");
const positionSpecific=L.interpret({question:"这笔投资能赚钱吗？",spread:"nine",cards:[15,34,3,5,14,27,22,31,33]});
assert.match(positionSpecific.positions[0].reading,/资金|资源|支持/);
assert.match(positionSpecific.positions[4].reading,/工作|策略|岗位/);
const grandNarrative=L.interpret({question:"我什么时候能买到车？",spread:"grand_tableau",querent:"女人",cards:Array.from({length:36},(_,i)=>i+1)});
assert.equal(typeof grandNarrative.answer,"string");
assert.ok(grandNarrative.answer.length>60);
assert.equal(typeof grandNarrative.judgement.judgement,"string");
assert.equal(grandNarrative.domain,"购车");
for(let a=1;a<=36;a++)for(let b=1;b<=36;b++){
 if(a===b)continue;
 const pair=L.pairRead(L.cards[a-1],L.cards[b-1],"general");
 assert.equal(pair.cards.length,2);
 assert.ok(pair.meaning.length>0);
}

assert.equal(L.questionIntent("我什么时候能买到车？"),"timing");
assert.equal(L.questionIntent("他什么时候会主动联系我？"),"timing");
assert.equal(L.questionIntent("他会主动联系我吗？"),"action");
const timedCar=L.interpret({question:"我什么时候能买到车？",spread:"car",cards:[15,34,3,31,14,27,22,21,33]});
assert.equal(timedCar.spreadAnalysis.intent,"timing");
assert.match(timedCar.spreadAnalysis.verdict,/触发点|延后|成熟/);
const roleAware=L.interpret({question:"考试能通过吗？",spread:"exam",cards:[26,31,16,31,21,6,27,33,31]});
assert.equal(roleAware.positions[3].role,"risk");
assert.equal(roleAware.spreadAnalysis.positionEvidence[3].value,0,"a positive card in a weakness slot must not be counted as an independent support");
assert.equal(roleAware.positions[8].role,"outcome");
assert.equal(roleAware.spreadAnalysis.positionEvidence[8].value,2,"outcome position must carry additional weight");
assert.equal(roleAware.spreadAnalysis.positionEvidence[8].weight,1,"outcome positions are already doubled in value and must not be doubled again");
assert.equal(roleAware.spreadAnalysis.points,roleAware.spreadAnalysis.positionEvidence.reduce((sum,x)=>sum+x.value*x.scoreWeight,0),"reported points must match the single-application position weights");

const contactStrong=L.interpret({question:"她会主动联系我吗？",spread:"contact",cards:[29,24,6,1,27]});
assert.equal(contactStrong.positions[1].role,"motivation","wanting to contact is an internal motive, not proof of actual action");
assert.equal(contactStrong.spreadAnalysis.roleCrossCheck.action.some(x=>x.position===2),false,"the desire slot must not be counted as an action slot");
assert.equal(contactStrong.spreadAnalysis.roleCrossCheck.trigger.some(x=>x.position===4),true,"the contact trigger must remain independently evaluated");
assert.ok(contactStrong.spreadAnalysis.intentEvidence);
assert.equal(contactStrong.spreadAnalysis.intentEvidence.outcome,"信");
assert.match(contactStrong.spreadAnalysis.verdict,/有联系意愿|实际行动/);
const contactWeak=L.interpret({question:"她会主动联系我吗？",spread:"contact",cards:[29,6,21,23,8]});
assert.match(contactWeak.spreadAnalysis.verdict,/观望|行动条件偏弱/);
const timingSoon=L.interpret({question:"我什么时候能买到车？",spread:"timing",cards:[1,1,4,27,31]});
assert.ok(timingSoon.spreadAnalysis.intentEvidence.total>=2);
assert.match(timingSoon.spreadAnalysis.verdict,/窗口打开|触发条件较近/);
const timingDelayed=L.interpret({question:"我什么时候能买到车？",spread:"timing",cards:[1,6,21,8,36]});
assert.ok(timingDelayed.spreadAnalysis.intentEvidence.total<=-2);
assert.match(timingDelayed.spreadAnalysis.verdict,/延迟因素/);

const ordinaryLove=L.interpret({question:"我们关系会怎样发展？",spread:"three",cards:[24,18,25]});
assert.equal(ordinaryLove.timing,null,"non-timing questions must not receive an unrelated timing forecast");
assert.equal(ordinaryLove.intent,"general");
const explicitTiming=L.interpret({question:"我什么时候能买到车？",spread:"car",cards:[15,34,3,31,14,27,22,21,33]});
assert.equal(typeof explicitTiming.timing,"string","timing questions should receive a timing section");
const timingSpread=L.interpret({question:"这件事发展如何？",spread:"timing",cards:[1,2,3,27,31]});
assert.equal(typeof timingSpread.timing,"string","the dedicated timing spread should retain its timing section");


// 0.9.20: action questions use spread-defined action/trigger positions and subject-specific evidence.
const relationshipActionRoleAudit=L.interpret({question:"他会主动联系我吗？",spread:"relationship",cards:[24,28,7,12,18,21,31]});
assert.equal(relationshipActionRoleAudit.intent,"action");
assert.ok(relationshipActionRoleAudit.spreadAnalysis.intentEvidence.actionPositions.some(x=>x.position===4),"relationship spread's explicit action position must drive the action judgement");
assert.ok(Array.isArray(relationshipActionRoleAudit.spreadAnalysis.intentEvidence.triggerPositions),"trigger evidence must be represented separately even when this spread has no trigger slot");
const contactActionRoleAudit=L.interpret({question:"他会联系我吗？",spread:"contact",cards:[24,8,31,12,21]});
assert.equal(contactActionRoleAudit.spreadAnalysis.intentEvidence.trigger,"鸟","contact spread keeps its dedicated trigger-position evidence");
const paymentActionRoleAudit=L.interpret({question:"对方会不会付款？",spread:"money",cards:[15,34,27,23,21,33,31,34,8]});
assert.equal(paymentActionRoleAudit.intent,"action");
assert.equal(paymentActionRoleAudit.spreadAnalysis.intentEvidence.actionSubject,"付款");
assert.equal(paymentActionRoleAudit.spreadAnalysis.intentEvidence.hasDedicatedActionPosition,false,"a collection slot is fulfillment evidence, not an actual action slot");
assert.equal(paymentActionRoleAudit.spreadAnalysis.intentEvidence.actionPositions.length,0);
assert.ok(paymentActionRoleAudit.spreadAnalysis.intentEvidence.fulfillmentPositions.some(x=>x.position===6&&x.role==="collection"));
assert.ok(paymentActionRoleAudit.spreadAnalysis.intentEvidence.outcomeScore<=0,"a weak final card must not be hidden by positive process cards");
assert.equal(L.version,"0.9.139");
// v0.9.96: natural Chinese phrasing must resolve the right domain and judgment intent.
assert.equal(L.detectDomain("我和他之后会怎么样？"),"love");
assert.equal(L.detectDomain("我和她之后会怎么样？"),"love");
assert.equal(L.detectDomain("客户会付款吗？"),"money");
assert.equal(L.questionIntent("招聘方会录用我吗？"),"success");
assert.equal(L.questionIntent("客户会付款吗？"),"action");
assert.equal(L.questionIntent("同事会帮我吗？"),"action");
assert.equal(L.questionIntent("合作方会协助我完成交付吗？"),"action");

// v0.9.88: first-person grammar alone never identifies the querent; future partners are not current partners.
assert.equal(L.classifyPersonRole(L.cards[27],{question:"我什么时候能升职？",domain:"work",spread:"three",position:"相关人物"}).role,"unknown");
assert.equal(L.classifyPersonRole(L.cards[28],{question:"我最近的感情发展如何？",domain:"love",spread:"three",position:"相关人物"}).role,"unknown");
assert.equal(L.classifyPersonRole(L.cards[27],{question:"我什么时候能遇到正缘？",domain:"love",spread:"grand_tableau",position:"未来感情对象（待识别）；心宫位"}).role,"future_love_object");
const futurePartnerRole=L.classifyPersonRole(L.cards[28],{question:"我想知道未来伴侣是什么样的人？",domain:"love",spread:"romance",position:"未来对象特征"}).role;
assert.equal(futurePartnerRole,"future_love_object");
assert.equal(L.classifyPersonRole(L.cards[27],{question:"我喜欢的人会联系我吗？",domain:"love",spread:"three",position:"相关人物"}).role,"love_object");
// v0.9.96: pronoun-led relationship questions identify only the referenced gendered person.
assert.equal(L.classifyPersonRole(L.cards[27],{question:"我和他之后会怎么样？",domain:"love",spread:"grand_tableau",position:"相关人物"}).role,"love_object");
assert.equal(L.classifyPersonRole(L.cards[28],{question:"我和他之后会怎么样？",domain:"love",spread:"grand_tableau",position:"相关人物"}).role,"unknown");
assert.equal(L.classifyPersonRole(L.cards[28],{question:"我和她之后会怎么样？",domain:"love",spread:"grand_tableau",position:"相关人物"}).role,"love_object");
assert.equal(L.classifyPersonRole(L.cards[27],{question:"我和她之后会怎么样？",domain:"love",spread:"grand_tableau",position:"相关人物"}).role,"unknown");
assert.equal(L.classifyPersonRole(L.cards[27],{question:"我的老板会批准吗？",domain:"work",spread:"grand_tableau",position:"招聘方／经办人／管理方；熊宫位"}).role,"work_handler");

assert.equal(L.version,"0.9.139");
assert.equal(L.questionIntent("他会主动推进这段关系吗？"),"action");
assert.equal(L.questionIntent("对方会不会回复我的消息？"),"action");
const paymentAction=L.interpret({question:"对方会不会付款？",spread:"three",cards:[15,27,34]});
assert.equal(paymentAction.intent,"action");
assert.equal(paymentAction.spreadAnalysis.intentEvidence.actionSubject,"付款");
assert.equal(paymentAction.spreadAnalysis.intentEvidence.hasDedicatedActionPosition,false);
assert.equal(paymentAction.spreadAnalysis.intentEvidence.total,0);
assert.match(paymentAction.spreadAnalysis.verdict,/没有单独设置实际行动位/);
const deliveryAction=L.interpret({question:"车商会不会交付车辆？",domain:"car",spread:"three",cards:[15,27,35]});
assert.equal(deliveryAction.spreadAnalysis.intentEvidence.actionSubject,"交付");
assert.equal(deliveryAction.spreadAnalysis.intentEvidence.hasDedicatedActionPosition,false);
assert.equal(deliveryAction.spreadAnalysis.intentEvidence.total,0);
assert.match(deliveryAction.spreadAnalysis.verdict,/没有单独设置实际行动位/);

assert.equal(L.questionIntent("我丢失的东西能找回来吗？"),"success");
assert.equal(L.questionIntent("我的钥匙现在在哪里？"),"location");
const neutralLast=L.interpret({question:"这件事整体发展如何？",spread:"three",cards:[1,4,18]});
assert.equal(neutralLast.spreadAnalysis.positionEvidence[2].weight,1,"a final card without an outcome role must not receive an arbitrary extra weight");
assert.equal(neutralLast.spreadAnalysis.points,neutralLast.spreadAnalysis.positionEvidence.reduce((sum,x)=>sum+x.value*x.weight,0));

assert.equal(L.version,"0.9.139");
const snakeLove=L.interpret({question:"我们的感情发展如何？",spread:"three",cards:[7,24,25]});
const snakeWork=L.interpret({question:"我的工作发展如何？",spread:"three",cards:[7,14,35]});
assert.notEqual(snakeLove.positions[0].reading,snakeWork.positions[0].reading,"the same Snake card must be interpreted in the asked domain");
assert.match(snakeLove.positions[0].reading,/竞争|纠葛|复杂/);
assert.match(snakeWork.positions[0].reading,/职场竞争|复杂人际/);
const v0959PairFoxWork=L.interpret({question:"我的工作发展如何？",spread:"three",cards:[14,27,35]});
const v0959PairFoxLove=L.interpret({question:"我的感情发展如何？",spread:"three",cards:[14,24,25]});
assert.equal(v0959PairFoxWork.positions[0].impact,1,"Fox in a work question should reflect work strategy and execution");
assert.equal(v0959PairFoxLove.positions[0].impact,-1,"Fox in a love question should reflect guarded or strategic behavior");
const fishMoney=L.interpret({question:"这笔钱能到账吗？",spread:"three",cards:[34,27,31]});
const fishLove=L.interpret({question:"我们的感情发展如何？",spread:"three",cards:[34,24,25]});
assert.equal(fishMoney.positions[0].impact,1);
assert.equal(fishLove.positions[0].impact,0);

const domainPairLove=L.pairRead(L.cards[23],L.cards[24],"love");
const domainPairWork=L.pairRead(L.cards[23],L.cards[24],"work");
assert.equal(domainPairLove.source,"domain-curated");
assert.match(domainPairLove.meaning,/承诺|关系/);
assert.notEqual(domainPairLove.meaning,domainPairWork.meaning,"the same pair must change meaning by domain");
assert.equal(L.pairRead(L.cards[14],L.cards[33],"money").source,"domain-curated");
assert.match(L.pairRead(L.cards[14],L.cards[33],"money").meaning,/现金流|资金/);
assert.equal(L.pairRead(L.cards[20],L.cards[26],"car").source,"domain-curated");
assert.match(L.pairRead(L.cards[20],L.cards[26],"car").meaning,/延迟|手续/);

assert.equal(L.version,"0.9.139");
const loveTrip=L.tripletRead(L.cards[6],L.cards[23],L.cards[24],"love",0);
const workTrip=L.tripletRead(L.cards[6],L.cards[23],L.cards[24],"work",0);
assert.equal(loveTrip.source,"domain-curated");
assert.match(loveTrip.reading,/关系|情感|承诺/);
assert.notEqual(loveTrip.reading,workTrip.reading,"triplet meaning must be domain-sensitive");
assert.equal(L.tripletRead(L.cards[14],L.cards[33],L.cards[30],"money",0).source,"domain-curated");
assert.match(L.tripletRead(L.cards[14],L.cards[33],L.cards[30],"money",0).syntax,/现金流|收入/);
assert.equal(L.tripletRead(L.cards[18],L.cards[13],L.cards[34],"work",0).source,"domain-curated");
assert.equal(L.tripletRead(L.cards[18],L.cards[13],L.cards[34],"love",0).source,"compositional");
assert.match(L.tripletRead(L.cards[18],L.cards[13],L.cards[34],"work").reading,/机构平台|正式组织/);
assert.equal(L.tripletRead(L.cards[13],L.cards[14],L.cards[34],"work").source,"domain-curated");
assert.equal(L.tripletRead(L.cards[26],L.cards[13],L.cards[34],"work").source,"domain-curated");
const tripReport=L.interpret({question:"这段感情会怎样发展？",spread:"three",cards:[9,24,25]});
assert.equal(tripReport.pairReadings.length,3);
assert.ok(tripReport.pairReadings.some(x=>x.source==="domain-curated"));
assert.match(tripReport.pairReadings.find(x=>x.cards.length===3).reading,/示好|邀约|关系/);

const roleFive=L.interpret({question:"这笔钱能到账吗？",spread:"five",cards:[34,15,21,27,31]});
assert.deepEqual(roleFive.positions.map(x=>x.role),["neutral","support","risk","support","outcome"]);
assert.equal(roleFive.spreadAnalysis.positionEvidence[2].value,-1,"risk slot must preserve negative signal");
assert.equal(roleFive.spreadAnalysis.positionEvidence[4].value,2,"outcome slot gets exactly one outcome multiplier");
const roleContact=L.interpret({question:"他会主动联系我吗？",spread:"contact",cards:[28,24,21,1,27]});
assert.deepEqual(roleContact.positions.map(x=>x.role),["neutral","motivation","risk","trigger","outcome"]);
assert.match(roleContact.positions[1].reading,/内在推动因素|真实好感/);
const roleCar=L.interpret({question:"我能顺利买到车吗？",spread:"car",cards:[15,34,3,21,14,27,22,31,33]});
assert.deepEqual(roleCar.positions.map(x=>x.role),["neutral","support","opportunity","risk","person","contract","negotiation","trigger","outcome"]);
assert.match(roleCar.positions[3].reading,/车辆状况/);
assert.match(roleCar.positions[5].reading,/贷款与手续/);
const roleMoney=L.interpret({question:"我的财运怎么样？",spread:"money",cards:[34,15,2,4,23,27,33,21,31]});
assert.deepEqual(roleMoney.positions.map(x=>x.role),["neutral","support","opportunity","expense","risk","collection","support","risk","outcome"]);
assert.match(roleMoney.answer,/财务|收入|资金|现金流/);
const roleExam=L.interpret({question:"考试能通过吗？",spread:"exam",cards:[26,16,9,21,6,12,27,33,31]});
assert.equal(roleExam.positions[5].role,"action");
assert.equal(roleExam.positions[8].role,"outcome");
assert.equal(L.version,"0.9.139");

assert.equal(roleCar.question,"我能顺利买到车吗？","report must preserve the exact question for the rendered report");
assert.equal(L.interpret({question:"我什么时候能买到车？",spread:"grand_tableau",querent:"女人",cards:Array.from({length:36},(_,i)=>i+1)}).question,"我什么时候能买到车？");

const carCross=L.interpret({question:"我能顺利买到车吗？",spread:"car",cards:[15,34,3,21,14,23,22,8,33]});
assert.equal(carCross.spreadAnalysis.crossPosition.level,"critical_blockers");
assert.equal(carCross.spreadAnalysis.crossPosition.criticalBlockers.length,3);
assert.match(carCross.spreadAnalysis.verdict,/多个关键检查位同时受阻/);
assert.match(carCross.spreadAnalysis.summary,/结果位的好牌直接解释/);
const carMixed=L.interpret({question:"我能买到这辆车吗？",spread:"car",cards:[15,34,3,21,14,27,22,31,33]});
assert.equal(carMixed.spreadAnalysis.crossPosition.level,"mixed");
assert.match(carMixed.spreadAnalysis.verdict,/关键环节尚未打通/);
const moneyCross=L.interpret({question:"我的财务状况如何？",spread:"money",cards:[34,15,2,4,23,27,33,21,31]});
assert.ok(moneyCross.spreadAnalysis.crossPosition.criticalBlockers.length>=1);
assert.equal(moneyCross.spreadAnalysis.crossPosition.outcome.card,"太阳");
assert.ok(moneyCross.spreadAnalysis.special.includes("关键检查位"));
assert.equal(L.version,"0.9.139");

const contradictionCar=L.interpret({question:"我能顺利买到车吗？",spread:"car",cards:[15,34,3,31,14,27,22,21,33]});
assert.ok(contradictionCar.spreadAnalysis.contradictions.conflicts.some(x=>x.type==="good_outcome_blocked"),"positive outcome must not erase a delayed critical step");
assert.ok(contradictionCar.spreadAnalysis.contradictions.conflicts.some(x=>x.type==="risk_slot_relief"),"positive card in a risk position must be interpreted as mitigation, not ignored");
assert.equal(contradictionCar.spreadAnalysis.contradictions.status,"conflict");
assert.match(contradictionCar.spreadAnalysis.special,/矛盾牌位处理/);
const contactContradiction=L.interpret({question:"她会主动联系我吗？",spread:"contact",cards:[29,27,6,1,8]});
assert.equal(contactContradiction.positions[1].role,"motivation","the desire position must not be treated as an action position");
assert.equal(contactContradiction.spreadAnalysis.roleCrossCheck.action.some(x=>x.position===2),false,"motivation must not create a false action signal");
assert.equal(contactContradiction.spreadAnalysis.roleCrossCheck.trigger.some(x=>x.position===4),true,"the actual trigger position remains independently visible");
const roleSupportConflict=L.interpret({question:"这笔钱能到账吗？",spread:"five",cards:[34,21,23,27,31]});
assert.ok(roleSupportConflict.spreadAnalysis.contradictions.conflicts.some(x=>x.type==="support_slot_reversal"),"a negative card in a support slot must be surfaced");
assert.equal(L.version,"0.9.139");

const opposedCar=L.interpret({question:"我能顺利买到车吗？",spread:"car",cards:[15,34,3,21,14,27,22,31,33]});
assert.ok(opposedCar.spreadAnalysis.contradictions.conflicts.some(x=>x.type==="critical_positions_opposed"),"critical support and blocker positions must be reported as a direct contradiction");
assert.ok(opposedCar.spreadAnalysis.contradictions.conflicts.some(x=>x.type==="critical_blocker_vs_outcome"),"positive outcome must not erase a critical blocker");
assert.ok(opposedCar.spreadAnalysis.positionEvidence[3].critical);
assert.ok(opposedCar.spreadAnalysis.positionEvidence[5].critical);
assert.equal(opposedCar.spreadAnalysis.crossPosition.level,"mixed");
const negativeOutcomeWithSupport=L.interpret({question:"我能顺利买到车吗？",spread:"car",cards:[15,34,3,27,14,31,22,21,8]});
assert.ok(negativeOutcomeWithSupport.spreadAnalysis.contradictions.conflicts.some(x=>x.type==="critical_support_vs_outcome"),"critical process support and a negative outcome must remain distinct");
assert.match(opposedCar.spreadAnalysis.contradictions.summary,/关键检查位|结果牌/);
assert.equal(L.version,"0.9.139");

const crossBlocked=L.interpret({question:"我能顺利买到车吗？",spread:"car",cards:[15,34,3,21,14,27,22,31,8]});
assert.equal(crossBlocked.spreadAnalysis.crossPosition.level,"blocked","one critical blocker plus a negative outcome is the blocked state");
const crossSupported=L.interpret({question:"我能顺利买到车吗？",spread:"car",cards:[15,34,3,27,14,27,22,31,33]});
assert.equal(crossSupported.spreadAnalysis.crossPosition.level,"supported","positive critical checkpoints and positive outcome form supported state");
const crossLateBlock=L.interpret({question:"我能顺利买到车吗？",spread:"car",cards:[15,34,3,27,14,27,22,31,8]});
assert.equal(crossLateBlock.spreadAnalysis.crossPosition.level,"late_block","clear process but negative final outcome is late_block");
assert.deepEqual(new Set([carCross.spreadAnalysis.crossPosition.level,carMixed.spreadAnalysis.crossPosition.level,crossBlocked.spreadAnalysis.crossPosition.level,crossSupported.spreadAnalysis.crossPosition.level,crossLateBlock.spreadAnalysis.crossPosition.level]),new Set(["critical_blockers","mixed","blocked","supported","late_block"]));


// Investment is a distinct domain, not a generic cash-flow synonym.
assert.equal(L.detectDomain("这笔投资能赚钱吗？"),"investment");
assert.equal(L.detectDomain("我买入的基金什么时候能卖出？"),"investment");
const investmentPair=L.pairRead(L.cards[14],L.cards[33],"investment");
assert.equal(investmentPair.source,"domain-curated");
assert.match(investmentPair.meaning,/本金|现金流|资金/);
const investmentReading=L.interpret({question:"这笔投资能赚钱吗？",spread:"investment",cards:[15,26,16,31,21,34,27,33,31]});
assert.equal(investmentReading.domain,"投资交易");
assert.match(investmentReading.positions[4].reading,/风险/);
assert.match(investmentReading.positions[5].reading,/流动性/);
assert.match(investmentReading.positions[7].reading,/退出/);
assert.match(investmentReading.answer,/收益|资金|退出/);
const investmentTriplet=L.tripletRead(L.cards[14],L.cards[33],L.cards[20],"investment",0);
assert.equal(investmentTriplet.source,"domain-curated");
assert.match(investmentTriplet.reading,/本金|资金|风险/);


// Pet recovery must be interpreted separately from ordinary lost objects.
assert.equal(L.detectDomain("我家猫咪走丢了，能找回来吗？"),"petlost");
assert.equal(L.detectDomain("我的狗狗现在可能在哪里？"),"petlost");
assert.equal(L.detectDomain("我的钥匙丢了能找到吗？"),"lost");
const petPair=L.pairRead(L.cards[3],L.cards[17],"petlost");
assert.equal(petPair.source,"domain-curated");
assert.match(petPair.meaning,/熟悉|邻里|宠物/);
const petTrip=L.tripletRead(L.cards[3],L.cards[4],L.cards[20],"petlost",0);
assert.equal(petTrip.source,"domain-curated");
assert.match(petTrip.reading,/宠物|躲藏|搜查/);
const petReading=L.interpret({question:"我家猫咪走丢了，能找回来吗？",spread:"petlost",cards:[4,5,21,20,18,3,27,23,33]});
assert.equal(petReading.domain,"宠物寻回");
assert.match(petReading.positions[2].reading,/藏身|安静|遮蔽/);
assert.match(petReading.positions[6].reading,/社区消息|寻宠|目击/);
assert.match(petReading.spreadAnalysis.special,/最后出现地点|优先搜索区域/);
assert.match(petReading.cautions,/老鼠|山|不确定性/);
assert.equal(L.version,"0.9.139");

assert.equal(L.questionIntent("我的狗狗现在可能在哪？"),"location");
const petLocation=L.interpret({question:"我的狗狗现在可能在哪？",spread:"petlost",cards:[4,5,21,20,18,3,27,23,33]});
assert.match(petLocation.spreadAnalysis.verdict,/最后出现地点|附近可藏身空间/);
assert.equal(L.version,"0.9.139");


// Grand Tableau must synthesize person, houses, mirrors and knight moves rather than only list them.
const grandLove=L.interpret({question:"我和对方的感情关系会怎样发展？",spread:"grand_tableau",domain:"love",querent:"女人",cards:Array.from({length:36},(_,i)=>i+1)});
assert.equal(grandLove.person.position.index,29);
assert.equal(grandLove.counterpart.position.index,28);
assert.equal(grandLove.keyHouses.length,8);
assert.ok(grandLove.personInterpretation.includes("周围八张"));
assert.ok(grandLove.counterpartInterpretation.includes("人物牌之间"));
assert.ok(grandLove.mirrorAnalysis.includes("横向镜像"));
assert.ok(grandLove.knightAnalysis.includes("骑士跳位"));
assert.ok(grandLove.keyHouses.some(x=>x.house===24),"the Heart house must be included in relationship-domain houses");
assert.ok(grandLove.summary.includes("关键宫位"));
assert.equal(grandLove.judgement.score,grandLove.keyHouses.reduce((n,x)=>n+x.weightedImpact,0));
const grandInvestment=L.interpret({question:"这笔投资最终如何？",spread:"grand_tableau",querent:"女人",cards:Array.from({length:36},(_,i)=>i+1)});
assert.equal(grandInvestment.domain,"投资交易");
assert.ok(grandInvestment.keyHouses.some(x=>x.house===34));
assert.ok(grandInvestment.summary.includes("研究信息"));
assert.equal(L.version,"0.9.139");


// Grand Tableau now reads horizontal/vertical adjacency and question intent as distinct evidence.
const grandAction=L.interpret({question:"他会主动联系我吗？",spread:"grand_tableau",domain:"love",querent:"女人",cards:Array.from({length:36},(_,i)=>i+1)});
assert.equal(grandAction.intent,"action");
assert.ok(grandAction.intentConclusion.includes("对方") && grandAction.intentConclusion.includes("行动"),"action intent must report the counterpart action evidence");
assert.ok(grandAction.pairReadings.length<=24 && grandAction.pairReadings.length>0);
assert.ok(grandAction.tripletReadings.length<=16 && grandAction.tripletReadings.length>0);
assert.ok(grandAction.pairReadings.every(x=>x.axis==="横向"||x.axis==="纵向"));
assert.ok(grandAction.tripletReadings.every(x=>x.axis==="横向"||x.axis==="纵向"));
assert.equal(grandAction.rowDevelopment.length,4);
assert.ok(grandAction.rowDevelopment.every(x=>x.summary.includes("不单独等同过去")));
const grandTiming=L.interpret({question:"这件事什么时候会有结果？",spread:"grand_tableau",domain:"general",querent:"女人",cards:Array.from({length:36},(_,i)=>i+1)});
assert.equal(grandTiming.intent,"timing");
assert.ok(grandTiming.timing.length>10);
const grandSuitability=L.interpret({question:"这份工作适不适合我？",spread:"grand_tableau",domain:"work",querent:"女人",cards:Array.from({length:36},(_,i)=>i+1)});
assert.equal(grandSuitability.intent,"suitability");
assert.ok(/条件|支持|风险/.test(grandSuitability.intentConclusion),"suitability intent must compare practical supports and risks");
assert.equal(L.version,"0.9.139");


// 0.9.19: intent routing, position-specific interpretation and Grand Tableau weighting.
assert.equal(L.questionIntent("对方是不是有第三者？"),"thirdparty");
assert.equal(L.questionIntent("我们还有机会复合吗？"),"reconciliation");
assert.equal(L.questionIntent("这两个工作机会哪个更好？"),"comparison");
const thirdPartyCheck=L.interpret({question:"对方是不是有第三者？",spread:"thirdparty",cards:[24,28,7,12,6,22,27,21,31]});
assert.equal(thirdPartyCheck.intent,"thirdparty");
assert.match(thirdPartyCheck.spreadAnalysis.verdict,/证据|证明|第三者/);
assert.match(thirdPartyCheck.positions[6].reading,/核对|证据/);
const reconciliationCheck=L.interpret({question:"我们还有机会复合吗？",spread:"reconciliation",cards:[24,29,28,8,18,21,31]});
assert.equal(reconciliationCheck.intent,"reconciliation");
assert.match(reconciliationCheck.spreadAnalysis.verdict,/复合|阻碍|重新建立/);
assert.match(reconciliationCheck.positions[3].reading,/根源/);
const compareCheck=L.interpret({question:"这两个方案哪个更好？",spread:"decision",cards:[15,31,21,8,33]});
assert.ok(compareCheck.spreadAnalysis.intentEvidence.optionA!==undefined);
assert.match(compareCheck.spreadAnalysis.verdict,/A方案|B方案|两个方案/);
assert.match(compareCheck.positions[0].reading,/横向比较/);
const thirdPartyCaution=L.interpret({question:"对方是不是有第三者？",spread:"thirdparty",cards:[24,28,7,12,6,22,21,21,31]});
assert.match(thirdPartyCaution.spreadAnalysis.verdict,/不足以证明|不能据此认定/);
const grandWeighted=L.interpret({question:"我的感情发展如何？",spread:"grand_tableau",querent:"女人",cards:Array.from({length:36},(_,i)=>i+1)});
assert.ok(grandWeighted.keyHouses.some(x=>x.weight===2));
assert.ok(grandWeighted.keyHouses.some(x=>x.weight===1));
assert.equal(grandWeighted.judgement.score,grandWeighted.keyHouses.reduce((n,x)=>n+x.weightedImpact,0));


// 0.9.19: preserve card polarity while weighting the actual spread role.
assert.equal(L.questionIntent("他要不要联系我？"),"action");
assert.equal(L.questionIntent("他喜欢我吗？"),"feelings");
assert.equal(L.questionIntent("她是不是有新欢？"),"thirdparty");
assert.equal(L.questionIntent("我们还能在一起吗？"),"reconciliation");
assert.equal(L.questionIntent("我该不该买车？"),"suitability");
const rolePolarity=L.interpret({question:"他会联系我吗？",spread:"contact",cards:[24,8,31,12,21]});
assert.equal(rolePolarity.spreadAnalysis.positionEvidence[2].rawValue,1,"raw card polarity remains positive even when the risk-slot contribution is capped");
assert.equal(rolePolarity.spreadAnalysis.positionEvidence[1].rawValue,-1,"raw card polarity remains negative even when the support-slot penalty is strengthened");
assert.ok(rolePolarity.spreadAnalysis.totalWeight>0);
assert.ok(rolePolarity.spreadAnalysis.scoreRatio<=1&&rolePolarity.spreadAnalysis.scoreRatio>=-1);
const compareProtected=L.interpret({question:"这两个工作机会哪个更好？",spread:"decision",domain:"work",cards:[15,31,21,8,33]});
assert.match(compareProtected.spreadAnalysis.verdict,/A方案|B方案|两个方案/,"cross-position warning must not erase the A/B comparison");
const domainAudit=["love","work","money","investment","exam","car","home","travel","lost","petlost","timing","general"];
for(const domain of domainAudit){
 for(const card of L.cards){
  const note=L.cardImpact(card,domain).note;
  assert.ok(typeof note==="string"&&note.length>3,domain+" card "+card.id+" must have a domain-aware explanation");
  assert.notEqual(note,card.core,domain+" card "+card.id+" must not fall back to the generic core keyword");
 }
}
assert.equal(L.version,"0.9.139");

// 0.9.32: spread geometry and position ownership must drive concrete scenario narratives.
const nineGrid=L.interpret({question:"我最近的感情发展如何？",spread:"nine",cards:[1,6,20,24,33,21,18,25,31]});
assert.ok(nineGrid.spreadAnalysis.gridAnalysis);
assert.equal(nineGrid.spreadAnalysis.gridAnalysis.center.card,"钥匙");
assert.match(nineGrid.spreadAnalysis.special,/中心第5张/);
assert.match(nineGrid.scenario,/左列|中列|右列/);
const nineSwap=L.interpret({question:"我最近的感情发展如何？",spread:"nine",cards:[1,6,20,24,21,33,18,25,31]});
assert.notEqual(nineGrid.spreadAnalysis.gridAnalysis.center.card,nineSwap.spreadAnalysis.gridAnalysis.center.card);
const relationScene=L.interpret({question:"我和对方的关系会怎样发展？",spread:"relationship",cards:[24,6,25,27,12,21,31]});
assert.equal(relationScene.positions[4].role,"neutral");
assert.match(relationScene.spreadAnalysis.special,/双方互动/);
assert.match(relationScene.scenario,/问卜者|对方|双方互动/);
const thirdPartyScene=L.interpret({question:"对方是不是有第三者？",spread:"thirdparty",cards:[24,28,7,20,6,22,27,21,31]});
assert.equal(thirdPartyScene.positions[2].role,"evidence");
assert.equal(thirdPartyScene.positions[3].role,"neutral");
assert.ok(thirdPartyScene.spreadAnalysis.intentEvidence.proofRequired);
assert.match(thirdPartyScene.scenario,/不是事实证明/);
const decisionScene=L.interpret({question:"这两个方案哪个更好？",spread:"decision",cards:[15,31,21,8,33]});
assert.ok(Number.isFinite(decisionScene.spreadAnalysis.intentEvidence.optionA));
assert.ok(Number.isFinite(decisionScene.spreadAnalysis.intentEvidence.optionB));
assert.match(decisionScene.scenario,/A方案|B方案/);
for(const spread of Object.keys(L.spreadDefinitions).filter(x=>x!=="grand_tableau")){
 const count=L.spreadDefinitions[spread].count;
 const sample=L.interpret({question:"这件事接下来会怎样发展？",spread,cards:Array.from({length:count},(_,i)=>i+1)});
 assert.ok(sample.scenario&&sample.scenario.length>40,spread+" must produce a concrete scenario narrative");
}
assert.equal(L.version,"0.9.139");

 // 0.9.32: expanded practical scenarios and corrected decision comparison semantics.
 const scenarioCases=[
  ["work","工作求职九张牌阵",[14,15,19,7,31,21,27,25,33],"招聘方"],
  ["money","本月财务状况如何？",[15,34,2,4,23,27,31,21,33],"实际到账"],
  ["exam","考试能通过吗？",[26,16,31,6,21,9,27,33,31],"临场"],
  ["car","我能顺利买到车吗？",[15,34,3,5,14,27,22,31,33],"车辆状况"],
  ["housing","买房能顺利吗？",[4,15,17,5,14,25,21,27,33],"合同"],
  ["investment","这笔投资怎么样？",[15,34,16,31,7,21,26,33,31],"流动性"],
  ["petlost","我的宠物在哪里？",[5,4,20,21,18,3,27,23,33],"兽医"],
  ["lost","我的东西在哪里？",[4,5,20,23,17,18,27,21,33],"移动迹象"],
  ["travel","这次出行能顺利吗？",[3,17,20,27,21,10,31],"交通状况"],
  ["romance","什么时候会遇到桃花？",[24,9,20,28,12,21,31],"相识"],
  ["feelings","他喜欢我吗？",[24,25,18,6,27],"可观察表现"],
  ["contact","他会主动联系我吗？",[28,12,21,1,27],"真正发出消息"],
  ["reconciliation","我们还能复合吗？",[24,29,28,8,18,21,31],"分开"],
  ["timing","这件事什么时候会有结果？",[1,27,21,12,31],"时间节奏"]
 ];
 for(const [spread,question,cards,phrase] of scenarioCases){
  const x=L.interpret({question,spread,cards});
  assert.ok(x.scenario.length>100,spread+" scenario should be expanded");
  assert.ok(x.scenario.includes(phrase),spread+" scenario should mention its real-world context");
 }
 const decisionDeep=L.interpret({question:"这两个方案哪个更好？",spread:"decision",cards:[15,31,21,8,33]});
 assert.equal(decisionDeep.spreadAnalysis.crossPosition.level,"decision_comparison");
 assert.equal(decisionDeep.spreadAnalysis.crossPosition.outcome,null,"decision factor must not be mistaken for an outcome");
 assert.ok(decisionDeep.spreadAnalysis.crossPosition.decisionOptions);
 assert.equal(decisionDeep.spreadAnalysis.positionEvidence[4].role,"neutral");
 assert.match(decisionDeep.spreadAnalysis.special,/取舍/);
 assert.match(decisionDeep.scenario,/A方案|B方案/);
 const swapDecision=L.interpret({question:"这两个方案哪个更好？",spread:"decision",cards:[21,8,15,31,33]});
 assert.notEqual(decisionDeep.spreadAnalysis.intentEvidence.optionA,swapDecision.spreadAnalysis.intentEvidence.optionA);

 // v0.9.62: every Lenormand card exposes a complete layered meaning without Tarot reversals.
 for(const domain of ["love","work","money","exam","car","home","investment","travel","lost","timing","general"]){
  const report=L.interpret({question:"事情发展如何？",domain,spread:"three",cards:Array.from({length:3},(_,i)=>i+1)});
  assert.ok(report.cards.every(x=>/建设性一面/.test(x.core)&&/需要防的是/.test(x.core)&&/实际判断应核对/.test(x.core)),domain+" must expose constructive, cautionary and real-world verification layers");
  assert.ok(report.positions.every(x=>!/建设性一面|实际判断应核对/.test(x.reading)),domain+" position prose must remain natural rather than dumping glossary text");
 }
 const v0959PairFoxLoveDomainReport=L.interpret({question:"感情发展如何？",spread:"three",cards:[14,24,25]});
 const v0959PairFoxWorkDomainReport=L.interpret({question:"工作发展如何？",spread:"three",cards:[14,24,25]});
 assert.notEqual(v0959PairFoxLoveDomainReport.cards[0].core,v0959PairFoxWorkDomainReport.cards[0].core,"same card must be interpreted through the selected domain, not one universal keyword");
 assert.match(v0959PairFoxLoveDomainReport.cards[0].core,/感情里要落到/);
 assert.match(v0959PairFoxWorkDomainReport.cards[0].core,/工作里要落到/);
 // v0.9.62: domain-sensitive pair classes must not turn work/finance/exam cards into romance.
 const v0959PairHeartLove=L.pairRead(L.cards[23],L.cards[30],"love");
 const v0959PairHeartWork=L.pairRead(L.cards[23],L.cards[30],"work");
 assert.equal(v0959PairHeartLove.classes[0],"relationship");
 assert.equal(v0959PairHeartWork.classes[0],"interest");
 const v0959PairMaturityLove=L.pairRead(L.cards[29],L.cards[34],"love");
 const v0959PairMaturityMoney=L.pairRead(L.cards[29],L.cards[34],"money");
 assert.equal(v0959PairMaturityLove.classes[0],"relationship");
 assert.equal(v0959PairMaturityMoney.classes[0],"maturity");
 const domainPairAudit59FoxLove=L.pairRead(L.cards[13],L.cards[23],"love");
 const domainPairAudit59FoxWork=L.pairRead(L.cards[13],L.cards[34],"work");
 assert.equal(domainPairAudit59FoxLove.classes[0],"complication");
 assert.equal(domainPairAudit59FoxWork.classes[0],"strategy");
 const v0959PairRecognitionWork=L.pairRead(L.cards[31],L.cards[34],"work");
 const v0959PairRecognitionExam=L.pairRead(L.cards[31],L.cards[34],"exam");
 assert.equal(v0959PairRecognitionWork.classes[0],"opportunity");
 assert.equal(v0959PairRecognitionExam.classes[0],"opportunity");

 assert.equal(L.version,"0.9.139");
 
 // 0.9.32: ordered pair/triplet fallback must preserve each card's domain event and sequence.
const pairDomains=["love","work","money","investment","exam","car","home","travel","lost","petlost","timing","general"];
for(const domain of pairDomains){
 for(const a of L.cards){
  for(const b of L.cards){
   const reading=L.pairRead(a,b,domain);
   assert.ok(reading.meaning.length>2,domain+" "+a.id+"-"+b.id+" pair must have a concrete reading");
   assert.ok(["domain-curated","curated","compositional"].includes(reading.source));
   if(reading.source==="compositional"){
    assert.match(reading.meaning,new RegExp(a.name));
    assert.match(reading.meaning,new RegExp(b.name));
   }
  }
 }
}
for(const domain of pairDomains){
 const forward=L.pairRead(L.cards[26],L.cards[32],domain).meaning;
 const reverse=L.pairRead(L.cards[32],L.cards[26],domain).meaning;
 assert.notEqual(forward,reverse,domain+" ordered pair must not silently reuse reversed meaning");
 const triForward=L.tripletRead(L.cards[0],L.cards[26],L.cards[32],domain,0);
 const triReverse=L.tripletRead(L.cards[32],L.cards[26],L.cards[0],domain,0);
 assert.notEqual(triForward.syntax,triReverse.syntax,domain+" triplet sequence must preserve order");
}
assert.equal(L.version,"0.9.139");

const directCar=L.interpret({question:"我12月份能买到车吗？",spread:"car",cards:[15,34,3,5,14,27,22,31,33]});
assert.ok(directCar.answer.startsWith("直接回答："),"Lenormand report must answer the actual question first");
assert.doesNotMatch(directCar.answer,/牌面主线|牌义词典|整体条件偏向/,"direct answer must not read like a card glossary");
assert.ok(directCar.consultation.advice.includes("车况"),"car answer must provide domain-specific practical advice");
assert.ok(directCar.positions.every(p=>!p.reading.includes("本牌位负责核对")),"position readings must be consultation language, not dictionary labels");
const directContact=L.interpret({question:"她会主动联系我吗？",spread:"contact",cards:[29,24,6,1,27]});
assert.match(directContact.answer,/联系|消息/);
assert.ok(!directContact.answer.includes("主线"));
const directFeelings=L.interpret({question:"他对我是什么想法？",spread:"feelings",cards:[28,24,18,6,31]});
assert.match(directFeelings.answer,/感受|情绪|行动|回应/);
const directThird=L.interpret({question:"对方是不是有第三者？",spread:"thirdparty",cards:[24,28,7,12,6,22,27,21,31]});
assert.match(directThird.answer,/不能|认定|核查/);

 // 0.9.32: report must interpret each romance position as an answer to its actual sub-question.
 const peach=L.interpret({question:"我什么时候能遇到桃花？",spread:"romance",cards:[29,15,27,36,33,31,26]});
 assert.match(peach.answer,/直接回答：这组牌要区分/);
 assert.match(peach.answer,/私信|短信|聊天软件|明确邀约/);
 assert.match(peach.answer,/责任压力|现实负担|责任负担/);
 assert.match(peach.answer,/尚未公开|未知|不够熟悉/);
 assert.match(peach.positions[0].reading,/你目前/);
 assert.match(peach.positions[1].reading,/成熟务实|主见强/);
 assert.match(peach.positions[2].reading,/消息|私信|短信|聊天/);
 assert.match(peach.positions[3].reading,/责任|压力|负担/);
 assert.match(peach.positions[4].reading,/关键机会|突破/);
 assert.match(peach.positions[5].reading,/明朗|坦率|积极/);
 assert.match(peach.positions[6].reading,/未知|未公开|不够熟悉/);
 assert.ok(!peach.consultation.scenario.includes("undefined"));
 assert.ok(peach.pairReadings.filter(x=>x.sequence).every(x=>x.reading&&x.syntax),"all triplet readings must have rendered text");
 assert.ok(peach.pairReadings.filter(x=>!x.sequence).every(x=>x.meaning),"all pair readings must have rendered text");
 assert.doesNotMatch(peach.answer,/牌义|牌意介绍|对应.*对应/);
 assert.doesNotMatch(peach.consultation.scenario,/放在当前问事里|仍需与牌位职责及相邻牌互相验证/);
 // All 22 spread layouts must return an applied, position-specific reading for every drawn card.
 for(const spread of Object.keys(L.spreadDefinitions).filter(x=>x!=="grand_tableau")){
  const n=L.spreadDefinitions[spread].count;
  const report=L.interpret({question:"我想知道这件事接下来会怎样？",spread,cards:Array.from({length:n},(_,i)=>i+1)});
  assert.equal(report.positions.length,n,spread+" must explain every position");
  assert.ok(report.positions.every(p=>p.reading&&p.reading.length>20),spread+" must provide full card interpretation");
  assert.ok(report.positions.every(p=>!/本牌位负责核对|本领域对应|仍需与牌位职责及相邻牌互相验证/.test(p.reading)),spread+" must not use glossary boilerplate");
 }

 // 0.9.32: every one of the 36 cards must have a deep, domain-applied interpretation in every supported domain.
 const deepDomains={
  love:"感情里要落到双方真实互动",
  work:"工作里要落到岗位职责",
  money:"财务里要落到收入来源",
  exam:"考试里要落到知识掌握",
  car:"购车里要落到预算",
  investment:"投资里要落到标的质量",
  home:"房产里要落到房源质量",
  lost:"失物里要落到物品是否移动",
  petlost:"寻宠里要落到最后出现位置",
  travel:"出行里要落到交通工具",
  timing:"时间问题里要区分事情启动",
  general:"当前问事里要结合当事人"
 };
 for(const [domain,frame] of Object.entries(deepDomains)){
  const readings=[];
  for(let id=1;id<=36;id++){
   const report=L.interpret({
    question:"这件事具体会怎样发展？",
    domain,
    spread:"three",
    cards:[id,(id%36)+1,((id+1)%36)+1]
   });
   const reading=report.positions[0].reading;
   assert.ok(!reading.includes("建设性一面是"),domain+" card "+id+" must not dump glossary boilerplate");
   assert.ok(!reading.includes("实际判断应核对"),domain+" card "+id+" must not repeat generic verification boilerplate");
   assert.ok(reading.length>45,domain+" card "+id+" must give a concrete consultation sentence");
   assert.ok(!/本牌位负责核对|本领域对应|仍需与牌位职责及相邻牌互相验证/.test(reading),domain+" card "+id+" must avoid generic position boilerplate");
   readings.push(reading);
  }
  assert.equal(new Set(readings).size,36,domain+" all 36 card readings must be individually distinguishable");
 }
 assert.equal(L.version,"0.9.139");

 // 0.9.32: result polarity must be interpreted in the selected domain, not by one universal good/bad list.
 const domainPolaritySamples={
  love:{positive:24,negative:8},
  work:{positive:14,negative:8},
  money:{positive:34,negative:23},
  exam:{positive:26,negative:21},
  car:{positive:33,negative:23},
  investment:{positive:26,negative:21},
  home:{positive:25,negative:23},
  lost:{positive:4,negative:10},
  petlost:{positive:18,negative:21},
  travel:{positive:3,negative:10},
  timing:{positive:1,negative:21},
  general:{positive:31,negative:8}
 };
 for(const [domain,sample] of Object.entries(domainPolaritySamples)){
  assert.equal(L.cardImpact(L.cards[sample.positive-1],domain).value,1,domain+" positive signal should be domain-aware");
  assert.equal(L.cardImpact(L.cards[sample.negative-1],domain).value,-1,domain+" negative signal should be domain-aware");
  for(const card of L.cards){
   const impact=L.cardImpact(card,domain);
   assert.ok([-1,0,1].includes(impact.value),domain+" card "+card.id+" must have a valid domain impact");
   assert.ok(impact.note&&impact.note.length>3,domain+" card "+card.id+" must have a usable event note");
  }
 }
 assert.equal(L.version,"0.9.139");

 // 0.9.32: every card has a concrete, field-specific event interpretation, not only generic core keywords.
 const eventFrames=L.cards.map(c=>c.id);
 const fullDomains=["love","work","money","exam","car","investment","home","lost","petlost","travel","timing","general"];
 for(const domain of fullDomains){
  const meanings=[];
  for(const id of eventFrames){
   const report=L.interpret({question:"这件事具体会怎样发展？",domain,spread:"three",cards:[id,((id)%36)+1,((id+1)%36)+1]});
   const text=report.positions[0].reading;
   assert.ok(text.length>45,domain+" card "+id+" must have a full consultation interpretation");
   assert.ok(!/本牌位负责核对|本领域对应|仍需与牌位职责及相邻牌互相验证/.test(text),domain+" card "+id+" must not fall back to glossary language");
   assert.ok(!/undefined|null/.test(text),domain+" card "+id+" must not contain missing values");
   meanings.push(text);
  }
  assert.equal(new Set(meanings).size,36,domain+" must distinguish all 36 card meanings");
 }
 // Each spread's position text must apply the card to that position and field.
 for(const [spread,def] of Object.entries(L.spreadDefinitions)){
  if(spread==="grand_tableau")continue;
  const cards=Array.from({length:def.count},(_,i)=>((i*5)%36)+1);
  const report=L.interpret({question:"这件事接下来会怎样？",spread,domain:"work",cards});
  assert.equal(report.positions.length,def.count);
  assert.ok(report.positions.every(p=>p.reading&&p.reading.length>20),spread+" every position must be answered");
  assert.ok(report.positions.every(p=>!/本牌位负责核对|本领域对应/.test(p.reading)),spread+" every position must avoid glossary boilerplate");
  assert.doesNotMatch(report.consultation.scenario,/undefined|null/);
  assert.doesNotMatch(report.consultation.evidence,/undefined|null/);
 }
 assert.equal(L.version,"0.9.139");

 // Real consultation acceptance case: romance positions must be interpreted from the actual cards,
 // and the result card must not be overwritten by a generic "桃花会来" claim.
 const romanceCase=L.interpret({question:"我近期能遇到桃花并发展恋爱吗？",spread:"romance",cards:[29,15,27,36,33,31,26]});
 assert.match(romanceCase.answer,/直接回答/);
 assert.match(romanceCase.answer,/消息|私信|聊天/);
 assert.match(romanceCase.answer,/责任|压力|负担/);
 assert.match(romanceCase.answer,/未公开|尚未|信息/);
 assert.doesNotMatch(romanceCase.answer,/undefined|null|本牌位负责核对|本领域对应|建设性一面|实际判断应核对/);
 assert.ok(romanceCase.positions.every(x=>x.reading&&!/本牌位负责核对|本领域对应|建设性一面|实际判断应核对/.test(x.reading)));
 assert.ok(romanceCase.pairReadings.filter(x=>x.sequence).every(x=>typeof x.reading==="string"&&x.reading.length>20));
 assert.doesNotMatch(romanceCase.consultation.scenario,/undefined|null/);

 // Consultation acceptance: domain-specific spreads must answer their own concrete question,
 // not fall back to a generic "overall conditions" paragraph.
 const consultationCases=[
  ["work","我能拿到这份工作吗？",[1,15,19,7,31,21,27,25,33],/招聘方|录用|岗位|合同/],
  ["money","这个月财务状况怎么样？",[34,31,9,23,14,27,15,21,34],/收入|支出|回款|现金流/],
  ["exam","这次考试能通过吗？",[26,16,31,6,21,32,27,33,31],/考试|掌握|薄弱|临场/],
  ["car","我近期能顺利买到车吗？",[15,34,3,21,14,27,33,17,31],/购车|车源|车况|贷款|交付/],
  ["housing","我能买到合适的房子吗？",[4,34,20,21,14,27,23,17,31],/房源|房屋|合同|资金/],
  ["investment","这笔投资近期有收益吗？",[34,15,20,31,7,21,26,10,34],/投资|收益|风险|退出/],
  ["travel","这次出行能顺利成行吗？",[9,21,18,27,36,17,31],/出行|交通|手续|行程/],
  ["relationship","我们关系接下来会怎样？",[29,28,24,12,18,21,25],/双方|互动|阻碍|关系/],
  ["feelings","他现在对我是什么想法？",[28,6,24,36,27],/表面态度|真实关注|动机|顾虑/],
  ["contact","他近期会主动联系我吗？",[28,27,21,1,31],/联系|消息|触发|行动/],
  ["reconciliation","我们近期有复合机会吗？",[8,29,28,21,24,36,25],/复合|分开|双方|阻碍/],
  ["thirdparty","他身边有第三者吗？",[29,28,7,12,26,20,27,36,6],/第三方|核查|证据|关系/],
  ["timing","这件事什么时候有进展？",[6,1,21,27,31],/时间|触发|延迟|窗口/]
 ];
 for(const [spread,question,cards,pattern] of consultationCases){
  const report=L.interpret({question,spread,cards});
  assert.match(report.answer,/直接回答：/);
  assert.match(report.answer,pattern,spread+" must answer its own question domain");
  assert.doesNotMatch(report.answer,/undefined|null|本牌位负责核对|本领域对应/);
  assert.ok(report.positions.length===cards.length);
  assert.ok(report.consultation.advice&&report.consultation.evidence);
 }

 // 0.9.32: these spreads must use their own position semantics, not the generic
 // domain-spread summary which previously swallowed their dedicated intent logic.
 const feelingsAcceptance=L.interpret({question:"他现在对我是什么想法？",spread:"feelings",cards:[28,24,18,6,31]});
 assert.match(feelingsAcceptance.answer,/表面态度|态度/);
 assert.match(feelingsAcceptance.answer,/真实关注|注意力/);
 assert.match(feelingsAcceptance.answer,/动机/);
 assert.match(feelingsAcceptance.answer,/顾虑|保留/);
 assert.match(feelingsAcceptance.answer,/可观察表现|表现/);
 assert.doesNotMatch(feelingsAcceptance.answer,/末位「太阳」偏向事情有机会推进/);
 const contactAcceptance=L.interpret({question:"他近期会主动联系我吗？",spread:"contact",cards:[28,27,21,1,31]});
 assert.match(contactAcceptance.answer,/是否想联系/);
 assert.match(contactAcceptance.answer,/阻碍|影响/);
 assert.match(contactAcceptance.answer,/触发|契机/);
 assert.match(contactAcceptance.answer,/是否发出消息/);
 const reconciliationAcceptance=L.interpret({question:"我们近期有复合机会吗？",spread:"reconciliation",cards:[8,29,28,21,24,36,25]});
 assert.match(reconciliationAcceptance.answer,/分开|冷淡的根源/);
 assert.match(reconciliationAcceptance.answer,/双方是否仍有连接/);
 assert.match(reconciliationAcceptance.answer,/复合/);
 const thirdpartyAcceptance=L.interpret({question:"他身边有第三者吗？",spread:"thirdparty",cards:[29,28,7,12,26,20,27,36,6]});
 assert.match(thirdpartyAcceptance.answer,/不能单凭象征确认/);
 assert.match(thirdpartyAcceptance.answer,/真正值得核查/);
 const timingAcceptance=L.interpret({question:"这件事什么时候有进展？",spread:"timing",cards:[6,1,21,27,31]});
 assert.match(timingAcceptance.answer,/是否已经启动/);
 assert.match(timingAcceptance.answer,/延迟/);
 assert.match(timingAcceptance.answer,/时间节奏与窗口/);

 // v0.9.62: event-chain narratives belong only to dedicated three/five/seven line spreads.
 const lineSpreadCases=[
  ["three",[6,1,21],1],
  ["five",[6,1,21,27,31],2],
  ["seven",[6,1,21,27,31,34,15],3]
 ];
 for(const [spread,ids,expectedStages] of lineSpreadCases){
  const report=L.interpret({question:"这件事具体能不能办成？",spread,cards:ids});
  assert.ok(report.eventModel,spread+" must expose its dedicated event model");
  assert.equal(report.eventModel.stages.length,expectedStages,spread+" must use its own stage structure");
  assert.ok(report.eventModel.stages.every(stage=>stage.reading.length>60));
  assert.ok(report.eventModel.coveredPositions.length===ids.length,spread+" must account for every card position");
  assert.ok(report.pairReadings.filter(x=>x.cards.length===3).length===ids.length-2);
 }
 // Five- and seven-card line spreads must interpret each triplet by its actual slot labels.
 const fiveEvent=L.interpret({question:"这件事能办成吗？",spread:"five",cards:[6,1,21,27,31]});
 assert.deepEqual(fiveEvent.eventModel.stages[0].positions,[1,2,3]);
 assert.deepEqual(fiveEvent.eventModel.stages[1].positions,[3,4,5]);
 assert.match(fiveEvent.eventModel.stages[0].reading,/核心现状.*有利因素.*阻碍因素/);
 assert.match(fiveEvent.eventModel.stages[1].reading,/阻碍因素.*建议采取的方向.*可能结果/);
 const sevenEvent=L.interpret({question:"事情会怎样发展？",spread:"seven",cards:[6,1,21,27,31,34,15]});
 assert.deepEqual(sevenEvent.eventModel.stages.map(x=>x.positions),[[1,2,3],[3,4,5],[5,6,7]]);
 // Nine-grid and all domain-specific spreads retain their own positional/axis analysis and must not receive generic triplet chains.
 for(const spread of ["nine","work","money","exam","car","housing","investment","travel","lost","petlost","relationship","decision","feelings","contact","reconciliation","romance","thirdparty","timing"]){
  const def=L.spreadDefinitions[spread];
  const ids=Array.from({length:def.count},(_,i)=>[6,1,21,27,31,34,15,23,33][i%9]);
  const report=L.interpret({question:"这件事具体能不能办成？",spread,cards:ids});
  assert.ok(report.eventModel,spread+" must expose its own position/axis report model");
  assert.equal(report.eventModel.spread,spread);
  assert.equal(report.eventModel.uncoveredPositions.length,0,spread+" must cover all positions");
  assert.equal(report.pairReadings.filter(x=>x.cards.length===3).length,0,spread+" must not receive generic sequential triplet narratives");
  assert.equal(report.positions.length,def.count);
  assert.equal(report.spreadAnalysis.structural.evidenceLedger.length,def.count);
  assert.ok(report.spreadAnalysis.structural.relations.length>0);
  assert.equal(report.spreadAnalysis.structural.tripletChains.length,0);
  assert.doesNotMatch(report.spreadAnalysis.structural.structuralNarrative,/三牌事件段|连续事件段/);
  assert.ok(report.positions.every(p=>Array.isArray(p.relations)&&p.reading.includes("牌位关系")));
  assert.ok(report.answer.startsWith("直接回答："));
 }
 const reversedPairA=L.pairRead(L.cards[0],L.cards[26],"work");
 const reversedPairB=L.pairRead(L.cards[26],L.cards[0],"work");
 assert.notEqual(reversedPairA.meaning,reversedPairB.meaning,"reversing a pair must not preserve the same directional event");
 const grandFull=L.interpret({question:"我的工作发展如何？",domain:"work",spread:"grand_tableau",querent:"女人",cards:Array.from({length:36},(_,i)=>i+1)});
 assert.equal(grandFull.positions.length,36,"Grand Tableau must expose 36 house readings");
 assert.equal(new Set(grandFull.positions.map(x=>x.label)).size,36);
 assert.ok(grandFull.positions.every(x=>x.reading&&x.reading.length>40));
 assert.ok(grandFull.positions.some(x=>x.label.includes("宫")));
 assert.match(grandFull.answer,/工作/);

 // v0.9.62: non-general intents must be answered through the selected spread's own slots,
 // rather than a generic verdict plus a duplicated layout summary.
 const intentSpreadCases=[
  ["car","我能顺利买到车吗？",[15,34,3,21,14,27,22,17,31],"success",/购车成交与交付|结果位/],
  ["car","这辆车适合我买吗？",[15,34,3,21,14,27,22,17,31],"suitability",/是否适合|长期/],
  ["work","招聘方会主动联系我吗？",[14,15,19,21,31,27,25,33,35],"action",/实际动作|行动位|联系/],
  ["exam","这次考试什么时候有结果？",[26,16,31,6,21,32,27,33,31],"timing",/启动信号|触发点|时间/],
  ["feelings","他现在对我是什么想法？",[28,24,18,6,31],"feelings",/态度与动机|可观察表现/],
  ["lost","丢失的物品在哪里？",[23,4,21,25,17,18,27,6,33],"location",/优先排查方向|环境/]
 ];
 for(const [spread,question,cards,intent,pattern] of intentSpreadCases){
  const report=L.interpret({question,spread,cards});
  assert.equal(report.intent,intent);
  assert.match(report.answer,pattern,spread+" must answer the actual intent through its own spread positions");
  assert.doesNotMatch(report.answer,/牌阵专项核对：/,"intent-specific answers must not append a second generic spread summary");
  assert.doesNotMatch(report.answer,/undefined|null/);
 }
 const carAction=L.interpret({question:"卖家会主动联系我吗？",spread:"car",cards:[15,34,3,21,14,27,22,17,31]});
 assert.match(carAction.answer,/没有单独设置「实际行动位」/,"do not mistake a delivery trigger for a seller action position");
 const workAction=L.interpret({question:"招聘方会主动联系我吗？",spread:"work",cards:[14,15,19,21,31,27,25,33,35]});
 assert.match(workAction.answer,/第7位「沟通／面试进展」/,"work action judgment must cite the actual action-bearing position, not the recruitment-side motivation slot");
 assert.ok(workAction.spreadAnalysis.intentEvidence.actionPositions.some(x=>x.position===7));
 assert.equal(workAction.spreadAnalysis.intentEvidence.actionPositions.some(x=>x.position===3),false,"recruitment-side attitude is motivation, not proof of action");

 assert.equal(L.version,"0.9.139");
// v0.9.68: never assume the Woman card is the querent when gender is omitted.
const noGenderGrand=L.interpret({question:"我的感情发展如何？",domain:"love",spread:"grand_tableau",cards:Array.from({length:36},(_,i)=>i+1)});
assert.equal(noGenderGrand.querentSignificator.card,null);
assert.equal(noGenderGrand.querentSignificator.source,"not-specified");
assert.equal(noGenderGrand.person,null,"without an explicit gender, the engine must not invent a querent significator");
assert.equal(noGenderGrand.personIdentities.find(x=>x.cardId===28).role,"unknown");
assert.equal(noGenderGrand.personIdentities.find(x=>x.cardId===29).role,"unknown");
assert.equal(noGenderGrand.personPairAnalysis,null,"do not calculate a false querent/partner geometry when neither role is established");
const maleObjectNoGender=L.interpret({question:"他会主动联系我吗？",domain:"love",spread:"grand_tableau",cards:Array.from({length:36},(_,i)=>i+1)});
assert.equal(maleObjectNoGender.personIdentities.find(x=>x.cardId===28).role,"love_object");
assert.equal(maleObjectNoGender.personIdentities.find(x=>x.cardId===29).role,"unknown");
const femaleObjectNoGender=L.interpret({question:"她会主动联系我吗？",domain:"love",spread:"grand_tableau",cards:Array.from({length:36},(_,i)=>i+1)});
assert.equal(femaleObjectNoGender.personIdentities.find(x=>x.cardId===29).role,"love_object");
assert.equal(femaleObjectNoGender.personIdentities.find(x=>x.cardId===28).role,"unknown");


// Final 0.9.62 verification: third-party caution wording is consistent across reports.


 // v0.9.63: person cards 28/29 must resolve to context-specific roles, not one fixed identity.
 const role=(id,question,domain,spread="three",position="相关人物")=>L.classifyPersonRole(L.cards[id-1],{question,domain,spread,position});
 assert.equal(role(29,"我最近的感情发展如何？","love","three","问卜者").role,"querent");
 assert.equal(role(28,"他会主动联系我吗？","love","contact","对方近期行动").role,"love_object");
 assert.equal(role(29,"我想知道是否有第三者介入","love","thirdparty","第三者线索").role,"rival");
 assert.equal(role(28,"这次面试后会有结果吗？","work","work","招聘经办人").role,"work_handler");
 assert.equal(role(29,"我什么时候能找到工作？","work","work","问卜者／当前状态").role,"querent");
 assert.equal(role(29,"这个客户会签合同吗？","work","work","客户").role,"customer");
 assert.equal(role(28,"朋友会帮我找到失物吗？","lost","lost","协助寻找的人").role,"family");
 const roleReportGeneral=L.interpret({question:"他会主动联系我吗？",spread:"contact",cards:[29,24,6,1,28]});
 assert.equal(roleReportGeneral.cards.find(c=>c.id===28).personRole.role,"unknown","a generic contact question must not invent a romantic identity");
 const roleReport=L.interpret({question:"他会主动联系我吗？",domain:"love",spread:"contact",cards:[29,24,6,1,28]});
 assert.equal(roleReport.cards.find(c=>c.id===28).personRole.role,"love_object");
 assert.equal(roleReport.positions[4].personRole.role,"love_object");


 // v0.9.64: identity must be connected to the Grand Tableau person card's house and local evidence.
 const grandWoman=L.interpret({question:"我的工作发展如何？",domain:"work",spread:"grand_tableau",querent:"女人",cards:Array.from({length:36},(_,i)=>i+1)});
 assert.equal(grandWoman.spread,"grand_tableau","Grand Tableau results must expose the spread id required by the page renderer");
 assert.equal(grandWoman.spreadName,"大牌阵","Grand Tableau results must expose the display name required by the page renderer");
 assert.equal(grandWoman.personIdentities.length,2);
 assert.equal(grandWoman.personIdentities.find(x=>x.cardId===29).role,"querent");
 assert.equal(grandWoman.personIdentities.find(x=>x.cardId===28).role,"unknown","a generic work question must not force the other person into an HR/manager identity");
 assert.ok(grandWoman.personIdentities.every(x=>x.houseName&&Array.isArray(x.around)&&Array.isArray(x.knight)));
 const grandMan=L.interpret({question:"我的感情发展如何？",domain:"love",spread:"grand_tableau",querent:"男人",cards:Array.from({length:36},(_,i)=>i+1)});
 assert.equal(grandMan.person.card,"男人","explicit querent gender must select the correct significator");
 assert.equal(grandMan.personIdentities.find(x=>x.cardId===28).role,"querent");
 assert.equal(grandMan.personIdentities.find(x=>x.cardId===29).role,"unknown","a generic relationship-development question must not invent a current partner");
 const grandThird=L.interpret({question:"这段关系是否有第三者介入？",domain:"love",spread:"grand_tableau",querent:"女人",cards:Array.from({length:36},(_,i)=>i+1)});
 assert.equal(grandThird.personIdentities.find(x=>x.cardId===28).role,"unknown","a third-party question alone must not assign the partner card as the rival");
 const explicitCustomer=L.classifyPersonRole(L.cards[27],{question:"工作进展如何",domain:"work",spread:"grand_tableau",position:"客户／交易对手；鱼宫位"});
 assert.equal(explicitCustomer.role,"customer");
 const explicitColleague=L.classifyPersonRole(L.cards[27],{question:"我的工作发展如何",domain:"work",spread:"work",position:"同事／工作协作者"});
 assert.equal(explicitColleague.role,"colleague");


 // v0.9.65: do not infer a specific work identity from the work domain alone.
 assert.equal(role(28,"我的工作发展如何？","work","grand_tableau","工作相关人物；女人宫位").role,"unknown");
 assert.equal(role(28,"客户会不会付款？","work","grand_tableau","客户／交易对手；鱼宫位").role,"customer");
 assert.equal(role(29,"我会被录用吗？","work","grand_tableau","招聘方／经办人／管理方；高塔宫位").role,"work_handler");
 assert.equal(role(28,"同事会不会帮我？","work","grand_tableau","同事／工作协作者；狐狸宫位").role,"colleague");


 // v0.9.66: the two significators are compared by geometry and third-party evidence is deduplicated by physical card.
 assert.equal(grandWoman.personPairAnalysis,null,"a work reading must not compare the two gender significators as romantic counterparts");
 assert.equal(grandWoman.counterpart.card,"不适用（非感情问题）");
 assert.ok(grandThird.intentEvidenceAudit && grandThird.intentEvidenceAudit.topic==="thirdparty");
 const auditedIds=grandThird.intentEvidenceAudit.channels.flatMap(x=>x.cardIds);
 assert.equal(new Set(auditedIds).size,auditedIds.length,"the same physical card must not be counted as independent evidence across house, mirror, and knight channels");
 assert.match(grandThird.intentEvidenceAudit.rule,/同一张实体牌/);


 // v0.9.67: grammatical first-person wording must not turn the other significator into the querent.
 const firstPersonPartner=L.interpret({question:"我喜欢的人会主动联系我吗？",domain:"love",spread:"grand_tableau",querent:"女人",cards:Array.from({length:36},(_,i)=>i+1)});
 assert.equal(firstPersonPartner.personIdentities.find(x=>x.cardId===29).role,"querent");
 assert.equal(firstPersonPartner.personIdentities.find(x=>x.cardId===28).role,"love_object");
 const singleQuestion=L.interpret({question:"我为什么一直单身？",domain:"love",spread:"grand_tableau",querent:"女人",cards:Array.from({length:36},(_,i)=>i+1)});
 assert.equal(singleQuestion.personIdentities.find(x=>x.cardId===28).role,"unknown","a single-status question must not assume an existing partner");
 const futureLove=L.interpret({question:"我什么时候能遇到正缘？",domain:"love",spread:"grand_tableau",querent:"女人",cards:Array.from({length:36},(_,i)=>i+1)});
 assert.equal(futureLove.personIdentities.find(x=>x.cardId===28).role,"future_love_object","future-partner wording may identify the counterpart as prospective, not current");
 const workGeneric=L.interpret({question:"我的工作发展如何？",domain:"work",spread:"grand_tableau",querent:"女人",cards:Array.from({length:36},(_,i)=>i+1)});
 assert.equal(workGeneric.personIdentities.find(x=>x.cardId===28).role,"unknown");
 const workManager=L.interpret({question:"我的老板会批准这件事吗？",domain:"work",spread:"grand_tableau",querent:"女人",cards:Array.from({length:36},(_,i)=>i+1)});
 assert.equal(workManager.personIdentities.find(x=>x.cardId===28).role,"work_handler");
 assert.match(page,/28／29人物身份识别/,"Grand Tableau person identity details must be visible in the browser report");
 assert.match(page,/两张人物牌的相对位置与互动边界/,"person-pair geometry must be visible in the browser report");
 assert.ok(!page.includes("第三者证据独立性核验"),"internal third-party evidence audit wording must stay hidden from the reader");
 assert.match(page,/人物身份细项/,"copied plain-text report must include the person identity details");
 assert.ok(!page.includes("第三者证据独立性核验")&&!page.includes("intentEvidenceAudit"),"internal third-party audit details must not be exposed in browser report");
 // v0.9.88: core-house weighting must follow the asked domain, not a global list of unrelated houses.
 const fixedBoard=Array.from({length:36},(_,i)=>i+1);
 const carBoard=L.interpret({question:"我12月份能买到车吗？",querent:"女人",spread:"grand_tableau",cards:fixedBoard});
 const loveBoard=L.interpret({question:"我未来三个月感情发展如何？",querent:"女人",spread:"grand_tableau",cards:fixedBoard});
 const workBoard=L.interpret({question:"我接下来工作发展如何？",domain:"work",querent:"女人",spread:"grand_tableau",cards:fixedBoard});
 const coreSet=x=>x.keyHouses.filter(h=>h.priority==="核心").map(h=>h.house).sort((a,b)=>a-b);
 assert.deepEqual(coreSet(carBoard),[19,25,27,33,34],"car reading must weight vehicle institution, contract, documents, solution and funds");
 assert.deepEqual(coreSet(loveBoard),[24,25,28,29],"love reading must weight feelings, commitment and person houses");
 assert.deepEqual(coreSet(workBoard),[14,19,27,35],"work reading must weight job strategy, institution, written feedback and stability");
 assert.notDeepEqual(coreSet(carBoard),coreSet(loveBoard),"same tableau must not reuse another domain's core houses");
 assert.notDeepEqual(coreSet(workBoard),coreSet(loveBoard),"work and love must have independent core-house weighting");
 const shifted=[...fixedBoard];[shifted[18],shifted[20]]=[shifted[20],shifted[18]];
 const shiftedCar=L.interpret({question:"我12月份能买到车吗？",querent:"女人",spread:"grand_tableau",cards:shifted});
 assert.notEqual(shiftedCar.houses[18].occupant,carBoard.houses[18].occupant,"moving a card must change the occupant read in that exact house");
 assert.notEqual(shiftedCar.keyHouses.find(h=>h.house===19).impactNote,carBoard.keyHouses.find(h=>h.house===19).impactNote,"the house evidence must follow the new occupant, not remain tied to the old card");
 const carIntentAction=L.interpret({question:"车商会按约定时间交付车辆吗？",querent:"女人",spread:"grand_tableau",cards:fixedBoard});
 const carIntentTiming=L.interpret({question:"我什么时候能提车？",querent:"女人",spread:"grand_tableau",cards:fixedBoard});
 const carIntentSuitability=L.interpret({question:"这辆车适不适合我买？",querent:"女人",spread:"grand_tableau",cards:fixedBoard});
 assert.equal(carBoard.intent,"success");
 assert.equal(carIntentAction.intent,"action");
 assert.equal(carIntentTiming.intent,"timing");
 assert.equal(carIntentSuitability.intent,"suitability");
 assert.equal(carIntentAction.tableauOutcomeAssessment.isApplicable,false,"action questions must not be mislabeled as success verdicts");
 assert.equal(carIntentTiming.tableauOutcomeAssessment.isApplicable,false,"timing questions must not be mislabeled as success verdicts");
 assert.equal(carIntentSuitability.tableauOutcomeAssessment.isApplicable,false,"suitability questions must not be mislabeled as success verdicts");
 // Evidence channels are geometric readings of the same 36 physical cards.
 const audit=loveBoard.crossEvidence;
 assert.equal(audit.uniquePhysicalCardCount,audit.physicalEvidenceLedger.length);
 assert.equal(new Set(audit.physicalEvidenceLedger.map(x=>x.position)).size,audit.physicalEvidenceLedger.length,"one physical position must appear only once in the evidence ledger");
 assert.equal(audit.duplicatePhysicalReferenceCount,audit.rawReferenceCount-audit.uniquePhysicalCardCount,"overlapping mirror/knight/around/house references must be explicitly audited");
 for(const item of audit.physicalEvidenceLedger){
  assert.ok(item.position>=1&&item.position<=36,"evidence must point to a real Grand Tableau position");
  assert.equal(item.cardId,fixedBoard[item.position-1],"evidence card identity must match the actual occupant at that position");
 }
 assert.ok(Array.isArray(audit.channelAudit)&&audit.channelAudit.length===5,"house, local, mirror, knight and row/column channels must be audited separately");
 assert.equal(audit.independentChannelCount,audit.independentChannels.length,"independent channel count must include only channels with distinct physical evidence");
 assert.equal(audit.corroborationCount,audit.independentChannelPairs.length,"corroboration count must represent distinct channel pairs");




// Regression: future-partner and interview questions must resolve domain and intent separately.
assert.equal(L.detectDomain("我会遇到下一任吗？"), "love");
assert.equal(L.questionIntent("我会遇到下一任吗？"), "success");
assert.equal(L.detectDomain("这次面试会有结果吗？"), "work");
assert.equal(L.questionIntent("这次面试会有结果吗？"), "success");
assert.equal(L.questionIntent("什么时候能遇到下一任？"), "timing");
const futurePartnerBoard = L.interpret({question:"我会遇到下一任吗？",querent:"女人",spread:"grand_tableau",cards:Array.from({length:36},(_,i)=>i+1)});
assert.equal(futurePartnerBoard.domain,"感情");
assert.equal(futurePartnerBoard.intent,"success");
assert.equal(futurePartnerBoard.personIdentities.find(x=>x.card==="男人")?.role,"future_love_object");
assert.equal(futurePartnerBoard.personIdentities.find(x=>x.card==="女人")?.role,"querent");
const interviewBoard = L.interpret({question:"这次面试会有结果吗？",querent:"女人",spread:"grand_tableau",cards:Array.from({length:36},(_,i)=>i+1)});
assert.equal(interviewBoard.domain,"工作");
assert.equal(interviewBoard.intent,"success");

 // v0.9.88: every Grand Tableau house retains its traditional responsibility,
 // while domain-specific lenses remain separate and are not copied to other spreads.
 assert.equal(L.version,"0.9.139");
 const gtHouseDomains=["love","work","money","exam","car","home","investment","travel","lost","timing","general"];
 for(const domain of gtHouseDomains){
  const board=L.interpret({question:"36宫逐宫职责覆盖验收",domain,spread:"grand_tableau",querent:"女人",cards:Array.from({length:36},(_,i)=>i+1)});
  assert.equal(board.houseQuestionReport.length,36,domain+" must return all 36 house readings");
  assert.equal(board.positions.length,36,domain+" must keep 36 distinct positions");
  for(let i=0;i<36;i++){
   const house=board.houseQuestionReport[i];
   assert.ok(house.houseThemeMeaning&&house.houseThemeMeaning.length>=8,domain+" house "+(i+1)+" must retain its traditional house responsibility");
   assert.ok(house.domainRole&&house.domainRole.length>=4,domain+" house "+(i+1)+" must have a domain lens");
   assert.ok(house.reading.includes("传统宫义")&&house.reading.includes(house.houseThemeMeaning),domain+" house "+(i+1)+" must explain both house meaning and domain use");
   assert.equal(house.house,i+1);
  }
 }
 const nonTableauHouseIsolation=L.interpret({question:"感情发展如何？",spread:"three",cards:[24,25,31]});
 assert.equal(nonTableauHouseIsolation.houseQuestionReport,undefined,"Grand Tableau house logic must not leak into three-card spreads");


// v0.9.88: a third-party question must not automatically turn the non-querent
// person card into a rival; the partner and the possible third party are distinct roles.
assert.equal(L.version,"0.9.139");
const partnerRole=L.classifyPersonRole(L.cards[27],{question:"他是不是有第三者？",domain:"love",spread:"grand_tableau",position:"感情对象／对方相关位置"});
assert.equal(partnerRole.role,"love_object","the referenced male partner must not be relabelled as a rival");
const unsupportedRival=L.classifyPersonRole(L.cards[28],{question:"他是不是有第三者？",domain:"love",spread:"grand_tableau",position:"身份待核；女人宫位"});
assert.equal(unsupportedRival.role,"unknown","the other person card must not be assumed to be a third party");
const explicitRival=L.classifyPersonRole(L.cards[28],{question:"是否存在第三方？",domain:"love",spread:"grand_tableau",position:"身份待核",personRole:"第三者"});
assert.equal(explicitRival.role,"rival","explicit role metadata must still be respected");
const genderAliasBoard=L.interpret({question:"感情发展如何？",spread:"grand_tableau",querent:"女",cards:Array.from({length:36},(_,i)=>i+1)});
assert.equal(genderAliasBoard.querentSignificator.card,"女人","short gender aliases must locate the querent card");
assert.equal(genderAliasBoard.personIdentities.find(x=>x.card==="女人").role,"querent");
const thirdPartyBoard=L.interpret({question:"他是不是有第三者？",spread:"grand_tableau",gender:"女",cards:Array.from({length:36},(_,i)=>i+1)});
assert.equal(thirdPartyBoard.personIdentities.find(x=>x.card==="男人").role,"love_object","the mentioned partner remains the partner, not the rival");
assert.notEqual(thirdPartyBoard.personIdentities.find(x=>x.card==="女人").role,"rival","the querent card must not be misread as a third party");


// v0.9.88: moving a significator must recalculate its own local environment,
// rather than retaining the old position's neighborhood or generic person text.
const positionBase=Array.from({length:36},(_,i)=>i+1);
const positionMoved=positionBase.slice();
[positionMoved[27],positionMoved[9]]=[positionMoved[9],positionMoved[27]];
const basePerson=L.interpret({question:"他会主动联系我吗？",domain:"love",querent:"女人",spread:"grand_tableau",cards:positionBase});
const movedPerson=L.interpret({question:"他会主动联系我吗？",domain:"love",querent:"女人",spread:"grand_tableau",cards:positionMoved});
const baseMan=basePerson.personIdentities.find(x=>x.cardId===28);
const movedMan=movedPerson.personIdentities.find(x=>x.cardId===28);
assert.equal(baseMan.role,"love_object");
assert.equal(movedMan.role,"love_object","moving a significator must not change the identity established by the question");
assert.notEqual(baseMan.house,movedMan.house,"the person house must follow the moved physical card");
assert.notDeepEqual(baseMan.around,movedMan.around,"the local neighborhood must be recalculated at the new position");
assert.notDeepEqual(baseMan.positionEvidence.localSupports,movedMan.positionEvidence.localSupports,"support evidence must follow the new surrounding cards");
assert.notEqual(baseMan.positionReading,movedMan.positionReading,"the actual person reading must change when the person card changes location");
assert.ok(baseMan.positionReading.includes("周围支持牌")&&baseMan.positionReading.includes("周围压力牌"));
assert.equal(movedMan.positionEvidence.house.number,movedMan.house);
assert.equal(basePerson.personPairAnalysis.layout.manhattanDistance,1);
assert.notEqual(basePerson.personPairAnalysis.layout.manhattanDistance,movedPerson.personPairAnalysis.layout.manhattanDistance,"moving one significator must change the actual geometry of the pair");


// v0.9.88: identical ordered cards must be interpreted by their actual slot duties.
const sameThree=[L.cards[5],L.cards[23],L.cards[30]];
const sevenOpening=L.tripletRead(...sameThree,"love",0,"seven");
const sevenEnding=L.tripletRead(...sameThree,"love",4,"seven");
assert.notDeepEqual(sevenOpening.roles,sevenEnding.roles,"the same cards in different timeline slots must carry different responsibilities");
assert.notEqual(sevenOpening.reading,sevenEnding.reading,"the actual reading must change when the same cards move to different seven-card positions");
assert.match(sevenOpening.reading,/事情起点|目前状态|正在形成的变化/);
assert.match(sevenEnding.reading,/主要阻碍|下一步发展|阶段结果/);
const fiveStatus=L.tripletRead(...sameThree,"love",0,"five");
const fiveAdvice=L.tripletRead(...sameThree,"love",2,"five");
assert.notEqual(fiveStatus.reading,fiveAdvice.reading,"five-card sub-triples must honor their own non-temporal slot duties");
assert.match(fiveAdvice.reading,/阻碍因素|建议采取的方向|可能结果/);


// v0.9.96: distinguish traditional house/tree/dog/person symbols in event chains.
assert.equal(L.pairRead(L.cards[3], L.cards[26], "work").classes[0], "location",
  "House must describe a place/environment, not a person");
assert.equal(L.pairRead(L.cards[4], L.cards[26], "work").classes[0], "growth",
  "Tree must describe development/long-term growth, not a person");
assert.equal(L.pairRead(L.cards[17], L.cards[26], "work").classes[0], "support",
  "Dog must describe reliable support");
assert.equal(L.pairRead(L.cards[27], L.cards[26], "work").classes[0], "person",
  "Man must remain a person card");
const houseMiddle = L.tripletRead(L.cards[0], L.cards[3], L.cards[26], "work", 0, "three");
const treeMiddle = L.tripletRead(L.cards[0], L.cards[4], L.cards[26], "work", 0, "three");
const dogMiddle = L.tripletRead(L.cards[0], L.cards[17], L.cards[26], "work", 0, "three");
assert.match(houseMiddle.reading, /地点|住所|环境/);
assert.doesNotMatch(houseMiddle.reading, /人物／互动环节/);
assert.match(treeMiddle.reading, /积累|成长|发展/);
assert.doesNotMatch(treeMiddle.reading, /人物／互动环节/);
assert.match(dogMiddle.reading, /协助|支持|熟人/);
assert.match(dogMiddle.reading, /支持力量承接/);
assert.equal(L.version, "0.9.139");


// v0.9.96: directional real-world pair readings for structural cards.
const directionalPairCases = [
 ["work",4,14,/工作地点|办公环境|岗位职责/],
 ["money",4,34,/家庭|房屋|固定场所|现金流/],
 ["exam",4,26,/学习环境|教室|自习地点|复习/],
 ["car",26,27,/检测报告|维修记录|贷款资料|车辆/],
 ["home",4,25,/住所|房产|租赁|买卖/],
 ["investment",7,26,/信息来源|利益冲突|研究资料/],
 ["lost",4,5,/固定收纳|生活区域|家中/],
 ["travel",19,26,/证件|签证|官方材料|审核/],
 ["timing",21,27,/延迟|等待|阻碍|正式回复/],
 ["general",4,27,/地点|家庭|固定环境|住所/]
];
for (const [domain,aId,bId,pattern] of directionalPairCases) {
 const forward=L.pairRead(L.cards[aId-1],L.cards[bId-1],domain);
 const reverse=L.pairRead(L.cards[bId-1],L.cards[aId-1],domain);
 assert.equal(forward.source,"domain-curated",domain+" must use a domain-specific pair rule");
 assert.equal(reverse.source,"domain-curated",domain+" reverse must use a domain-specific pair rule");
 assert.match(forward.meaning,pattern,domain+" must describe a concrete real-world event");
 assert.notEqual(forward.meaning,reverse.meaning,domain+" pair order must change event direction");
 assert.doesNotMatch(forward.meaning,/恋爱|桃花|伴侣|第三者|暧昧|表白|复合/,
  domain+" non-love pair must not inherit romance language");
}
assert.notEqual(L.pairRead(L.cards[3],L.cards[13],"work").meaning,
 L.pairRead(L.cards[3],L.cards[13],"money").meaning,
 "the same House/Fox pair must describe different situations in work and money");
assert.equal(L.version,"0.9.139");

// v0.9.96: natural-language outcome questions must not fall through to generic readings.
assert.equal(L.questionIntent("这段感情会有结果吗？"),"success");
assert.equal(L.questionIntent("这笔钱能收回来吗？"),"success");
assert.equal(L.questionIntent("客户会付款吗？"),"action");
const workSettlement=L.interpret({question:"这份工作能落实吗？",spread:"three",cards:[24,8,31]});
assert.equal(workSettlement.intent,"success");
assert.match(workSettlement.answer,/工作事项落实/);
assert.doesNotMatch(workSettlement.answer,/录用／入职/);
const loveOutcome=L.interpret({question:"这段感情会有结果吗？",spread:"three",cards:[24,8,31]});
assert.equal(loveOutcome.intent,"success");
assert.match(loveOutcome.answer,/感情/);
const moneyRecovery=L.interpret({question:"这笔钱能收回来吗？",spread:"three",cards:[15,23,34]});
assert.equal(moneyRecovery.intent,"success");
assert.match(moneyRecovery.answer,/资金|款项/);

// v0.9.96: Grand Tableau evidence stays domain-specific; no romance-distance leakage into work or money.
const allThirtySixCards=Array.from({length:36},(_,i)=>i+1);
assert.equal(L.questionIntent("这笔投资能赚钱吗？"),"success");
const investmentGrandTableau=L.interpret({question:"这笔投资能赚钱吗？",spread:"grand_tableau",cards:allThirtySixCards});
assert.equal(investmentGrandTableau.domain,"投资交易");
assert.equal(investmentGrandTableau.intent,"success");
assert.match(investmentGrandTableau.crossEvidenceNarrative,/投资交易的关键环节/);
assert.doesNotMatch(investmentGrandTableau.crossEvidenceNarrative,/关系宫位|心宫|戒指宫/);
const workGrandTableau=L.interpret({question:"招聘方会录用我吗？",spread:"grand_tableau",cards:allThirtySixCards});
assert.match(workGrandTableau.crossEvidenceNarrative,/工作的关键环节/);
assert.doesNotMatch(workGrandTableau.counterpartInterpretation,/双方互动距离无法判断|不能单独断定感情深浅/);
assert.match(workGrandTableau.counterpartInterpretation,/不套用恋爱双方距离/);
assert.match(workGrandTableau.personInterpretation,/未指定问卜者代表牌/);
const moneyGrandTableau=L.interpret({question:"客户会付款吗？",spread:"grand_tableau",cards:allThirtySixCards});
assert.match(moneyGrandTableau.crossEvidenceNarrative,/财运的关键环节/);
assert.doesNotMatch(moneyGrandTableau.crossEvidenceNarrative,/关系宫位|心宫|戒指宫/);
assert.doesNotMatch(moneyGrandTableau.counterpartInterpretation,/双方互动距离无法判断|不能单独断定感情深浅/);
assert.match(moneyGrandTableau.intentConclusion,/客户／交易对手/);
assert.ok(moneyGrandTableau.personIdentities.some(x=>x.role==="customer"),"customer identity should be assigned from the explicit question role and relevant house proximity");
assert.ok(workGrandTableau.personIdentities.some(x=>x.role==="work_handler"),"recruiter/handler identity should not be confused with a romantic counterpart");

// v0.9.96: opposite-gender significators are not romantic counterparts outside love questions.
const orderedGrandCards=Array.from({length:36},(_,i)=>i+1);
const workWithQuerent=L.interpret({question:"招聘方会录用我吗？",spread:"grand_tableau",cards:orderedGrandCards,gender:"男"});
assert.equal(workWithQuerent.counterpart.card,"工作经办人／招聘管理方");
assert.equal(workWithQuerent.counterpart.position.index,29);
assert.equal(workWithQuerent.personPairAnalysis,null);
assert.equal(workWithQuerent.eventStructure.counterpart,null);
assert.doesNotMatch(workWithQuerent.counterpartProfile?.temperament||"",/相处方式|关系互动|情绪表达/);
assert.equal(workWithQuerent.targetAnalysis.action.text.includes("对方周围"),false);
assert.ok(workWithQuerent.personIdentities.some(x=>x.role==="work_handler"&&x.cardId!==28),"work handler must not be the male querent card");
const customerWithQuerent=L.interpret({question:"客户会付款吗？",spread:"grand_tableau",cards:orderedGrandCards,gender:"女"});
assert.equal(customerWithQuerent.counterpart.card,"客户／交易对手");
assert.equal(customerWithQuerent.counterpart.position.index,28);
assert.equal(customerWithQuerent.personPairAnalysis,null);
assert.ok(customerWithQuerent.personIdentities.some(x=>x.role==="customer"&&x.cardId!==29),"customer must not be the female querent card");
assert.doesNotMatch(customerWithQuerent.counterpartProfile?.temperament||"",/相处方式|关系互动|情绪表达/);
const otherPeopleQuestion=L.interpret({question:"其他人会帮我吗？",spread:"grand_tableau",cards:orderedGrandCards});
assert.ok(otherPeopleQuestion.personIdentities.every(x=>x.role!=="love_object"),"the 他 character inside 其他 must not identify a male love object");
const explicitLoveCounterpart=L.interpret({question:"他会主动联系我吗？",domain:"love",spread:"grand_tableau",cards:orderedGrandCards,gender:"女"});
assert.equal(explicitLoveCounterpart.counterpart.card,"男人");
assert.ok(explicitLoveCounterpart.personPairAnalysis,"love questions retain the two-person layout analysis");
