/* QINTIANJIAN Tarot engine: 78-card Rider-Waite-Smith inspired meanings, offline and deterministic per draw. */
(function(root){
"use strict";
const majors=[
["愚人","新的开始、尝试、自由","愿意迈出第一步，机会来自开放心态；但计划和风险评估不足。","冲动、准备不足、忽略后果，或因为害怕未知而迟迟不动。"],
["魔术师","行动力、资源、沟通","你手里已有可用资源，主动表达和执行能打开局面。","想法多但行动少，信息不透明，或有人夸大能力与承诺。"],
["女祭司","直觉、观察、未明信息","暂时不必急着表态，观察细节、收集信息会更有帮助。","信息被隐瞒、误解增加，或过度猜测而不愿直接沟通。"],
["皇后","滋养、成长、关系","事情有成长空间，耐心经营、照顾现实需求会带来进展。","过度付出、依赖舒适区，或关系中照顾与回报失衡。"],
["皇帝","秩序、责任、边界","明确规则、计划和责任分工，有助于把事情稳定下来。","控制欲、僵化规则或权威压力，令事情缺少弹性。"],
["教皇","传统、承诺、制度","通过正式流程、专业意见或可靠规则推进更稳妥。","观念不合、外界标准束缚，或盲目听从别人意见。"],
["恋人","选择、吸引、价值观","存在吸引或合作机会，关键是坦诚选择并确认彼此价值观。","犹豫不决、关系不对等，或表面吸引掩盖核心分歧。"],
["战车","推进、决心、掌控","目标明确并持续行动，事情有望向前；需要协调不同力量。","方向混乱、急于求成，或外部阻力让进度反复。"],
["力量","耐心、勇气、温和坚持","以稳定、耐心和自我管理处理问题，比硬碰硬更有效。","信心不足、情绪失控，或勉强压抑真实感受。"],
["隐士","独处、反思、寻找答案","适合沉淀、复盘和独立判断，不必为了赶进度仓促决定。","退缩、封闭自己，或因缺少沟通而错过支持。"],
["命运之轮","转折、时机、变化","局势正在变化，新的机会可能出现；保持灵活并把握时机。","反复、不可控因素较多，或一直等待运气而没有准备。"],
["正义","公平、事实、责任","依据事实、规则和双方责任作决定，结果取决于实际行动。","信息不完整、责任不对等，或需要面对过去决定的后果。"],
["倒吊人","暂停、换角度、等待","暂缓推进、换个角度看问题，可能比继续强推更有效。","无谓拖延、牺牲失衡，或明知不合适仍不愿改变。"],
["死神","结束、转型、告别","旧阶段需要结束，放下不再适合的方式才能进入新阶段。","抗拒变化、迟迟不肯收尾，令旧问题持续消耗。"],
["节制","协调、修复、平衡","通过沟通、调整节奏和折中方案，事情可以逐步改善。","过度迁就、节奏失衡，或双方迟迟找不到共同方案。"],
["恶魔","依赖、诱惑、束缚","看清利益、欲望或依赖关系，别让短期满足替代长期选择。","被恐惧、习惯或不健康关系牵制，也可能开始意识到束缚并准备挣脱。"],
["高塔","突变、真相、结构松动","原有安排可能经不起现实检验，及时面对问题比继续掩盖更好。","害怕变化、问题被压着不处理，或危机暂时延后但未解决。"],
["星星","希望、恢复、方向","有恢复和重新建立信心的空间，适合制定长期、温和的计划。","失望、缺少方向，或期待过高却没有落实行动。"],
["月亮","不确定、情绪、迷雾","现阶段信息不完整，情绪容易放大猜测；先核实再判断。","迷雾逐渐散开，也可能是焦虑、误会或隐瞒开始显露。"],
["太阳","清晰、喜悦、成果","积极信号较强，坦诚表达、公开信息有助于事情顺利发展。","快乐感不足、进度延迟，或外表乐观但仍有细节需要处理。"],
["审判","觉醒、复盘、重新决定","适合总结过去、回应重要机会，作出更成熟的决定。","逃避决定、反复纠结，或旧问题尚未真正处理完。"],
["世界","完成、整合、阶段成果","一个阶段有望完成，努力逐渐形成结果，也适合进入下一阶段。","收尾不完整、目标差最后一步，或完成后仍有现实事项待处理。"]
];
const ranks=[
["Ace","开始、机会、种子","新机会出现，适合迈出第一步并观察后续发展。","机会尚未成熟、缺少准备，或开头有想法却没有落实。"],
["二","选择、平衡、合作","需要权衡两种选择，沟通与安排是关键。","犹豫、计划冲突，或双方难以协调。"],
["三","成长、协作、初步成果","合作、学习或持续投入开始带来进展。","配合不足、进度受阻，或成果还不稳定。"],
["四","稳定、停顿、基础","适合巩固现状、建立安全感和稳定安排。","停滞、缺乏投入，或表面稳定但问题未解决。"],
["五","冲突、压力、调整","竞争或分歧带来压力，需要调整策略。","冲突缓和、压力释放，或仍在回避真正问题。"],
["六","过渡、支持、改善","局面有改善空间，可能得到帮助或逐渐走出困难。","旧事未了、支持不足，或改善过程比预期慢。"],
["七","考验、评估、坚持","需要耐心评估，不宜只凭短期结果放弃。","急躁、判断失误，或投入与回报不匹配。"],
["八","行动、练习、进展","持续练习、沟通和执行会带来可见进展。","节奏混乱、反复修改，或缺少专注。"],
["九","积累、成熟、临近结果","前期努力正在累积，保持边界并做好收尾。","疲惫、防备过度，或临近目标时失去耐心。"],
["十","阶段高点、责任、结果","事情发展到重要阶段，需要承担结果并安排下一步。","负担过重、责任分配不均，或一个阶段难以顺利收尾。"],
["侍从","消息、学习、尝试","新消息、新想法或学习机会值得留意。","消息不成熟、表达不清，或准备不足。"],
["骑士","行动、推进、变化","有人采取行动，事情节奏可能加快。","行动冲动、反复不定，或承诺多于实际行动。"],
["皇后","照顾、感受、创造","重视感受、关系维护和持续投入，会让事情成长。","情绪化、过度照顾他人，或需求没有被表达。"],
["国王","成熟、掌控、责任","以成熟、稳定和有计划的方式处理问题。","固执、控制、判断过于主观，或责任承担不足。"]
];
const suits={
"权杖":{element:"火",theme:"行动、热情、事业动力",love:"主动表达、共同兴趣与相处热度",work:"项目推进、创业想法、竞争与执行",money:"主动争取收入，但注意冲动消费"},
"圣杯":{element:"水",theme:"感情、情绪、人际连接",love:"感受、好感、亲密关系与情绪交流",work:"团队氛围、客户关系与工作满意度",money:"情绪消费、关系支出与价值感"},
"宝剑":{element:"风",theme:"思考、沟通、决定与冲突",love:"沟通方式、误会、边界与真实想法",work:"谈判、分析、规则、压力与决策",money:"合同细节、理性判断与风险控制"},
"星币":{element:"土",theme:"金钱、现实、工作与长期积累",love:"现实条件、稳定投入与长期承诺",work:"技能、工作机会、收入与实际成果",money:"预算、储蓄、资产与稳健规划"}
};
const deck=majors.map((x,i)=>({id:"M"+i,name:x[0],arcana:"大阿尔卡那",number:i,keywords:x[1],upright:x[2],reversed:x[3]}));
const rankSuitNames=["王牌","二","三","四","五","六","七","八","九","十","侍从","骑士","皇后","国王"];
Object.entries(suits).forEach(([suit,ctx],si)=>{
 ranks.forEach((r,ri)=>{
  const name=suit+rankSuitNames[ri];
  const prefix=r[2],rev=r[3];
  deck.push({
   id:"m"+si+"-"+ri,name,arcana:"小阿尔卡那",suit,element:ctx.element,number:r[0],
   keywords:ctx.theme+"；"+r[1],
   upright:rankSuitNames[ri]+"在"+ctx.theme+"方面体现为："+(ri===0?"新的契机或资源开始出现。":ri<4?"需要建立基础、协调选择并逐步推进。":ri<10?"面对现实考验、调整方法并持续投入。":"以成熟沟通和实际行动处理。"),
   reversed:rankSuitNames[ri]+"在"+ctx.theme+"方面可能体现为："+(ri<4?"机会尚未成熟、准备不足或选择不清。":ri<10?"压力、反复、节奏失衡或需要重新评估。":"表达、判断、责任分配或行动方式需要调整。"),
   context:ctx
  });
 });
});
const positions={
 one:["核心提示"],
 three:["目前状况","主要影响","建议方向"],
 five:["你的状态","外部环境","关键阻碍","可利用的机会","建议行动"]
};
function randomInt(max){
 if(root.crypto&&root.crypto.getRandomValues){const a=new Uint32Array(1);root.crypto.getRandomValues(a);return a[0]%max;}
 return Math.floor(Math.random()*max);
}
function shuffle(items){const a=items.slice();for(let i=a.length-1;i>0;i--){const j=randomInt(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
function classify(q){
 if(/感情|恋爱|桃花|复合|前任|婚姻|结婚|对象|暧昧/.test(q))return "love";
 if(/工作|事业|求职|面试|升职|跳槽|同事|职场/.test(q))return "work";
 if(/钱|财|收入|工资|投资|买车|购车|买房|贷款|预算/.test(q))return "money";
 return "general";
}
function meaning(card, reversed, topic){
 const base=reversed?card.reversed:card.upright;
 const ctx=card.context;
 let domain="";
 if(ctx){
  domain=topic==="love"?"感情方面："+ctx.love+"。":topic==="work"?"工作方面："+ctx.work+"。":topic==="money"?"金钱与现实方面："+ctx.money+"。":"这张牌主要提醒你关注："+ctx.theme+"。";
 }else{
  domain=topic==="love"?"放在感情问题里，重点观察双方的真实意愿、互动和关系是否对等。":
   topic==="work"?"放在工作问题里，重点观察目标、执行条件、团队配合和现实机会。":
   topic==="money"?"放在金钱问题里，重点观察预算、风险、合同和长期承受能力。":
   "结合你的问题，重点观察当前选择、外部变化和自己能够采取的行动。";
 }
 return base+" "+domain;
}
function draw(question, spread, selection){
 const q=(question||"").trim(); if(!q)throw new Error("请先填写具体问题。");
 if(!positions[spread])throw new Error("请选择有效的牌阵。");
 const topic=classify(q);let cards;
 if(Array.isArray(selection)){
  if(selection.length!==positions[spread].length)throw new Error("手动选牌数量与牌阵不一致。");
  const ids=selection.map(x=>typeof x==="string"?x:x.cardId);
  if(new Set(ids).size!==ids.length)throw new Error("不能重复选择同一张牌。");
  cards=ids.map(id=>deck.find(c=>c.id===id));
  if(cards.some(c=>!c))throw new Error("选中的牌不存在，请重新洗牌。");
 }else cards=shuffle(deck).slice(0,positions[spread].length);
 const result=cards.map((card,i)=>{
  const reversed=Array.isArray(selection)?!!(typeof selection[i]==="string"?false:selection[i].reversed):randomInt(2)===1;
  return {position:positions[spread][i],card:card.name,cardId:card.id,arcana:card.arcana,
   orientation:reversed?"逆位":"正位",keywords:card.keywords,
   meaning:meaning(card,reversed,topic),rawMeaning:reversed?card.reversed:card.upright};
 });
 const majors=result.filter(x=>x.arcana==="大阿尔卡那").length;
 let conclusion="";
 if(spread==="one"){
  conclusion="本次抽到「"+result[0].card+"·"+result[0].orientation+"」。"+result[0].meaning+" 这张牌更适合作为当前阶段的提醒，不宜单独拿来保证某个结果。";
 }else if(spread==="three"){
  conclusion="目前状况由「"+result[0].card+"」提示："+result[0].meaning+"\n\n主要影响来自「"+result[1].card+"」："+result[1].meaning+"\n\n接下来建议参考「"+result[2].card+"」："+result[2].meaning+"\n\n综合来看，这不是简单的好或坏，而是要先看清目前条件，再处理外部影响，最后把建议转成实际行动。";
 }else{
  conclusion="你的状态：「"+result[0].card+"」——"+result[0].meaning+"\n\n外部环境：「"+result[1].card+"」——"+result[1].meaning+"\n\n关键阻碍：「"+result[2].card+"」——"+result[2].meaning+"\n\n可利用的机会：「"+result[3].card+"」——"+result[3].meaning+"\n\n建议行动：「"+result[4].card+"」——"+result[4].meaning+"\n\n这组牌提示，事情受到个人选择与外部条件共同影响；先解决最实际的阻碍，再利用已经存在的机会，比单纯等待结果更有帮助。";
 }
 const reversedCount=result.filter(x=>x.orientation==="逆位").length;
 const caution=majors>=3?"大阿尔卡那牌较多，说明问题可能牵涉重要选择或阶段变化。它强调这件事值得认真面对，但不代表结果已经注定。":
  reversedCount>0?"牌阵中有正位与逆位并存。逆位不等于坏结果，更适合用来检查哪些环节需要调整、哪些信息还不清楚。":
  "牌面整体呈现较直接的表达方式，但仍需结合现实条件和每张牌所在的位置，不把抽牌当成结果保证。";
 const advice=result[result.length-1];
 const action="行动建议以「"+advice.card+"·"+advice.orientation+"」为重点："+advice.meaning+" 建议先选一件本周能完成的小事付诸行动，再根据实际反馈调整。";
 const outside=spread==="one"?"单张牌阵主要反映核心主题，无法可靠区分外部原因。不要仅凭这一张牌推断第三方想法或行为。":result.slice(1,spread==="five"?4:2).map(x=>x.position+"（"+x.card+"·"+x.orientation+"）："+x.meaning).join("\n\n");
 return {question:q,spread,topic,cards:result,conclusion,caution,external:outside||"牌面没有提供足够信息确认具体外部原因，不凭空猜测。",advice:action,drawnAt:new Date().toISOString()};
}
function getDeck(){return deck.map(({id,name,arcana,suit,element,number,keywords})=>({id,name,arcana,suit,element,number,keywords}));}
const api={draw,getDeck,classify};
if(typeof module!=="undefined"&&module.exports)module.exports=api;
root.QINTIANJIAN_TAROT=api;
})(typeof globalThis!=="undefined"?globalThis:this);
