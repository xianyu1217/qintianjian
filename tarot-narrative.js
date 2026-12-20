/* QINTIANJIAN Tarot narrative layer.
 * Converts the existing 78-card/spread engine output into a question-led,
 * situation-based consultation. It never changes the draw, card order,
 * orientation, spread positions, or the native tarot judgment.
 */
(function(root){
"use strict";
const api=root.QINTIANJIAN_TAROT;
if(!api||api.__consultativeNarrativeV1)return;
const draw=api.draw.bind(api);
const clean=s=>String(s||"").replace(/\\s+/g," ").trim();
const role=c=>c.positionRole||"主题";
const titleRole={
 "现状":"现在的情况","原因":"事情为什么会这样","内在":"你这边的感受","他人":"对方的表现",
 "外部":"外部影响","支持":"有利条件","阻碍":"主要困难","行动":"可以采取的行动",
 "结果":"后续结果","阶段":"发展过程","选项":"这条选择","主题":"核心情况"
};
function domain(q,topic){
 if(/桃花|恋爱|谈恋爱|脱单|对象|伴侣|暧昧|复合|前任|喜欢我|感情/.test(q))return "love";
 if(/工作|事业|求职|面试|录用|跳槽|升职|同事|客户/.test(q))return "work";
 if(/钱|财运|收入|存款|投资|股票|基金|回款|欠款/.test(q))return "money";
 if(/考试|成绩|考证|录取|升学|学习/.test(q))return "study";
 if(/买车|购车|提车|车贷|汽车/.test(q))return "car";
 if(/朋友|友情|闺蜜|冷淡|不理我|不联系|回消息/.test(q))return "friend";
 return topic||"general";
}
function intent(q){
 return {
  yes:/能不能|能否|会不会|可不可以|是否|有没有|是不是|成不成|能.{0,5}吗/.test(q),
  time:/什么时候|何时|几月|多久|多长时间|几周|几天|时间/.test(q),
  why:/为什么|为何|什么原因|怎么会/.test(q),
  action:/会主动|会联系|会回复|会行动|会不会来|会不会找/.test(q),
  choice:/选哪个|哪一个|哪个更|怎么选择|二选一|还是/.test(q)
 };
}
function orientation(c){return c.reversed?"逆位":"正位";}
function raw(c){return clean(c.meaning||c.rawMeaning||c.keywords||"");}
function suit(c){
 return c.suit||["权杖","圣杯","宝剑","星币"].find(s=>(c.card||"").startsWith(s))||"";
}
function rankScene(c,d){
 const n=c.card||"",s=suit(c),rev=!!c.reversed;
 const map={
 "星币五":{love:"容易觉得身边缺少合适的对象，或者有接触却感受不到明确回应。",work:"可能正经历资源不足、求职受挫，或觉得自己的付出没有得到应有回报。",money:"近期更容易感到手头紧，支出压力或资源不足会影响决定。",car:"预算或资金安排让购车计划显得吃力，需要重新核算承受能力。",friend:"可能感到被冷落、缺少支持，或双方联系减少后产生失落。"},
 "圣杯七":{love:"容易对某个人或一段关系抱有想象，但现实信息还不够，选择也可能不够清楚。",work:"选项看起来不少，但真正适合自己的方向还需要筛选。",money:"容易被看起来诱人的收益或消费选择吸引，细节和风险需要看清。"},
 "圣杯七逆位":{love:"你会逐渐看清自己真正想要什么，也不再只凭想象判断一个人；感情选择会变得实际。",work:"原本模糊的方向开始收拢，你更容易看清哪个机会值得认真争取。",money:"逐渐看清收益与风险，不再轻易被表面条件吸引。"},
 "宝剑六":{love:"感情状态更像从旧模式走向新阶段，可能通过新环境、新圈子或外出活动增加认识人的机会，但关系需要时间过渡。",work:"可能离开原有岗位或做法，进入新的团队、职责或工作环境。",money:"财务状况倾向逐步调整，适合先处理眼前压力，再慢慢恢复余裕。",car:"购车计划可能进入下一阶段，但需要先解决预算、车型选择或手续上的过渡问题。",friend:"双方可能逐渐拉开距离，也可能在冷静一段时间后换一种方式相处。"},
 "星币六":{love:"桃花可能来自朋友介绍、互相帮忙或日常有来有往的接触，关键是双方是否都愿意投入。",work:"容易出现资源支持、合作机会或有人愿意提供实际帮助。",money:"可能涉及回款、报酬、借还款或资金分配，重点是收支是否公平。",car:"可能获得家人支持、优惠或付款安排上的帮助，但仍要核算总成本。",friend:"关系中的帮助与付出会变得明显，需要看双方是否互相，而不是只有一方维系。"},
 "恋人":{love:"存在吸引或关系选择的主题，但是否成为恋爱，要看双方有没有明确选择彼此。",work:"合作或选择机会出现，价值观和目标是否一致会影响后续。"},
 "圣杯二":{love:"容易出现互相有好感、愿意回应的互动，是关系建立较有利的信号。",friend:"有机会重新建立沟通，关键在于双方是否愿意把话说开。"},
 "圣杯三":{love:"认识新人的机会可能来自朋友聚会、社交活动或熟人圈子。",friend:"聚会、共同朋友或群体互动可能成为重新联系的契机。"},
 "隐士":{love:"感情推进偏慢，可能有人保持距离，或你更愿意先观察而不是马上开始关系。",work:"适合独立研究、积累专业能力，短期内未必有明显外部推动。"},
 "命运之轮":{love:"原本固定的社交状态可能出现变化，新的机会往往来自计划之外的接触。",work:"局势可能出现转折，但仍要抓住机会并做好准备。"},
 "权杖八":{love:"消息、邀约或互动可能突然增多，发展速度比之前快。",work:"沟通和流程推进较快，留意通知、面试或项目节点。"},
 "星币骑士":{love:"对方或关系发展偏慢热，更多通过持续联系和实际安排建立信任。",work:"进展不算快，但按计划执行、积累成果会更稳。"},
 "宝剑三":{love:"过去的失望或现实中的分歧仍可能影响你对新关系的信任。",friend:"某些话或旧矛盾可能仍让人介意，需要正面处理伤害。"},
 "月亮":{love:"目前信息不够明朗，容易猜测对方态度；不要急着把暧昧当成确定关系。",friend:"可能存在误解、隐情或没有说出口的情绪，但牌面不能证明具体是谁做了什么。"},
 "太阳":{love:"互动更容易变得坦率、愉快，有机会在轻松的相处中拉近距离。",work:"成果、认可或进展更容易被看见。"},
 "世界":{love:"一段关系有机会进入明确阶段，也可能意味着你完成旧阶段后准备迎接新关系。",work:"项目或阶段性目标有机会收尾，取得完整成果。"}
 };
 if(n==="圣杯七"&&rev&&d==="love")return "你会逐渐看清自己真正想要什么，不再只停留在对恋爱的想象里；面对新认识的人，也会更愿意看实际相处和对方的真实表现。";
 if(n==="圣杯七"&&rev&&d==="work")return "原本分散的选择开始收拢，你会更清楚哪个机会值得投入，也更容易放弃不切实际的设想。";
 const exact=map[n];
 if(exact&&exact[d])return exact[d];
 if(exact&&exact.general)return exact.general;
 const suitText={
  "权杖":d==="love"?"这件事更看双方有没有主动靠近、发起邀约并持续推进。":d==="work"?"这件事更看行动速度、执行力和是否把计划真正做出来。":"事情的变化更可能通过行动、推进和主动争取表现出来。",
  "圣杯":d==="love"?"这件事更看情绪回应、好感是否双向，以及相处时是否舒服。":d==="friend"?"这件事更看双方是否愿意表达感受、修复关系。":"情绪和人际回应会影响进展，不能只看表面态度。",
  "宝剑":d==="love"?"沟通、判断和信息是否清楚，会直接影响关系能不能继续。":d==="work"?"沟通、规则、信息完整度和判断会影响结果。":"事情容易卡在沟通、判断或信息不对称上，先弄清事实更重要。",
  "星币":d==="love"?"关系能不能稳定，最终要看时间投入、实际行动和持续性。":d==="car"?"预算、付款条件、车况和后续养车成本比一时心动更重要。":d==="money"?"现金流、实际成本和长期可持续性是关键。":"事情能否落实，取决于资源、时间、成本和持续投入。"
 };
 let line=suitText[s]||"这张牌指出了当前事情中的一个关键环节。";
 if(rev)line+=" 逆位说明这个环节目前可能不顺畅，表现为延迟、犹豫、过度或落实不足；不等于事情必然失败。";
 else line+=" 正位说明这个环节有机会表现出来，但仍要看现实条件是否跟得上。";
 return line;
}
function scenario(c,q,d){
 const specific=rankScene(c,d);
 if(specific)return specific;
 const role=role(c),m=raw(c),s=suit(c);
 const roleIntro={
  "现状":"眼下更像是：","原因":"可能的成因是：","内在":"你这边可能正在经历：","他人":"对方在现实中可能表现为：",
  "外部":"外部环境可能带来：","支持":"对事情有帮助的地方是：","阻碍":"目前比较卡的地方是：",
  "行动":"这张牌对应的做法是：","结果":"如果现有状态延续，后续更可能出现：","阶段":"接下来这一阶段更像是：",
  "选项":"如果选择这条路，可能会：","主题":"这件事的核心落在："
 };
 let core=m.replace(/^(牌义核心：|主问题中的具体落点：|关键词：)/,"");
 if(!core)core="事情会围绕"+(s||"现实条件")+"这个方面展开";
 return (roleIntro[role]||"这张牌反映的是：")+core+"。"+rankSceneFallback(c,d);
}
function rankSceneFallback(c,d){
 const s=suit(c);
 if(s==="权杖")return "具体要看有没有人先迈出一步，以及行动能不能持续，而不是只停留在口头打算。";
 if(s==="圣杯")return "具体要看彼此的感受有没有得到回应，互动是否自然、真诚。";
 if(s==="宝剑")return "具体要看信息是否说清楚，有没有误会、犹豫或尚未解决的分歧。";
 if(s==="星币")return "具体要看资源、时间、金钱和实际投入是否足够，能不能长期维持。";
 return "这需要结合其他牌位和现实进展一起判断。";
}
function verdict(r,q,d){
 const i=intent(q), old=clean(r.conclusion);
 if(i.yes){
  const match=old.match(/(偏向肯定[^。]*|略偏肯定[^。]*|偏向否定[^。]*|略偏否定[^。]*|机会与阻力并存[^。]*|牌面倾向较中性[^。]*)/);
  if(match)return match[1].replace(/^牌面支持较明显/,"偏向肯定");
  if(d==="love")return "未来三个月有机会认识或接触新人，但能否真正谈成恋爱，目前还不足以直接断定";
  return "有一定机会，但还要看牌面指出的现实条件能否落实";
 }
 if(i.why)return "这件事更像是几个因素叠加造成的，不宜只归结为某一个人或某一句话";
 if(i.time)return "牌面显示的是逐步推进还是延迟的节奏，具体时间要结合阶段牌位和现实进展判断";
 if(i.action)return "对方是否行动要看对方表现位和结果位，不能用你的建议牌代替对方的行动证据";
 if(i.choice)return "这条路有它能带来的好处，也有需要承担的代价，适不适合取决于你最看重什么";
 return "";
}
function directParagraph(r,q,d){
 const i=intent(q),v=verdict(r,q,d),cards=r.cards;
 if(v&&i.yes){
  const outcome=cards.filter(c=>role(c)==="结果");
  const supports=cards.filter(c=>role(c)==="支持");
  const blocks=cards.filter(c=>role(c)==="阻碍");
  let t="我的判断是："+v+"。";
  if(outcome.length)t+="结果主要看「"+outcome.map(c=>c.position+"」的"+c.card).join("、")+"；";
  if(supports.length)t+="有利条件在于"+supports.map(c=>c.card).join("、")+"；";
  if(blocks.length)t+="需要面对的是"+blocks.map(c=>c.card).join("、")+"。";
  if(d==="love")t+="所以要把「遇到人、产生互动」和「正式确定恋爱关系」分开看，不能把有桃花直接等同于能脱单。";
  if(d==="car")t+="所以要把「有购车机会」和「买完之后负担得起」分开判断。";
  return t;
 }
 if(i.why){
  const causes=cards.filter(c=>["原因","阻碍","外部","他人","现状"].includes(role(c)));
  return "从这组牌看，事情不像是单一原因造成的。"+(causes.length?"更值得留意的是"+causes.map(c=>"「"+c.position+"」的"+c.card).join("、")+"所对应的情况。":"这副牌没有专门的原因位置，需要结合各牌位的前后关系判断。")+"牌面只能提供可能的解释，不能直接证明某个人的真实动机。";
 }
 if(i.time)return "这组牌更适合看事情怎样一步步推进。"+(cards.some(c=>role(c)==="阶段")?"阶段位置会说明先后变化，":"")+(cards.some(c=>role(c)==="结果")?"结果位置再看最后能否落实。":"没有独立结果位置时，不把其他牌位硬说成最终结果。")+"具体时间仍要结合现实进度，不能只凭牌面编造日期。";
 if(i.action)return "这件事要把对方的态度和实际行动分开。重点看对方表现位有没有主动联系、持续回应或落实安排；如果牌阵没有这类位置，就不能把你的行动建议说成对方一定会做什么。";
 return "";
}
function synthesis(r,q,d){
 const cards=r.cards;
 if(cards.length===1)return "这次只有一张牌，它指出的是当前最值得留意的主题："+scenario(cards[0],q,d)+" 单张牌可以帮助你看清眼前重点，但不能单独交代完整原因、过程和最终结果。";
 const current=cards.find(c=>role(c)==="现状")||cards[0];
 const causes=cards.filter(c=>["原因","内在","他人","外部"].includes(role(c)));
 const supports=cards.filter(c=>role(c)==="支持");
 const obstacles=cards.filter(c=>role(c)==="阻碍");
 const outcomes=cards.filter(c=>role(c)==="结果");
 const stages=cards.filter(c=>role(c)==="阶段");
 const actions=cards.filter(c=>role(c)==="行动");
 const used=new Set([current.cardId]);
 const parts=[];
 parts.push("把整组牌连起来看，事情的起点是："+scenario(current,q,d));
 if(causes.length){
  causes.forEach(c=>used.add(c.cardId));
  parts.push("真正影响后续的，是"+causes.map(c=>"「"+c.position+"」的"+c.card).join("、")+"。"+causes.map(c=>scenario(c,q,d)).join(" "));
 }
 if(supports.length||obstacles.length){
  supports.concat(obstacles).forEach(c=>used.add(c.cardId));
  if(supports.length&&obstacles.length)parts.push("这里同时有能帮上忙的条件，也有现实阻力。"+supports.map(c=>scenario(c,q,d)).join(" ")+" "+obstacles.map(c=>scenario(c,q,d)).join(" ")+" 所以不能只看机会出现了没有，还要看这些条件能不能真正解决卡点。");
  else if(supports.length)parts.push("对事情有帮助的条件是："+supports.map(c=>scenario(c,q,d)).join(" "));
  else parts.push("目前最需要处理的是："+obstacles.map(c=>scenario(c,q,d)).join(" "));
 }
 if(stages.length){
  stages.forEach(c=>used.add(c.cardId));
  parts.push("发展节奏上，"+stages.map(c=>"「"+c.position+"」的"+c.card).join("、")+"提示不同阶段的状态并不相同："+stages.map(c=>scenario(c,q,d)).join(" "));
 }
 if(outcomes.length){
  outcomes.forEach(c=>used.add(c.cardId));
  parts.push("如果现有条件没有明显改变，后续更可能走向："+outcomes.map(c=>scenario(c,q,d)).join(" "));
 }else if(actions.length){
  actions.forEach(c=>used.add(c.cardId));
  parts.push("这副牌最后落在你可以采取的做法上，而不是保证未来必然发生某件事："+actions.map(c=>scenario(c,q,d)).join(" "));
 }
 const remaining=cards.filter(c=>!used.has(c.cardId));
 if(remaining.length)parts.push("另外，"+remaining.map(c=>"「"+c.position+"」的"+c.card).join("、")+"补充了这件事的其他侧面，说明判断时还要考虑"+remaining.map(c=>suit(c)==="圣杯"?"双方感受与回应":suit(c)==="宝剑"?"沟通和信息是否清楚":suit(c)==="权杖"?"行动是否持续":suit(c)==="星币"?"现实投入与条件":"事情本身的变化").join("、")+"。");
 if(d==="love")parts.push("放在感情问题上，认识新人、互相有好感、持续约会和正式确认恋爱关系是不同阶段。牌面如果只显示接触机会，就不能直接说成一定脱单；要看到双方持续主动、实际见面和投入，关系才算真正往前走。");
 else if(d==="work")parts.push("放在工作问题上，出现机会、进入招聘流程、获得录用和正式入职也不是同一回事，后续要看流程是否推进、条件是否谈妥。");
 else if(d==="money"||d==="car")parts.push("涉及钱和购车时，短期机会不等于长期负担得起，最后仍要核对真实成本、现金流和后续责任。");
 else if(d==="friend")parts.push("放在友情里，暂时不回复、主动疏远和明确不想修复关系是不同情况。不要只凭沉默就认定有人挑拨，最好以对方后续是否愿意解释和恢复互动来判断。");
 return parts.join("\\n\\n");
}
function advice(r,q,d){
 const cards=r.cards,obstacles=cards.filter(c=>role(c)==="阻碍"),actions=cards.filter(c=>role(c)==="行动"),supports=cards.filter(c=>role(c)==="支持");
 if(actions.length)return actions.map(c=>{
  const scene=scenario(c,q,d);
  if(d==="love")return "这张牌给你的实际建议是："+scene+" 可以多给自己创造认识新人的机会，例如朋友介绍、熟人聚会或共同活动；有人出现后，留意对方是否也会主动延续联系，而不是一直由你单方面推动。";
  if(d==="work")return "这张牌给你的实际建议是："+scene+" 把它落实到一个明确动作上，例如主动联系招聘方、完善材料、争取反馈或和合作方确认分工。";
  if(d==="car")return "这张牌给你的实际建议是："+scene+" 把预算、车况、合同和交付条件逐项核实，确认没有遗漏后再决定是否推进。";
  return "这张牌给你的实际建议是："+scene+" 选一件近期可以落实并能看到反馈的事先做起来。";
 }).join("\\n\\n");
 if(d==="love")return "不要为了尽快脱单而勉强接受一个不合适的人。给自己创造认识新人的机会，遇到有好感的人可以自然地增加接触；之后看对方是否也会主动找你、提出见面，并且持续投入。只有双方都在行动，关系才有机会从认识走向恋爱。";
 if(d==="friend")return "如果你还想维持这段友情，可以发一次清楚、没有指责的信息，给对方回应空间。之后看她是否愿意解释、恢复联系；如果一直只有你主动，就先把精力收回来，不必反复追问或替对方猜原因。";
 if(d==="car")return "先把落地总价、首付、月供、保险、税费、停车和后续养车成本列清楚，再看付款后是否还留有应急资金。不要只因为眼前出现优惠就仓促下订。";
 if(d==="work")return "把目标岗位或项目的要求逐项核对，优先补上最影响结果的短板；涉及薪酬、职责和时间节点的承诺，尽量确认清楚再做决定。";
 if(d==="money")return "先核对真实收入、固定支出、债务和可动用资金，再决定下一步。不要把预期收益当成已经到手的钱。";
 if(d==="study")return "用一套限时练习检查真实水平，找出最影响成绩的两三个薄弱点，优先解决它们，再根据下一次练习结果调整计划。";
 if(obstacles.length)return "先处理"+obstacles.map(c=>c.position+"所指向的"+scenario(c,q,d)).join("；")+"。不要同时铺开太多事情，先选最能改变局面的一个环节做起。";
 if(supports.length)return "先把"+supports.map(c=>c.card).join("、")+"所代表的有利条件变成实际行动，确认这些帮助或资源是否真的可用，再根据反馈决定下一步。";
 return "先从牌面反复出现的核心问题入手，做一件近期可以落实、并且能看到反馈的事。等现实情况有变化，再调整下一步，不需要一次把所有问题都解决。";
}
function make(r){
 const q=r.question,d=domain(q,r.topic),i=intent(q),cards=r.cards.map((c,index)=>({...c,index}));
 const direct=directParagraph({...r,cards},q,d);
 const cross=synthesis({...r,cards},q,d);
 const suggestion=advice({...r,cards},q,d);
 const detailed=cards.map(c=>({...c,detail:scenario(c,q,d)}));
 const lead=direct||("先说整体判断："+(d==="love"?"这组牌需要重点看感情机会能不能转化为真实互动，以及双方有没有持续投入。":d==="work"?"这组牌要看机会、准备和实际流程能不能衔接。":d==="car"?"这组牌要看购车计划与现实预算、手续和后续成本是否匹配。":"这组牌需要结合每个位置对应的现实情况来看。"));
 const conclusion=lead;
 const analysis={...(r.analysis||{}),synthesis:cross,positionAnalysis:detailed.map((c,n)=>"第"+(n+1)+"位｜"+c.position+"｜"+c.card+"（"+orientation(c)+"）\n"+c.detail).join("\n\n")};
 return {...r,cards:detailed,conclusion,advice:suggestion,analysis};
}
api.draw=function(q,s,selection){return make(draw(q,s,selection));};
api.__consultativeNarrativeV1=true;
})(typeof globalThis!=="undefined"?globalThis:this);
