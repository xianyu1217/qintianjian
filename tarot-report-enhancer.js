/* QINTIANJIAN Tarot natural-language report layer.
 * Converts the deterministic card draw into a plain-language, question-first report.
 * No network/API dependency. */
(function(root){
"use strict";
const api=root.QINTIANJIAN_TAROT;
if(!api||api.__naturalReportInstalled)return;
const originalDraw=api.draw.bind(api);
const suitText={
 "权杖":{core:"行动力、热情、主动性和推进速度",love:"互动热度、主动表达和共同活动",work:"执行力、竞争、项目推进和表现机会",money:"争取收入、行动成本和冲动消费",study:"学习动力、执行节奏和持续练习"},
 "圣杯":{core:"感受、情绪回应、关系连接和期待",love:"好感、情绪交流、亲密感和回应",work:"团队气氛、人际合作和工作满意度",money:"情绪消费、人情支出和安全感",study:"兴趣、学习状态和情绪稳定"},
 "宝剑":{core:"想法、沟通、判断、压力和冲突",love:"沟通方式、误会、顾虑和关系边界",work:"谈判、规则、判断和工作压力",money:"合同细节、风险判断和理性决策",study:"理解、分析、考试压力和思路"},
 "星币":{core:"现实条件、资源、金钱和长期积累",love:"稳定投入、现实安排和长期承诺",work:"技能、岗位、收入和实际成果",money:"预算、现金流、资产和长期负担",study:"基础、练习成果、时间投入和稳定进步"}
};
const rankText={
 "王牌":"新的机会或一个刚出现的开端。现在更像是有了入口，接下来要看你是否愿意行动，以及条件能不能跟上。",
 "二":"需要在两种想法、两个人或两项安排之间取得平衡。事情不是完全没机会，而是还需要选择、沟通或协调。",
 "三":"事情开始有发展迹象，合作、积累或持续投入正在产生初步效果，但还需要时间巩固。",
 "四":"目前更强调稳定和安全感。好处是有基础，问题是也可能停在舒适区，缺少进一步变化。",
 "五":"压力、竞争或意见不合比较突出。眼下最重要的不是硬碰硬，而是找出冲突的来源和真正需要解决的部分。",
 "六":"局面有机会改善，也可能出现帮助、过渡或重新调整。改善通常是逐步发生的，不一定一下子解决。",
 "七":"事情进入考验和评估阶段，需要耐心，也要判断投入是否值得。不能只因为短期不顺就放弃，也不能盲目坚持。",
 "八":"重点在行动、练习、沟通和执行。只停留在想法上不会有明显变化，持续落实才会看到进展。",
 "九":"前期积累已经形成一定基础，但也可能伴随疲惫、防备或对结果的担心。需要稳住节奏并照顾自己的承受力。",
 "十":"事情来到一个较重的阶段，责任、结果或现实负担变得明显。要考虑如何收尾、分担和安排下一阶段。",
 "侍从":"有新消息、新接触或尝试的意味，但目前仍处于初步阶段。先观察后续是否有持续行动，不要只凭一句话下结论。",
 "骑士":"行动、推进或变化正在成为重点。要看行动是否稳定、方向是否明确，避免一时冲动或只有热度没有后续。",
 "皇后":"需要关注照顾、接纳、感受和持续经营。关系或事情有成长空间，但也要避免单方面付出过多。",
 "国王":"强调成熟、责任、掌控和稳定处理。关键是看是否真正承担责任，而不是只表现得有把握。"
};
const roleText={
 "现状":"这张牌反映的是事情目前的状态，先把它当作现阶段的底色，而不是最终结果。",
 "主题":"这张牌点出了整件事最核心的议题，其他牌都要围绕这个重点理解。",
 "内在":"这张牌更偏向你的真实感受、顾虑或内在需求，未必已经表现在外在行动上。",
 "他人":"这张牌只能作为对方在互动中可能呈现的行为线索，不能当作读心。请对照对方实际说了什么、做了什么。",
 "外部":"这张牌指向环境、客观条件或身边因素。需要区分已经发生的事实和你目前的猜测。",
 "支持":"这张牌说明目前可以利用的有利条件，但要确认它是否真实存在、能否落实。",
 "阻碍":"这张牌指出最需要正视的困难或代价。与其忽略它，不如先弄清楚它具体卡在哪里。",
 "行动":"这张牌给出下一步的做法，重点是把建议变成近期可以完成的一件事。",
 "结果":"这张牌是本牌阵对发展方向最直接的提示，描述的是现有条件延续时的趋势，不是无法改变的定局。",
 "阶段":"这张牌描述当前阶段的主题和节奏，不代表整个过程必然如此。",
 "选项":"这张牌说明这条选择可能带来的体验和代价，应与其他选项放在同一标准下比较。",
 "原因":"这张牌帮助解释事情为什么会发展成现在这样，但仍要结合现实证据核对。",
 "建议":"这张牌给出更适合采取的态度或做法，不是要求你不顾现实条件照做。"
};
function getSuit(card){return ["权杖","圣杯","宝剑","星币"].find(s=>card.indexOf(s)===0)||"";}
function getRank(card,suit){return suit?card.slice(suit.length):"";}
function plainCardMeaning(c,topic){
 const suit=getSuit(c.card),rank=getRank(c.card,suit);
 if(!suit)return c.rawMeaning||c.meaning||"这张牌提示你留意当前处境和接下来的选择。";
 const s=suitText[suit],r=rankText[rank]||"这张牌提示事情正处于需要观察和调整的阶段。";
 const domain=s[topic]||s.core;
 const orientation=c.reversed?"逆位":"正位";
 const reversal=c.reversed?"逆位让这张牌的主题更可能表现为受阻、过度、延迟，或暂时没有顺利表达出来。":"正位表示这张牌的主题比较容易在现实互动或行动中表现出来，但不代表事情毫无困难。";
 const specific=c.rawMeaning||c.meaning||""; return r+"具体到这张"+c.card+"，"+specific+" 放在"+domain+"这个层面看，重点是"+s.core+"。"+reversal;
}
function roleFor(c){return c.positionRole||"主题";}
function cardNarrative(c,q,topic){
 const role=roleFor(c),meaning=plainCardMeaning(c,topic);
 const roleLine=roleText[role]||"这张牌需要结合它所在的位置来理解。";
 const orientation=c.reversed?"逆位":"正位";
 const guide=c.positionGuide||"围绕主问题观察这一位置";
 return "你问的是「"+q+"」。在「"+c.position+"」这个位置抽到"+c.card+"（"+orientation+"）。"+roleLine+" "+meaning+" 对应到你现在的问题，建议重点观察："+guide+"。";
}
function intent(q){
 return {
  time:/什么时候|何时|几月|多久|多长时间|时间点|时间范围/.test(q),
  yes:/能不能|能否|会不会|可不可以|是否|有没有|是不是|成不成|能.*吗/.test(q),
  love:/感情|恋爱|喜欢|爱我|复合|前任|暧昧|桃花|伴侣|对象|联系我|关系|冷淡|单身/.test(q),
  car:/买.{0,3}车|购车|提车|车贷|汽车/.test(q),
  work:/面试|求职|找工作|offer|录用|跳槽|升职/.test(q),
  study:/考试|成绩|通过|考证|录取|升学/.test(q)
 };
}
function tone(c){
 const name=c.card,good=/太阳|星星|世界|恋人|圣杯二|圣杯十|权杖六|权杖八|星币九|星币十|星币王牌|权杖王牌|圣杯王牌|命运之轮|魔术师/.test(name);
 const hard=/高塔|恶魔|宝剑三|宝剑九|宝剑十|圣杯五|星币五|权杖十|月亮|倒吊人/.test(name);
 let v=good?1:hard?-1:0;
 if(c.reversed&&v>0)v=0;
 if(c.reversed&&v<0)v=-1;
 return v;
}
function buildReport(r){
 const q=r.question,cards=r.cards,flags=intent(q);
 const results=cards.filter(c=>roleFor(c)==="结果");
 const support=cards.filter(c=>roleFor(c)==="支持");
 const obstacles=cards.filter(c=>roleFor(c)==="阻碍");
 const actions=cards.filter(c=>["行动","建议"].includes(roleFor(c)));
 const others=cards.filter(c=>roleFor(c)==="他人");
 const primary=results.length?results:cards.filter(c=>!["行动","建议","内在"].includes(roleFor(c)));
 const evidence=primary.length?primary:cards;
 const positives=evidence.filter(c=>tone(c)>0).length,negatives=evidence.filter(c=>tone(c)<0).length;
 let verdict="";
 if(flags.time){
  const paceCards=cards.filter(c=>["阶段","结果","支持","他人"].includes(roleFor(c)));
  const pace=paceCards.map(c=>{const s=getSuit(c.card);return c.position+"的"+c.card+"提示"+(s==="权杖"||s==="宝剑"?"推进节奏偏快，但容易受行动和沟通影响":s==="星币"?"现实条件需要逐步落实，节奏偏慢":s==="圣杯"?"互动和回应逐渐形成，需要一点时间":/命运之轮|战车|太阳|魔术师/.test(c.card)?"可能出现转折或进展窗口":/倒吊人|隐士|月亮|节制/.test(c.card)?"暂时需要等待、观察或调整":"暂时看不出明确时间节奏");});
  verdict="这次牌面更适合判断事情推进的节奏，而不是给出一个精确日期。"+(pace.length?"从相关位置看："+pace.join("；")+"。":"牌阵没有明确的时间阶段位，因此不宜硬推具体月份。")+"建议把接下来一段时间作为观察窗口，重点看现实互动是否增加、机会是否出现。";
 }
 else if(flags.yes){
  verdict=positives>negatives?"整体倾向偏向可以，但不是自动发生，仍要看现实条件和后续行动。":negatives>positives?"整体倾向暂时不太顺，或需要延后。不是完全没有转机，但眼下的阻力不能忽略。":"目前机会和阻力并存，牌面没有形成明确的肯定或否定。关键要看阻碍能否解决，以及相关的人是否真正采取行动。";
 }else if(flags.love){
  const cold=/冷淡|疏远|不理我|不主动|态度变了/.test(q);
  const whyCards=cards.filter(c=>["原因","阻碍","他人","外部","现状"].includes(roleFor(c)));
  if(cold)verdict="如果你问的是对方为什么突然冷淡，这组牌更值得从互动变化、沟通压力和对方实际行动去理解。"+(whyCards.length?"关键线索来自："+whyCards.map(c=>c.position+"的"+c.card+"（"+c.orientation+"）").join("、")+"。":"牌阵没有明确的原因位，需要结合近期发生的具体事情判断。")+"这不等于可以直接断定对方不喜欢你；更重要的是观察对方是否持续回避、是否愿意解释，以及是否还愿意为关系投入。";
  else verdict="这组牌重点反映的是关系中的互动状态、情绪需求和现实行动。判断感情不能只看有没有好感，还要看对方是否持续主动、愿不愿意沟通，以及关系有没有实际推进。";
 }else if(flags.car){
  verdict="这组牌需要同时看购车意愿、预算、现实条件和手续进度。真正决定能否顺利买到车的，不只是机会，还包括总成本、车况、贷款与交付安排。";
 }else if(flags.work){
  verdict="这组牌主要看岗位匹配、准备程度、沟通表现和招聘流程。机会值得争取，但最终以正式通知和实际条件为准。";
 }else if(flags.study){
  verdict="这组牌反映备考状态和薄弱环节。能否达到目标，要结合模拟成绩、错题率和剩余准备时间来判断。";
 }else if(results.length){
  const x=results[results.length-1];
  verdict="最直接的结果提示来自「"+x.position+"」的"+x.card+"（"+x.orientation+"）。"+(tone(x)>0?"牌面相对积极，事情有继续推进的空间。":tone(x)<0?"牌面提醒目前存在明显阻力，结果不宜过度乐观。":"结果仍有不确定性，需要结合其他位置和现实条件判断。");
 }else{
  verdict="这副牌没有单独的最终结果位，因此重点是看清目前的状态、影响因素和下一步。不要把建议牌当成结果牌。";
 }
 const supportLine=support.length?"目前有利的地方是："+support.map(c=>c.position+"出现"+c.card).join("、")+"。":"牌阵没有单独的支持位，暂时不把任何一张牌强行解释成外部助力。";
 const obstacleLine=obstacles.length?"需要留意的是："+obstacles.map(c=>c.position+"出现"+c.card).join("、")+"。":"牌阵没有单独的阻碍位，仍要留意逐位解读中提到的现实限制。";
 const actionLine=actions.length?"接下来最值得做的是："+actions.map(c=>c.meaning).join("；"):"这副牌没有独立行动位。建议先从最能核实的一件现实事项着手，不要只等待事情自然变化。";
 const otherLine=others.length?"涉及对方的牌位："+others.map(c=>c.position+"为"+c.card+"（"+c.orientation+"）").join("、")+"。这只能作为互动线索，不能证明对方心里怎么想。":"";
 const headline=flags.time&&flags.love?"桃花发展看机会窗口与主动接触":flags.yes?(positives>negatives?"偏向可以，但有条件":negatives>positives?"暂时偏难，先处理阻力":"机会与阻力并存"):(flags.love?"先看关系是否有真实行动":flags.time?"重点看推进节奏":flags.car?"关键在预算和手续是否落实":flags.work?"机会要靠准备和实际表现争取":flags.study?"关键在准备质量和薄弱环节": "先看当前状况与可改变的因素");
 const summary=[verdict,supportLine,obstacleLine,otherLine,actionLine].filter(Boolean).join("\n\n");
 const reportTitle="这次牌面想告诉你的重点";
 const perCard=cards.map(c=>({...c,detail:cardNarrative(c,q,r.topic),meaning:plainCardMeaning(c,r.topic)}));
 return {...r,cards:perCard,conclusion:reportTitle+"\n"+headline+"\n\n"+summary,report:{headline,verdict,supportLine,obstacleLine,otherLine,actionLine,summary},analysis:{...r.analysis,positionAnalysis:perCard.map((c,i)=>(i+1)+"｜"+c.position+"："+c.card+"（"+c.orientation+"）\n"+c.detail).join("\n\n")}};
}
api.draw=function(q,spread,selection){return buildReport(originalDraw(q,spread,selection));};
api.__naturalReportInstalled=true;
})(typeof globalThis!=="undefined"?globalThis:this);
