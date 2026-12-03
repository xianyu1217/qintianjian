/* QINTIANJIAN Tarot report engine v2.
 * Every question and every spread gets a position-aware, question-first,
 * plain-language report. Preserve the card-specific interpretation from tarot-engine.js.
 */
(function(root){
"use strict";
const api=root.QINTIANJIAN_TAROT;
if(!api||api.__naturalReportInstalled)return;
const originalDraw=api.draw.bind(api);

const roleLabel={
 "现状":"当前状态","原因":"原因线索","内在":"内在感受","他人":"对方表现",
 "外部":"外部条件","支持":"有利条件","阻碍":"主要阻碍","行动":"行动建议",
 "结果":"发展结果","阶段":"阶段变化","选项":"选择路径","主题":"核心主题"
};
function roleOf(c){
 return c.positionRole||"主题";
}
function compact(s){
 return String(s||"").replace(/\s+/g," ").trim();
}
function suitOf(c){
 return c.suit||["权杖","圣杯","宝剑","星币"].find(x=>(c.card||"").startsWith(x))||"";
}
function orientationText(c){
 return c.reversed?"逆位":"正位";
}
function domainFrame(topic){
 const map={
  love:"感情问题要分清好感、实际互动、持续投入和明确承诺；不要把一时热情直接当成稳定关系。",
  work:"事业问题要落到岗位要求、能力证据、团队资源、流程和可衡量成果。",
  money:"财务问题要核对现金流、总成本、合同细节、隐性费用和风险承受能力。",
  study:"学习问题要核对基础掌握、练习反馈、错题类型、复习方法和剩余时间。",
  family:"家庭问题要观察沟通、责任分配、长期互动和彼此边界。",
  travel:"出行问题要核实时间、预算、交通住宿、证件和备用安排。",
  health:"身心状态问题只能用于整理压力与生活习惯，不能用于诊断疾病或替代医疗建议。",
  general:"把牌面落到已经发生的事实、可用资源、现实限制和可以采取的行动。"
 };
 return map[topic]||map.general;
}
function roleQuestion(c){
 const g=compact(c.positionGuide);
 const p=compact(c.position);
 const defaults={
  "现状":"事情现在实际处于什么状态，已经形成了哪些基础？",
  "原因":"哪些因素可能导致现在的局面，哪些需要现实核实？",
  "内在":"你的真实需求、顾虑或判断方式是什么？",
  "他人":"对方在现实互动中呈现了什么态度或行为线索？",
  "外部":"环境、制度、他人或客观条件带来了什么影响？",
  "支持":"目前有哪些真实可用的资源、机会或帮助？",
  "阻碍":"最需要正视的困难、代价或风险是什么？",
  "行动":"下一步最值得采取什么具体行动？",
  "结果":"在现有条件延续时，事情可能朝什么方向发展？",
  "阶段":"这一阶段的主要变化、节奏和任务是什么？",
  "选项":"选择这条路径可能得到什么，又要承担什么？",
  "主题":"这个位置对应主问题中的哪一个关键方面？"
 };
 return g||defaults[roleOf(c)]||("「"+p+"」这一位置需要回答的具体问题是什么？");
}
function cardCore(c){
 const m=compact(c.meaning);
 const raw=compact(c.rawMeaning);
 if(m&&m!==raw)return m;
 return raw||compact(c.keywords)||"这张牌提醒你留意当前处境中的关键变化。";
}
function contextualize(c,q,topic){
 const role=roleOf(c),suit=suitOf(c),core=cardCore(c);
 const domain=domainFrame(topic);
 const roleLead={
  "现状":"放在现状位置，这张牌描述的是目前已经形成的状态，不是最终结局。",
  "原因":"放在原因位置，这张牌提示一种值得检查的成因或惯性；它不是对任何人动机的事实认定。",
  "内在":"放在内在位置，这张牌更像是在呈现你的感受、需求或顾虑，值得分清直觉、期待与事实。",
  "他人":"放在对方位置，这张牌只能作为对方外在互动的象征线索，不能代替读心；要用对方实际言行核实。",
  "外部":"放在外部条件位置，这张牌指向环境、制度、群体或客观条件对事情的影响。",
  "支持":"放在支持位置，这张牌指出可能利用的资源或机会，关键是确认它是否真实存在、能否落实。",
  "阻碍":"放在阻碍位置，这张牌指出当前最需要正视的困难、成本或行为模式，不宜只看有利的一面。",
  "行动":"放在行动位置，这张牌需要转化成近期可以执行、可以观察结果的一项做法。",
  "结果":"放在结果位置，这张牌描述的是现有条件继续发展时的趋势；条件改变，结果也可能改变。",
  "阶段":"放在阶段位置，这张牌描述这一阶段的主题和节奏，不等于精确日期或不可改变的预言。",
  "选项":"放在选择位置，这张牌说明这条路径可能带来的体验、收益和代价，需要与其他选项公平比较。",
  "主题":"放在这个位置，这张牌点出主问题中「"+c.position+"」这一方面的核心情况。"
 };
 const suitLens={
  "权杖":"因此，这里尤其要观察主动性、行动速度、热情和执行是否持续。",
  "圣杯":"因此，这里尤其要观察情绪回应、好感、关系连接和真实需求是否得到表达。",
  "宝剑":"因此，这里尤其要观察沟通、判断、信息是否完整，以及是否把猜测当成事实。",
  "星币":"因此，这里尤其要观察现实条件、资源、金钱、时间投入和长期稳定性。"
 };
 const orientation=c.reversed
  ?"逆位不简单等于坏结果。它更可能提示这张牌的主题受到阻碍、延迟、过度发挥、回避或表达失衡；要看现实中具体卡在哪里。"
  :"正位表示这张牌的主题较容易通过现实互动、事件或行动表现出来，但不代表没有代价，也不保证结果自动发生。";
 let application="";
 if(/买.{0,3}车|购车|提车|车贷|汽车/.test(q))application="具体到购车，要核对预算、现金流、车况、维修成本、贷款利率、保险税费和交付手续。";
 else if(/买房|购房|房贷|租房|搬家/.test(q))application="具体到居住或房产，要核对总成本、合同条款、资金安排、地点和长期适配度。";
 else if(/复合|挽回|前任/.test(q))application="具体到复合，要区分怀念与真实修复意愿，核对分开原因是否解决、双方是否主动沟通、行为是否持续改变。";
 else if(/桃花|脱单|恋爱|对象|伴侣|结婚|婚姻/.test(q))application="具体到恋爱发展，要分别观察认识渠道、互动主动性、价值观匹配、关系节奏和承诺落实。";
 else if(/面试|求职|找工作|offer|录用/.test(q))application="具体到求职，要核对岗位匹配、能力证据、面试表达、招聘流程和薪酬条件；结果以正式通知为准。";
 else if(/跳槽|辞职|离职|升职|晋升/.test(q))application="具体到职业变动，要比较职责发展、收入福利、团队环境、试用期风险和现金储备。";
 else if(/考试|成绩|通过|考证|录取|升学/.test(q))application="具体到考试，要核对知识掌握、错题反馈、模拟成绩、复习时间和考试规则。";
 else if(/投资|股票|基金|理财|收益/.test(q))application="具体到投资理财，要检查风险承受能力、资金期限、分散程度、费用和信息来源；牌面不构成投资建议。";
 else if(/联系我|回消息|回复|消息/.test(q))application="具体到消息互动，要观察现实联系渠道、对话是否持续、回应是否明确，不把牌面当作对方必然联系的保证。";
 else application=domain;
 return "你问的是「"+q+"」。第"+(c.index+1)+"位「"+c.position+"」抽到"+c.card+"（"+orientationText(c)+"），【本位置小问题】"+roleQuestion(c)+"\n\n"+roleLead[role]+" "+core+"\n\n"+(suitLens[suit]||"")+orientation+"\n"+(application||"");
}
function cardDetail(c,q,topic,i){
 const body=contextualize(c,q,topic);
 const reality={
  "他人":"现实核对：观察对方是否持续主动、言行是否一致、是否尊重边界，以及是否愿意落实具体安排。",
  "结果":"现实核对：把趋势与时间范围、现有条件和后续变化对照，不把象征性牌意当成确定预言。",
  "阶段":"现实核对：明确你问的观察周期，再用实际进度判断节奏是否发生变化。",
  "阻碍":"现实核对：确认这个风险是否已经出现、影响多大，以及哪些部分可以提前处理。",
  "支持":"现实核对：确认资源是否真实可用、何时能调用，以及还缺少什么条件。",
  "行动":"落地方式：把建议拆成一项近期能执行、能观察结果的小行动。",
  "选项":"比较标准：把收益、代价、风险和长期适配度放在同一尺度上比较。",
  "内在":"自我核对：分清真实需求、担忧和一时情绪，不必把所有感受都当成事实。",
  "原因":"事实核对：把牌面提示当作调查方向，不直接认定某个人的动机或责任。"
 };
 return body+"\n\n"+(reality[roleOf(c)]||"现实核对：对照已经发生的事实，分清确定信息、个人感受与尚待验证的推测。");
}
function intent(q){
 return {
  time:/什么时候|何时|几月|多久|多长时间|时间点|时间范围|何时能|什么时候能/.test(q),
  yes:/能不能|能否|会不会|可不可以|是否|有没有|是不是|成不成|能.*吗/.test(q),
  love:/感情|恋爱|喜欢|爱我|复合|前任|暧昧|桃花|伴侣|对象|联系我|关系|冷淡|单身/.test(q),
  choice:/哪个更好|哪一个|选哪|选择|方案A|方案B|A方案|B方案|还是|比较|二选一/.test(q),
  cold:/冷淡|疏远|不理我|不主动|态度变了/.test(q),
  car:/买.{0,3}车|购车|提车|车贷|汽车/.test(q),
  work:/面试|求职|找工作|offer|录用|跳槽|升职/.test(q),
  study:/考试|成绩|通过|考证|录取|升学/.test(q)
 };
}
function suitSummary(cards){
 const counts={权杖:0,圣杯:0,宝剑:0,星币:0};
 cards.forEach(c=>{const s=suitOf(c);if(s)counts[s]++;});
 const top=Object.entries(counts).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]);
 if(!top.length)return "本次大阿尔卡那主题较突出，重点在阶段选择、核心课题或重要转变。";
 if(top[0][1]<2)return "四种花色分布较分散，说明不能只用单一领域解释整件事，需要逐个位置分别回答。";
 const lens={权杖:"行动、热情、主动性和推进",圣杯:"感受、关系连接和情绪回应",宝剑:"沟通、判断、信息和冲突",星币:"现实条件、资源和长期积累"};
 return "本次"+top[0][0]+"出现最多（"+top[0][1]+"张），"+lens[top[0][0]]+"是反复出现的主线；但它不能覆盖其他牌位各自的问题。"+(top.length>1&&top[1][1]>=2?"其次"+top[1][0]+"也出现"+top[1][1]+"张，提示"+lens[top[1][0]]+"同样需要纳入判断。":"");
}
function crossAnalysis(cards){
 const out=[];
 const majors=cards.filter(c=>c.arcana==="大阿尔卡那");
 if(majors.length>=2)out.push("大阿尔卡那主题："+majors.map(c=>c.card+"（"+orientationText(c)+"）").join("、")+"。这些牌把焦点放在更重要的阶段课题、价值选择或转变上，不能只当作日常小插曲。");
 const ranks={};cards.forEach(c=>{const r=(c.card||"").replace(/^(权杖|圣杯|宝剑|星币)/,"");if(r!==c.card)ranks[r]=(ranks[r]||0)+1;});
 const repeated=Object.entries(ranks).filter(x=>x[1]>=2);
 if(repeated.length)out.push("重复数字/宫廷牌："+repeated.map(x=>x[0]+"出现"+x[1]+"张").join("、")+"。重复会放大相应阶段主题，但仍要结合花色和牌位，不能只按数字下结论。");
 out.push(suitSummary(cards));
 const supports=cards.filter(c=>roleOf(c)==="支持"),obstacles=cards.filter(c=>roleOf(c)==="阻碍");
 if(supports.length&&obstacles.length)out.push("有利与不利因素要放在一起看：支持位"+supports.map(c=>c.card).join("、")+"指出可用资源；阻碍位"+obstacles.map(c=>c.card).join("、")+"指出需要处理的成本。关键不是哪边牌多，而是支持能否真正解决阻碍。");
 const positive=cards.filter(c=>!c.reversed),reversed=cards.filter(c=>c.reversed);
 if(positive.length&&reversed.length)out.push("正逆位关系："+positive.length+"张正位、"+reversed.length+"张逆位。它们不互相抵消，可能代表不同位置的事情进展不同步；应分别看清意愿、行动、条件和结果。");
 return out;
}
function answerFor(q,cards,spread){
 const f=intent(q),results=cards.filter(c=>roleOf(c)==="结果");
 const supports=cards.filter(c=>roleOf(c)==="支持"),obstacles=cards.filter(c=>roleOf(c)==="阻碍");
 const actions=cards.filter(c=>["行动","建议"].includes(roleOf(c)));
 const stages=cards.filter(c=>roleOf(c)==="阶段");
 const current=cards.find(c=>["现状","主题"].includes(roleOf(c)))||cards[0];
 let lead="";
 if(f.cold){
  const why=cards.filter(c=>["原因","阻碍","他人","外部","现状","内在"].includes(roleOf(c)));
  lead="针对你问的「为什么突然冷淡」，这组牌要重点区分对方的互动变化、关系中的压力、沟通问题和你自己的感受。"+(why.length?"最值得核对的线索来自"+why.map(c=>"「"+c.position+"」的"+c.card).join("、")+"。":"本牌阵没有单独的原因位，因此不能把某一张牌直接当作原因定论。")+"牌面不能证明对方心里怎么想，现实中要看对方是否持续回避、是否愿意解释，以及是否仍为关系投入。";
 }else if(f.time){
  lead="关于时间，这组牌更适合看推进节奏和阶段条件，而不是凭一张牌编出确定日期。"+(stages.length?stages.map(c=>"「"+c.position+"」的"+c.card+"提示"+(suitOf(c)==="权杖"||suitOf(c)==="宝剑"?"行动或信息推进较快":suitOf(c)==="星币"?"现实条件需要逐步落实":suitOf(c)==="圣杯"?"互动与回应逐渐形成":"这一阶段需要观察")+"。").join(" "):"牌阵没有明确的时间阶段位，不宜硬推具体月份。");
 }else if(f.yes){
  const key=results.length?results[results.length-1]:current;
  lead="对「"+q+"」的直接回答：";
  if(results.length)lead+="结果位「"+key.position+"」的"+key.card+"（"+orientationText(key)+"）是最直接的趋势依据。"+cardCore(key);
  else lead+="这副「"+spread.name+"」没有独立结果位，不能把建议牌或阻碍牌冒充最终答案。当前核心牌是「"+key.position+"」的"+key.card+"（"+orientationText(key)+"），提示"+cardCore(key);
  lead+=" 这不是确定预言，最终仍取决于牌面指出的现实条件是否具备。";
 }else if(f.choice){
  lead="这次选择不能只比较哪张牌看起来更好，要把每条路径的收益、代价、风险和长期适配度放在一起。";
 }else if(f.love){
  lead="这组牌反映的是感情中的互动、情绪需求、现实投入和关系发展。判断重点不只是有没有好感，还要看双方是否持续主动、愿不愿意沟通，以及关系有没有实际推进。";
 }else if(f.car){
  lead="这次购车问题要把机会与现实承受能力一起看。真正决定能否买成的，不只是意愿，还包括首付、月供、保险税费、车况、维修成本和交付手续。";
 }else if(f.work){
  lead="这次事业问题要把岗位机会、个人准备、团队环境和流程条件分开判断。机会是否能变成结果，要看能力证据、沟通表现和实际条件是否匹配。";
 }else if(f.study){
  lead="这次学习考试问题要把目前基础、复习方法、薄弱环节和剩余时间一起判断。结果需要用模拟成绩、错题率和实际掌握程度核验。";
 }else{
  lead="这组牌不是把所有牌简单分成好牌和坏牌，而是让每张牌分别回答牌阵中的一个小问题，再合起来看主问题。当前最核心的线索是「"+current.position+"」的"+current.card+"（"+orientationText(current)+"）："+cardCore(current);
 }
 if(results.length&&f.yes&&results.length>1)lead+=" 其他结果相关位置分别补充不同阶段或层面的趋势，不能只挑一张符合期待的牌。";
 if(supports.length)lead+=" 有利条件主要来自"+supports.map(c=>"「"+c.position+"」的"+c.card).join("、")+"。";
 if(obstacles.length)lead+=" 需要先处理的阻力主要来自"+obstacles.map(c=>"「"+c.position+"」的"+c.card).join("、")+"。";
 if(actions.length)lead+=" 下一步行动重点来自"+actions.map(c=>"「"+c.position+"」的"+c.card).join("、")+"。";
 return lead;
}
function makeReport(r){
 const q=r.question,cards=r.cards.map((c,i)=>({...c,index:i}));
 const f=intent(q),spread=api.getSpreads()[r.spread]||{name:r.spread,positions:[]};
 const details=cards.map(c=>({...c,detail:cardDetail(c,q,r.topic),meaning:cardCore(c)}));
 const answer=answerFor(q,details,spread);
 const cross=crossAnalysis(details);
 const support=details.filter(c=>roleOf(c)==="支持");
 const obstacles=details.filter(c=>roleOf(c)==="阻碍");
 const others=details.filter(c=>roleOf(c)==="他人");
 const actions=details.filter(c=>["行动","建议"].includes(roleOf(c)));
 const resultCards=details.filter(c=>roleOf(c)==="结果");
 const positionFlow=details.map(c=>"「"+c.position+"」抽到"+c.card+"（"+orientationText(c)+"），对应的重点是："+cardCore(c)).join("；");
 const overall="这副「"+spread.name+"」共有"+details.length+"个位置。每张牌先回答自己的位置小问题，再共同解释主问题「"+q+"」。"+positionFlow+"。"+suitSummary(details)+(resultCards.length?" 结果趋势主要看"+resultCards.map(c=>"「"+c.position+"」"+c.card).join("、")+"，其他位置分别补充原因、条件、阻力和行动。":" 本牌阵没有独立结果位，因此结论以当前状态、条件和行动建议为主，不强行给出牌阵没有提供的确定结果。");
 const actionLine=actions.length?actions.map(c=>"「"+c.position+"」抽到"+c.card+"："+cardCore(c)+" 建议把它落实为一项近期可执行的行动。").join("\n\n"):"本牌阵没有单独的行动建议位。先处理阻碍位置指出的问题，再确认支持位置的资源是否真实可用，最后选择一项能在现实中验证的小行动。";
 const caution="塔罗提供的是象征性分析，不是对未来或他人内心的事实保证。正位不等于毫无阻力，逆位也不等于必然失败；当不同位置出现冲突时，应区分它们分别描述的层面，并用现实行动核验。涉及健康、法律、投资和重大财务事项时，应以专业意见和可核实资料为准。";
 const headline=f.cold?"重点查清冷淡背后的互动变化与现实原因":f.time?"重点看时间节奏与阶段条件":f.yes?"直接回答主问题，同时说明成立条件":f.choice?"比较不同选择的收益、代价与适配度":f.love?"重点看感情互动、投入与关系发展":f.car?"重点核对购车条件与全周期成本":f.work?"重点看机会、准备和现实流程":f.study?"重点看学习基础、准备质量与薄弱环节":"先回答主问题，再逐位解释牌阵中的具体小问题";
 const report={
  headline,verdict:answer,summary:answer+"\n\n"+overall,
  supportLine:support.length?"有利条件："+support.map(c=>c.position+"—"+c.card+"（"+orientationText(c)+"）").join("；"):"本牌阵没有单独支持位，不强行制造外部助力。",
  obstacleLine:obstacles.length?"主要阻碍："+obstacles.map(c=>c.position+"—"+c.card+"（"+orientationText(c)+"）").join("；"):"本牌阵没有单独阻碍位，仍需留意逐位解读中的现实限制。",
  otherLine:others.length?"涉及他人的位置："+others.map(c=>c.position+"—"+c.card+"（"+orientationText(c)+"）").join("；")+"。这些是互动线索，不是对他人内心的事实判断。":"",
  actionLine,
  overall,
  crossAnalysis:cross.join("\n\n"),
  positionAnalysis:details.map((c,i)=>"第"+(i+1)+"位｜"+c.position+"｜"+c.card+"（"+orientationText(c)+"）\n"+c.detail).join("\n\n"),
  resultAnalysis:resultCards.length?resultCards.map(c=>"「"+c.position+"」"+c.card+"："+cardCore(c)).join("\n"):"本牌阵没有独立结果位，不将其他牌位冒充结果。",
  spreadName:spread.name
 };
 const conclusion="【主问题的直接回答】\n"+answer+"\n\n【整组牌的综合判断】\n"+overall+"\n\n【牌与牌之间的交叉信息】\n"+cross.join("\n\n");
 return {...r,cards:details,conclusion,report,advice:actionLine,caution,analysis:{...r.analysis,positionAnalysis:report.positionAnalysis,crossLinks:cross}};
}
api.draw=function(q,spread,selection){return makeReport(originalDraw(q,spread,selection));};
api.__naturalReportInstalled=true;
})(typeof globalThis!=="undefined"?globalThis:this);
