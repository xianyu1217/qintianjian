/* Astrology dice engine: independent three-die interpretation.
 * Planet = what is happening; sign = how it unfolds; house = where it manifests.
 * No Tarot/Lenormand logic is used here.
 */
(function (root) {
  "use strict";
  const VERSION = "0.1.0";
  const PLANETS = [
    {id:"sun",name:"太阳",symbol:"☉",core:"主导、目标、表现、认可",tone:"主动而明确",pace:"较快",polarity:1,action:"把事情摆到台面上，主动争取存在感和决定权",shadow:"过于在意面子、主导权或外界认可"},
    {id:"moon",name:"月亮",symbol:"☾",core:"情绪、安全感、变化、习惯",tone:"受情绪与环境影响",pace:"快但易变",polarity:0,action:"先观察感受和环境反应，再决定是否继续",shadow:"心情反复、缺乏安全感，容易受外界影响"},
    {id:"mercury",name:"水星",symbol:"☿",core:"沟通、消息、学习、协商",tone:"通过交流和信息推进",pace:"快",polarity:1,action:"靠沟通、消息、资料或谈判推动",shadow:"信息不完整、反复沟通、口头承诺多于落实"},
    {id:"venus",name:"金星",symbol:"♀",core:"好感、关系、金钱、吸引力",tone:"温和、愿意靠近",pace:"中等",polarity:1,action:"通过好感、合作、协商或资源交换靠近",shadow:"顾虑舒适度、利益平衡，容易犹豫或只享受当下"},
    {id:"mars",name:"火星",symbol:"♂",core:"行动、竞争、冲突、推进",tone:"直接、急切、有冲劲",pace:"快",polarity:0,action:"有人会采取直接行动，事情容易迅速升温",shadow:"急躁、争执、冲动决定，推进中伴随摩擦"},
    {id:"jupiter",name:"木星",symbol:"♃",core:"机会、扩张、帮助、成长",tone:"有发展空间、容易得到支持",pace:"中等偏快",polarity:1,action:"通过机会、贵人、资源或更大的平台获得进展",shadow:"乐观过头、承诺过大、忽略成本和边界"},
    {id:"saturn",name:"土星",symbol:"♄",core:"责任、限制、考验、长期结果",tone:"谨慎、缓慢、讲规则",pace:"慢",polarity:-1,action:"先面对门槛、责任和现实条件，再逐步推进",shadow:"拖延、压力、拒绝或流程限制"},
    {id:"uranus",name:"天王星",symbol:"♅",core:"变化、突然、独立、意外",tone:"不按原计划、变化明显",pace:"突然",polarity:0,action:"通过突发消息、临时变化或新方式打破现状",shadow:"不稳定、反复、难以控制，计划可能被打乱"},
    {id:"neptune",name:"海王星",symbol:"♆",core:"理想、想象、暧昧、模糊",tone:"不够清楚、容易理想化",pace:"不稳定",polarity:-1,action:"事情更多停留在感觉、想法或尚未明确的状态",shadow:"信息失真、期待落空、边界不清或看不清真实情况"},
    {id:"pluto",name:"冥王星",symbol:"♇",core:"深层变化、控制、结束与重建",tone:"强烈、深刻、带有转折",pace:"较慢但影响深",polarity:0,action:"触及核心矛盾，促成一次明显的改变或重新洗牌",shadow:"控制欲、隐性较量、极端化，旧模式难以维持"}
  ];
  const SIGNS = [
    {id:"aries",name:"白羊座",element:"火",mode:"基本",style:"直接、迅速、先行动再调整",plus:"敢于开始、反应快",risk:"急于求成、耐心不足",polarity:1},
    {id:"taurus",name:"金牛座",element:"土",mode:"固定",style:"稳扎稳打，重视实际价值和安全",plus:"稳定、能坚持、重视兑现",risk:"固执、进展慢、不愿改变",polarity:1},
    {id:"gemini",name:"双子座",element:"风",mode:"变动",style:"通过交流、信息和多种选择推进",plus:"灵活、消息多、善于协调",risk:"分散、反复、难以定下来",polarity:0},
    {id:"cancer",name:"巨蟹座",element:"水",mode:"基本",style:"先看感受、安全感和熟悉程度",plus:"重视照顾、愿意保护",risk:"敏感、防备、容易受情绪影响",polarity:0},
    {id:"leo",name:"狮子座",element:"火",mode:"固定",style:"重视态度、认可、表现和主导权",plus:"热情、愿意承担、表现积极",risk:"好面子、固执、希望被重视",polarity:1},
    {id:"virgo",name:"处女座",element:"土",mode:"变动",style:"分析细节、核对条件、逐步修正",plus:"务实、细致、能解决问题",risk:"挑剔、顾虑多、迟迟不拍板",polarity:0},
    {id:"libra",name:"天秤座",element:"风",mode:"基本",style:"协商、权衡双方立场，寻求平衡",plus:"善于沟通、愿意合作",risk:"犹豫、顾虑他人意见、难取舍",polarity:1},
    {id:"scorpio",name:"天蝎座",element:"水",mode:"固定",style:"谨慎深入，先观察真实动机和底牌",plus:"专注、有韧性、能处理深层问题",risk:"防备、控制、猜疑或隐瞒",polarity:0},
    {id:"sagittarius",name:"射手座",element:"火",mode:"变动",style:"扩大视野、向外发展，追求空间和机会",plus:"乐观、愿意尝试、发展空间大",risk:"不够细致、承诺过快、容易分心",polarity:1},
    {id:"capricorn",name:"摩羯座",element:"土",mode:"基本",style:"按规则和现实目标一步一步落实",plus:"有责任心、重结果、执行持久",risk:"压力大、保守、推进周期长",polarity:0},
    {id:"aquarius",name:"水瓶座",element:"风",mode:"固定",style:"独立思考，采用非传统或不同于以往的办法",plus:"有新思路、敢于突破",risk:"疏离、难预测、不愿受约束",polarity:0},
    {id:"pisces",name:"双鱼座",element:"水",mode:"变动",style:"凭直觉和感受推进，边界容易变化",plus:"包容、有想象力、容易共情",risk:"模糊、逃避现实、缺乏明确承诺",polarity:-1}
  ];
  const HOUSES = [
    {id:1,name:"第一宫",theme:"自己、个人状态、主动表现",areas:["本人态度","个人行动","外在表现"],focus:"这件事首先取决于你自己的状态、选择和主动程度。"},
    {id:2,name:"第二宫",theme:"金钱、价值、资源、安全感",areas:["收入支出","预算与价格","个人价值"],focus:"重点落在钱、资源、成本和你能否获得实际回报。"},
    {id:3,name:"第三宫",theme:"沟通、消息、学习、短途往来",areas:["联系消息","谈判沟通","学习资料","手续往来"],focus:"消息、沟通、资料和具体往来会成为事情的关键。"},
    {id:4,name:"第四宫",theme:"家庭、居所、根基、最终落点",areas:["家庭意见","房屋居住","内在安全感","最终结果"],focus:"事情牵涉家庭、居住环境或最终能否安定下来。"},
    {id:5,name:"第五宫",theme:"恋爱、约会、兴趣、创作、子女",areas:["恋爱吸引","约会互动","兴趣表达","创意项目"],focus:"重点是喜欢、享受、表达、约会或主动创造机会。"},
    {id:6,name:"第六宫",theme:"日常工作、服务、流程、健康与细节",areas:["日常工作","具体执行","工作流程","细节审核"],focus:"事情要靠日常执行、服务配合和细节处理来完成。"},
    {id:7,name:"第七宫",theme:"伴侣、合作方、客户、公开关系",areas:["感情对象","合作伙伴","客户对手","一对一关系"],focus:"另一方的态度和双方如何协商，是事情的核心。"},
    {id:8,name:"第八宫",theme:"共同财务、债务、风险、深层牵连",areas:["贷款债务","共同资金","隐性成本","信任与边界"],focus:"需要处理共同资金、贷款、风险、信任或不容易公开的因素。"},
    {id:9,name:"第九宫",theme:"远方、出行、高等教育、法律与信念",areas:["远行旅行","升学进修","法律规则","跨地域事务"],focus:"事情与远方、学习提升、制度规则或跨地域安排有关。"},
    {id:10,name:"第十宫",theme:"事业、名声、职位、正式结果",areas:["工作发展","职位晋升","公开评价","审批与正式结果"],focus:"重点在事业表现、社会评价、职位或正式结果。"},
    {id:11,name:"第十一宫",theme:"朋友、团队、社群、愿望与长期计划",areas:["朋友介绍","团队合作","人脉资源","长期目标"],focus:"朋友、人脉、团队或长期规划会影响结果。"},
    {id:12,name:"第十二宫",theme:"隐情、幕后、独处、消耗与暂缓",areas:["未公开信息","幕后因素","隐性消耗","暂时停滞"],focus:"目前有不透明或暂时看不到的因素，需要留意隐情和消耗。"}
  ];
  const DOMAIN_RULES = [
    {keys:["感情","恋爱","桃花","婚姻","复合","约会","对象","喜欢","暧昧"],name:"感情",house:[5,7,8],focus:"关系是否有吸引、回应，以及能否从感觉走向明确互动"},
    {keys:["对方","他会","她会","联系","主动","想法","心里","态度","行动"],name:"对方与关系",house:[3,7,5],focus:"对方真实态度、是否愿意联系，以及有没有落实行动"},
    {keys:["工作","事业","求职","面试","升职","跳槽","客户","项目"],name:"事业工作",house:[6,10,11],focus:"机会、执行条件、合作关系和最终落实"},
    {keys:["钱","财","收入","赚钱","投资","理财","付款","贷款","买卖"],name:"财务",house:[2,8,10],focus:"资金来源、成本风险和实际回报"},
    {keys:["考试","学习","成绩","录取","升学","证书"],name:"学习考试",house:[3,9,6],focus:"准备情况、资料掌握、考试发挥和结果"},
    {keys:["买车","购车","汽车","车辆","提车"],name:"购车",house:[2,3,8,4],focus:"预算、手续沟通、贷款风险和最终交付"},
    {keys:["买房","房产","搬家","租房","房屋"],name:"房产居住",house:[4,2,8,10],focus:"房屋条件、资金安排、手续和居住稳定性"},
    {keys:["旅行","出行","旅游","出差","远行"],name:"出行",house:[3,9,6],focus:"行程沟通、远行条件和实际执行"},
    {keys:["失物","丢失","找回","宠物"],name:"寻找",house:[2,4,6,12],focus:"物品或目标当前状态、查找线索和是否能重新找到"}
  ];
  const INTENTS = [
    {id:"success",keys:["能不能","能否","会不会成功","成功吗","办成吗","买到吗","考上吗","找到吗","拿到吗","能通过","能顺利"],label:"结果成败"},
    {id:"suitability",keys:["适合","值不值得","该不该","要不要","是否合适"],label:"是否适合"},
    {id:"action",keys:["会主动","会联系","会行动","会不会找我","会不会回复","会付款","会答应","会来吗"],label:"对方是否行动"},
    {id:"feelings",keys:["怎么想","什么想法","真实想法","喜欢我吗","在想什么","真实态度","对我感觉"],label:"对方真实态度"},
    {id:"timing",keys:["什么时候","几时","多久","几月份","何时","时间"],label:"时间进展"},
    {id:"why",keys:["为什么","原因是什么","为何","怎么回事"],label:"原因分析"},
    {id:"development",keys:["发展","接下来","未来","后续","趋势"],label:"后续发展"}
  ];
  const byId = (arr,id) => arr.find(x=>x.id===id);
  function infer(question, topic) {
    const q=String(question||"").trim(), text=q+" "+String(topic||"");
    const domain=DOMAIN_RULES.find(d=>d.keys.some(k=>text.includes(k)))||{name:"综合事项",house:[1,3,10],focus:"事情本身的推动方式、现实条件和最终落点"};
    const intent=INTENTS.find(i=>i.keys.some(k=>q.includes(k)))||{id:"development",label:"后续发展"};
    return {domain,intent};
  }
  function score(p,s,h) {
    const raw=p.polarity+s.polarity;
    let score=raw;
    if([2,3,5,6,9,10,11].includes(h))score+=0.35;
    if([8,12].includes(h))score-=0.35;
    if(p.id==="saturn"||p.id==="neptune")score-=0.35;
    if(p.id==="jupiter"||p.id==="venus"||p.id==="sun")score+=0.35;
    return score;
  }
  function verdict(value,intent) {
    if(intent==="suitability") return value>=1.1?"整体较适合，条件具备时可以考虑。":value<=-0.2?"目前不太适合，现实阻碍或隐性成本偏多。":"有可取之处，但需要先确认条件，不能只凭一时感觉决定。";
    if(value>=1.15)return "整体偏向有利，事情有机会往成的方向推进。";
    if(value<=-0.45)return "目前阻力偏大，短期内不容易顺利落实。";
    return "结果有机会，但还要看后续行动和现实条件，暂时不是稳稳能成的局面。";
  }
  function makeIntentReading(intent, domain, p, s, h, value) {
    if(intent==="success")return verdict(value,intent)+"关键在于"+h.theme+"；"+p.name+"带来的"+p.core+"是主要推动因素，但"+s.risk+"会影响落实。";
    if(intent==="suitability")return verdict(value,intent)+"这组骰子更看重"+h.theme+"。如果现实中能满足"+s.plus+"，可以推进；若出现"+s.risk+"，就先不要急着定。";
    if(intent==="action") {
      const act=["mars","sun","mercury","jupiter","uranus"].includes(p.id);
      const hold=["saturn","neptune","moon"].includes(p.id);
      return act?"对方有采取动作的倾向，比较可能通过"+(p.id==="mercury"?"发消息、回复或谈话":p.id==="mars"?"直接联系或突然采取行动":p.id==="uranus"?"突然出现、临时联系": "主动表达或给出回应")+"表现出来；但"+s.risk+"可能让行动不够稳定。":hold?"对方目前更像在观望或受现实/情绪牵制，暂时不算明确主动。即使有想法，也容易先考虑"+h.theme+"，行动会慢于心里的变化。":"对方并非完全没有动作意愿，但更倾向先衡量关系和现实条件；是否行动取决于"+s.style+"。";
    }
    if(intent==="feelings")return "对方的态度重点落在"+p.core+"。"+p.name+"显示其内在关注点是"+p.action+"；外在表现会带有"+s.style+"的特点。要注意的是，"+p.shadow+"，所以不能只看表面的一次回应。";
    if(intent==="timing")return "时间节奏偏向"+p.pace+"。"+s.mode+"星座的推进方式意味着"+(s.mode==="基本"?"事情容易由一次主动决定或新动作启动。":s.mode==="固定"?"一旦启动会持续一段时间，但改变决定不快。":"过程会有反复调整，可能分阶段出现进展。")+"更值得观察的节点是"+h.theme+"相关事务出现明确消息或实际安排；这不是精确日期，需以现实进展核对。";
    if(intent==="why")return "主要原因不是单一事件，而是"+p.core+"与"+s.style+"共同作用。具体表现为："+p.shadow+"；事情之所以卡在"+h.theme+"，是因为这个环节还没有真正处理清楚。";
    return "接下来事情会围绕"+h.theme+"展开。"+p.action+"；实际推进方式更接近"+s.style+"。有利的一面是"+s.plus+"，需要留意的是"+s.risk+"。";
  }
  function build(input) {
    const {planet,sign,house}=input||{};
    const p=typeof planet==="number"?PLANETS[planet]:byId(PLANETS,planet);
    const s=typeof sign==="number"?SIGNS[sign]:byId(SIGNS,sign);
    const h=(typeof house==="number"||/^\d+$/.test(String(house)))?HOUSES[Number(house)-1]:byId(HOUSES,house);
    if(!p||!s||!h)throw new Error("请分别选择一颗行星、一种星座和一个宫位。");
    return {planet:p,sign:s,house:h};
  }
  function interpret(input) {
    const question=String(input.question||"").trim();
    if(!question)throw new Error("请先写下具体问题。");
    const dice=build(input);
    const {domain,intent}=infer(question,input.topic);
    const {planet:p,sign:s,house:h}=dice;
    const value=score(p,s,h);
    const intentText=makeIntentReading(intent.id,domain,p,s,h,value);
    const summary = intent.id==="action" ? intentText : intent.id==="feelings" ? intentText : intent.id==="timing" ? intentText : intentText;
    const houseFit=domain.house.includes(HOUSES.indexOf(h)+1);
    const domainText=houseFit
      ? "宫位与问题领域相呼应："+h.name+"正好落在"+domain.name+"问题的重点范围内，说明事情容易在这个环节体现。"
      : "宫位没有直接落在"+domain.name+"最核心的宫位上，说明问题可能通过"+h.theme+"这个间接环节体现，不能只按表面领域理解。";
    const finalConclusion=intent.id==="success"?verdict(value,intent.id):summary;
    const caution=[p.shadow,s.risk].join("；")+"。建议把口头态度和实际行动分开观察，重要决定仍要核对现实资料、成本与条件。";
    const time = intent.id==="timing"
      ? intentText
      : "行星显示的节奏为"+p.pace+"。"+s.mode+"星座通常决定推进方式：基本星座偏启动，固定星座偏持续，变动星座偏调整。占星骰子给出的是节奏倾向，不应把它当作精确日期。";
    return {
      engine:"astrology-dice",version:VERSION,question,topic:input.topic||domain.name,
      dice:{planet:{id:p.id,name:p.name,symbol:p.symbol},sign:{id:s.id,name:s.name},house:{id:h.id,name:h.name}},
      domain:domain.name,intent:intent.id,intentLabel:intent.label,
      verdict:finalConclusion,summary,
      sections:[
        {title:"先说结论",text:finalConclusion},
        {title:"这件事的核心",text:p.name+"代表事情由"+p.core+"推动；"+s.name+"说明过程会以"+s.style+"的方式展开；"+h.name+"把重点落在"+h.theme+"。三颗骰子合起来看，"+p.action+"。"},
        {title:"结合你问的领域",text:domainText+"本次问题属于"+domain.name+"，判断重点是"+domain.focus+"。"},
        {title:"有利的一面",text:s.plus+"。"+(p.polarity>0?"行星本身带有较强的推动力，":"这组骰子仍有可利用的条件，") +"可以利用"+h.theme+"相关的现实机会推进。"},
        {title:"需要留意",text:caution},
        {title:"时间与节奏",text:time},
        {title:"实际建议",text:"先处理"+h.theme+"中最具体的一件事，再看对方或外部环境有没有持续回应。不要只凭一次消息、一次好感或一时冲动判断最终结果。"}
      ],
      raw:{planet:p,sign:s,house:h,score:value,domainHouseMatch:houseFit},
      method:"行星判断事件动力，星座判断表现方式，宫位判断事情落点；再结合问题领域与提问意图组织结论。"
    };
  }
  function roll(random=Math.random) {
    const pick=(a)=>a[Math.floor(random()*a.length)];
    return {planet:pick(PLANETS).id,sign:pick(SIGNS).id,house:pick(HOUSES).id};
  }
  const api={VERSION,PLANETS,SIGNS,HOUSES,DOMAIN_RULES,INTENTS,roll,interpret,infer};
  if(typeof module!=="undefined"&&module.exports)module.exports=api;
  root.ASTRO_DICE_ENGINE=api;
})(typeof window!=="undefined"?window:globalThis);
