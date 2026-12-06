const assert=require("node:assert/strict");const fs=require("node:fs");const vm=require("node:vm");const L=require("./lenormand-engine.js");
const page=fs.readFileSync(require("node:path").join(__dirname,"lenormand/index.html"),"utf8");
const inlineScripts=[...page.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]);
assert.equal(inlineScripts.length,1,"Lenormand page must have one inline application script");
new vm.Script(inlineScripts[0],{filename:"lenormand/index.html"});
assert.equal(L.cards.length,36);assert.equal(Object.keys(L.spreadDefinitions).length,22);assert.equal(L.detectDomain("我12月能买到车吗？"),"car");assert.equal(L.detectDomain("考试能通过吗？"),"exam");assert.equal(L.detectDomain("她会主动联系我吗？"),"love");
const r=L.interpret({question:"我能顺利通过考试吗？",spread:"three",cards:[26,31,33]});assert.equal(r.domain,"考试");assert.equal(r.cards.length,3);assert.ok(r.pairReadings.length>=3);assert.match(r.answer,/考试|成绩|知识/);
const gt=L.interpret({question:"感情发展如何？",spread:"grand_tableau",querent:"女人",cards:Array.from({length:36},(_,i)=>i+1)});assert.equal(gt.type,"grand_tableau");assert.equal(gt.rows.length,4);assert.equal(gt.columns.length,9);assert.ok(gt.person.knight.length>0);assert.equal(gt.houses.length,36);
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
assert.match(action.spreadAnalysis.verdict,/联系|动作/);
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
assert.equal(L.pairRead(L.cards[24],L.cards[18],"work").classes[0],"institution");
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
assert.ok(Array.isArray(paymentActionRoleAudit.spreadAnalysis.intentEvidence.actionPositions));
assert.ok(paymentActionRoleAudit.spreadAnalysis.intentEvidence.outcomeScore<=0,"a weak final card must not be hidden by positive process cards");
assert.equal(L.version,"0.9.22");
assert.equal(L.version,"0.9.22");
assert.equal(L.questionIntent("他会主动推进这段关系吗？"),"action");
assert.equal(L.questionIntent("对方会不会回复我的消息？"),"action");
const paymentAction=L.interpret({question:"对方会不会付款？",spread:"three",cards:[15,27,34]});
assert.equal(paymentActionRoleAudit.intent,"action");
assert.equal(paymentActionRoleAudit.spreadAnalysis.intentEvidence.actionSubject,"付款");
assert.match(paymentActionRoleAudit.spreadAnalysis.verdict,/付款/);
const deliveryAction=L.interpret({question:"车商会不会交付车辆？",domain:"car",spread:"three",cards:[15,27,35]});
assert.equal(deliveryAction.spreadAnalysis.intentEvidence.actionSubject,"交付");
assert.match(deliveryAction.spreadAnalysis.verdict,/交付/);

assert.equal(L.questionIntent("我丢失的东西能找回来吗？"),"success");
assert.equal(L.questionIntent("我的钥匙现在在哪里？"),"location");
const neutralLast=L.interpret({question:"这件事整体发展如何？",spread:"three",cards:[1,4,18]});
assert.equal(neutralLast.spreadAnalysis.positionEvidence[2].weight,1,"a final card without an outcome role must not receive an arbitrary extra weight");
assert.equal(neutralLast.spreadAnalysis.points,neutralLast.spreadAnalysis.positionEvidence.reduce((sum,x)=>sum+x.value*x.weight,0));

assert.equal(L.version,"0.9.22");
const snakeLove=L.interpret({question:"我们的感情发展如何？",spread:"three",cards:[7,24,25]});
const snakeWork=L.interpret({question:"我的工作发展如何？",spread:"three",cards:[7,14,35]});
assert.notEqual(snakeLove.positions[0].reading,snakeWork.positions[0].reading,"the same Snake card must be interpreted in the asked domain");
assert.match(snakeLove.positions[0].reading,/竞争|纠葛|复杂/);
assert.match(snakeWork.positions[0].reading,/职场竞争|复杂人际/);
const foxWork=L.interpret({question:"我的工作发展如何？",spread:"three",cards:[14,27,35]});
const foxLove=L.interpret({question:"我的感情发展如何？",spread:"three",cards:[14,24,25]});
assert.equal(foxWork.positions[0].impact,1,"Fox in a work question should reflect work strategy and execution");
assert.equal(foxLove.positions[0].impact,-1,"Fox in a love question should reflect guarded or strategic behavior");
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

assert.equal(L.version,"0.9.22");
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
assert.deepEqual(roleContact.positions.map(x=>x.role),["neutral","action","risk","trigger","outcome"]);
assert.match(roleContact.positions[1].reading,/想联系/);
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
assert.equal(L.version,"0.9.22");

assert.equal(roleCar.question,"我能顺利买到车吗？","report must preserve the exact question for the rendered report");
assert.equal(L.interpret({question:"我什么时候能买到车？",spread:"grand_tableau",querent:"女人",cards:Array.from({length:36},(_,i)=>i+1)}).question,"我什么时候能买到车？");

const carCross=L.interpret({question:"我能顺利买到车吗？",spread:"car",cards:[15,34,3,21,14,23,22,8,33]});
assert.equal(carCross.spreadAnalysis.crossPosition.level,"critical_blockers");
assert.equal(carCross.spreadAnalysis.crossPosition.criticalBlockers.length,3);
assert.match(carCross.spreadAnalysis.verdict,/关键环节存在多处阻碍/);
assert.match(carCross.spreadAnalysis.summary,/结果位的好牌直接解释/);
const carMixed=L.interpret({question:"我能买到这辆车吗？",spread:"car",cards:[15,34,3,21,14,27,22,31,33]});
assert.equal(carMixed.spreadAnalysis.crossPosition.level,"mixed");
assert.match(carMixed.spreadAnalysis.verdict,/关键环节尚未打通/);
const moneyCross=L.interpret({question:"我的财务状况如何？",spread:"money",cards:[34,15,2,4,23,27,33,21,31]});
assert.ok(moneyCross.spreadAnalysis.crossPosition.criticalBlockers.length>=1);
assert.equal(moneyCross.spreadAnalysis.crossPosition.outcome.card,"太阳");
assert.ok(moneyCross.spreadAnalysis.special.includes("关键检查位"));
assert.equal(L.version,"0.9.22");

const contradictionCar=L.interpret({question:"我能顺利买到车吗？",spread:"car",cards:[15,34,3,31,14,27,22,21,33]});
assert.ok(contradictionCar.spreadAnalysis.contradictions.conflicts.some(x=>x.type==="good_outcome_blocked"),"positive outcome must not erase a delayed critical step");
assert.ok(contradictionCar.spreadAnalysis.contradictions.conflicts.some(x=>x.type==="risk_slot_relief"),"positive card in a risk position must be interpreted as mitigation, not ignored");
assert.equal(contradictionCar.spreadAnalysis.contradictions.status,"conflict");
assert.match(contradictionCar.spreadAnalysis.special,/矛盾牌位处理/);
const contactContradiction=L.interpret({question:"她会主动联系我吗？",spread:"contact",cards:[29,27,6,1,8]});
assert.ok(contactContradiction.spreadAnalysis.contradictions.conflicts.some(x=>x.type==="action_not_landed"),"action signal and negative outcome must be separated");
assert.match(contactContradiction.spreadAnalysis.contradictions.summary,/有行动迹象|结果位/);
const roleSupportConflict=L.interpret({question:"这笔钱能到账吗？",spread:"five",cards:[34,21,23,27,31]});
assert.ok(roleSupportConflict.spreadAnalysis.contradictions.conflicts.some(x=>x.type==="support_slot_reversal"),"a negative card in a support slot must be surfaced");
assert.equal(L.version,"0.9.22");

const opposedCar=L.interpret({question:"我能顺利买到车吗？",spread:"car",cards:[15,34,3,21,14,27,22,31,33]});
assert.ok(opposedCar.spreadAnalysis.contradictions.conflicts.some(x=>x.type==="critical_positions_opposed"),"critical support and blocker positions must be reported as a direct contradiction");
assert.ok(opposedCar.spreadAnalysis.contradictions.conflicts.some(x=>x.type==="critical_blocker_vs_outcome"),"positive outcome must not erase a critical blocker");
assert.ok(opposedCar.spreadAnalysis.positionEvidence[3].critical);
assert.ok(opposedCar.spreadAnalysis.positionEvidence[5].critical);
assert.equal(opposedCar.spreadAnalysis.crossPosition.level,"mixed");
const negativeOutcomeWithSupport=L.interpret({question:"我能顺利买到车吗？",spread:"car",cards:[15,34,3,27,14,31,22,21,8]});
assert.ok(negativeOutcomeWithSupport.spreadAnalysis.contradictions.conflicts.some(x=>x.type==="critical_support_vs_outcome"),"critical process support and a negative outcome must remain distinct");
assert.match(opposedCar.spreadAnalysis.contradictions.summary,/关键检查位|结果牌/);
assert.equal(L.version,"0.9.22");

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
assert.equal(L.version,"0.9.22");

assert.equal(L.questionIntent("我的狗狗现在可能在哪？"),"location");
const petLocation=L.interpret({question:"我的狗狗现在可能在哪？",spread:"petlost",cards:[4,5,21,20,18,3,27,23,33]});
assert.match(petLocation.spreadAnalysis.verdict,/最后出现地点|附近可藏身空间/);
assert.equal(L.version,"0.9.22");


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
assert.equal(L.version,"0.9.22");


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
assert.equal(L.version,"0.9.22");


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
assert.equal(L.version,"0.9.22");

// 0.9.22: spread geometry and position ownership must drive concrete scenario narratives.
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
assert.equal(L.version,"0.9.23");

 // 0.9.23: expanded practical scenarios and corrected decision comparison semantics.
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
 assert.equal(L.version,"0.9.23");
 
 // 0.9.22: ordered pair/triplet fallbackt vm=require("node:vm");const L=require("./lenormand-engine.js");
const page=fs.readFileSync(require("node:path").join(__dirname,"lenormand/index.html"),"utf8");
const inlineScripts=[...page.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]);
assert.equal(inlineScripts.length,1,"Lenormand page must have one inline application script");
new vm.Script(inlineScripts[0],{filename:"lenormand/index.html"});
assert.equal(L.cards.length,36);assert.equal(Object.keys(L.spreadDefinitions).length,22);assert.equal(L.detectDomain("我12月能买到车吗？"),"car");assert.equal(L.detectDomain("考试能通过吗？"),"exam");assert.equal(L.detectDomain("她会主动联系我吗？"),"love");
const r=L.interpret({question:"我能顺利通过考试吗？",spread:"three",cards:[26,31,33]});assert.equal(r.domain,"考试");assert.equal(r.cards.length,3);assert.ok(r.pairReadings.length>=3);assert.match(r.answer,/考试|成绩|知识/);
const gt=L.interpret({question:"感情发展如何？",spread:"grand_tableau",querent:"女人",cards:Array.from({length:36},(_,i)=>i+1)});assert.equal(gt.type,"grand_tableau");assert.equal(gt.rows.length,4);assert.equal(gt.columns.length,9);assert.ok(gt.person.knight.length>0);assert.equal(gt.houses.length,36);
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
assert.match(action.spreadAnalysis.verdict,/联系|动作/);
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
assert.equal(L.pairRead(L.cards[24],L.cards[18],"work").classes[0],"institution");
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
assert.ok(Array.isArray(paymentActionRoleAudit.spreadAnalysis.intentEvidence.actionPositions));
assert.ok(paymentActionRoleAudit.spreadAnalysis.intentEvidence.outcomeScore<=0,"a weak final card must not be hidden by positive process cards");
assert.equal(L.version,"0.9.22");
assert.equal(L.version,"0.9.22");
assert.equal(L.questionIntent("他会主动推进这段关系吗？"),"action");
assert.equal(L.questionIntent("对方会不会回复我的消息？"),"action");
const paymentAction=L.interpret({question:"对方会不会付款？",spread:"three",cards:[15,27,34]});
assert.equal(paymentActionRoleAudit.intent,"action");
assert.equal(paymentActionRoleAudit.spreadAnalysis.intentEvidence.actionSubject,"付款");
assert.match(paymentActionRoleAudit.spreadAnalysis.verdict,/付款/);
const deliveryAction=L.interpret({question:"车商会不会交付车辆？",domain:"car",spread:"three",cards:[15,27,35]});
assert.equal(deliveryAction.spreadAnalysis.intentEvidence.actionSubject,"交付");
assert.match(deliveryAction.spreadAnalysis.verdict,/交付/);

assert.equal(L.questionIntent("我丢失的东西能找回来吗？"),"success");
assert.equal(L.questionIntent("我的钥匙现在在哪里？"),"location");
const neutralLast=L.interpret({question:"这件事整体发展如何？",spread:"three",cards:[1,4,18]});
assert.equal(neutralLast.spreadAnalysis.positionEvidence[2].weight,1,"a final card without an outcome role must not receive an arbitrary extra weight");
assert.equal(neutralLast.spreadAnalysis.points,neutralLast.spreadAnalysis.positionEvidence.reduce((sum,x)=>sum+x.value*x.weight,0));

assert.equal(L.version,"0.9.22");
const snakeLove=L.interpret({question:"我们的感情发展如何？",spread:"three",cards:[7,24,25]});
const snakeWork=L.interpret({question:"我的工作发展如何？",spread:"three",cards:[7,14,35]});
assert.notEqual(snakeLove.positions[0].reading,snakeWork.positions[0].reading,"the same Snake card must be interpreted in the asked domain");
assert.match(snakeLove.positions[0].reading,/竞争|纠葛|复杂/);
assert.match(snakeWork.positions[0].reading,/职场竞争|复杂人际/);
const foxWork=L.interpret({question:"我的工作发展如何？",spread:"three",cards:[14,27,35]});
const foxLove=L.interpret({question:"我的感情发展如何？",spread:"three",cards:[14,24,25]});
assert.equal(foxWork.positions[0].impact,1,"Fox in a work question should reflect work strategy and execution");
assert.equal(foxLove.positions[0].impact,-1,"Fox in a love question should reflect guarded or strategic behavior");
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

assert.equal(L.version,"0.9.22");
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
assert.deepEqual(roleContact.positions.map(x=>x.role),["neutral","action","risk","trigger","outcome"]);
assert.match(roleContact.positions[1].reading,/想联系/);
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
assert.equal(L.version,"0.9.22");

assert.equal(roleCar.question,"我能顺利买到车吗？","report must preserve the exact question for the rendered report");
assert.equal(L.interpret({question:"我什么时候能买到车？",spread:"grand_tableau",querent:"女人",cards:Array.from({length:36},(_,i)=>i+1)}).question,"我什么时候能买到车？");

const carCross=L.interpret({question:"我能顺利买到车吗？",spread:"car",cards:[15,34,3,21,14,23,22,8,33]});
assert.equal(carCross.spreadAnalysis.crossPosition.level,"critical_blockers");
assert.equal(carCross.spreadAnalysis.crossPosition.criticalBlockers.length,3);
assert.match(carCross.spreadAnalysis.verdict,/关键环节存在多处阻碍/);
assert.match(carCross.spreadAnalysis.summary,/结果位的好牌直接解释/);
const carMixed=L.interpret({question:"我能买到这辆车吗？",spread:"car",cards:[15,34,3,21,14,27,22,31,33]});
assert.equal(carMixed.spreadAnalysis.crossPosition.level,"mixed");
assert.match(carMixed.spreadAnalysis.verdict,/关键环节尚未打通/);
const moneyCross=L.interpret({question:"我的财务状况如何？",spread:"money",cards:[34,15,2,4,23,27,33,21,31]});
assert.ok(moneyCross.spreadAnalysis.crossPosition.criticalBlockers.length>=1);
assert.equal(moneyCross.spreadAnalysis.crossPosition.outcome.card,"太阳");
assert.ok(moneyCross.spreadAnalysis.special.includes("关键检查位"));
assert.equal(L.version,"0.9.22");

const contradictionCar=L.interpret({question:"我能顺利买到车吗？",spread:"car",cards:[15,34,3,31,14,27,22,21,33]});
assert.ok(contradictionCar.spreadAnalysis.contradictions.conflicts.some(x=>x.type==="good_outcome_blocked"),"positive outcome must not erase a delayed critical step");
assert.ok(contradictionCar.spreadAnalysis.contradictions.conflicts.some(x=>x.type==="risk_slot_relief"),"positive card in a risk position must be interpreted as mitigation, not ignored");
assert.equal(contradictionCar.spreadAnalysis.contradictions.status,"conflict");
assert.match(contradictionCar.spreadAnalysis.special,/矛盾牌位处理/);
const contactContradiction=L.interpret({question:"她会主动联系我吗？",spread:"contact",cards:[29,27,6,1,8]});
assert.ok(contactContradiction.spreadAnalysis.contradictions.conflicts.some(x=>x.type==="action_not_landed"),"action signal and negative outcome must be separated");
assert.match(contactContradiction.spreadAnalysis.contradictions.summary,/有行动迹象|结果位/);
const roleSupportConflict=L.interpret({question:"这笔钱能到账吗？",spread:"five",cards:[34,21,23,27,31]});
assert.ok(roleSupportConflict.spreadAnalysis.contradictions.conflicts.some(x=>x.type==="support_slot_reversal"),"a negative card in a support slot must be surfaced");
assert.equal(L.version,"0.9.22");

const opposedCar=L.interpret({question:"我能顺利买到车吗？",spread:"car",cards:[15,34,3,21,14,27,22,31,33]});
assert.ok(opposedCar.spreadAnalysis.contradictions.conflicts.some(x=>x.type==="critical_positions_opposed"),"critical support and blocker positions must be reported as a direct contradiction");
assert.ok(opposedCar.spreadAnalysis.contradictions.conflicts.some(x=>x.type==="critical_blocker_vs_outcome"),"positive outcome must not erase a critical blocker");
assert.ok(opposedCar.spreadAnalysis.positionEvidence[3].critical);
assert.ok(opposedCar.spreadAnalysis.positionEvidence[5].critical);
assert.equal(opposedCar.spreadAnalysis.crossPosition.level,"mixed");
const negativeOutcomeWithSupport=L.interpret({question:"我能顺利买到车吗？",spread:"car",cards:[15,34,3,27,14,31,22,21,8]});
assert.ok(negativeOutcomeWithSupport.spreadAnalysis.contradictions.conflicts.some(x=>x.type==="critical_support_vs_outcome"),"critical process support and a negative outcome must remain distinct");
assert.match(opposedCar.spreadAnalysis.contradictions.summary,/关键检查位|结果牌/);
assert.equal(L.version,"0.9.22");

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
assert.equal(L.version,"0.9.22");

assert.equal(L.questionIntent("我的狗狗现在可能在哪？"),"location");
const petLocation=L.interpret({question:"我的狗狗现在可能在哪？",spread:"petlost",cards:[4,5,21,20,18,3,27,23,33]});
assert.match(petLocation.spreadAnalysis.verdict,/最后出现地点|附近可藏身空间/);
assert.equal(L.version,"0.9.22");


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
assert.equal(L.version,"0.9.22");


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
assert.equal(L.version,"0.9.22");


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
assert.equal(L.version,"0.9.22");

// 0.9.22: spread geometry and position ownership must drive concrete scenario narratives.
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
assert.equal(L.version,"0.9.22");

// 0.9.22: ordered pair/triplet fallback must preserve each card's domain event and sequence.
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
assert.equal(L.version,"0.9.22");
 must preserve each card's domain event and sequence.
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
assert.equal(L.version,"0.9.22");
