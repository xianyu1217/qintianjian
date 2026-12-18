/* Astrology Dice Engine v0.2.0. Independent 10x12x12 combination logic. */
(function(root){"use strict";
const VERSION="0.2.0";
const PLANETS=[
["sun","太阳","☉","主动争取、认可与明确结果","在意面子或主导权","快"],["moon","月亮","☾","情绪、安全感与环境变化","心情反复、受环境牵动","快而波动"],["mercury","水星","☿","消息、沟通、资料和协商","信息不全、口头多于行动","快"],["venus","金星","♀","好感、吸引、合作与价值交换","贪图舒适、权衡而犹豫","中等"],["mars","火星","♂","行动、竞争、争取与突破","急躁、冲突或冲动决定","快"],["jupiter","木星","♃","机会、资源、帮助与扩张","过度乐观、承诺超出能力","中快"],["saturn","土星","♄","责任、规则、门槛与长期兑现","拖延、限制、压力或拒绝","慢"],["uranus","天王星","♅","突发变化、独立选择与新路径","忽冷忽热、计划突然改变","突然"],["neptune","海王星","♆","理想、想象、同情与未明朗的事","含糊、误判、逃避或信息失真","不稳定"],["pluto","冥王星","♇","深层动机、控制、危机与重整","隐性较量、控制或极端变化","慢热而深刻"]
].map(x=>({id:x[0],name:x[1],symbol:x[2],drive:x[3],shadow:x[4],speed:x[5]}));
const SIGNS=[
["aries","白羊座","火","基本","先行动、快速表态","敢于开始","急于求成"],["taurus","金牛座","土","固定","求稳、看重实际价值","持续与兑现","固执、进度慢"],["gemini","双子座","风","变动","交流、多线尝试、收集信息","灵活和消息渠道","反复、分散"],["cancer","巨蟹座","水","基本","先确认感受和安全感","照顾与保护","敏感、防备"],["leo","狮子座","火","固定","重视态度、表现和认可","热情与担当","好面子、不肯退让"],["virgo","处女座","土","变动","检查细节、比较条件、逐项修正","细致务实","顾虑过多"],["libra","天秤座","风","基本","协商、权衡双方立场","合作与沟通","犹豫难决"],["scorpio","天蝎座","水","固定","先观察底牌，再深入处理","专注和韧性","防备、控制、猜疑"],["sagittarius","射手座","火","变动","向外拓展、寻找更大空间","机会和视野","不够细致、易分心"],["capricorn","摩羯座","土","基本","按规则和目标逐步落实","责任感与执行力","保守、压力大"],["aquarius","水瓶座","风","固定","独立判断、尝试非传统办法","新思路","疏离、不受约束"],["pisces","双鱼座","水","变动","凭感觉推进、边走边调整","共情和想象力","边界模糊、回避现实"]
].map(x=>({id:x[0],name:x[1],element:x[2],mode:x[3],style:x[4],gift:x[5],risk:x[6]}));
const HOUSES=["本人、主动表现与自身状态","收入、预算、资源与价值","消息、沟通、文件与短途往来","家庭、居所、根基与最终安定","恋爱、约会、兴趣与创造","日常工作、执行、流程与细节","伴侣、合作方、客户与对手","共同资金、债务、风险与信任","远行、升学、法律与跨地域事务","事业、职位、名声与正式结果","朋友、团队、人脉与长期愿望","幕后、隐情、消耗与暂缓"].map((theme,i)=>({id:String(i+1),name:(i+1)+"宫",theme}));
const DOMAINS=[
["感情关系",["感情","恋爱","桃花","婚姻","复合","约会","暧昧","喜欢","对象"],[5,7,8]],["对方心理与行动",["对方","他会","她会","联系我","主动","想法","心里","态度","回复","找我"],[3,5,7]],["事业工作",["工作","事业","求职","面试","升职","跳槽","客户","项目","入职"],[6,10,11]],["财务金钱",["钱","财运","收入","赚钱","投资","理财","付款","贷款","回款","盈利"],[2,8,10]],["学习考试",["考试","学习","成绩","录取","升学","证书","通过"],[3,6,9]],["购车交易",["买车","购车","汽车","车辆","提车"],[2,3,8,4]],["房产居住",["买房","房产","搬家","租房","房屋"],[4,2,8,10]],["出行安排",["旅行","出行","旅游","出差","远行"],[3,6,9]],["寻找失物",["失物","丢失","找回","寻找","宠物"],[2,4,6,12]],["人际合作",["朋友","人际","同事关系","合作关系","团队"],[3,7,11]]
].map(x=>({name:x[0],keys:x[1],houses:x[2]}));
const INTENTS=[["action",["会主动","会联系","联系我","会不会联系","会行动","会不会行动","会不会找我","会不会回复","会付款","会答应","会来吗","会不会采取行动"],"是否行动"],["feelings",["怎么想","什么想法","真实想法","真实感受","喜欢我吗","在想什么","真实态度","对我感觉","心里怎么想"],"内心想法"],["success",["能不能","能否","能买","可以买","能拿到","能收到","能赚到","会不会成功","成功吗","办成吗","买到吗","考上吗","找到吗","拿到吗","能通过","能顺利"],"结果成败"],["suitability",["适合","值不值得","该不该","要不要","是否合适"],"是否适合"],["timing",["什么时候","几时","多久","几月份","何时","时间"],"时间进程"],["why",["为什么","原因是什么","为何","怎么回事"],"原因分析"],["development",["发展","接下来","未来","后续","趋势"],"后续发展"]].map(x=>({id:x[0],keys:x[1],label:x[2]}));
const by=(a,id)=>a.find(x=>x.id===id);
function infer(q,t){
 q=String(q||"");t=String(t||"");
 const topicMap={"感情婚恋":"感情关系","感情关系":"感情关系","对方心理与行动":"对方心理与行动","事业工作":"事业工作","财务投资":"财务金钱","财务金钱":"财务金钱","学习考试":"学习考试","购车交易":"购车交易","房产居住":"房产居住","出行旅行":"出行安排","出行安排":"出行安排","寻找失物":"寻找失物","人际关系":"人际合作","人际合作":"人际合作"};
 let d;
 if(t==="购车买房") d=DOMAINS.find(x=>x.name===(/买房|房产|租房|搬家|房屋/.test(q)?"房产居住":"购车交易"));
 else if(topicMap[t]) d=DOMAINS.find(x=>x.name===topicMap[t]);
 else {
  const domainRules=[
   ["感情关系",/(对方|他|她|我们).{0,10}(复合|感情|恋爱|喜欢|暧昧|关系|有意思|有好感|在意|想我|心里有我|认真|在一起|确定关系)|复合|感情|恋爱|桃花|婚姻|约会|暧昧|喜欢|对象|在一起|确定关系|谈恋爱|成为情侣/],
   ["对方心理与行动",/对方|他对我|她对我|他心里|她心里|他会|她会|联系我|找我|回复我|主动联系/],
   ["购车交易",/买车|购车|汽车|车辆|提车/],["房产居住",/买房|房产|租房|搬家|房屋/],
   ["学习考试",/考试|学习|成绩|录取|升学|证书|通过考试/],
   ["财务金钱",/钱|财运|收入|赚钱|投资|理财|付款|贷款|回款|盈利/],
   ["事业工作",/工作|事业|求职|面试|升职|跳槽|客户|项目|入职|offer|录用|岗位/],
   ["出行安排",/旅行|出行|旅游|出差|远行/],["寻找失物",/失物|丢失|找回|寻找/],
   ["人际合作",/朋友|人际|同事关系|合作关系|团队/],["感情关系",/感情|恋爱|桃花|婚姻|复合|约会|暧昧|喜欢|对象/]
  ];
  const found=domainRules.find(x=>x[1].test(q));
  d=found?DOMAINS.find(x=>x.name===found[0]):{name:"综合事项",houses:[1,3,10]};
 }
 const action=/会不会.{0,6}(联系|行动|主动|回复|找我|答应|出现|付款|回来找我|约我|见面|示好|道歉|回消息|打电话|发消息)|会.{0,5}(主动|联系|行动|回复|找我|答应|付款|回来找我|约我|来找我|示好|道歉|回消息|打电话|发消息)|是否会.{0,5}(联系|行动|回复|付款|出现)|能不能.{0,5}(联系我|找到我|回复我|谈联系)|会不会.{0,4}(回头联系|主动找)/.test(q);
 const feeling=/真实想法|真实感受|怎么想|什么想法|心里想|对我感觉|喜欢我吗|在意我吗|对我有没有感觉|会不会喜欢我|是不是喜欢我|是不是喜欢|有没有喜欢我|有没有感觉|是不是对我有感觉|有没有意思|对我有意思|对我有好感|是不是在意我|心里有我|对我有感觉吗|会想我吗|想不想我|对我认真吗|是否认真|把我当什么|对我什么态度|对我是什么态度|对我的态度|怎么看待我|有多喜欢|有多在意|是否把我放在心上|对我有吸引力/.test(q);
 const timing=/什么时候|几时|多久|几月份|何时|时间点|哪段时间/.test(q);
 const suitability=/适合|值不值得|该不该|要不要|是否合适/.test(q);
 const why=/为什么|原因是什么|为何|怎么回事|问题出在哪里|主要问题在哪里|核心原因|卡在哪里/.test(q);
 const success=/还能.{0,5}(找回来|寻回)|找回来吗|寻回吗|能不能|能否|能买到|能买|可以买|能.{0,4}(找到|找回来|寻回|考上|录取|通过|买到|买下|成交|入职|拿下|收到|拿到|赚到|办妥|办成|复合|确定关系|在一起)|会不会.{0,5}(成功|考上|录取|成交|买到|入职|通过|找到|复合|确定关系|在一起)|会.{0,4}(拿到|收到|找到|录取|通过|成交|盈利|成吗)|成功吗|办成吗|买到吗|考上吗|录取吗|通过吗|能过吗|入职吗|成交吗|找到吗|拿到吗|盈利吗|能复合吗|能通过|能顺利|能赚到|能收到|能成吗|会成吗|成不成|能谈成吗|能谈下来吗|能确定关系吗|会在一起吗|能不能在一起|会复合吗/.test(q);
 const i=timing?INTENTS.find(x=>x.id==="timing"):action?INTENTS.find(x=>x.id==="action"):feeling?INTENTS.find(x=>x.id==="feelings"):suitability?INTENTS.find(x=>x.id==="suitability"):why?INTENTS.find(x=>x.id==="why"):success?INTENTS.find(x=>x.id==="success"):INTENTS.find(x=>x.id==="development");
 return {domain:d,intent:i||{id:"development",label:"后续发展"}};
}
function houseLens(domain,n){
 const common={
 "感情关系":["先看问卜者自己的状态与主动意愿","价值感、安全感与现实投入是否对等","聊天、消息、见面邀约和日常联系","私下相处、家庭意见与关系根基","暧昧、吸引、约会和恋爱热度","日常陪伴、时间安排与稳定经营","双方定位、承诺和关系是否对等","亲密信任、占有欲、隐瞒或旧伤","距离、异地、观念差异和未来规划","公开身份、名分及现实认可","朋友介绍、社交圈和共同愿望","未说出口的情绪、秘密或暂时退缩"],
 "对方心理与行动":["对方自身状态和主动意愿","对方衡量的现实价值与投入成本","消息、回复、主动开话题的可能","家庭、私人压力或安全感顾虑","好感、吸引、调情与邀约意愿","忙碌程度、日常节奏和实际精力","对方如何看待双方关系及承诺","信任顾虑、隐情、亲密压力或风险","距离、观念差异和长期打算","面子、公开态度和现实身份","朋友意见、社交圈影响或间接牵线","隐藏情绪、回避、沉默或不愿公开"],
 "事业工作":["个人能力、意愿和主动争取","薪酬、预算、资源与待遇","面试沟通、邮件、文件和短期往来","家庭因素、办公根基和稳定性","创意项目、表现机会和个人发挥","日常任务、同事协作和工作量","客户、合伙人、合同及竞争关系","融资、分成、债务和隐性成本","培训、资格、异地岗位和规则","职位、上级评价、录用与正式结果","团队人脉、推荐机会和长期发展","幕后流程、未公开决定和暂缓事项"],
 "财务金钱":["个人财务判断和主动决策","现金流、收入、预算与可支配资金","付款通知、账单、沟通和交易资料","家庭支出、固定资产和基础开销","副业、投机性收益和可变现兴趣","日常开支、运营成本和细碎支出","客户付款、合同款和双方分账","贷款、债务、税费、利息与共同资金","跨境款项、法律税务和远期收益","职业收入、正式结算和大额结果","人脉资源、团队收益和长期回报","隐藏费用、拖欠、信息不透明或资金暂缓"],
 "学习考试":["个人状态、准备程度和主动学习","学费、资料预算和学习资源","记忆理解、笔试表达和信息整理","家庭环境、学习基础和稳定作息","兴趣动力、发挥空间和创造性题目","练习量、复习计划和细节准确度","老师评审、面试、搭档或竞争者","压力、关键分数和高风险环节","高等教育、资格标准和异地考试","录取、排名、证书及正式成绩","同学资源、推荐和团队学习","临场焦虑、隐性短板和未掌握内容"],
 "购车交易":["购车意愿、决策和个人需求","车价、首付、预算和月供承受力","销售沟通、车辆资料、合同及预约","家用需求、停车条件和交车后安置","车型偏好、驾驶体验和附加配置","验车、保养记录、手续细节和使用成本","经销商、卖方、合同谈判与责任","贷款、保险、利息、事故记录和隐藏费用","异地购车、运输、牌照政策和跨地区手续","审批、上牌、正式交付与最终成交","熟人推荐、车友信息和渠道资源","未披露车况、隐藏瑕疵或交易延迟"],
 "房产居住":["个人购房意愿和决策能力","首付、月供、现金流与持有成本","中介沟通、房源资料和合同往来","房屋本身、家庭意见和长期居住稳定","居住舒适度、装修偏好和空间需求","物业、维修、通勤和日常管理","卖方、中介、共有人和合同谈判","贷款、产权负担、抵押和隐性债务","异地房产、政策法规和跨区域选择","审批、过户、产权登记和最终成交","亲友建议、置换渠道和长期资产规划","产权隐患、未披露问题或暂时无法落实"],
 "出行安排":["个人出行意愿和临时决定","预算、票价和旅行资金","车票机票、预约、路线与联络","家庭安排、出发地和住宿落脚","休闲体验、游玩安排和旅行乐趣","日程、行李、健康及执行细节","同行者、接待方和合作安排","保险、退款、押金及突发风险","长途、跨境、签证和目的地规则","工作审批、出差任务和正式安排","朋友同行、团体活动和人脉邀约","行程保密、信息不明或临时取消"],
 "寻找失物":["本人最后使用和记忆线索","钱包、收纳盒、贵重物品和固定放置处","通勤路线、交通工具、消息记录和随身小物","家中、卧室、柜子及家庭成员活动区","娱乐休闲场所、餐桌和临时放置点","办公室、工作台、日常工具和反复经过处","他人经手、借用、交接或服务窗口","贵重物品夹层、包内暗袋和不易查看处","远行路线、学校、公共机构和异地地点","单位、柜台、失物招领和正式保管处","朋友家、社交场所和熟人转交","遮挡处、遗忘角落、封闭空间或暂时难寻处"],
 "人际合作":["自己在关系中的立场和主动性","利益分配、价值交换和投入是否平衡","日常沟通、误会和信息传递","私人情绪、家庭影响和安全感","友好互动、兴趣相投和轻松相处","日常配合、分工和细节执行","一对一关系、合约、合作边界和对立面","信任、利益纠葛、秘密和责任风险","理念差异、远距离联系和共同学习","权责、公开立场和正式合作成果","朋友圈、团队、社群与共同目标","私下议论、隐性不满和暂时疏远"]
 };
 const arr=common[domain]||["个人状态","资源价值","沟通信息","基础环境","兴趣动力","日常执行","合作对象","风险成本","远期条件","正式结果","外部人脉","隐性因素"];
 return arr[n-1]||arr[0];
}
const SIGN_ACTION = {
 aries:{score:.16,text:"行动表达偏直接，容易先发起联系或临时邀约，但也可能来得快、变化快。"},
 taurus:{score:-.08,text:"行动表达偏谨慎，通常先观察是否值得投入；一旦决定，节奏较稳定但不算快。"},
 gemini:{score:.18,text:"行动更容易从消息、聊天、试探性提问开始，沟通频率比郑重表态更能说明问题。"},
 cancer:{score:-.04,text:"行动受安全感和情绪影响，可能先关心、旁敲侧击，确认对方态度后才靠近。"},
 leo:{score:.12,text:"行动倾向带有表现和自尊色彩，愿意主动时会希望得到明确回应，不喜欢被冷落。"},
 virgo:{score:-.02,text:"行动前会先衡量细节和现实条件，可能通过帮忙、解决问题表达，而不是直接示好。"},
 libra:{score:.04,text:"行动偏向试探与互相回应，常先确认气氛是否合适，容易因犹豫而延后明确表态。"},
 scorpio:{score:-.08,text:"行动前倾向观察和确认底牌，可能暗中留意但不轻易暴露意图，信任建立后才推进。"},
 sagittarius:{score:.12,text:"行动可能突然、热情，容易提出见面或开启话题，但后续是否持续要另行观察。"},
 capricorn:{score:-.12,text:"行动受责任、时间和现实安排约束，通常先评估可行性，表达慢但更看重能否兑现。"},
 aquarius:{score:.05,text:"行动方式可能不按常规，忽然出现或从朋友式交流切入，连续性需要观察。"},
 pisces:{score:-.1,text:"行动容易受情绪和顾虑牵动，可能释放含蓄信号，却迟迟不把想法落实成明确安排。"}
};
const SIGN_FEELINGS = {
 aries:{score:.04,text:"情感升温可能较快，容易被新鲜感和直接吸引点燃，但热度是否持久要看后续投入。"},
 taurus:{score:.12,text:"情感倾向慢热而重视稳定，容易通过陪伴、实际照顾和持续投入表达在意。"},
 gemini:{score:.04,text:"情感常先表现为好奇、想聊天和精神交流；愿意保持互动是信号，但不等于已经深度投入。"},
 cancer:{score:.15,text:"情感更受熟悉感、安全感和照顾欲影响，可能在意细节，也容易因不安而收回表达。"},
 leo:{score:.12,text:"情感表达需要被看见和肯定，容易有欣赏与热情，也会在意自己是否受到重视。"},
 virgo:{score:.02,text:"在意可能藏在细节、提醒和实际帮助里，表达克制，常先观察对方是否可靠。"},
 libra:{score:.14,text:"容易被相处氛围、审美和互相欣赏吸引，重视关系感，但也可能为了维持和谐而不说透。"},
 scorpio:{score:.1,text:"情感可能较深且带防备，容易在意信任、专属感和关系中的真实程度，不一定轻易表露。"},
 sagittarius:{score:.04,text:"容易因共同兴趣、轻松相处和欣赏而产生好感，同时需要空间，不喜欢过早被束缚。"},
 capricorn:{score:-.04,text:"情感表达偏克制，往往先判断现实是否可行；不轻易承诺，但会重视长期责任。"},
 aquarius:{score:-.02,text:"情感可能先以朋友式关注和精神认同出现，需要空间，未必马上表现出传统的亲密热度。"},
 pisces:{score:.1,text:"容易产生共情、浪漫想象和理想化倾向，感受细腻，但需要分清真实投入与想象期待。"}
};
function actionAssessment(p,s,h,dignityState){
 const pw={sun:.2,moon:-.05,mercury:.38,venus:.16,mars:.42,jupiter:.14,saturn:-.38,uranus:.18,neptune:-.4,pluto:-.12};
 const mw={"基本":.16,"固定":-.06,"变动":.05};
 const hw={1:.04,2:-.08,3:.28,4:-.08,5:.2,6:-.08,7:.24,8:-.2,9:.04,10:.1,11:.14,12:-.3};
 return (pw[p.id]||0)+(mw[s.mode]||0)+(hw[Number(h.id)]||0)+SIGN_ACTION[s.id].score+(String(dignityState).includes("入庙")?.04:0)+(String(dignityState).includes("失势")||String(dignityState).includes("落陷")?-.04:0);
}
function feelingsAssessment(p,s,h){
 const pw={sun:.08,moon:.32,mercury:.06,venus:.4,mars:.02,jupiter:.14,saturn:-.18,uranus:-.05,neptune:.1,pluto:.04};
 const hw={1:.04,2:.02,3:.06,4:.12,5:.2,6:-.04,7:.18,8:-.08,9:.02,10:-.04,11:.08,12:-.12};
 return (pw[p.id]||0)+(hw[Number(h.id)]||0)+(s.element==="水"?.1:s.element==="火"?.04:0)+(s.mode==="固定"?.04:0)+SIGN_FEELINGS[s.id].score;
}
function timingWindows(p,s,h){
 const planetStart={
 sun:"数周内较容易出现明确决定或可见进展",
 moon:"数日到数周内先有情绪、态度或环境变化",
 mercury:"数日到两周内较容易先出现消息、谈话或资料流转",
 venus:"通常以数周为观察单位，经由邀约、协商或关系缓和启动",
 mars:"数日到数周内可能出现直接行动，但也容易突然改变",
 jupiter:"数周到数月内先出现机会、资源或外部支持",
 saturn:"通常需要数月或更久，先等规则、责任或审批条件成熟",
 uranus:"不宜按固定日程估算，容易突然发生或临时改期",
 neptune:"时间信号模糊，可能反复等待，不宜给出精确日期",
 pluto:"偏长期，常要等深层问题或关键条件发生变化"
 };
 const mode=s.mode==="基本"?"基本宫会缩短启动等待，适合观察近期是否出现第一步。":s.mode==="固定"?"固定宫会拉长过程，开始后也需要时间积累。":"变动宫容易分段推进，过程中可能改计划或出现反复。";
 const kind=[1,4,7,10].includes(Number(h.id))?"角宫让事件较容易显现，启动信号相对清楚。":[2,5,8,11].includes(Number(h.id))?"续宫强调资源与持续投入，最终落实通常晚于最初动静。":"果宫偏向准备、沟通和幕后流程，前期可能不容易看到明确结果。";
 const start=planetStart[p.id]+"。";
 const message=p.id==="mercury"||s.element==="风"?"消息阶段可能先于实际结果，先留意电话、文字、通知或文件，但要核对内容是否完整。":p.id==="neptune"?"消息容易含糊、延迟或出现信息不对称，收到说法后仍要二次确认。":"消息通常跟随启动信号出现，不要把一次回应当成事情已经落实。";
 const settle=p.id==="saturn"||s.mode==="固定"||[2,8,11].includes(Number(h.id))?"最终落实偏慢，要等资金、手续、责任或持续投入稳定后才能确认。": [1,7,10].includes(Number(h.id))?"若关键人物愿意明确表态，落实阶段相对容易看见，但仍需具体行动佐证。":"最终落实取决于后续流程和持续跟进，通常晚于启动与消息阶段。";
 return "启动："+start+" 消息："+message+" 最终落实："+settle+" 节奏修正："+mode+kind+" 以上是骰面象征的相对时间窗口，不是保证发生的日历日期。";
}
function interpret(input){input=input||{};const q=String(input.question||"").trim();if(!q)throw Error("请先写下具体问题。");const p=typeof input.planet==="number"?PLANETS[input.planet]:by(PLANETS,input.planet),s=typeof input.sign==="number"?SIGNS[input.sign]:by(SIGNS,input.sign),h=typeof input.house==="number"?HOUSES[input.house-1]:by(HOUSES,String(input.house));if(!p||!s||!h)throw Error("请分别选择一颗行星、一种星座和一个宫位。");const z=infer(q,input.topic),d=z.domain,i=z.intent,n=Number(h.id),fit=d.houses.includes(n);
const dignity={
 sun:{home:["leo"],exalt:["aries"],detriment:["aquarius"],fall:["libra"]},
 moon:{home:["cancer"],exalt:["taurus"],detriment:["capricorn"],fall:["scorpio"]},
 mercury:{home:["gemini","virgo"],exalt:["virgo"],detriment:["sagittarius","pisces"],fall:["pisces"]},
 venus:{home:["taurus","libra"],exalt:["pisces"],detriment:["aries","scorpio"],fall:["virgo"]},
 mars:{home:["aries","scorpio"],exalt:["capricorn"],detriment:["taurus","libra"],fall:["cancer"]},
 jupiter:{home:["sagittarius","pisces"],exalt:["cancer"],detriment:["gemini","virgo"],fall:["capricorn"]},
 saturn:{home:["capricorn","aquarius"],exalt:["libra"],detriment:["cancer","leo"],fall:["aries"]}
};
const dignityFlags=dignity[p.id]?[
 ...(dignity[p.id].home.includes(s.id)?["入庙"]:[]),
 ...(dignity[p.id].exalt.includes(s.id)?["擢升"]:[]),
 ...(dignity[p.id].detriment.includes(s.id)?["失势"]:[]),
 ...(dignity[p.id].fall.includes(s.id)?["落陷"]:[])
]:[];
const dignityState=!dignity[p.id]?"现代行星不采用传统庙旺落陷定级":dignityFlags.length?dignityFlags.join("＋"):"中性";
const dignityScore=dignityFlags.reduce((sum,flag)=>sum+({入庙:.24,擢升:.16,失势:-.14,落陷:-.18}[flag]||0),0);
const signRuler=({aries:"mars",taurus:"venus",gemini:"mercury",cancer:"moon",leo:"sun",virgo:"mercury",libra:"venus",scorpio:"mars",sagittarius:"jupiter",capricorn:"saturn",aquarius:"saturn",pisces:"jupiter"})[s.id];
const dignityProfile={
  planet:p.id,sign:s.id,flags:dignityFlags,state:dignityState,
  ruler:signRuler,
  score:dignityScore,
  isTraditionalPlanet:!!dignity[p.id],
  note:!dignity[p.id]
    ?"天王星、海王星、冥王星不套用传统七曜的入庙、擢升、失势、落陷表；仍可参考星座的传统守护星作为定位星。"
    :dignityFlags.includes("入庙")&&dignityFlags.includes("擢升")
      ?"该行星同时具备入庙与擢升条件，表达资源较充足，但仍需看它是否把力量用在正确方向。"
      :dignityFlags.includes("失势")&&dignityFlags.includes("落陷")
        ?"该行星同时处于失势与落陷位置，发挥方式较不顺手；这表示需要更多调整与外部配合，不等于事情必然失败。"
        :dignityFlags.includes("入庙")
          ?"行星入庙，较能按自身原则发挥，资源与自主性较足；强势不等于结果自动有利。"
          :dignityFlags.includes("擢升")
            ?"行星擢升，容易获得较高期待、认可或发挥空间；也要防止理想过高、承担超出能力的责任。"
            :dignityFlags.includes("失势")
              ?"行星失势，所处环境与它惯常的处理方式不合拍，容易受外部规则或他人立场牵制。"
              :dignityFlags.includes("落陷")
                ?"行星落陷，表达与执行较费力，容易出现判断偏差或资源用不到位，需要借助清晰流程和现实支持。"
                :"行星在该星座没有传统主要尊贵或失势状态，不能仅凭这一项判强弱，应结合星座表达、宫位和问题领域。"
};
const planetScore=({sun:.15,moon:0,mercury:.1,venus:.15,mars:-.05,jupiter:.2,saturn:-.15,uranus:-.05,neptune:-.2,pluto:-.1})[p.id];
const signScore=({aries:0,taurus:.05,gemini:0,cancer:0,leo:.05,virgo:.05,libra:0,scorpio:0,sagittarius:.05,capricorn:.05,aquarius:0,pisces:-.05})[s.id];
const elementAffinity={sun:["火"],mars:["火"],moon:["水"],venus:["水","土"],mercury:["风","土"],jupiter:["火","风"],saturn:["土","风"],uranus:["风"],neptune:["水"],pluto:["水","土"]};
const elementScore=(elementAffinity[p.id]||[]).includes(s.element)?.1:((p.id==="sun"||p.id==="mars")&&s.element==="水"?-.08:0);
const modeScore=s.mode==="基本"?.1:s.mode==="固定"?.05:0;
const houseScore=fit?.25:-.15;
const angularScore=[1,4,7,10].includes(n)?.1:0;
const domainPlanetWeights={
 "感情关系":{venus:.45,moon:.35,jupiter:.15,saturn:-.2,neptune:-.15},
 "对方心理与行动":{mercury:.25,venus:.25,moon:.2,mars:.1,saturn:-.2,neptune:-.15},
 "事业工作":{sun:.25,saturn:.3,mercury:.2,jupiter:.2,neptune:-.25},
 "财务金钱":{jupiter:.35,venus:.25,saturn:.1,mercury:.1,neptune:-.3},
 "学习考试":{mercury:.35,jupiter:.3,saturn:.15,neptune:-.3},
 "购车交易":{venus:.2,mercury:.25,saturn:.15,jupiter:.1,uranus:-.15,neptune:-.2},
 "房产居住":{saturn:.25,moon:.2,venus:.15,jupiter:.1,uranus:-.2},
 "出行安排":{mercury:.25,jupiter:.2,uranus:-.1,saturn:-.15,neptune:-.2},
 "寻找失物":{mercury:.25,moon:.15,uranus:.1,neptune:-.25},
 "人际合作":{venus:.25,mercury:.2,jupiter:.15,mars:-.1,saturn:-.1}
};
const domainScore=(domainPlanetWeights[d.name]||{})[p.id]||0;
const intentAdjustment=i.id==="action"?({mars:.3,mercury:.25,uranus:.15,saturn:-.3,neptune:-.25,moon:-.05})[p.id]||0:i.id==="feelings"?({moon:.25,venus:.3,neptune:.1,saturn:-.15,mars:-.1})[p.id]||0:i.id==="success"?({sun:.15,jupiter:.25,saturn:-.1,neptune:-.2,pluto:-.05})[p.id]||0:i.id==="timing"?({mercury:.2,mars:.15,uranus:.15,saturn:-.25,neptune:-.1})[p.id]||0:0;
// Essential dignity describes how comfortably a planet can operate; it is not a verdict.
const intentDignityWeight={success:.85,suitability:.75,action:.45,feelings:.45,timing:.35,why:.55,development:.6}[i.id]||.55;
const domainPlanetWeight=(domainPlanetWeights[d.name]||{})[p.id];
const domainDignityWeight=domainPlanetWeight===undefined?.35:.35+Math.min(.65,Math.abs(domainPlanetWeight));
const dignityContribution=Math.max(-.12,Math.min(.12,dignityScore*intentDignityWeight*domainDignityWeight));
const score=planetScore+signScore+dignityContribution+elementScore+modeScore+houseScore+angularScore+domainScore+intentAdjustment;
const elementText=(elementAffinity[p.id]||[]).includes(s.element)?"行星动力与星座气质相互呼应，表达比较顺手。":"行星想推动的方向与星座的做事方式有张力，需要调整节奏才能配合。";
const modeText=s.mode==="基本"?"基本宫倾向先启动、先做决定。":s.mode==="固定"?"固定宫倾向维持现状、持续投入，也可能固执不改。":"变动宫倾向边走边调整，机会多但容易改计划。";
const houseKind=[1,4,7,10].includes(n)?"角宫：事件容易进入显眼、可推动的现实层面。":[2,5,8,11].includes(n)?"续宫：重点在资源积累、维持和后续投入。":"果宫：事情多通过准备、沟通、调整或幕后环节推进。";
const combinationText=dignityProfile.note+elementText+modeText+houseKind;
const verdict=score>=.55?"整体条件偏有利，事情有较清楚的推进空间，但仍需落实关键步骤。":score<=-.3?"目前阻力较明显，短期不宜看成稳妥结果，先处理现实卡点更重要。":"有机会，但有利与不利因素交错，成败取决于关键条件能否落实。";
let domainText;
if(d.name==="感情关系")domainText="关系重点落在"+h.theme+"。"+p.drive+"，但表达方式是"+s.style+"。现实中要看吸引能否变成持续互动、双方定位能否谈清，以及信任或旧问题是否影响靠近。";
else if(d.name==="对方心理与行动")domainText="对方的关注点由"+p.drive+"带动，外在更可能采用"+s.style+"。"+(n===7?"双方关系定位是核心。":n===3?"消息、回复和谈话是观察窗口。":n===5?"好感、吸引和约会意愿更突出。":"对方个人状态或现实顾虑会影响表现。");
else if(d.name==="事业工作")domainText="工作上，"+p.drive+"是主要动力，"+s.style+"是执行方式。"+(n===10?"职位、上级评价或正式录用最关键。":n===6?"日常任务、同事配合和细节完成最关键。":n===11?"机会更可能来自团队、人脉或长期合作。":"还要看沟通、资金或个人选择等外围条件。");
else if(d.name==="财务金钱")domainText="财务要看钱是否真正落袋。"+p.drive+"影响资金动力，"+s.style+"决定操作方式。"+(n===2?"收入、预算和价格是关键。":n===8?"借贷、分账、税费或隐藏成本要先算清。":n===10?"收益与正式职位、业务结果或外部评价有关。":"资金结果可能经由沟通、合作或其他间接环节出现。");
else if(d.name==="学习考试")domainText="学习结果取决于知识准备与评定环节。"+p.drive+"是当前动力，"+s.style+"是复习或应试方式。"+(n===9?"高阶知识、资格规则或录取标准是重点。":n===6?"日常练习、作息和细节准确度决定发挥。":"资料理解、信息核对和表达能力很重要。");
else if(d.name==="购车交易")domainText="购车要把预算、车况、合同和交付连起来看。"+p.drive+"推动交易，"+s.style+"体现谈价与办理方式。"+(n===2?"车价、首付和月供是第一关。":n===3?"销售沟通、合同条款和资料核对最关键。":n===8?"贷款、保险、利息及附加费用必须算清。":n===4?"最终提车、车辆交接和后续安顿是重点。":"还要看审批、资金或个人决定能否接上。");
else if(d.name==="房产居住")domainText="房产事务需要同时核对居住需求、资金压力和手续。"+p.drive+"推动选择，"+s.style+"体现谈判与办理方式。"+(n===4?"房屋条件、家庭意见和入住稳定性最关键。":n===2?"首付、月供和长期持有成本最关键。":n===8?"贷款、产权负担和隐性风险要先查清。":"正式审批与外部资源会影响结果。");
else if(d.name==="出行安排")domainText="出行能否成行，取决于信息、执行和外部条件。"+p.drive+"带来推动，"+s.style+"体现安排方式。"+(n===9?"远行条件、目的地规则和长途安排最关键。":n===3?"票务、联络和行程信息最关键。":n===6?"日程、身体状态和执行细节最关键。":"还要看家庭安排或临时变化。");
else if(d.name==="寻找失物")domainText="找失物要把线索落到具体位置和使用路径。"+p.drive+"显示线索性质，"+s.style+"提示排查方式。"+(n===2?"先查常用收纳、钱包或贵重物品附近。":n===4?"重点排查家中、固定放置处和熟悉环境。":n===6?"沿日常使用路线逐项回溯。":n===12?"可能被遮挡、遗忘或暂时不易发现。":"从沟通记录、外出路线和近期移动范围排查。");
else if(d.name==="人际合作")domainText="人际关系重点在互动是否平衡、沟通是否透明，以及双方是否愿意承担各自责任。"+p.drive+"影响关系中的主要诉求，"+s.style+"决定表达方式。"+(n===7?"一对一关系、合作边界和彼此承诺是重点。":n===11?"朋友、团队和圈层资源会影响关系走向。":"需要回到具体沟通和日常相处中观察。");
else domainText="这件事由"+p.drive+"推动，以"+s.style+"的方式发展，具体落在"+h.theme+"。"+(fit?"宫位直接对应所问领域的核心环节。":"宫位属于外围环节，事情可能通过间接条件体现。");
let conclusion,detail;
if(i.id==="action"){const aScore=actionAssessment(p,s,h,dignityState);const houseAction=Number(h.id)===3?"更容易先表现为消息、回复或找话题。":Number(h.id)===5?"更像试探好感、邀约或轻松互动。":Number(h.id)===7?"重点是对方是否愿意正面回应关系、提出见面或明确立场。":Number(h.id)===10?"行动可能与公开表态、工作安排或现实身份有关。":Number(h.id)===12?"更容易出现暗中关注、犹豫或暂时不公开的状态。":"行动还会受"+h.theme+"影响。";conclusion=aScore>=.48?"对方主动行动的倾向较明显，比较可能自己开启联系或提出具体安排。":aScore<=-.12?"对方短期主动性偏弱，更像观望、拖延或有顾虑，不能把零星回应当成主动推进。":"存在行动可能，但容易先试探、间歇回应或等待合适时机，是否落实还不稳定。";detail=conclusion+houseAction+" "+s.style+"决定表达方式；"+s.gift+"有助于推动，"+s.risk+"则可能让行动打折。";}
else if(i.id==="feelings"){const fScore=feelingsAssessment(p,s,h);conclusion=fScore>=.55?"对方的情感关注度偏高，较容易有好感、在意或想靠近的感受，但仍不能直接等同于承诺。":fScore<=-.05?"对方的情感表达偏收敛，可能更受现实顾虑、距离感或自我保护影响。":"对方并非完全没有感觉，但情绪和理性并存，态度可能不够明确。";detail=conclusion+(p.id==="venus"?"更偏向欣赏、吸引和享受相处。":p.id==="moon"?"更受安全感、熟悉程度和当下情绪影响。":p.id==="saturn"?"会先衡量责任、风险和关系后果。":p.id==="neptune"?"容易理想化，也可能把真实想法藏在模糊表达里。":p.id==="mars"?"可能有强烈反应或吸引，也夹杂急躁和竞争心。":"主要围绕"+p.drive+"。")+"外在更可能以"+s.style+"表现；"+houseLens(d.name,n)+"是这份想法最容易落到的具体层面。";}
else if(i.id==="timing"){const pace=[1,4,7,10].includes(n)&&s.mode==="基本"?"偏快：近期较容易先出现启动信号":([2,5,8,11].includes(n)&&s.mode==="固定"?"偏慢：需要持续积累或等待条件成熟":"中等：通常先有变化，再经过一轮调整");conclusion="时间上更像"+pace+"；但启动、收到消息和最终办妥不是同一时间。";detail=timingWindows(p,s,h);}
else if(i.id==="suitability"){conclusion=score>=1.1?"整体值得考虑，条件具备时可以推进。":score<=-.2?"目前不建议急着决定，现实成本或后续压力需要先处理。":"并非完全不合适，但应先核实条件，适合谨慎推进。";detail=conclusion+"重点核对"+h.theme+"；"+p.shadow+"，同时留意"+s.risk+"。";}
else if(i.id==="success"){conclusion=verdict;detail="成败关键在"+h.theme+"。"+p.drive+"提供推动力，过程采用"+s.style+"；真正决定结果的是能否处理"+s.risk+"以及宫位对应的实际条件。";}
else if(i.id==="why"){conclusion="牌面更偏向：事情卡住的核心，是"+p.drive+"与"+s.style+"之间的落差；具体问题落在"+h.theme+"，同时受到"+p.shadow+"的影响。";detail=p.shadow+"；问题落在"+h.theme+"，说明这个环节尚未解决，还要检查流程、资源或现实限制。";}
else{conclusion=verdict;detail="接下来会围绕"+h.theme+"发展。"+p.drive+"是推动力，"+s.style+"是实际表现方式；有利条件是"+s.gift+"，主要阻碍是"+s.risk+"。";}
const timing=timingWindows(p,s,h);
domainText+=" 从骰子对应的现实落点看，"+houseLens(d.name,n)+"是这一问最需要观察的环节。";
const shortReason=i.id==="action"?"重点观察对方是否主动发起联系并持续推进，不把一次回复当成行动承诺。":i.id==="feelings"?"判断的是情感关注程度，不能把内心感受直接等同于承诺。":i.id==="timing"?"区分首次出现动静、收到消息和事情最终办妥，不把它们当成同一个时间点。":i.id==="suitability"?"重点核对现实成本、长期需求和自己能否承担相应风险。":i.id==="why"?"问题集中在"+h.theme+"，需要核对这个环节的现实限制。":"现实结果仍取决于"+h.theme+"能否落实。";
const sections=[
 {title:"先说结论",text:conclusion},
 {title:"结合问题领域",text:"现实落点："+domainText+" "+houseLens(d.name,n)},
 {title:i.id==="action"?"对方会怎样行动":i.id==="feelings"?"对方真实想法":i.id==="success"?"成败关键":i.id==="suitability"?"适合程度":i.id==="why"?"问题卡点":"具体表现",text:(i.id==="action"||i.id==="feelings")?detail:(detail.replace(conclusion,"").trim()||shortReason)},
 {title:"有利条件",text:p.gift+"；"+dignityProfile.note},
 {title:"阻碍与提醒",text:p.shadow+"；"+s.risk+"。"},
 {title:"时间与进展阶段",text:timing},
 {title:"实际建议",text:shortReason+"\n\n先处理骰子所指向的核心环节："+h.theme+"。把它拆成具体事项，明确需要谁回应、需要哪些材料或资源、由谁负责推进，以及下一次检查进度的时间。若目前缺少其中任何一项，就先补齐条件，不要把想法、口头表态或短暂动静当成事情已经落实。\n\n"+(i.id==="action"?"对方行动方面，留出观察空间，不要连续追问或替对方安排全部步骤。重点看对方是否主动开启联系、提出明确计划、落实见面或承诺，并在之后保持一致；如果只有零星回应而没有后续，就按行动不足处理。":i.id==="feelings"?"感情方面，把感受和承诺分开。可以通过一次坦诚但不施压的沟通了解对方期待，之后观察对方是否愿意持续回应、投入时间并尊重你的边界，不必仅凭暧昧表达替对方下结论。":i.id==="timing"?"时间方面，分别记录首次出现动静、实际开始推进和最终办妥三个节点。若启动信号已经出现但后续停滞，就检查流程、资源或对方配合度，不要把象征性时间窗口当作保证日期。":i.id==="suitability"?"适配方面，把短期吸引力与长期承受能力分开评估，核对成本、责任、时间、资源和替代选择。只有关键条件能够持续满足时，再考虑进一步投入。":i.id==="why"?"原因方面，先把事实、他人说法和自己的推测分开，优先核对最可能影响进展的环节。不要把单一迹象直接认定为某个人的动机，也不要在证据不足时急着归责。":"结果方面，先列出决定成败的关键条件，并逐项确认是否已经满足；有机会不代表必然成功，真正的判断要等结果环节出现可核实的进展。")+"\n\n"+(d.name.includes("感情")||d.name.includes("对方")?"沟通时说清自己的期待和底线，观察互动是否双向、约定是否兑现；如果长期只有你一方推动，就适当收回投入。":d.name.includes("财")||d.name.includes("投资")?"先核算实际成本、现金流、风险上限和退出条件，保留必要备用资金，不因一时有利信号追加超出承受范围的投入。":d.name.includes("工作")?"确认负责人、流程节点、岗位职责、待遇或合作条件，重要承诺以书面信息为准，同时保留备选方案。":d.name.includes("购车")||d.name.includes("买房")?"核验实物或房屋状况、权属、合同、附加费用、付款方式和交付安排；关键材料不齐时先暂停付款。":"把重要约定和进度记录下来，设定复核时间；如果现实反馈与预期不一致，就根据新情况调整，而不是勉强维持原计划。")}
];;
return {engine:"astrology-dice",version:VERSION,question:q,topic:input.topic||d.name,dice:{planet:{id:p.id,name:p.name,symbol:p.symbol},sign:{id:s.id,name:s.name},house:{id:h.id,name:h.name}},domain:d.name,intent:i.id,intentLabel:i.label,verdict:conclusion,summary:conclusion,sections,raw:{planet:{...p,core:p.drive},sign:s,house:h,score,domainScore,intentAdjustment,elementScore,dignityScore,dignityContribution,dignityIntentWeight:intentDignityWeight,dignityDomainWeight:domainDignityWeight,houseFit:fit,dignityState,dignityProfile,dignityFlags,signRuler,actionScore:actionAssessment(p,s,h,dignityState),feelingsScore:feelingsAssessment(p,s,h),actionStyle:SIGN_ACTION[s.id].text,feelingsStyle:SIGN_FEELINGS[s.id].text,combination:{planetSign:p.drive+" × "+s.style,houseFocus:h.theme,interaction:combinationText}}};
}
function secureRandomIndex(max){if(!Number.isSafeInteger(max)||max<1)throw new Error("随机范围无效");if(!root.crypto||typeof root.crypto.getRandomValues!=="function")throw new Error("当前环境不支持安全随机数，已停止掷骰；请使用支持 Web Crypto 的浏览器。");const range=0x100000000,limit=range-(range%max),a=new Uint32Array(1);do{root.crypto.getRandomValues(a)}while(a[0]>=limit);return a[0]%max;}
function roll(random){const pick=a=>typeof random==="function"?a[Math.min(a.length-1,Math.floor(random()*a.length))]:a[secureRandomIndex(a.length)];return {planet:pick(PLANETS).id,sign:pick(SIGNS).id,house:pick(HOUSES).id};}
const api={VERSION,PLANETS,SIGNS,HOUSES,DOMAINS,INTENTS,roll,interpret,infer};if(typeof module!=="undefined"&&module.exports)module.exports=api;root.ASTRO_DICE_ENGINE=api;
})(typeof window!=="undefined"?window:globalThis);