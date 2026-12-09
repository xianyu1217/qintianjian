(function(root){"use strict";
const raw=[
["骑士","消息、到来、短期动态","消息","快","中性",["news","movement"]],["三叶草","小机会、短暂好运","机会","快","吉",["luck","small"]],["船","远方、旅行、贸易、距离","远行","慢","中性",["travel","distance"]],["房子","家庭、住所、稳定基础","家庭","慢","中性",["home","stability"]],["树","健康根基、成长、长期发展","成长","慢","中性",["health","slow"]],["云","混乱、疑虑、信息不清","不明","慢","凶",["confusion","delay"]],["蛇","复杂关系、绕路、竞争、纠葛","曲折","慢","凶",["complication","rival"]],["棺材","结束、停止、损失、休止","结束","慢","凶",["ending","block"]],["花束","邀约、礼物、好感、认可","喜悦","快","吉",["invitation","pleasure"]],["镰刀","突然切断、决定、风险","切断","快","凶",["cut","risk"]],["鞭子","争执、重复、压力、冲突","争执","反复","凶",["conflict","repetition"]],["鸟","交谈、电话、焦虑、短暂会面","交谈","快","中性",["talk","anxiety"]],["孩子","新开始、小规模、初期","开始","慢","中性",["beginning","small"]],["狐狸","工作、谨慎、自利、策略","工作","慢","中性",["work","caution"]],["熊","资源、权力、老板、资金","资源","慢","中性",["power","money"]],["星星","希望、网络、目标、指引","希望","中","吉",["hope","online"]],["鹳鸟","变化、搬迁、改善、转换","变化","中","吉",["change","relocation"]],["狗","朋友、支持、忠诚、协助","支持","慢","吉",["friend","support"]],["高塔","机构、规则、边界、官方","机构","慢","中性",["institution","distance"]],["花园","社交、公众场合、团体、活动","社交","中","中性",["public","network"]],["山","阻碍、延迟、距离","阻碍","慢","凶",["obstacle","delay"]],["道路","选择、分岔、多方案、犹豫","选择","中","中性",["choice","options"]],["老鼠","消耗、损耗、焦虑、遗失","损耗","慢","凶",["loss","stress"]],["心","爱情、喜欢、情感、热情","感情","中","吉",["love","emotion"]],["戒指","承诺、合同、关系绑定","承诺","慢","吉",["commitment","contract"]],["书","秘密、资料、学习、考试","知识","慢","中性",["study","secret"]],["信","文件、通知、邮件、凭证","文书","快","中性",["document","message"]],["男人","男性当事人、男性对象","男性","中","中性",["person","male"]],["女人","女性当事人、女性对象","女性","中","中性",["person","female"]],["百合","成熟、和谐、长辈、长期关系","成熟","慢","吉",["maturity","harmony"]],["太阳","成功、清晰、活力、胜利","成功","快","吉",["success","clarity"]],["月亮","情绪、名声、认可、直觉","情绪","中","中性",["emotion","recognition"]],["钥匙","确定、关键、解决、突破","关键","中","吉",["solution","certainty"]],["鱼","现金流、生意、收入、交易","金钱","中","吉",["finance","business"]],["锚","工作、稳定、长期停留","稳定","慢","吉",["work","stability"]],["十字架","责任、负担、考验、压力","负担","慢","凶",["burden","test"]]
];
const deepCore=[
"消息到来、来访者、主动接触、短途移动与事情启动；强调消息或行动正在靠近，速度较快，但不保证长期持续。",
"小机会、短暂好运、轻松的转机与临时缓冲；有窗口但持续时间有限，宜及时把握，不宜夸大成长期保障。",
"远行、异地、贸易、距离、跨区域联系与离开熟悉环境；强调路程和空间变化，推进通常较慢。",
"家庭、住所、房产、私人空间、生活基础与安全感；也指熟悉环境、固定场所和稳定的日常结构。",
"生命力、健康根基、成长、积累、恢复与长期发展；事情需要时间沉淀，短期变化往往不明显。",
"不确定、误解、信息混乱、判断受遮蔽与情绪摇摆；关键事实尚未清楚，不能把猜测当成结论。",
"复杂关系、竞争、绕路、诱惑、策略与纠葛；提示事情不够直接，但不自动等于第三者或恶意。",
"结束、停止、暂停、损失、疲惫与旧阶段收尾；先有停顿或终结，之后才可能出现新的空间。",
"邀约、礼物、好感、赞美、认可、社交礼节与愉快体验；常带来令人舒服的接触，但不必然代表深层承诺。",
"突然切断、快速决定、意外变化、风险提示与必须立即处理的事项；行动果断但也可能带来损伤。",
"争执、反复、压力、重复劳动、磨合与持续拉扯；同一议题可能反复出现，需看它带来训练还是消耗。",
"交谈、电话、短讯、会面、讨论、焦虑与传言；强调双向交流和信息往来，也可能表现为紧张或嘈杂。",
"新开始、年幼者、小规模尝试、初期阶段、单纯或经验不足；事情刚起步，规模和成熟度都有限。",
"工作、谨慎、自我保护、策略、利益考量与信息甄别；可指职业事务，也提醒检查动机是否坦诚。",
"权力、资金、资源、管理者、保护者、掌控力与强势影响；既可提供支持，也可能形成控制或压力。",
"希望、目标、指引、网络平台、远景规划与灵感；适合观察长期方向、线上渠道和信息带来的启发。",
"变化、搬迁、转型、改善、状态转换与逐渐恢复；旧安排发生调整，通常意味着环境或节奏正在改变。",
"朋友、忠诚、熟人支持、可靠协助、陪伴与信任；也可指宠物或长期熟悉的伙伴关系。",
"机构、组织、规则、法律、等级、边界、官方手续与独立空间；强调制度和正式渠道，也可能带来距离感。",
"社交圈、公共场所、活动、人群、社区、曝光与公众评价；事情与外部环境或多人互动有关。",
"障碍、门槛、延迟、距离、封闭与难以撼动的限制；推进受阻，通常需要绕行、等待或改变方案。",
"选择、分岔、多种可能、路线、取舍与犹豫；需要在不同方向之间作决定，选择本身会改变后续路径。",
"消耗、损失、遗漏、焦虑、侵蚀、偷窃与逐渐恶化；常指小问题持续累积，需尽早止损和检查细节。",
"爱情、喜欢、情感投入、吸引、热情与个人偏好；说明情绪和意愿，但不能单独代表稳定关系或承诺。",
"承诺、合同、协议、约定、关系绑定、循环与持续合作；重点是双方是否真正承担约定并持续兑现。",
"秘密、资料、知识、研究、学习、考试、记录与尚未公开的信息；需要查阅、学习或等待信息揭示。",
"文件、邮件、短信、通知、申请、凭证、书面记录与明确答复；强调可核实的信息传递，不等于口头传闻。",
"男性当事人、男性本人或男性相关角色；具体身份由问题背景和周围牌确定，不自动等于恋爱对象。",
"女性当事人、女性本人或女性相关角色；具体身份由问题背景和周围牌确定，不自动等于竞争者或第三方。",
"成熟、平和、耐心、长辈、长期相处、传统与稳定的亲密关系；强调时间、分寸和成熟处理。",
"成功、清晰、活力、公开、信心、胜利与被看见；是强烈的正面照明，但仍需看它照亮的是哪个具体领域。",
"情绪、名声、评价、认可、想象力、直觉与周期变化；既涉及内心感受，也涉及外界如何看待某人或某事。",
"关键、答案、确定性、入口、解决方案、确认与突破；常指出事情的关键条件或可行出口。",
"现金流、收入、生意、交易、商业往来、资源流动与财务自主；需区分资金规模、流动性和实际净收益。",
"工作、长期任职、稳定、坚持、锚定、安全感与持续状态；可代表可靠基础，也可能表示停留或难以变动。",
"责任、负担、义务、考验、压力、沉重经历与必须面对的课题；提示成本和承受力，不代表注定无法改变。"
];
const cards=raw.map((x,i)=>({id:i+1,name:x[0],core:deepCore[i],keyword:x[2],tempo:x[3],tone:x[4],tags:x[5]}));
const domains={
love:["感情","关系有推进或情感回应","关系受阻或出现消耗","联系、态度、关系定位与承诺"],
work:["工作","工作机会或职位推进较有利","工作推进受阻，需防变动或内部问题","岗位、同事、上级、合同与实际落地"],
money:["财运","收入或交易机会偏有利","资金流失、延迟或成本压力偏大","进账、支出、回款、现金流与风险"],
exam:["考试","备考成果与通过机会偏有利","准备不足或临场阻碍明显","知识掌握、资料、练习、发挥与成绩"],
car:["购车","购车流程具备推进条件","预算、手续、车况或交易存在阻碍","预算、车源、车况、贷款、合同与交付"],
lost:["失物","物品仍有找回线索","物品可能已被转移或受损，寻找难度增加","物品状态、所在环境、方向与寻找路径"],
travel:["出行","行程整体较顺，具备成行条件","行程易延误、变更或出现阻碍","交通、住宿、手续、同行者与延误"],
timing:["时间","事件有较快启动或明确触发点","事件延迟，短期内难落实","速度、阶段、触发条件与时间窗口"],investment:["投资交易","交易条件、资金安排与退出路径相对有利","市场波动、信息误判或流动性风险偏高","标的质量、市场环境、收益来源、风险敞口、流动性与退出条件"],
home:["房产／居住","房源与居住安排具备推进条件","房屋条件、资金或手续存在阻碍","房源、房屋状况、合同、资金与搬迁"],petlost:["宠物寻回","宠物仍有可追查线索，熟悉区域或他人协助可能带来寻回机会","宠物可能受惊躲藏、走远或被人带离，寻找过程需要多路径并行","宠物状态、熟悉气味与藏身处、接触者、移动方向、邻里及收容机构线索"],general:["综合","事件发展整体偏有利","事件发展整体受阻","核心进展、阻碍、外部条件与结果"]
};
const pair={
"1-27":"消息、通知或文件很快到达","1-16":"网络消息或线上联系传来","1-28":"男性主动联系或男性带来消息","1-29":"女性主动联系或女性带来消息","1-31":"好消息、成功通知","1-6":"消息内容不清，容易误解",
"2-31":"小机会带来顺利结果","2-21":"机会虽有但受阻，窗口短暂","2-23":"小额损失、机会被消耗","2-33":"出现解决问题的小契机",
"3-17":"远行、搬迁或生活环境改变","3-20":"旅行、聚会或异地社交","3-21":"路途受阻、行程延迟","3-34":"跨地区交易、异地收入",
"4-17":"搬家、换居所或家庭结构变化","4-5":"长期居住、家庭根基议题","4-19":"官方机构、单位或固定场所","4-24":"家庭情感",
"5-31":"长期成长、恢复与良性发展","5-8":"长期停滞或阶段结束","5-23":"逐渐消耗、流失","5-35":"长期稳定的工作",
"6-7":"复杂局面、猜疑或隐情","6-31":"迷雾散开、情况明朗","6-27":"含糊通知、信息不完整","6-21":"阻碍加重",
"7-14":"职场竞争、策略应对或不够坦诚","7-24":"感情纠葛、第三方因素","7-28":"男性行为绕弯","7-29":"女性关系复杂",
"8-10":"突然终止、快速切断","8-24":"感情结束或冷却","8-35":"工作中止、岗位结束","8-33":"结束旧局面后找到出口",
"9-24":"邀约、示好、浪漫表达","9-20":"社交活动、庆祝","9-31":"喜事、成功庆祝","9-27":"邀请函或礼貌通知",
"10-27":"突然收到消息或文件","10-24":"突然分手或情感切断","10-21":"突发障碍、临时取消","10-33":"果断解决",
"11-24":"争吵、反复拉扯","11-27":"争议通知、反复沟通","11-35":"工作压力、重复劳动","11-31":"压力释放",
"12-27":"电话、短信、频繁沟通","12-24":"暧昧交流、谈心或情绪不安","12-20":"聚会交谈","12-6":"焦虑、传言或信息混乱",
"13-31":"新的成功机会","13-27":"新消息、新文件","13-24":"新恋情萌芽","13-35":"新工作或新岗位",
"14-35":"工作安排、岗位职责","14-27":"工作文件、求职回复","14-23":"工作损耗","14-31":"工作表现被认可",
"15-34":"资金、资本或较大金额资源","15-19":"管理层、机构权力","15-24":"保护欲或占有欲","15-31":"资源到位",
"16-27":"网络文件、线上通知","16-20":"网络社群、公众曝光","16-31":"愿望实现、目标明确","16-33":"找到方向",
"17-24":"关系状态变化、情感转折","17-4":"搬迁、换房","17-35":"工作调动","17-31":"改善、升级",
"18-24":"朋友发展为感情或伴侣支持","18-27":"熟人传信","18-35":"稳定合作","18-31":"得到可靠帮助",
"19-27":"官方文件、机构通知","19-21":"制度性阻碍、审批卡住","19-33":"官方解决、关键手续","19-35":"单位或长期职位",
"20-24":"公开恋情、社交场合结识对象","20-27":"公告、公开消息","20-31":"公开认可","20-21":"社交受限、活动延期",
"21-33":"障碍找到突破口","21-35":"工作停滞","21-27":"延迟通知、手续卡点","21-24":"感情距离",
"22-24":"感情选择、关系去留","22-27":"多个方案、需要决定","22-31":"选择正确","22-21":"选择受阻",
"23-34":"资金损耗、账目缩水","23-27":"遗漏文件、信息缺损","23-24":"感情消耗","23-31":"止损后恢复",
"24-25":"确定关系、承诺","24-31":"真心、感情明朗","24-6":"感情疑虑","24-28":"男性情感状态","24-29":"女性情感状态",
"25-27":"合同、协议或正式通知","25-31":"承诺兑现、合同成功","25-21":"合同受阻","25-24":"伴侣关系、婚约",
"26-27":"考试资料、成绩单、书面通知","26-31":"学习成果显现、考试成功","26-21":"学习瓶颈","26-33":"掌握关键知识",
"27-31":"好消息、明确答复","27-21":"坏消息延迟或流程受阻","27-34":"账单、付款通知","27-35":"工作通知、录用文件",
"28-31":"男性获得成功","29-31":"女性获得成功","28-24":"男性的感情态度","29-24":"女性的感情态度",
"30-24":"成熟稳定的感情","30-25":"长期承诺","30-31":"和谐成果","30-35":"资深岗位",
"31-33":"关键突破、问题解决","31-34":"收入增长","31-35":"稳定成功、工作落实","31-24":"感情升温",
"32-24":"情绪化恋情","32-20":"公众评价、名声","32-31":"获得认可","32-6":"情绪不稳",
"33-27":"关键文件、决定性通知","33-34":"资金问题解决","33-25":"合同落实","33-31":"明确成功",
"34-35":"稳定收入","34-23":"资金流失","34-21":"回款延迟","34-31":"获利",
"35-14":"工作岗位、职场稳定","35-31":"工作落实","35-21":"工作卡住","35-27":"工作合同",
"36-21":"沉重阻碍","36-31":"考验后出现结果","36-24":"感情负担","36-35":"工作责任重"
};
function detectDomain(q="",explicit){if(explicit&&domains[explicit])return explicit;const tests=[["love",/感情|恋爱|桃花|复合|分手|伴侣|对象|喜欢|联系我|婚姻|结婚|第三者|出轨|暧昧|他对我|她对我/],["home",/买房|房子|房屋|租房|搬家|换房|居住/],["work",/工作|事业|求职|面试|入职|跳槽|升职|同事|老板|岗位|录用|offer|聘用/],["investment",/投资|股票|基金|证券|买入|卖出|持仓|止盈|止损|交易标的|理财产品/],["money",/财运|财务|钱|收入|赚钱|回款|欠款|生意|资金|工资|交易|理财/],["exam",/考试|成绩|通过|录取|升学|考研|考证/],["car",/买.{0,3}车|车.{0,6}买|购车|车子|车辆|提车|贷款买车/],["petlost",/宠物|猫咪|猫|狗狗|小狗|小猫|走失|走丢|跑丢|不见了/],["lost",/丢|失物|找回|遗失|东西在哪里|找东西/],["travel",/出行|旅行|旅游|航班|行程|出差|搬迁/],["timing",/什么时候|何时|几月|多久|时间|何时发生/]];for(const [d,re] of tests)if(re.test(q))return d;return"general";}
function normalize(input){return(input||[]).map((v,i)=>{let c=typeof v==="number"?cards[v-1]:typeof v==="string"?cards.find(x=>x.name===v):v&&cards[v.id-1];return c?{...c,position:i+1}:null}).filter(Boolean);}
function score(cs){return cs.reduce((s,c)=>s+(c.tone==="吉"?1:c.tone==="凶"?-1:0),0);}
function pairClass(c,d){
 if([1,12,27].includes(c.id))return "message";
 if([15,34].includes(c.id))return "resource";
 if(c.id===25)return d==="love"?"relationship":"institution";
 if([24,30,32].includes(c.id))return "relationship";
 if([14,19,35].includes(c.id))return "institution";
 if([2,9,16,31,33].includes(c.id))return "opportunity";
 if([6,7,21,23,36].includes(c.id))return "complication";
 if([8,10].includes(c.id))return "ending";
 if([3,17,20].includes(c.id))return "movement";
 if([4,5,18,28,29].includes(c.id))return "person";
 if([22].includes(c.id))return "choice";
 return "process";
}
const domainPairRules={
 petlost:{"4-18":"宠物可能仍在熟悉的家庭或邻里关系范围内，优先询问经常接触它的人并检查常待位置。","5-4":"熟悉环境、固定休息点或有遮蔽的安静角落值得优先排查。","20-18":"公共场所或活动区域可能出现目击者线索，可向现场人员、同行者和周边商户询问。","27-18":"邻里消息、社区群或他人通知可能提供线索，尽快核对照片、时间和具体地点。","3-17":"宠物可能发生移动或被带往别处，沿最后出现地点向外扩展搜索并询问沿途人员。","21-23":"宠物可能躲在不易看见、被遮挡或难以接近的位置，安静仔细检查狭窄空间。"},
 investment:{"15-34":"资金投入与可用本金直接相关，先核对投入规模和承受能力。","34-21":"资金流动性受限，退出或回款可能延迟。","7-34":"交易结构复杂，留意隐藏费用、杠杆或利益冲突。","16-26":"研究资料与分析框架帮助厘清标的，但仍需验证信息来源。","31-34":"账面收益或资金改善出现，尚需区分浮盈与实际兑现。","33-21":"找到解决方案之前，退出通道或关键条件仍受阻。","27-33":"关键公告或正式信息帮助确认交易条件，需核验原始披露。"},
 love:{"7-24":"关系里有隐情、竞争或绕不开的复杂情绪，不能只凭甜蜜表现判断专一度。","14-24":"一方在感情中有所保留，更倾向先观察利弊，不急着坦白心意。","18-24":"朋友式支持与好感并存，关系有从熟悉走向亲近的空间。","24-25":"感情有机会谈到承诺或明确关系，但要看双方是否愿意兑现。","24-6":"喜欢与不安同时存在，沟通不透明容易引发猜测。","24-21":"感情受到距离、现实条件或冷处理阻隔，推进速度慢。","24-31":"情感表达趋于明朗，双方更容易确认彼此心意。","24-8":"热度下降或关系进入收尾阶段，短期内不宜强行挽回。","9-24":"出现示好、邀约或浪漫互动，适合观察对方是否持续主动。","29-15":"你本人是这段感情问题的焦点，接下来容易注意到一位有主见、较成熟或现实条件较强的人；先看对方是否主动靠近。","15-27":"一位有存在感或较强主见的人通过消息、私信或明确沟通与你产生联系。","27-36":"沟通中夹带现实压力、顾虑或责任问题，可能聊得认真，却不一定马上轻松推进。","36-33":"先面对责任或压力，再找到关键解决办法；把顾虑说清楚反而能打开局面。","33-31":"关键机会出现后，互动趋于明朗，容易得到积极回应或确认。","31-26":"表面互动积极，但仍有尚未公开的信息，需要继续了解对方真实情况。"},
 work:{"14-35":"工作策略与岗位稳定性相连，适合靠专业能力和执行力争取位置。","14-27":"求职、排班或工作安排通过正式消息传达，注意核对具体条件。","19-27":"单位或机构发出正式通知，流程信息比口头承诺更关键。","19-21":"审批、制度或组织层级形成卡点，事情不是单靠个人努力就能推进。","15-35":"管理权、资源或上级支持影响职位稳定与职责范围。","27-31":"收到有利反馈或明确进展，工作结果逐渐清楚。","23-35":"岗位存在消耗感，工作量、待遇或团队支持可能不平衡。","18-35":"熟人、同事或稳定合作关系带来实际支持。"},
 money:{"15-34":"较大资源与现金流相连，可能涉及资金调度、资本或较大金额交易。","34-31":"收入、回款或交易收益出现改善，仍需以实际到账为准。","34-23":"资金持续流失或账目缩水，需查明隐性支出。","34-21":"回款、转账或资金周转被拖延，短期流动性受限。","27-34":"付款通知、账单或交易信息出现，核实金额与收款方。","33-34":"资金问题找到解决办法，款项或资源有望落实。","15-21":"资金被占用或资源审批受阻，不能只看账面规模。"},
 exam:{"26-31":"知识掌握转化为较好的发挥，成绩有望得到正面体现。","26-21":"遇到知识瓶颈或难点卡关，需要针对薄弱章节补强。","26-23":"复习效率被分散或细节遗漏，容易因粗心失分。","11-26":"反复练习、刷题或高压备考，注意避免疲劳与焦虑。","27-31":"成绩、录取或考试通知带来明确结果。","16-26":"学习目标清楚，适合依照计划持续积累。","6-26":"知识点理解不牢或复习重点不清，先厘清概念再做题。"},
 car:{"15-34":"购车预算与资金安排是核心，重点看首付、贷款和后续养车成本。","3-17":"车源或购车计划出现变动，可能涉及异地看车、调车或换选择。","14-27":"销售、车商或中介通过消息沟通车源与报价，需防信息不完整。","19-27":"车辆登记、保险、贷款或官方手续出现正式通知。","21-27":"审批或文件手续延迟，交付时间容易往后推。","10-27":"交易或手续中出现突然变更，签字付款前重新核对。","27-31":"收到有利的手续或交易消息，购车流程出现明确进展。","23-34":"购车预算被额外费用侵蚀，注意维修、保险及隐性收费。","5-14":"车辆状态与卖方诚信需要长期、细致核验，不能只听口头介绍。"},
 home:{"4-17":"居住安排发生变化，可能搬迁、换房或家庭成员调整。","4-19":"房屋与机构、物业或正式管理规定有关，手续流程重要。","15-34":"房产决策牵涉较大资金、贷款或家庭资源调度。","25-27":"租售合同、协议或书面通知成为关键依据。","21-25":"合同条件或交易流程受阻，条款尚需协商。","4-23":"居住环境或房屋维护存在持续损耗，需查维修成本。"},
 travel:{"3-21":"行程受到距离、交通或外部限制，容易延误或改期。","3-27":"出行安排通过车票、订单或通知落实，留意信息变更。","20-9":"社交活动、聚会或邀约构成出行目的。","10-3":"行程突然改变或临时取消，出发前确认交通安排。","27-31":"收到确认信息，预订或行程安排较为明朗。"},
 lost:{"4-23":"物品可能留在家中常用区域，尤其检查杂物堆、收纳处及家具附近。","27-23":"遗失与文件、票据或信息遗漏有关，检查夹层、纸袋和电子记录。","19-4":"优先排查单位、机构或家中固定收纳位置。","20-27":"留意公共场所、活动场地及相关通知，询问现场工作人员。","21-23":"物品被遮挡、压住或夹在不易看到的位置，寻找过程较费时。"},
 timing:{"1-27":"消息或正式通知成为事件启动信号，重点观察通知是否明确给出下一步安排。","2-31":"短暂机会与明确进展相连，窗口可能不长，出现条件后宜及时确认。","21-27":"延迟因素先出现，正式消息可能晚到；不要把等待中的口头预告当作最终通知。","8-1":"原有进程暂时停下，后续需等新的消息或重新启动条件。","27-33":"收到关键通知后，流程出现突破或明确解决方向。"}
};
function personPairMeaning(a,b,d){
 const personIds=[28,29],aPerson=personIds.includes(a.id),bPerson=personIds.includes(b.id);
 if(!aPerson&&!bPerson)return null;
 const person=aPerson?a:b,other=aPerson?b:a;
 const position=aPerson?"先出现人物／当事方，后续由":"事情先围绕现实环节展开，随后涉及人物／当事方；";
 const domainFocus={
  love:"感情中这张人物牌只代表需要观察的当事方，不自动等于新对象、第三者或特定身份；另一张牌说明其互动方式或关系处境",
  work:"工作中这张人物牌可指求职者、招聘方、上级、同事或经办人，具体身份要由问题背景确认；另一张牌说明其职责、态度或所处流程",
  money:"财务中这张人物牌可指付款方、收款方、资源决策者或共同承担者，不能仅凭人物牌认定具体关系；另一张牌说明其资金行为或影响",
  exam:"考试中这张人物牌可指考生、教师、评审或通知经办人，身份须结合问事对象确定；另一张牌说明其对备考、评估或结果的影响",
  car:"购车中这张人物牌可指买方、卖方、销售、贷款或手续经办人，不能直接断定对方诚信；另一张牌提示需要核实的交易环节",
  home:"房产中这张人物牌可指买卖双方、家人、中介或经办人员，身份不能脱离现实背景单独确定；另一张牌说明其与房屋、资金或合同的关联",
  investment:"投资中这张人物牌可指投资决策者、交易对手或信息提供者，不代表其动机已经得到证实；另一张牌提示其行为或风险环节",
  timing:"时间问题中的人物牌通常提示由某人推动、回复或经办，不单独构成时间单位；另一张牌说明触发动作",
  lost:"寻物中人物牌可指最后经手者、目击者或协助寻找的人，不代表其拿走物品；另一张牌提示需要核对的地点或线索",
  petlost:"寻宠中人物牌可指目击者、邻里、照看者或协助者，不代表宠物被人带走；另一张牌提示应向谁或哪类场景核实",
  travel:"出行中人物牌可指同行者、接待方或交通服务经办人，另一张牌说明其对行程的影响",
  general:"这张人物牌提示当事人或相关人物参与，不能仅凭牌面锁定身份、关系或动机；另一张牌说明其涉及的现实环节"
 };
 const detail=domainCardEvent(other,d);
 return (position)+(person.name+"这一当事方，"+detail+"。"+(domainFocus[d]||domainFocus.general)+"。");
}
function domainPairMeaning(a,b,d){const rules=domainPairRules[d],curated=rules&&rules[a.id+"-"+b.id];return curated||personPairMeaning(a,b,d)||null;}
function domainCardEvent(c,d){
 const profile=deepCardProfiles[c.id];
 return profile?profile[0]:(cardEventNotes[c.id]||c.keyword);
}
function compositionalPair(a,b,d){
 const ca=pairClass(a,d),cb=pairClass(b,d),domain=domains[d][0];
 const clauses={
 "message-complication":"消息带来疑点、延迟或需要反复确认的内容",
 "complication-message":"先有阻碍，随后才出现解释、回复或通知",
 "message-opportunity":"消息中包含机会、邀请或可以推进的条件",
 "opportunity-message":"机会通过通知、沟通或书面答复落实",
 "relationship-complication":"关系中存在猜疑、竞争、距离或情绪消耗",
 "complication-relationship":"现实阻碍直接影响关系互动，容易出现冷淡或拉扯",
 "resource-complication":"资源被占用、资金成本增加，或支持条件受到限制",
 "complication-resource":"资金或实际资源需要先解决卡点才能到位",
 "movement-message":"行程、搬迁或异地事项伴随消息与安排",
 "message-movement":"收到消息后出现出行、见面或环境变化",
 "institution-message":"机构、单位或正式渠道发出通知",
 "message-institution":"消息指向审批、合同、机构或正式流程",
 "ending-opportunity":"旧阶段结束后出现新的窗口",
 "opportunity-ending":"机会容易短暂中止，需防错过或条件突变",
 "choice-complication":"选择受到现实条件牵制，暂时难以定案",
 "complication-choice":"先处理阻碍，再作取舍更稳妥"
 };
 const key=ca+"-"+cb;
 if(clauses[key])return clauses[key];
 const subject=ca==="message"?"消息／沟通":ca==="relationship"?"关系互动":ca==="resource"?"资金与资源":ca==="movement"?"行程／环境变化":ca==="institution"?"正式流程":ca==="opportunity"?"机会窗口":ca==="complication"?"现实阻碍":ca==="ending"?"阶段结束":a.keyword;
 const outcome=cb==="message"?"通过通知或沟通表现":cb==="relationship"?"落到关系态度与互动上":cb==="resource"?"影响资金、资源或成本":cb==="movement"?"引发行程、搬动或环境变化":cb==="institution"?"进入制度、合同或审批环节":cb==="opportunity"?"形成机会或推进窗口":cb==="complication"?"形成延迟、疑点或额外成本":cb==="ending"?"导向暂停、切断或阶段收尾":b.keyword+"所代表的现实环节";
 const firstEvent=domainCardEvent(a,d),nextEvent=domainCardEvent(b,d);
 const sequence=ca===cb
  ? "先出现"+firstEvent+"，随后转向"+nextEvent
  : subject+"先成为事情的起点，接着"+outcome;
 return sequence+"。具体表现为「"+a.name+"」对应"+firstEvent+"，「"+b.name+"」对应"+nextEvent+"；在"+domain+"问题中，应核对这一先后变化是否已经落实为可观察的人、消息、文件、资金或行动。";
}
function pairRead(a,b,d){
 const k=a.id+"-"+b.id;
 // 人工组合库按先后顺序记录；反向出现时必须重新按牌序合成，不能沿用正向含义。
 const contextual=domainPairMeaning(a,b,d),curated=a.id<b.id?pair[k]:undefined,baseMeaning=contextual||curated||compositionalPair(a,b,d);
 const meaning=baseMeaning.includes(a.name)&&baseMeaning.includes(b.name)?baseMeaning:a.name+" → "+b.name+"："+baseMeaning;
 const domainAdvice={
 love:"感情问题以实际互动、回应频率和关系定位核验，不把好感牌直接等同承诺。",
 work:"工作问题重点核对岗位职责、招聘流程、上级决策与书面条件。",
 money:"财务问题区分账面机会与真正到账，核对成本、时间和现金流。",
 exam:"考试问题落到知识掌握、练习反馈、临场发挥和成绩通知。",
 car:"购车问题分别核对车源、车况、付款、贷款手续和交付，不把谈妥等同提车。",
 lost:"寻物问题把牌意转换成可执行的环境线索，结合最后出现地点逐步排查。",
 petlost:"宠物寻回应结合最后出现地点、熟悉藏身环境、目击者和移动路线并行搜寻，及时联系邻里、兽医与收容机构。",
 travel:"出行问题核对交通、预订、同行安排及可能的改期信息。",
 home:"房产问题核对房屋实况、资金来源、合同条款和交接。",
 timing:"时间问题以触发消息、手续推进和阻碍解除为观察节点。",
 general:"把组合落到现实事件、相关人物和可观察变化上。"
 };
 return{cards:[a.name,b.name],order:"先牌为起因／主体，后牌为发展／落点",meaning,context:domainAdvice[d]||domainAdvice.general,classes:[pairClass(a,d),pairClass(b,d)],source:contextual?"domain-curated":curated?"curated":"compositional"};
}
const domainTripletRules={
 petlost:{
 "4-5-21":"宠物线索指向熟悉住所附近，但可能躲进安静、狭窄或被遮挡的角落；先轻声搜查床底、柜后、车库和储物空间。",
 "20-27-18":"公共场所可能留下目击或通知线索，随后由熟人、邻里或现场人员提供帮助；尽快联系附近商户并核对时间地点。",
 "3-17-21":"宠物可能离开原有范围并继续移动，途中又遇到遮蔽或难以接近的地点；从最后出现位置沿安全路线逐段扩展搜索。",
 "27-33-18":"消息或目击线索帮助确认关键方向，熟人或邻里协助可能成为寻回突破口；核实线索后尽快实地确认。",
 "6-5-18":"目前位置或状态不清，宠物可能因受惊而躲藏；减少围追和噪声，向熟悉的人与周边区域同步求助。",
 "7-20-27":"宠物可能经过复杂或人多的环境，相关线索需要通过现场询问和消息核实；不能仅凭牌面断定被人带走。"
 },
 investment:{
 "15-34-21":"投入资金受到限制或市场条件不利，退出与周转空间受压；先确认最大可承受损失。",
 "16-26-31":"先研究资料与分析方法，再形成较清楚的判断，收益仍取决于市场兑现。",
 "7-34-21":"交易结构或信息存在复杂处，资金随后受限；警惕杠杆、费用和无法及时退出。",
 "31-34-23":"账面收益或进账出现后，费用与回撤可能侵蚀成果；应按净收益评估。",
 "27-33-34":"正式信息帮助确认关键条件，资金安排随后才可能落实；以真实成交和到账为准。"
 },
 love:{
 "7-24-25":"关系里有复杂因素或竞争，但双方仍有情感牵连；后续会谈到关系定位，能否稳定取决于是否愿意坦诚并兑现承诺。",
 "9-24-25":"先出现示好、邀约或浪漫互动，随后情感升温；若互动持续，关系有机会进一步明确。",
 "24-6-21":"有好感却伴随疑虑，信息不透明使距离感加重；短期更像观望，不宜把沉默解释成承诺。",
 "18-24-31":"从朋友式支持或熟悉感开始，逐渐出现真诚好感，关系互动有望变得明朗。",
 "24-25-31":"情感表达走向明确，双方有机会确认关系或兑现约定；重点看是否有持续行动。",
 "24-23-8":"感情持续消耗，热度逐步下降，最后容易进入冷却或结束阶段。",
 "29-15-27":"你目前仍以自己的感情状态为中心，之后可能出现一位较成熟、有主见或现实条件较强的人；认识渠道更像消息、私信或线上聊天，先沟通再见面。",
 "15-27-36":"对方可能先通过消息或聊天靠近，但沟通背后带着责任、压力或现实顾虑；需要观察对方是否有时间和精力持续经营关系。",
 "27-36-33":"一开始的沟通可能谈到现实负担或顾虑，随后有机会把关键问题说开；坦诚沟通是关系能否推进的转折点。",
 "36-33-31":"先处理压力或旧顾虑，再出现明确突破，之后互动气氛转好；不是没有机会，而是需要先解开卡点。",
 "33-31-26":"先出现关键接触或积极互动，气氛逐渐明朗，但仍有一部分情况尚未公开；不要太快认定对方已经准备好稳定关系。"
 },
 work:{
 "14-27-35":"工作安排或求职策略通过正式消息传达，后续有机会落到稳定岗位；要核对职责、薪资和入职条件。",
 "19-21-27":"机构流程或审批先遇到卡点，通知因此延迟；后续仍可能有消息，但进度不会很快。",
 "15-27-31":"上级、资源或资金支持带来正式进展，收到有利通知，工作事项较容易得到认可。",
 "14-23-21":"工作方式或职场关系造成持续消耗，随后形成实际阻碍；需要调整策略或厘清职责边界。",
 "18-14-35":"熟人、同事或可靠协助带来工作机会，经过实际执行后，有望形成较稳定的合作或岗位。",
 "19-14-35":"机构平台或正式组织中的岗位安排，要求谨慎执行职责与流程；若条件谈妥，有机会形成长期稳定职位。",
 "14-15-35":"工作策略与管理资源结合，职位稳定性取决于权限、预算和职责是否明确。",
 "27-14-35":"先收到工作安排或岗位通知，再进入执行与长期任职阶段；应核对书面职责和待遇。",
 "27-31-35":"先收到正面反馈或录用消息，随后逐步落实为稳定安排；仍以书面条件和正式入职为准。"
 },
 money:{
 "15-34-31":"可调动资源转化为现金流或收入，收益趋势偏正面；最终仍要以款项实际到账为准。",
 "34-23-21":"资金先出现持续损耗，随后回款或周转受阻；短期应优先控制支出、查清欠款。",
 "27-34-33":"收到付款、账单或交易消息后，资金问题出现解决渠道；核实金额、账户和到账时间。",
 "15-21-34":"资金资源暂时被卡住，导致现金流受限；先解决审批、冻结或交易条件，资金才可能释放。",
 "34-31-23":"收入或交易一度改善，但后续仍有费用侵蚀；不要把阶段性进账等同于净收益。"
 },
 exam:{
 "26-16-31":"已有知识储备逐渐找到正确复习方向，发挥有望转好，成绩偏向明朗。",
 "6-26-21":"理解混乱影响知识掌握，最终形成明显瓶颈；先补基础和错题，不宜盲目赶进度。",
 "11-26-31":"反复练习和系统复习逐渐转化为熟练度，考试发挥有改善机会；注意避免疲劳失误。",
 "26-27-31":"学习准备进入考试或成绩通知环节，结果有望较清楚地呈现；以正式成绩为准。",
 "23-26-21":"复习精力被琐事分散，知识掌握不牢，难点因此拖延；需要重新安排时间和重点。"
 },
 car:{
 "15-34-27":"购车预算与资金安排进入付款或贷款文件环节；逐项核对金额、利率、附加费用和合同条款。",
 "3-17-27":"车源或购车计划发生调整，随后通过消息、订单或文件重新安排；留意异地调车和交期变化。",
 "19-21-27":"车管、金融或机构手续先受阻，相关通知延后；审批未完成前不要把预计交付当成确定日期。",
 "14-27-31":"销售或车商提供正式报价、合同或手续消息，交易条件趋于明朗；仍需独立核验车况。",
 "23-34-21":"维修、保险或其他隐性费用侵蚀预算，资金安排进一步受阻；先算清总成本再决定。",
 "27-33-31":"关键文件或手续问题得到解决，交易条件明朗，购车流程有望顺利推进；最终确认交付与过户。"
 },
 home:{
 "4-17-25":"居住安排出现变化，随后进入租售或长期居住约定；搬迁前要确认合同和交接责任。",
 "15-34-21":"购房资金或贷款安排受到限制，交易进度因此放慢；先确认首付、贷款审批和现金流。",
 "25-27-31":"合同与书面通知逐步明确，房屋交易或租赁条件有望落实；重点核对条款及交付清单。",
 "4-23-21":"房屋或居住环境存在持续损耗，进一步形成维修、费用或交接阻碍；应先做现场检查。"
 },
 travel:{
 "3-21-27":"出行路线或交通先受阻，之后才会收到改期、延误或重新安排的通知；出发前再次确认。",
 "20-9-3":"社交活动或邀约促成出行，随后出现实际移动安排；核对交通和同行计划。",
 "10-3-21":"突发变化影响行程，交通或路线进一步受阻；需要准备替代方案，不宜按原计划硬赶。"
 },
 lost:{
 "4-23-27":"物品可能在家中固定空间被杂物遮挡，寻找时留意纸袋、收纳盒、抽屉夹层及相关记录。",
 "20-27-18":"物品线索与公共场所或活动通知有关，可询问现场人员、同行朋友或失物招领处。",
 "19-4-23":"优先检查单位、机构或家中固定收纳区域，尤其文件柜、抽屉和杂物堆中被压住的位置。"
 },
 timing:{
 "1-27-31":"先出现消息或通知，随后获得明确答复，事件触发点较清楚；时间判断应以通知实际到达为准。",
 "2-9-27":"短暂机会由邀约或通知触发，窗口偏短，收到消息后需要及时回应。",
 "21-8-36":"阻碍持续累积，原有流程容易停摆，短期内不宜期待突然落实。",
 "27-21-33":"先收到流程信息但仍遇卡点，之后才有解决办法；时间分成先通知、再处理、后突破几个阶段。"
 }
};
function domainTripletMeaning(a,b,c,d){const rules=domainTripletRules[d];return rules&&rules[a.id+"-"+b.id+"-"+c.id]||null;}
function tripletRead(a,b,c,d,index){
 const x=pairClass(a,d),y=pairClass(b,d),z=pairClass(c,d),domain=domains[d][0];
 const contextual=domainTripletMeaning(a,b,c,d);
 const lead=x==="message"?"消息／沟通":x==="relationship"?"关系互动":x==="resource"?"资金资源":x==="movement"?"行程变化":x==="complication"?"现实阻碍":x==="opportunity"?"机会窗口":a.keyword;
 const middle=y==="message"?"通过沟通或通知":y==="complication"?"遭遇阻碍或疑点":y==="movement"?"发生移动或环境变化":y==="relationship"?"转入人际互动":y==="resource"?"牵涉资金资源":y==="institution"?"进入正式流程":y==="ending"?"出现暂停或结束": "经过"+b.keyword+"这一环节";
 const end=z==="message"?"以消息、答复或文件显现":z==="opportunity"?"形成可推进的机会":z==="complication"?"以延迟、损耗或复杂情况收尾":z==="ending"?"走向阶段结束或中止":z==="relationship"?"落在关系态度与互动上":z==="resource"?"最终体现为资金或资源结果":z==="institution"?"由制度、合同或机构决定":"落到"+c.keyword+"所代表的现实结果";
 const firstEvent=domainCardEvent(a,d),middleEvent=domainCardEvent(b,d),lastEvent=domainCardEvent(c,d);
 const middleClause=y==="complication"?"但中间卡在"+middleEvent:
  y==="message"?"随后通过"+middleEvent+"传递或确认":
  y==="movement"?"接着发生"+middleEvent:
  y==="institution"?"随后进入"+middleEvent:
  y==="resource"?"接下来牵涉"+middleEvent:
  y==="relationship"||y==="person"?"之后由"+middleEvent+"这一人物／互动环节承接":
  y==="ending"?"中途出现"+middleEvent:
  "接着经过"+middleEvent;
 const endingClause=z==="complication"?"最后问题落在"+lastEvent:
  z==="ending"?"最终走向"+lastEvent:
  z==="message"?"最后以"+lastEvent+"显现":
  z==="opportunity"?"由此打开"+lastEvent:
  z==="institution"?"最终由"+lastEvent+"决定":
  z==="resource"?"最后落实到"+lastEvent:
  "最后表现为"+lastEvent;
 const eventChain="事情先从"+firstEvent+"开始，"+middleClause+"，"+endingClause+"。这三张不是三个孤立关键词，而是起点、转折和落点的连续关系。";
 const chain=contextual||eventChain;
 const check={petlost:"将熟悉环境、安静藏身处、邻里目击、社区消息与移动路线逐项核实；同步联系附近兽医、收容机构和动物救援组织。",love:"核对双方是否有持续互动、明确回应和关系定位。",work:"核对招聘方反馈、岗位条件以及正式流程是否推进。",money:"核对资金是否实际到账、成本是否兑现以及现金流能否承受。",exam:"核对复习成果是否转化为答题表现和正式成绩。",car:"核对车况、付款／贷款、合同与交付是否逐项完成。",lost:"将线索按地点、容器、经手人和移动路径逐一排查。",travel:"核对交通、预订、同行安排与临时变更。",home:"核对房屋实况、合同、资金和交接安排。",investment:"核对标的基本面、交易费用、仓位规模、流动性和退出条件；牌面不能替代独立研究或风险管理。",timing:"以消息到达、手续推进或阻碍解除作为时间触发点。",general:"把这条发展线与现实中可观察的人、事、物对应核实。"};
 return{cards:[a.name,b.name,c.name],sequence:index+1,syntax:chain,reading:chain+ (contextual?"": " "+(check[d]||check.general)),classes:[x,y,z],source:contextual?"domain-curated":"compositional",flow:(x==="complication"?"阻碍先行":x==="opportunity"?"机会先行":x==="message"?"消息先行":x==="relationship"?"关系互动先行":x==="resource"?"资源条件先行":"事件起点")+" → "+(y==="complication"?"关键受阻":y==="movement"?"发生变化":y==="message"?"沟通确认":y==="institution"?"进入正式流程":y==="resource"?"资源调动":y==="relationship"?"互动发展":"过程推进")+" → "+(z==="ending"?"阶段收尾":z==="opportunity"?"出现突破":z==="complication"?"风险落地":z==="message"?"消息确认":z==="resource"?"资金／资源落点":"结果显现")};
}
function timing(cs){let fast=cs.filter(c=>c.tempo==="快").length,slow=cs.filter(c=>c.tempo==="慢").length;return fast>=2?"偏快：数日到数周内较容易出现触发消息或动作。":slow>=2?"偏慢：更像数周到数月的推进，遇阻可能继续拉长。":"中等：先出现过程或消息，再逐步落实；牌面不足以精确到某一天。";}
function result(cs,d){let s=score(cs),status=s>=2?"positive":s<=-2?"negative":"neutral";if(cs.some(c=>c.id===33)&&cs.some(c=>[6,8,21,23,36].includes(c.id)))status="neutral";return{domain:domains[d][0],status,judgement:status==="positive"?domains[d][1]:status==="negative"?domains[d][2]:"目前仍有变数，尚不能视为已经确定",focus:domains[d][3],score:s,blockers:cs.filter(c=>[6,7,8,21,23,36].includes(c.id)).map(c=>c.name)};}
function tableau(cs,d,opts){
 if(cs.length!==36)throw Error("大牌阵必须提供36张牌");
 const grid=Array.from({length:4},(_,r)=>cs.slice(r*9,r*9+9));
 const locate=n=>{const i=cs.findIndex(c=>c.name===n);return i<0?null:{i,r:Math.floor(i/9),c:i%9};};
 const who=opts.querent||"女人",p=locate(who),other=locate(who==="女人"?"男人":"女人");
 const at=(r,c)=>r>=0&&r<4&&c>=0&&c<9?cs[r*9+c]:null;
 const coord=x=>x?{row:x.r+1,column:x.c+1,index:x.i+1}:null;
 const around=x=>{if(!x)return null;const out=[];for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){if(!dr&&!dc)continue;const z=at(x.r+dr,x.c+dc);if(z)out.push({direction:(dr<0?"上":dr>0?"下":"")+(dc<0?"左":dc>0?"右":""),card:z.name,id:z.id,core:z.core,position:Math.floor((x.r+dr)*9+(x.c+dc))+1});}return out;};
 const mirror=x=>x?{horizontal:at(x.r,8-x.c)?.name||null,vertical:at(3-x.r,x.c)?.name||null,diagonalOpposite:at(3-x.r,8-x.c)?.name||null}:null;
 const knight=x=>x?[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]].map(([dr,dc])=>({r:x.r+dr,c:x.c+dc})).filter(z=>at(z.r,z.c)).map(z=>({card:at(z.r,z.c).name,id:at(z.r,z.c).id,core:at(z.r,z.c).core,position:z.r*9+z.c+1,row:z.r+1,column:z.c+1})):null;
 const row=x=>x?grid[x.r].map(c=>c.name):null,col=x=>x?grid.map(r=>r[x.c].name):null;
 const houses=cs.map((c,i)=>({house:i+1,houseTheme:cards[i].name,houseMeaning:cards[i].core,occupant:c.name,occupantId:c.id,occupantMeaning:c.core,match:c.id===i+1,reading:c.id===i+1?"本牌归入本宫，宫位主题直接显现。":cards[i].core+"落入"+cards[i].name+"宫，宫位主题通过"+c.name+"的方式表现。"}));
 const houseOfCard=cs.map((c,i)=>({card:c.name,cardId:c.id,fallsInHouse:c.id,houseName:cards[c.id-1].name,houseTheme:cards[c.id-1].core,position:i+1}));
 const nearest=(x,ids)=>x?cs.map((c,i)=>({c,i,dist:Math.abs(Math.floor(i/9)-x.r)+Math.abs(i%9-x.c)})).filter(o=>ids.includes(o.c.id)).sort((a,b)=>a.dist-b.dist).slice(0,6).map(o=>({card:o.c.name,distance:o.dist,position:o.i+1})):null;
 const corners=[cs[0],cs[8],cs[27],cs[35]].map((c,i)=>({corner:["左上","右上","左下","右下"][i],card:c.name,meaning:c.core}));
 const diagonals=[{name:"左上至右下",cards:[0,10,20,30].map(i=>cs[i].name)},{name:"右上至左下",cards:[8,16,24,32].map(i=>cs[i].name)}];
 const lines=grid.map((r,i)=>({row:i+1,cards:r.map(c=>c.name),line:r.map(c=>c.keyword).join(" → ")}));
 const columns=Array.from({length:9},(_,i)=>({column:i+1,cards:grid.map(r=>r[i].name),line:grid.map(r=>r[i].keyword).join(" → ")}));
 const countIds=ids=>cs.filter(c=>ids.includes(c.id)).length;
 const themeCounts={relationship:countIds([7,12,18,24,25,28,29,30,32]),work:countIds([14,15,19,27,35]),money:countIds([15,23,34]),movement:countIds([1,3,17,20,22]),obstacles:countIds([6,7,8,10,21,23,36]),opportunities:countIds([2,9,16,31,33])};
 const houseFocus={love:[7,12,18,24,25,28,29,30],work:[14,15,19,27,35],money:[15,23,31,33,34],exam:[6,16,23,26,27,31,33],car:[3,19,21,23,25,27,33,34],lost:[4,6,20,21,27,33],travel:[1,3,17,20,21,27],timing:[1,3,8,10,17,27,31],investment:[7,15,16,21,23,26,27,31,33,34],home:[4,19,21,23,25,27,33,34],petlost:[3,4,5,18,20,21,27,33],general:[1,4,6,21,27,31,33]};
 const focusIds=houseFocus[d]||houseFocus.general;
 const keyHouses=houses.filter(x=>focusIds.includes(x.house)).map(x=>{const impact=cardImpact(cs[x.house-1],d);return{...x,impact:impact.value,impactNote:impact.note,priority:[24,25,28,29,35,34,26,4,27,33].includes(x.house)?"核心":"辅助"};});
 const keyHousesWeighted=keyHouses.map(x=>({...x,weight:x.priority==="核心"?2:1,weightedImpact:x.impact*(x.priority==="核心"?2:1)}));
 const keyPoints=keyHousesWeighted.reduce((n,x)=>n+x.weightedImpact,0);
 const keySupports=keyHousesWeighted.filter(x=>x.impact>0),keyRisks=keyHousesWeighted.filter(x=>x.impact<0);
 const coreRisks=keyHousesWeighted.filter(x=>x.priority==="核心"&&x.impact<0);
 const coreSupports=keyHousesWeighted.filter(x=>x.priority==="核心"&&x.impact>0);
 const domainStatus=coreRisks.length>=2?"negative":coreRisks.length&&coreSupports.length?"neutral":keyPoints>=3?"positive":keyPoints<=-3?"negative":"neutral";
 const focal=p?{card:who,position:coord(p),around:around(p),mirror:mirror(p),knight:knight(p),row:row(p),column:col(p),nearestLove:nearest(p,[24,25,30]),nearestWork:nearest(p,[14,15,19,35]),nearestObstacles:nearest(p,[6,7,8,21,23,36]),nearestOpportunities:nearest(p,[2,9,16,31,33])}:null;
 const counterpart={card:who==="女人"?"男人":"女人",position:coord(other),distance:p&&other?Math.abs(p.r-other.r)+Math.abs(p.c-other.c):null,around:around(other),mirror:mirror(other),knight:knight(other)};
 const proximity=p&&other?{sameRow:p.r===other.r,sameColumn:p.c===other.c,manhattanDistance:Math.abs(p.r-other.r)+Math.abs(p.c-other.c),between:cs.filter((c,i)=>{const r=Math.floor(i/9),col=i%9;return(r===p.r&&r===other.r&&col>Math.min(p.c,other.c)&&col<Math.max(p.c,other.c))||(col===p.c&&col===other.c&&r>Math.min(p.r,other.r)&&r<Math.max(p.r,other.r));}).map(c=>c.name)}:null;
 const personImpact=p?around(p).map(x=>({...x,...cardImpact(cs[x.position-1],d)})): [];
 const personPositive=personImpact.filter(x=>x.value>0),personNegative=personImpact.filter(x=>x.value<0);
 const personInterpretation=!p?"未找到问卜者人物牌，不能建立人物周围的现实环境判断。":"问卜者人物牌在第"+(p.r+1)+"行第"+(p.c+1)+"列。周围八张中，支持信号为"+(personPositive.map(x=>x.card+"（"+x.note+"）").join("、")||"不明显")+"；压力信号为"+(personNegative.map(x=>x.card+"（"+x.note+"）").join("、")||"不突出")+"。这些相邻牌描述当事人眼前环境，不直接等同最终结果。";
 const counterpartInterpretation=!other?"未找到另一张人物牌，双方互动距离无法判断。":"另一人物牌位于第"+(other.r+1)+"行第"+(other.c+1)+"列"+(p?"，与问卜者相距"+counterpart.distance+"个横纵步数":"")+"。人物牌之间的距离只表示牌面布局上的接近或分离，必须再看两人周围牌及中间牌，不能单独断定感情深浅。";
 const mirrorAnalysis=p?["横向镜像："+(mirror(p).horizontal||"边缘无对应牌"),"纵向镜像："+(mirror(p).vertical||"边缘无对应牌"),"对角镜像："+(mirror(p).diagonalOpposite||"边缘无对应牌")].join("；")+"。镜像用于比较对照主题，不视为人物的真实想法或必然事件。":"没有问卜者人物牌，暂不生成镜像判断。";
 const knightAnalysis=p?(knight(p).length?knight(p).map(x=>x.card+"（第"+x.position+"位）").join("、")+"。骑士跳位表示非直接、旁支或间接影响，需与人物周围八张及领域宫位互证，不可单独当作结果。":"人物牌位于边缘，骑士跳位可读取范围有限。"):"没有人物牌，无法读取骑士跳位。";
 const evidence=[{theme:"关系",count:themeCounts.relationship},{theme:"工作",count:themeCounts.work},{theme:"财务",count:themeCounts.money},{theme:"变化与消息",count:themeCounts.movement},{theme:"阻碍压力",count:themeCounts.obstacles},{theme:"机会",count:themeCounts.opportunities}];
 const verdict=domainStatus==="positive"?domains[d][1]:domainStatus==="negative"?domains[d][2]:"关键宫位有利与受阻信号并存，暂时不能把结果视为定局";
 const focusText=d==="love"?"重点看心、戒指、人物牌与蛇、云、鸟、狗之间的宫位落牌和人物周围组合。":d==="work"?"重点看狐狸、熊、高塔、信、锚宫位，确认岗位、机构、通知和实际稳定性。":d==="money"?"重点看鱼、熊、老鼠、太阳、钥匙宫位，区分进账、损耗、改善与真正兑现。":d==="car"?"重点看船、鱼、戒指、信、高塔、山与老鼠宫位，分别核对车源、预算、合同、手续、延迟和额外成本。":d==="exam"?"重点看书、信、星星、太阳、钥匙、云与老鼠宫位，区分知识准备、信息、发挥和失分风险。":d==="home"?"重点看房子、戒指、鱼、高塔、钥匙、山与老鼠宫位，分别核对房屋、合同、资金、审批和交接。":d==="investment"?"重点看鱼、熊、书、星星、信、老鼠与山宫位，区分本金、研究信息、收益信号、损耗和退出限制。":d==="petlost"?"重点看房子、树、狗、花园、信、船、山宫位，并结合人物牌周围环境寻找熟悉藏身处、目击者与移动线索。":"结合问卜者人物牌周围、领域关键宫位和阻碍宫位判断，不以全盘吉牌数量单独定结果。";
 const houseSummary=keyHouses.map(x=>x.house+"宫"+x.houseTheme+"由"+x.occupant+"落入（"+(x.impact>0?"支持":x.impact<0?"受压":"中性")+"："+x.impactNote+"）").join("；");
 const intent=questionIntent(opts.question||"");
 const relationCardIds=[7,12,18,20,24,25,26,27,28,29,30,32];
 const relationHouseIds=d==="love"?[6,7,12,18,20,24,25,26,27,28,29,30,32]:[6,7,12,20,24,25,26,27,28,29,32];
 const crossPersonEvidence=[{label:"问卜者",point:p},{label:"对方",point:other}].filter(x=>x.point).map(x=>{
  const m=mirror(x.point),k=knight(x.point)||[];
  const mirrorCards=[m?.horizontal,m?.vertical,m?.diagonalOpposite].filter(Boolean);
  const relevantMirror=mirrorCards.filter(name=>relationCardIds.includes(cards.find(c=>c.name===name)?.id));
  const relevantKnight=k.filter(x=>relationCardIds.includes(x.id));
  return {person:x.label,mirror:{cards:mirrorCards,relevant:relevantMirror},knight:{cards:k.map(z=>z.card),relevant:relevantKnight.map(z=>z.card)},around:(around(x.point)||[]).map(z=>z.card)};
 });
 const relationHouses=houses.filter(h=>relationHouseIds.includes(h.house)).map(h=>({house:h.house,theme:h.houseTheme,occupant:h.occupant,occupantId:h.occupantId,impact:cardImpact(cs[h.house-1],d).value}));
 const directRelationSignals=relationHouses.filter(h=>relationCardIds.includes(h.occupantId));
 const mirroredRelationSignals=crossPersonEvidence.flatMap(x=>x.mirror.relevant.map(card=>({person:x.person,card})));
 const knightRelationSignals=crossPersonEvidence.flatMap(x=>x.knight.relevant.map(card=>({person:x.person,card})));
 const crossEvidence={
  personAxes:crossPersonEvidence,
  relevantHouses:relationHouses,
  directSignals:directRelationSignals,
  mirrorSignals:mirroredRelationSignals,
  knightSignals:knightRelationSignals,
  corroborationCount:[directRelationSignals.length>0,mirroredRelationSignals.length>0,knightRelationSignals.length>0].filter(Boolean).length,
  note:"人物周围、镜像、骑士跳位与关系宫位属于不同证据通道；单一通道只提示主题，至少两个独立通道呼应才提高判断权重，仍不能代替现实事实。"
 };
 const crossEvidenceNarrative="交叉核验：关系宫位中出现"+(directRelationSignals.map(x=>x.house+"宫"+x.theme+"落"+x.occupant).join("、")||"没有集中关系信号")+"；人物镜像呼应"+(mirroredRelationSignals.map(x=>x.person+"侧"+x.card).join("、")||"不明显")+"；骑士跳位呼应"+(knightRelationSignals.map(x=>x.person+"侧"+x.card).join("、")||"不明显")+"。这些证据分别来自宫位、镜像和间接影响，不能把同一张牌重复计数。";
 const signal={active:[1,2,9,12,17,27,31,33],passive:[6,7,8,21,23,36],feelings:[9,18,24,25,30,31,32],relationship:[7,12,18,24,25,28,29,30]};
 const targetCards=other?around(other)||[]:[];
 const counterpartProfile=(()=>{
  if(!other)return {signals:[],temperament:"未找到对方人物牌，无法建立对象画像。",meeting:""};
  const nearby=targetCards, has=ids=>nearby.filter(x=>ids.includes(x.id)).map(x=>x.card);
  const social=has([9,12,18,20,27,16]), steady=has([4,5,15,19,25,30,35]);
  const mobile=has([1,3,17,22]), guarded=has([6,7,14,21,23,36]), warmth=has([9,18,24,25,30,31,32]);
  const traits=[];
  if(steady.length)traits.push("相处方式偏稳重或现实，重视稳定、责任或明确安排（"+steady.join("、")+"）");
  if(mobile.length)traits.push("生活节奏或处境带有变化、移动、选择的特点（"+mobile.join("、")+"）");
  if(guarded.length)traits.push("目前可能较谨慎、有顾虑，或不容易一次把情况说清（"+guarded.join("、")+"）");
  if(warmth.length)traits.push("关系互动或情绪表达的线索较明显（"+warmth.join("、")+"）");
  const temperament=traits.length?traits.join("；"):"周围牌没有形成鲜明性格特征，不宜凭空补充外貌或职业。";
  const meeting=social.length?"可能通过"+(social.includes("花园")?"社交活动或公共场合":social.includes("狗")?"熟人、朋友或可信任的人":social.includes("星星")?"网络、社群或线上渠道":social.includes("信")?"消息、通知或文字沟通":"交谈、联系或社交渠道")+"产生接触，相关线索为"+social.join("、")+"。":"对方周围没有足够集中的社交／消息牌，暂不能锁定相识渠道。";
  return {signals:nearby.map(x=>x.card),temperament,meeting};
 })();
 const targetActive=targetCards.filter(x=>signal.active.includes(x.id));
 const targetPassive=targetCards.filter(x=>signal.passive.includes(x.id));
 const targetWarm=targetCards.filter(x=>signal.feelings.includes(x.id));
 const otherAxis=crossEvidence.personAxes.find(x=>x.person==="对方");
 const actionMirrorCards=(otherAxis?.mirror.cards||[]).filter(name=>signal.active.includes(cards.find(c=>c.name===name)?.id));
 const actionKnightCards=(otherAxis?.knight.cards||[]).filter(name=>signal.active.includes(cards.find(c=>c.name===name)?.id));
 const actionHouseCards=houses.filter(h=>[1,3,12,27,33].includes(h.house)&&signal.active.includes(h.occupantId));
 const actionBlockHouseCards=houses.filter(h=>[6,8,21,23,36].includes(h.house)&&signal.passive.includes(h.occupantId));
 const actionEvidenceChannels=[targetActive.length>0,actionMirrorCards.length>0,actionKnightCards.length>0,actionHouseCards.length>0].filter(Boolean).length;
 const actionBlockChannels=[targetPassive.length>0,actionBlockHouseCards.length>0].filter(Boolean).length;
 const targetSignalScore=targetCards.reduce((n,x)=>n+(signal.active.includes(x.id)?(x.direction==="左"||x.direction==="右"?2:1):signal.passive.includes(x.id)?-1:0),0);
 const targetAnalysis={
  action:{positive:targetActive.length,negative:targetPassive.length,score:targetSignalScore,evidenceChannels:actionEvidenceChannels,blockChannels:actionBlockChannels,mirrorSignals:actionMirrorCards,knightSignals:actionKnightCards,houseSignals:actionHouseCards.map(x=>({house:x.house,card:x.occupant})),signals:targetCards.map(x=>x.card),text:!other?"未找到另一人物牌，无法把行动信号归属于具体对象。":actionEvidenceChannels>=2&&actionBlockChannels===0?"对方周围、镜像／骑士或消息行动宫位至少有两条独立线索互相呼应，存在主动联系或推进的条件；仍须以实际联系、邀约或明确答复为准。":actionBlockChannels>0?"对方行动线索同时受到停滞牌或阻碍宫位牵制，短期更像观望、拖延或行动受限，不能把有想法当成会行动。":"对方行动线索尚未形成多通道呼应，暂时不能断定会主动行动。"},
  feelings:{positive:targetWarm.length,signals:targetCards.map(x=>x.card),text:!other?"未找到另一人物牌，无法单独分析对方的情绪环境。":targetWarm.length>=2?"对方周围出现多张关系与情感牌，说明关系议题或情绪牵连较突出；是否愿意建立关系，还要看行动与承诺信号。":targetWarm.length===1?"对方周围有一张情感线索，但证据不足以单独断定真实感情深浅。":"对方周围情感牌不集中，不能仅凭此判断其内心。"}
 };
 let intentConclusion="";
 if(intent==="action")intentConclusion=targetAnalysis.action.text;
 else if(intent==="feelings")intentConclusion=targetAnalysis.feelings.text;
 else if(intent==="timing"){
  const tempos=keyHouses.map(x=>cs[x.house-1]).filter(Boolean);
  const fast=tempos.filter(c=>c.tempo==="快").length,slow=tempos.filter(c=>c.tempo==="慢").length;
  intentConclusion=fast>slow?"关键领域宫位的快节奏牌较多，事件可能先由消息、邀约或手续触发；观察近期动静，但不能据此精确到某一天。":slow>fast?"关键领域宫位的慢节奏牌较多，推进更偏渐进，可能需要等待现实条件成熟或障碍解除。":"时间信号不集中，暂不宜给出具体日期；以关键消息、手续推进或阻碍松动作为观察节点。";
 }else if(intent==="suitability")intentConclusion=keyRisks.length>keySupports.length?"目前不宜只看机会面，关键宫位的风险信号多于支持信号；先核查"+keyRisks.slice(0,3).map(x=>x.impactNote).join("、")+"。":keySupports.length>keyRisks.length?"条件面相对有利，但仍要把"+keySupports.slice(0,3).map(x=>x.impactNote).join("、")+"落实到现实核验。":"支持与风险接近，适合先补齐信息、核算成本，再决定是否推进。";
 else if(intent==="location")intentConclusion=d==="petlost"?"大牌阵只能提供搜索方向，不能定位宠物的精确位置。优先核查最后出现地点周边、熟悉藏身环境及邻里目击线索，并联系兽医和收容机构。":"位置线索应以相关环境牌及其邻近牌为主，按可核实的地点逐一排查，不把象征当作精确地址。";
 else if(intent==="success")intentConclusion=domainStatus==="positive"?"领域关键宫位整体支持目标推进，但仍要核对最后落实条件。":domainStatus==="negative"?"关键宫位阻碍偏多，当前成功条件不足，需先处理核心风险。":"成功信号与阻碍并存，暂时不能直接断成成功或失败。";
 else if(intent==="thirdparty"){
  const thirdpartyHouses=relationHouses.filter(h=>[7,12,20,26,27,32].includes(h.house)&&[6,7,12,20,26,27,32].includes(h.occupantId));
  const thirdpartyMirror=mirroredRelationSignals.filter(x=>[7,12,20,26,27,32].includes(cards.find(c=>c.name===x.card)?.id));
  const thirdpartyKnight=knightRelationSignals.filter(x=>[7,12,20,26,27,32].includes(cards.find(c=>c.name===x.card)?.id));
  const channels=[thirdpartyHouses.length>0,thirdpartyMirror.length>0,thirdpartyKnight.length>0].filter(Boolean).length;
  intentConclusion=channels>=2?"第三方相关主题在关系宫位与人物镜像／骑士线索中有交叉呼应，值得核对关系边界、沟通时间线和实际互动；但牌面不能证明出轨，也不能仅凭象征认定第三者。":"第三方相关线索没有形成至少两条独立证据通道，蛇、鸟、花园或书等牌也可能代表竞争、社交、传闻或隐私；目前不能据此认定存在第三者。";
 }
 else if(intent==="reconciliation"){
  const reconHouses=relationHouses.filter(h=>[12,18,24,25,27,30,31,33].includes(h.house));
  const reconLinks=reconHouses.filter(h=>[1,12,18,24,25,27,30,31,33].includes(h.occupantId));
  const reconBlockers=houses.filter(h=>[6,7,8,21,23,36].includes(h.occupantId));
  const reconMirror=mirroredRelationSignals.filter(x=>[12,18,24,25,27,30,31,33].includes(cards.find(c=>c.name===x.card)?.id));
  const reconKnight=knightRelationSignals.filter(x=>[12,18,24,25,27,30,31,33].includes(cards.find(c=>c.name===x.card)?.id));
  const linkChannels=[reconLinks.length>0,reconMirror.length>0,reconKnight.length>0].filter(Boolean).length;
  intentConclusion=reconBlockers.length>=2?"仍有情感或联系线索，但分开根源／现实阻碍在关键宫位反复出现；短期复合条件偏弱，先看阻碍是否真正改变。":linkChannels>=2?"连接、沟通或关系承诺线索在宫位与镜像／骑士中有交叉呼应，存在重新联系的空间；但复合仍需双方持续沟通、明确态度和实际行动。":"可能仍有牵挂，但尚未形成多通道的联系与修复证据；不能把怀念或单张感情牌当成复合承诺。";
 }
 else if(intent==="comparison")intentConclusion="比较问题不能只数吉牌；应把对应领域的核心条件、代价、风险和结果落点逐一对照。";
 else intentConclusion="大牌阵的结论以领域关键宫位、人物周围和全盘组合互证，不以单张吉凶或牌数统计单独定论。";
 const edgePairs=[];
 for(let r=0;r<4;r++)for(let c=0;c<9;c++){if(c<8)edgePairs.push({a:grid[r][c],b:grid[r][c+1],axis:"横向",positions:[r*9+c+1,r*9+c+2]});if(r<3)edgePairs.push({a:grid[r][c],b:grid[r+1][c],axis:"纵向",positions:[r*9+c+1,(r+1)*9+c+1]});}
 const priorityCardIds=new Set(focusIds.concat([28,29,6,7,8,21,23,36]));
 const pairReadings=edgePairs.map(e=>({...pairRead(e.a,e.b,d),axis:e.axis,positions:e.positions,priority:(priorityCardIds.has(e.a.id)||priorityCardIds.has(e.b.id)||[p?.i,other?.i].some(i=>i!==undefined&&e.positions.some(n=>Math.abs(n-1-i)<=5)))?2:0})).sort((x,y)=>y.priority-x.priority).slice(0,24);
 const edgeTriplets=[];
 for(let r=0;r<4;r++)for(let c=0;c<7;c++)edgeTriplets.push({a:grid[r][c],b:grid[r][c+1],c:grid[r][c+2],axis:"横向",positions:[r*9+c+1,r*9+c+2,r*9+c+3]});
 for(let r=0;r<2;r++)for(let c=0;c<9;c++)edgeTriplets.push({a:grid[r][c],b:grid[r+1][c],c:grid[r+2][c],axis:"纵向",positions:[r*9+c+1,(r+1)*9+c+1,(r+2)*9+c+1]});
 const tripletReadings=edgeTriplets.map((e,i)=>({...tripletRead(e.a,e.b,e.c,d,i),axis:e.axis,positions:e.positions,priority:[e.a,e.b,e.c].filter(c=>priorityCardIds.has(c.id)).length+([p?.i,other?.i].filter(i=>i!==undefined).some(i=>e.positions.some(n=>Math.abs(n-1-i)<=4))?2:0)})).sort((x,y)=>y.priority-x.priority).slice(0,16);
 const rowDevelopment=lines.map(x=>({row:x.row,cards:x.cards,summary:"第"+x.row+"行牌面主题："+x.line+"。这一行只表示同一横排的组合关系，不单独等同过去、现在或未来。"}));
 const pathThrough=(point,dr,dc)=>{
  if(!point)return null;
  let r=point.r,c=point.c;
  while(r-dr>=0&&r-dr<4&&c-dc>=0&&c-dc<9){r-=dr;c-=dc;}
  const path=[];
  while(r>=0&&r<4&&c>=0&&c<9){const card=at(r,c);path.push({position:r*9+c+1,row:r+1,column:c+1,card:card.name,id:card.id,keyword:card.keyword});r+=dr;c+=dc;}
  return path;
 };
 const readPath=path=>{
  if(!path||!path.length)return null;
  const pairs=[];
  for(let i=0;i<path.length-1;i++){
   const a=cs[path[i].position-1],b=cs[path[i+1].position-1];
   pairs.push({positions:[path[i].position,path[i+1].position],reading:pairRead(a,b,d).meaning});
  }
  return {cards:path.map(x=>x.card),positions:path.map(x=>x.position),sequence:path.map(x=>x.keyword).join(" → "),pairs};
 };
 const focalStructure=p?{
  row:readPath(pathThrough(p,0,1)),column:readPath(pathThrough(p,1,0)),
  diagonalDown:readPath(pathThrough(p,1,1)),diagonalUp:readPath(pathThrough(p,1,-1))
 }:null;
 const counterpartStructure=other?{
  row:readPath(pathThrough(other,0,1)),column:readPath(pathThrough(other,1,0)),
  diagonalDown:readPath(pathThrough(other,1,1)),diagonalUp:readPath(pathThrough(other,1,-1))
 }:null;
 const betweenPersonsStructure=p&&other&&(p.r===other.r||p.c===other.c)?{
  axis:p.r===other.r?"同一横排":"同一纵列",
  cards:(p.r===other.r?grid[p.r].slice(Math.min(p.c,other.c),Math.max(p.c,other.c)+1):grid.slice(Math.min(p.r,other.r),Math.max(p.r,other.r)+1).map(r=>r[p.c])).map(c=>c.name),
  positions:cs.map((c,i)=>({c,i})).filter(x=>p.r===other.r?Math.floor(x.i/9)===p.r&&x.i%9>=Math.min(p.c,other.c)&&x.i%9<=Math.max(p.c,other.c):x.i%9===p.c&&Math.floor(x.i/9)>=Math.min(p.r,other.r)&&Math.floor(x.i/9)<=Math.max(p.r,other.r)).map(x=>x.i+1)
 }:null;
 const cornerFrame={corners,topEdge:cs.slice(0,9).map(c=>c.name),bottomEdge:cs.slice(27,36).map(c=>c.name),leftEdge:grid.map(r=>r[0].name),rightEdge:grid.map(r=>r[8].name),note:"四角与四边用于判断全盘外部框架和边界条件；不能把四角牌机械解释成四个时间阶段。"};
 const structuralNarrative="全盘结构链："+(focalStructure?"问卜者所在横排为「"+focalStructure.row.cards.join("—")+"」，纵列为「"+focalStructure.column.cards.join("—")+"」；两条对角线分别为「"+focalStructure.diagonalDown.cards.join("—")+"」与「"+focalStructure.diagonalUp.cards.join("—")+"」。":"未找到问卜者人物牌，无法建立以本人为轴的行列与对角结构。")+(counterpartStructure?" 对方所在横排为「"+counterpartStructure.row.cards.join("—")+"」，纵列为「"+counterpartStructure.column.cards.join("—")+"」；其对角线为「"+counterpartStructure.diagonalDown.cards.join("—")+"」及「"+counterpartStructure.diagonalUp.cards.join("—")+"」。":"")+(betweenPersonsStructure?" 两个人物牌落在"+betweenPersonsStructure.axis+"，牌序为「"+betweenPersonsStructure.cards.join("—")+"」，可观察双方之间的互动环节与阻隔。":" 两个人物牌不在同一横排或纵列，不能虚构一条直线作为双方互动过程。")+" 四角框架为「"+corners.map(x=>x.card).join("—")+"」，只作全盘背景与边界提示。行列与对角牌序按实际位置读取，不把同一张牌在不同结构中重复计为多份独立证据。";
 const storyHouses=keyHousesWeighted.filter(x=>x.priority==="核心").slice(0,6);
 const houseStory=storyHouses.map(x=>x.house+"宫"+x.houseTheme+"落"+x.occupant+"（"+x.impactNote+"）").join("；");
 const houseStageMaps={
  love:[["缘分与接触", [20,18,16,3]],["沟通与互动",[1,12,27,9]],["情感与关系定位",[24,25,30,32]],["现实阻碍与走向",[6,7,21,23,31,33]]],
  work:[["岗位与组织条件",[14,19,15,18]],["求职沟通与反馈",[1,12,27,20]],["合同、手续与资源",[25,26,33,34]],["稳定性与最终落实",[21,23,31,35]]],
  money:[["收入来源与资源",[15,34,14,20]],["账目、通知与回款",[1,27,19,33]],["支出与资金损耗",[6,21,23,36]],["实际收益与现金结果",[31,2,9,35]]],
  exam:[["基础与学习准备",[5,26,16,18]],["复习过程与信息",[12,27,1,14]],["薄弱点与临场压力",[6,11,21,23]],["发挥、突破与成绩",[33,31,9,35]]],
  car:[["车源与车辆条件",[3,14,20,5]],["预算和资金安排",[15,34,23,2]],["报价、沟通与交易",[1,12,27,25]],["贷款手续、交付与结果",[19,21,33,31]]],
  home:[["房源与居住条件",[4,3,17,5]],["资金与家庭安排",[15,34,23,18]],["沟通、合同与产权",[1,27,25,19]],["审批、交接与入住结果",[21,33,31,35]]],
  investment:[["标的与研究依据",[16,26,14,19]],["本金、仓位与现金流",[15,34,27,1]],["风险、回撤与退出限制",[7,6,21,23]],["收益兑现与交易结果",[31,33,25,35]]],
  timing:[["启动信号",[1,2,3,17]],["消息与外部触发",[12,20,27,16]],["延迟或中断因素",[6,8,10,21,23]],["明朗与结果确认",[31,33,35,36]]],
  travel:[["出行意图与路线",[3,22,16,20]],["交通、预订与通知",[1,12,27,19]],["延误与变更因素",[6,10,21,23]],["成行与结果",[17,31,33,35]]],
  lost:[["原处与熟悉环境",[4,5,18,20]],["接触者与消息线索",[12,19,27,1]],["遮挡、转移与寻找阻碍",[6,7,21,23]],["突破与寻回趋势",[3,17,31,33]]],
  petlost:[["熟悉环境与宠物状态",[4,5,18,20]],["目击者、接触者与消息",[12,19,27,1]],["躲藏、受惊与移动阻碍",[6,7,21,23]],["搜索突破与寻回线索",[3,17,31,33]]],
  general:[["事情起点与背景",[4,5,18,20]],["沟通与推进",[1,12,27,9]],["现实阻碍与代价",[6,21,23,36]],["突破与阶段结果",[31,33,35,17]]]
 };
 const houseStageMap=houseStageMaps[d]||houseStageMaps.general;
 const eventChain=houseStageMap.map(([stage,ids])=>{
  const selected=ids.map(id=>{const h=houses[id-1],c=cs[id-1],impact=cardImpact(c,d);return {house:h.house,houseName:h.houseTheme,occupant:h.occupant,impact:impact.value,impactNote:impact.note};});
  return {stage,houses:selected,reading:stage+"："+selected.map(x=>x.houseName+"宫落"+x.occupant+"，"+x.impactNote).join("；")};
 });

 const tableauOutcomeHouses={
  love:[25,24,31],work:[35,27,31],money:[34,31,33],exam:[31,26,33],
  car:[33,25,31],home:[25,4,33],investment:[31,34,33],travel:[17,31,3],
  timing:[31,27,17],lost:[33,27,4],petlost:[33,27,4],general:[31,33,27]
 };
 const tableauHardBlockerHouses={
  love:[6,7,21,23,36],work:[19,21,23,27],money:[21,23,34],exam:[6,21,23,26],
  car:[19,21,23,25],home:[19,21,23,25],investment:[7,21,23,26,34],
  travel:[6,10,21,23],timing:[6,8,21,23],lost:[6,8,10,21,23],petlost:[6,7,8,10,21,23],general:[6,8,21,23,36]
 };
 const outcomeHouseIds=tableauOutcomeHouses[d]||tableauOutcomeHouses.general;
 const primaryOutcomeHouse=outcomeHouseIds[0];
 const outcomeEvidence=outcomeHouseIds.map(house=>{
  const occupant=cs[house-1],impact=cardImpact(occupant,d);
  return {house,houseName:cards[house-1].name,card:occupant.name,cardId:occupant.id,value:impact.value,note:impact.note};
 });
 const primaryOutcome=outcomeEvidence[0];
 const hardBlockerIds=(tableauHardBlockerHouses[d]||tableauHardBlockerHouses.general).filter(h=>!outcomeHouseIds.includes(h));
 const criticalBlockers=hardBlockerIds.map(house=>{
  const occupant=cs[house-1],impact=cardImpact(occupant,d);
  return {house,houseName:cards[house-1].name,card:occupant.name,value:impact.value,note:impact.note};
 }).filter(x=>x.value<0);
 const criticalSupports=hardBlockerIds.map(house=>{
  const occupant=cs[house-1],impact=cardImpact(occupant,d);
  return {house,houseName:cards[house-1].name,card:occupant.name,value:impact.value,note:impact.note};
 }).filter(x=>x.value>0);
 const stageEvidence=eventChain.map(stage=>{
  const seen=new Set();
  const unique=stage.houses.filter(h=>!seen.has(h.house)&&(seen.add(h.house),true));
  return {stage:stage.stage,positions:unique.map(h=>h.house),support:unique.filter(h=>h.impact>0).map(h=>h.house),risk:unique.filter(h=>h.impact<0).map(h=>h.house),neutral:unique.filter(h=>h.impact===0).map(h=>h.house)};
 });
 const physicalEvidenceLedger=cs.map((card,index)=>{
  const house=index+1,impact=cardImpact(card,d);
  const roles=[];
  if(outcomeHouseIds.includes(house))roles.push("结果核验");
  if(hardBlockerIds.includes(house))roles.push("关键过程核验");
  if(stageEvidence.some(x=>x.positions.includes(house)))roles.push("事件阶段");
  if(p&&around(p).some(x=>x.position===house))roles.push("问卜者周围");
  if(other&&around(other).some(x=>x.position===house))roles.push("对方周围");
  return {position:house,card:card.name,cardId:card.id,impact:impact.value,roles:[...new Set(roles)]};
 });
 const stageRiskHouses=[...new Set(stageEvidence.flatMap(x=>x.risk))];
 const stageSupportHouses=[...new Set(stageEvidence.flatMap(x=>x.support))];
 const outcomeSupportEvidence=outcomeEvidence.filter(x=>x.value>0);
 const outcomeRiskEvidence=outcomeEvidence.filter(x=>x.value<0);
 const outcomeNeutralEvidence=outcomeEvidence.filter(x=>x.value===0);
 const stageRiskEvidence=stageRiskHouses.filter(h=>!outcomeHouseIds.includes(h)).map(h=>{
  const occupant=cs[h-1],impact=cardImpact(occupant,d);
  return {house:h,houseName:cards[h-1].name,card:occupant.name,value:impact.value,note:impact.note};
 });
 const stageSupportEvidence=stageSupportHouses.filter(h=>!outcomeHouseIds.includes(h)).map(h=>{
  const occupant=cs[h-1],impact=cardImpact(occupant,d);
  return {house:h,houseName:cards[h-1].name,card:occupant.name,value:impact.value,note:impact.note};
 });
 const duplicateEvidenceAudit={
  physicalCards:36,uniquePhysicalCards:new Set(physicalEvidenceLedger.map(x=>x.cardId)).size,
  stageHouseReferences:stageEvidence.reduce((n,x)=>n+x.positions.length,0),
  uniqueStageHouses:new Set(stageEvidence.flatMap(x=>x.positions)).size,
  repeatedStageReferences:stageEvidence.reduce((n,x)=>n+x.positions.length,0)-new Set(stageEvidence.flatMap(x=>x.positions)).size,
  rule:"每张实体牌只按所在宫位计一次；人物周围、镜像、骑士跳位和相邻组合只作解释性互证，不叠加成额外分数。"
 };
 const outcomeValue=primaryOutcome.value;
 let tableauVerdictLevel="not_applicable",tableauStatus="neutral",tableauVerdictText="本次提问并非直接的成败判断，不把结果宫位机械套用为成功或失败结论。";
 if(intent==="success"){
  tableauVerdictLevel="uncertain";tableauStatus="neutral";tableauVerdictText="结果宫位信号不够明确，暂时不能断定事情已经落实。";
  if(outcomeValue<0){
   tableauVerdictLevel="blocked";tableauStatus="negative";
   tableauVerdictText="结果宫位「"+primaryOutcome.houseName+"宫」落"+primaryOutcome.card+"，最终落点偏受阻；即使过程有机会，也不能据此判成办成。";
  }else if(outcomeValue>0){
   const secondaryOutcomeRisks=outcomeRiskEvidence.filter(x=>x.house!==primaryOutcomeHouse);
   const processRiskCount=stageRiskEvidence.length;
   const riskReasons=[...criticalBlockers.slice(0,2).map(x=>x.houseName+"宫"+x.card),...secondaryOutcomeRisks.slice(0,2).map(x=>x.houseName+"宫"+x.card),...stageRiskEvidence.slice(0,2).map(x=>x.houseName+"宫"+x.card)];
   if(criticalBlockers.length||secondaryOutcomeRisks.length||processRiskCount>=2){
    tableauVerdictLevel="conditional";tableauStatus="neutral";
    tableauVerdictText="结果宫位「"+primaryOutcome.houseName+"宫」落"+primaryOutcome.card+"偏有利，但这不等于事情已经办成。"+(riskReasons.length?"仍需核对"+[...new Set(riskReasons)].join("、")+"等环节":"事件过程尚有未确认条件")+"；当前属于有机会、带条件推进，不能说稳成。";
   }else if(outcomeSupportEvidence.length>=2&&stageRiskEvidence.length===0){
    tableauVerdictLevel="supported";tableauStatus="positive";
    tableauVerdictText="结果宫位「"+primaryOutcome.houseName+"宫」落"+primaryOutcome.card+"偏有利，另外的结果核验宫位也形成支持，关键过程未见明显阻断，整体倾向可以推进；仍以正式通知、合同、到账、成绩或交付作为现实确认。";
   }else{
    tableauVerdictLevel="uncertain";tableauStatus="neutral";
    tableauVerdictText="结果宫位「"+primaryOutcome.houseName+"宫」落"+primaryOutcome.card+"有利，但其他结果核验与过程牌未形成足够一致的支持，现阶段只能说有机会，不能直接定为成功。";
   }
  }else if(outcomeRiskEvidence.length>=2){
   tableauVerdictLevel="blocked";tableauStatus="negative";
   tableauVerdictText="三个结果核验宫位中有"+outcomeRiskEvidence.length+"处出现明显风险，最终落地条件偏弱；目前更倾向受阻，不宜按成功判断。";
  }else if(outcomeSupportEvidence.length>=2&&criticalBlockers.length===0&&stageRiskEvidence.length===0){
   tableauVerdictLevel="conditional";tableauStatus="neutral";
   tableauVerdictText="主要结果宫位暂时不明确，但其他结果核验位置出现支持，且未见明显关键阻碍；属于有机会但结果尚未定，不宜直接判成成功。";
  }
 }
 const tableauOutcomeAssessment={
  domain:d,isApplicable:intent==="success",intent,resultHouse:primaryOutcomeHouse,resultHouseName:primaryOutcome.houseName,
  outcomeCard:primaryOutcome.card,outcomeCardId:primaryOutcome.cardId,outcomeValue,
  outcomeEvidence,outcomeSupportEvidence,outcomeRiskEvidence,outcomeNeutralEvidence,
  criticalBlockers,criticalSupports,stageEvidence,stageRiskEvidence,stageSupportEvidence,
  stageSupportHouses,stageRiskHouses,physicalEvidenceLedger,duplicateEvidenceAudit,
  independentEvidence:{personAroundPositions:[...new Set([...(p?around(p):[]),...(other?around(other):[])].map(x=>x.position))],mirrorAndKnightAreCorroborationOnly:true,crossEvidenceChannels:crossEvidence.corroborationCount},
  verdictLevel:tableauVerdictLevel,status:tableauStatus,verdictText:tableauVerdictText,
  confidenceNote:intent==="success"?"成败判断优先看主结果宫位，再用其他结果宫位、关键流程宫位和事件阶段核验；任何镜像、骑士跳位或人物周围均不重复加权。":"本次问题不是直接成败提问，因此结果宫位仅作结构数据，不将其当作最终成败结论。"
 };
 if(intent==="success")intentConclusion=tableauVerdictText;
 const tableauVerdict=intent==="success"?tableauVerdictText:verdict;
 const eventChainNarrative="事件链推演："+eventChain.map(x=>x.reading).join("。")+"。这是一条按领域事项排列的条件链，不把宫位顺序冒充实际时间；前一环的条件若未落实，后一环即使出现利好也可能停留在机会阶段。";
 const tableauScenario=structuralNarrative+" "+eventChainNarrative+" 情景化推演："+(d==="love"?"桃花发展要分成机会出现、相识渠道、真实互动和关系落实四步。花园／鸟／狗等宫位线索可提示社交、熟人或沟通场景，心／戒指宫位则核对情感与承诺是否出现；人物周围只描述眼前环境，镜像与骑士跳位用来检查是否有间接呼应。问卜者周围："+(focal?.around?.map(x=>x.card).join("、")||"线索不足")+"；对方周围："+(counterpart?.around?.map(x=>x.card).join("、")||"未找到人物牌")+"。对象线索："+counterpartProfile.temperament+"；相识渠道："+counterpartProfile.meeting+" 只有机会、互动与关系落点相互支持，才适合判断有发展成恋爱的可能；认识桃花不等于确定恋爱。":d==="work"?"工作机会需要经过岗位要求、招聘／上级态度、正式沟通和合同条件，不能把有人推荐或口头认可直接当成录用。":d==="money"?"财务结果要分清收入来源、回款时间、日常支出和持续损耗；账面有进项不代表最后有可支配结余。":d==="car"?"购车过程要把车源、车况、预算、贷款、合同和交付逐项核对；任何一个核心环节受阻，都可能让提车时间或总成本发生变化。":d==="home"?"房产与居住安排要把房屋本身、资金、合同、审批和交接连起来看；看中房源不等于交易完成。":d==="exam"?"考试结果要看知识准备、资料信息、临场状态和正式成绩是否连贯；准备努力与最终发挥需要分开判断。":d==="investment"?"投资判断必须把收益线索与风险、资金流动性、信息可靠性及退出条件同时放在一张图里，不能用单一吉牌代替风险评估。":d==="timing"?"时间上先观察触发消息或手续，再看阻碍是否松动；慢牌与流程宫位集中时，进展通常要等现实条件成熟。":"全盘事件要由人物周围、领域关键宫位、相邻组合和最终落点共同拼接。")+"关键事件链由"+(houseStory||"领域宫位与人物周围牌共同构成")+"串联；"+crossEvidenceNarrative+" "+(intent==="action"?targetAnalysis.action.text:intent==="feelings"?targetAnalysis.feelings.text:intentConclusion)+"。";
 const summary="这组大牌阵的"+domains[d][0]+"判断为："+tableauVerdict+"。"+focusText+" 关键宫位核心加权后："+keyPoints+"分；其中核心风险"+(coreRisks.map(x=>x.house+"宫"+x.houseTheme+"落"+x.occupant).join("、")||"不集中")+"，核心支持"+(coreSupports.map(x=>x.house+"宫"+x.houseTheme+"落"+x.occupant).join("、")||"不集中")+"。辅助宫位不能抵消核心宫位的明确阻碍。"+personInterpretation+" "+counterpartInterpretation+" "+intentConclusion+" "+crossEvidenceNarrative+" "+tableauScenario;
 const houseLens={
  love:{6:"日常相处与关系细节",7:"复杂因素、嫉妒或边界问题",12:"牵挂、思绪与反复沟通",18:"朋友支持与熟人关系",20:"社交场合和公开互动",24:"真实好感与情绪表达",25:"关系定位和承诺",26:"尚未公开的信息",27:"消息、聊天与明确答复",28:"男性对象或对方行动",29:"女性当事人或女性影响",30:"成熟度、节奏与长期相处",32:"情绪起伏与被关注程度"},
  work:{14:"工作策略、岗位职责与职场沟通",15:"资源、管理权与薪酬",19:"公司、机构与组织流程",27:"面试通知、工作消息与文件",35:"稳定岗位、长期职责与持续性",6:"工作疑虑与信息不清",21:"审批、制度或流程阻碍",23:"消耗、成本与职场压力"},
  money:{15:"可调动资源与主要资金",23:"隐性支出、损耗与资金流失",27:"账单、回款通知和付款凭证",31:"进账、收益兑现与资金明朗",33:"解决财务问题的关键渠道",34:"现金流与实际收支",21:"资金受限或周转卡点"},
  exam:{6:"知识盲点与理解混乱",16:"学习方向、目标与灵感",23:"精力消耗和复习效率下降",26:"资料、知识储备与尚未掌握内容",27:"考试通知、报名与成绩消息",31:"发挥、成绩明朗与阶段成果",33:"解题突破和关键知识点"},
  car:{3:"车辆移动、异地车源与运输",19:"车商、车管或金融机构",21:"审批、手续或交付阻碍",23:"维修、隐性费用与车况损耗",25:"购车合同与交易约定",27:"报价、订单、贷款文件与通知",33:"手续突破、过户或问题解决",34:"预算、付款与现金流"},
  home:{4:"房屋本身、家庭与居住环境",19:"开发商、中介、物业或机构",21:"贷款审批、产权或手续阻碍",23:"维修费用、房屋损耗与额外支出",25:"租售合同和长期居住约定",27:"房源消息、合同文件与通知",33:"关键条款、审批突破与交接",34:"首付、贷款和资金安排"},
  investment:{15:"投资本金、资源与仓位",16:"研究判断与信息分析",21:"流动性限制和退出障碍",23:"回撤、费用与持续损耗",26:"未充分披露的信息",27:"公告、交易通知与正式信息",31:"收益兑现与价格明朗",33:"关键判断、交易条件与退出通道",34:"现金流和可动用资金"},
  timing:{1:"快速启动与突然出现的机会",3:"移动、进程变化与外部推动",8:"终止、阶段结束或无法继续",10:"突发转折与时间节点",17:"调整、变化与重新安排",27:"消息通知和事件触发",31:"明朗信号与结果确认"},
  general:{27:"消息和可核实的信息",33:"关键突破与解决办法",21:"现实阻碍或制度限制"}
 };
 const houseNeighborhood=houses.map((h,i)=>{
  const r=Math.floor(i/9),c=i%9,neighbors=[];
  for(const [dr,dc,direction] of [[-1,0,"上方"],[0,1,"右侧"],[1,0,"下方"],[0,-1,"左侧"]]){
   const nr=r+dr,nc=c+dc;
   if(nr<0||nr>=4||nc<0||nc>=9)continue;
   const ni=nr*9+nc,neighbor=cs[ni];
   neighbors.push({direction,position:ni+1,card:neighbor.name,house:cards[ni].name,combination:pairRead(cs[i],neighbor,d).meaning});
  }
  return {position:i+1,neighbors};
 });
 const houseQuestionReport=houses.map((h,i)=>{
  const occupant=cs[i],impact=cardImpact(occupant,d),lens=(houseLens[d]||houseLens.general)[h.house]||("本领域外围条件："+({love:"关系边界、互动背景与长期相处环境",work:"组织环境、岗位协作与职业稳定条件",money:"收支背景、资源调度与资金安全",exam:"学习环境、知识积累与备考节奏",car:"车源背景、交易环境与交付条件",home:"居住环境、房屋维护与交易背景",investment:"市场环境、信息质量与风险敞口",timing:"事件背景、阶段转换与后续触发",travel:"路线环境、同行安排与行程变化",lost:"物品周边环境、接触范围与寻找条件",petlost:"宠物活动环境、接触范围与搜索条件"}[d]||"事情背景、外部环境与后续条件"));
  const adjacent=houseNeighborhood[i].neighbors;
  const adjacentText=adjacent.length?adjacent.map(n=>n.direction+"「"+n.card+"」").join("、"):"处于边界位置，缺少完整四向邻接";
  const comboText=adjacent.length?adjacent.slice(0,2).map(n=>n.direction+"组合提示："+n.combination).join("；"):"需要结合同行、同列和镜像补充观察";
  const polarity=impact.value>0?"该牌在此领域偏支持":impact.value<0?"该牌在此领域偏阻碍或消耗":"该牌在此领域暂不形成明确利好或利空";
  return {house:h.house,houseName:h.houseTheme,occupant:occupant.name,domainRole:lens,impact:impact.value,impactNote:impact.note,neighbors:adjacent,reading:"第"+h.house+"宫（"+h.houseTheme+"宫）在本次"+domains[d][0]+"问题中，主要核对"+lens+"。此宫落「"+occupant.name+"」，"+impact.note+"；"+polarity+"。相邻宫位牌为"+adjacentText+"；"+comboText+"。因此这一宫说明的是"+lens+"这一环的具体状态，不可脱离全盘直接当作最终成败。"};
 });
 const houseReport=houseQuestionReport.map(x=>x.reading).join("\n");
 const tableauPositions=houses.map((h,i)=>{const c=cs[i],impact=cardImpact(c,d),houseCard=cards[i];const label="第"+(i+1)+"宫·"+houseCard.name+"宫（"+houseCard.core+"）";const detailed=houseQuestionReport[i];const reading=detailed.reading;return{position:i+1,label,card:c.name,keyword:c.keyword,impact:impact.value,role:impact.value>0?"support":impact.value<0?"risk":"neutral",reading,domainRole:detailed.domainRole,neighbors:detailed.neighbors,impactNote:detailed.impactNote};});
 return{type:"grand_tableau",question:opts.question||"",intent,intentConclusion,targetAnalysis,tableauOutcomeAssessment,positions:tableauPositions,pairReadings,tripletReadings,rowDevelopment,timing:intent==="timing"?intentConclusion:(()=>{const tempoCards=keyHouses.map(x=>cs[x.house-1]);return timing(tempoCards)})(),cards:cs.map(c=>({...c})),domain:domains[d][0],person:focal,counterpart,proximity,counterpartProfile,personInterpretation,counterpartInterpretation,mirrorAnalysis,knightAnalysis,crossEvidence,crossEvidenceNarrative,eventStructure:{focal:focalStructure,counterpart:counterpartStructure,betweenPersons:betweenPersonsStructure,cornerFrame,structuralNarrative},houseQuestionReport,houseReport,houseNeighborhood,eventChain,eventChainNarrative,keyHouses:keyHousesWeighted,houseSummary,corners,diagonals,themeCounts,evidence,houses,houseOfCard,rows:lines,columns,development:{first12:cs.slice(0,12).map(c=>c.name),middle12:cs.slice(12,24).map(c=>c.name),last12:cs.slice(24).map(c=>c.name)},judgement:{...result(cs,d),status:intent==="success"?tableauOutcomeAssessment.status:domainStatus,score:keyPoints,judgement:tableauVerdict,supports:keySupports.map(x=>x.occupant),blockers:keyRisks.map(x=>x.occupant)},summary,answer:summary,scenario:tableauScenario,methodNotes:["人物牌周围八张描述当事人眼前环境；方向牌义需结合具体牌及领域解释。","镜像是横、纵、对角的对照线索；骑士跳位属于间接影响，不可压过周围牌。","宫位落牌需同时看宫位主题与落入该宫的牌；领域结论优先读取相关宫位，而不是将全36张简单加总。","四角、对角线、行列用于观察全局结构；主题数量只作辅助，不单独决定吉凶。"]};
}
const spreadDefinitions={
three:{name:"三张直线牌阵",count:3,positions:["起因／当前背景","过程／关键变化","结果／近期走向"]},
five:{name:"五张十字牌阵",count:5,positions:["核心现状","有利因素","阻碍因素","建议采取的方向","可能结果"]},
seven:{name:"七张时间线牌阵",count:7,positions:["事情起点","目前状态","正在形成的变化","外部影响","主要阻碍","下一步发展","阶段结果"]},
nine:{name:"九宫格牌阵",count:9,positions:["左上：过去影响","正上：潜在因素","右上：外部环境","正左：已经发生","中心：核心现状","正右：即将发生","左下：应对资源","正下：发展基础","右下：结果趋势"]},
relationship:{name:"关系发展七张牌阵",count:7,positions:["问卜者当前状态","对方当前状态","问卜者的真实诉求","对方可观察的态度","双方互动现状","关系主要阻碍","近期关系走向"]},
decision:{name:"选择决策五张牌阵",count:5,positions:["选项A的现实条件","选项A的发展趋势","选项B的现实条件","选项B的发展趋势","决策关键与取舍"]},
timing:{name:"事件时间五张牌阵",count:5,positions:["事件是否已经启动","近期触发因素","主要延迟因素","下一阶段信号","时间节奏与窗口"]},
lost:{name:"失物寻回九张牌阵",count:9,positions:["物品当前状态","是否仍在原处","可能所在环境","附近特征／容器","移动或转移迹象","经手人／接触因素","优先寻找方向","寻找时的阻碍","找回趋势"]},
work:{name:"工作求职九张牌阵",count:9,positions:["当前职业处境","目标岗位／机会","招聘方或上级态度","竞争与同事因素","自身优势","现实阻碍","沟通／面试进展","合同与条件","最终落实趋势"]},
money:{name:"财务收支九张牌阵",count:9,positions:["当前资金状况","主要收入来源","额外进账机会","固定支出","隐性损耗","债务／回款因素","可用资源","风险控制重点","近期财务趋势"]},
exam:{name:"考试备考九张牌阵",count:9,positions:["当前基础","知识掌握","复习效率","薄弱环节","考试难度／外部条件","临场状态","资料与准备","关键提升点","通过与成绩趋势"]},
car:{name:"购车决策九张牌阵",count:9,positions:["购车需求与现状","预算与资金","车源选择","车辆状况","卖方／经销商情况","贷款与手续","价格谈判","交付与时间","交易结果趋势"]},
travel:{name:"出行安排七张牌阵",count:7,positions:["出行目的与准备","交通状况","同行者／外部环境","手续与预订","潜在延误或风险","行程变化","能否顺利成行"]},
grand_tableau:{name:"大牌阵",count:36,positions:[]}
};

const extraSpreadDefinitions={
 feelings:{name:"对方想法五张牌阵",count:5,positions:["对方表层态度","对方真实关注点","对方情感／利益动机","对方顾虑与隐藏因素","近期可观察表现"]},
 contact:{name:"主动联系五张牌阵",count:5,positions:["对方目前状态","对方是否想联系","阻止联系的因素","触发联系的契机","近期联系可能性"]},
 reconciliation:{name:"复合发展七张牌阵",count:7,positions:["双方目前关系状态","问卜者的真实态度","对方的真实态度","分开或冷淡的根源","是否仍有连接","复合的现实阻碍","近期复合趋势"]},
 romance:{name:"桃花与恋爱时间七张牌阵",count:7,positions:["当前感情状态","桃花是否正在靠近","桃花出现的场景","对方特征线索","相识／互动契机","时间节奏与延迟因素","恋爱机会结果"]},
 thirdparty:{name:"关系第三方排查九张牌阵",count:9,positions:["双方关系现状","对方对问卜者态度","外部异性／第三方迹象","第三方与对方的互动","隐瞒或信息不透明处","关系中的竞争因素","可核实的现实证据","主要风险","关系后续趋势"]},
 housing:{name:"买房与搬家九张牌阵",count:9,positions:["当前居住需求","预算与资金条件","房源／新住所","房屋状况","卖方／房东／中介","合同与手续","搬迁或交易阻碍","时间安排","最终落实趋势"]},
 investment:{name:"投资交易九张牌阵",count:9,positions:["当前资金状态","交易标的状况","市场／外部环境","潜在收益来源","主要风险","资金流动性","信息与判断依据","退出／止损条件","整体交易趋势"]},
 petlost:{name:"宠物寻回九张牌阵",count:9,positions:["宠物当前状态","是否仍在熟悉范围","可能藏身环境","周边地形与空间","是否有人接触或收留","移动方向与迹象","优先寻找区域","寻回阻碍","寻回趋势"]}
};
Object.assign(spreadDefinitions,extraSpreadDefinitions);

function positionLabel(spread,index,domain){
 const def=spreadDefinitions[spread]; if(!def)return "第"+(index+1)+"张";
 return def.positions[index]||"第"+(index+1)+"张";
}
const spreadPositionRoles={
 three:["neutral","trigger","outcome"],
 five:["neutral","support","risk","support","outcome"],
 seven:["neutral","neutral","trigger","neutral","risk","support","outcome"],
 nine:["neutral","neutral","neutral","neutral","neutral","trigger","support","support","outcome"],
 relationship:["neutral","neutral","neutral","action","neutral","risk","outcome"],
 decision:["neutral","outcome","neutral","outcome","neutral"],
 timing:["neutral","trigger","risk","trigger","outcome"],
 lost:["neutral","neutral","location","location","movement","person","location","risk","outcome"],
 work:["neutral","opportunity","action","risk","support","risk","trigger","contract","outcome"],
 money:["neutral","support","opportunity","expense","risk","collection","support","risk","outcome"],
 exam:["neutral","support","support","risk","risk","action","support","support","outcome"],
 car:["neutral","support","opportunity","risk","person","contract","negotiation","trigger","outcome"],
 travel:["neutral","risk","person","contract","risk","movement","outcome"],
 feelings:["neutral","neutral","motivation","risk","action"],
 contact:["neutral","action","risk","trigger","outcome"],
 reconciliation:["neutral","neutral","neutral","risk","support","risk","outcome"],
 romance:["neutral","opportunity","location","person","trigger","risk","outcome"],
 thirdparty:["neutral","neutral","evidence","neutral","risk","risk","evidence","risk","outcome"],
 housing:["neutral","support","opportunity","risk","person","contract","risk","trigger","outcome"],
 investment:["neutral","neutral","neutral","support","risk","risk","evidence","risk","outcome"],
 petlost:["neutral","neutral","location","location","person","movement","location","risk","outcome"]
};
function positionRole(label,spread,index){
 const role=spreadPositionRoles[spread]&&spreadPositionRoles[spread][index];
 if(role)return role;
 if(/阻碍|风险|薄弱|隐性损耗|延误|卡点|挑战|顾虑|问题根源/.test(label))return "risk";
 if(/优势|有利|支持|资源|提升|解决|应对|帮助/.test(label))return "support";
 if(/结果|趋势|走向|最终|落实|能否|可能性/.test(label))return "outcome";
 if(/触发|消息|通知|沟通|契机/.test(label))return "trigger";
 return "neutral";
}
function positionInterpretation(c,domain,label,spread,index){
 const impact=cardImpact(c,domain),role=positionRole(label,spread,index);
 let reading="";
 if(spread==="decision"&&index<4){
  const side=index<2?"A":"B",kind=index%2===0?"当前条件":"后续趋势";
  reading="方案"+side+"的"+kind+"由「"+c.name+"」呈现："+impact.note+"。这张牌要与另一方案相同职责的位置对照；单看它偏吉或偏凶，不能直接决定选哪一个。";
 }else reading="「"+label+"」落「"+c.name+"」："+impact.note+"。";
 if(spread==="thirdparty"&&[2,3,4,5,6].includes(index)){
  reading+=index===6?(c.id===19||c.id===26||c.id===27||c.id===33?"这里出现文件、记录或可追查信息的象征，仍须找到现实材料核实。":"这张牌只能提示核查方向，不能单独作为第三者存在或出轨的证据。"):"这一段观察外部关系、实际互动与信息透明度；蛇、鸟、花园等牌也可能只是复杂社交、传闻或普通往来，必须与可核实信息分开。";
 }
 if(spread==="reconciliation"&&index===3)reading+="它对应分开或冷淡的根源；如果这个问题仍在持续，单有感情牵连并不足以支持复合。";
 if(spread==="petlost"&&[1,2,3,6].includes(index))reading+="这只是优先排查的环境线索，不是宠物的精确坐标；应结合最后出现地点逐处实地核查。";
 if(role==="risk")reading+=impact.value<0?"这张牌落在阻碍位，说明该环节确实需要先处理。":impact.value>0?"风险位出现缓和信号，表示这个环节可能有化解或补救空间。":"问题焦点落在这里，但牌面尚不足以判断风险程度。";
 else if(role==="support")reading+=impact.value>0?"它能提供实际助力。":impact.value<0?"原本可依靠的条件并不稳，反而可能带来消耗。":"助力尚不明确，需要结合现实条件核实。";
 else if(role==="action"){const active=[1,9,12,17,27,31,33].includes(c.id),passive=[6,7,8,21,23,36].includes(c.id);reading+=active?"行动位出现联系、沟通或推进信号，但仍要看后续是否持续并落实。":passive?"行动容易被顾虑、拖延、距离或现实阻碍压住。":"单凭这张牌还不能确认对方会采取动作，要结合触发位和结果位判断。";}
 else if(role==="location")reading+="它给出的是环境类型或排查方向，不代表已经锁定具体地点。";
 else if(role==="person")reading+="它描述相关人物可能承担的角色或互动方式，不能仅凭一张牌断定具体身份。";
 else if(role==="contract")reading+="这一环节要落实到合同、手续、条款或书面确认，口头说法不能替代正式文件。";
 else if(role==="negotiation")reading+="这里看的是条件协商与取舍，重点核对报价、边界和双方是否接受。";
 else if(role==="opportunity")reading+="这代表可利用的机会或入口，但机会出现不等于已经成功。";
 else if(role==="expense")reading+="这里要核对实际支出、隐性成本与持续消耗，避免只看表面价格。";
 else if(role==="collection")reading+="这里重点看款项、回款或资源是否真正到位，不能把通知或承诺当作到账。";
 else if(role==="evidence")reading+="它提供的是可追查线索，不等于现实证据已经成立。";
 else if(role==="motivation")reading+="它反映推动对方态度的内在动机或现实考量，不等于对方已经明确表达。";
 else if(role==="movement")reading+="它提示移动、变化或方向调整，需结合前后牌判断变化是否已经发生。";
 else if(role==="outcome")reading+=impact.value>0?"作为结果位，趋势偏向推进或改善，但仍以实际落实为准。":impact.value<0?"作为结果位，最终落实仍受阻，前面的机会不能直接算成功。":"结果尚未定型，取决于过程条件能否兑现。";
 else if(role==="trigger")reading+=c.tempo==="快"?"它更像较快出现的消息、动作或外部触发。":c.tempo==="慢"?"它需要前置条件成熟或流程推进后才会显现。":"它通常要经过一段互动或变化才看得出来。";
 else if(role==="neutral")reading+=impact.value>0?"当前偏向支持信号。":impact.value<0?"当前偏向需要留意的风险信号。":"这张牌本身不直接决定吉凶，需看它与前后牌如何组合。";
 return{value:impact.value,note:impact.note,role,reading};
}
function readPositions(cs,spread,domain){
 const def=spreadDefinitions[spread]; if(!def||spread==="grand_tableau")return [];
 return cs.map((c,i)=>{const label=positionLabel(spread,i,domain),x=positionInterpretation(c,domain,label,spread,i);return{position:i+1,label,card:c.name,keyword:c.keyword,role:x.role,duty:label,impact:x.value,reading:"第"+(i+1)+"张的判断职责是「"+label+"」。"+x.reading+" 仍需结合相邻牌与现实条件判断，不能只凭单张牌下结论。"};});
}


function actionSubject(q=""){
 if(/付款|打款|转账|汇款|回款/.test(q))return "付款";
 if(/交付|提车|发货|到货|交车/.test(q))return "交付";
 if(/录用|offer|入职|聘用|录取通知/.test(q))return "录用或录取通知";
 if(/回复|回消息|回信息/.test(q))return "回复消息";
 if(/联系|找我|见面|约我/.test(q))return "联系或见面";
 if(/推进|落实|采取行动|行动/.test(q))return "推进事情";
 return "实际行动";
}
function questionIntent(q=""){
 // 先识别时间、地点和决策型意图，避免被宽泛的“能不能”吞掉。
 if(/什么时候|何时|几月|哪天|多久|多长时间|时间窗口|何时发生/.test(q))return "timing";
 if(/在哪里|哪儿|什么地方|位置|在哪个位置|具体地点|宠物.*在哪|猫.*在哪|狗.*在哪|在哪.*(猫|狗|宠物)/.test(q))return "location";
 if(/第三者|第三方|是否出轨|有没有别人|有别人吗|暧昧对象|新欢|另有对象|是否有对象/.test(q))return "thirdparty";
 if(/复合|重新在一起|重新开始这段关系|还能在一起|重新交往/.test(q))return "reconciliation";
 if(/哪个更好|哪一个更好|二选一|比较.*方案|方案.*比较|选哪个|哪个更适合/.test(q))return "comparison";
 // 行动判断优先于“要不要／是否适合”，避免“他要不要联系我”被误判成适合性。
 if(/会不会联系|会联系|还能联系|要不要.*(联系|回复|见面|付款|交付|推进)|是否.*(联系|回复|见面|付款|交付)|主动联系|主动找|会找我|会主动|行动吗|采取行动|来找我|会不会推进|会推进|主动推进|会不会回复|会回复|会不会见面|会见面|会不会付款|会付款|会不会交付|会交付|会不会落实|会落实|会不会回消息/.test(q))return "action";
 if(/怎么想|什么想法|真实想法|对我什么态度|感情态度|喜欢我|爱不爱我|有没有感觉|有没有感情|想不想我/.test(q))return "feelings";
 if(/适不适合|是否适合|适合.{0,8}吗|适合.{0,8}不|值不值得|该不该|要不要|能不能选择/.test(q))return "suitability";
 if(/能不能|能否|会成功吗|能成功|能买到|能买下来|买下来|买成|能通过|通过考试|考试通过|顺利通过|考过|上岸|录取|能拿到|拿到.{0,5}(工作|offer|录用|结果)|能成吗|能办成|能办下来|能申请下来|批下来|顺利成交|会落实|能实现|找回|找得到|寻回|是否可以|能否完成/.test(q))return "success";
 return "general";
}
const domainCardNotes={
 petlost:{good:[4,5,18,20,27,33],bad:[6,7,8,10,21,23,36],notes:{4:"熟悉住所、家中或固定活动范围",5:"安静、隐蔽、有遮蔽的藏身环境，也提示耐心等待",18:"熟悉的人、邻居或可信任的协助者",20:"公共区域、社区活动地点或目击环境",27:"社区消息、联系方式、寻宠启事或目击通知",33:"确认关键线索、找到突破方向",6:"位置不明、视线受阻或状态难确认",7:"路线复杂、受惊绕行或环境风险",8:"暂时停止活动、躲藏或阶段性失联",10:"突发惊吓、危险路段或需要谨慎接近",21:"躲藏、隔离、围挡或难以进入的区域",23:"体力消耗、受困或线索逐渐散失"}},
 investment:{good:[15,16,26,31,33,34],bad:[6,7,8,10,21,23,36],notes:{15:"本金规模、资金实力与仓位资源",16:"研究目标、市场预期与信息指引",26:"研究资料、财报或标的分析",31:"阶段性收益、行情改善或交易结果",33:"关键判断、退出方案或问题解决",34:"现金流、成交金额与资金占用",7:"复杂交易结构、利益冲突或隐藏风险",21:"流动性受限、退出困难或交易卡点",23:"费用、回撤与持续损耗"}},
 love:{good:[9,18,24,25,30,31,33],bad:[6,7,8,11,21,23,36],notes:{24:"有真实好感或情绪投入",25:"关系定位、承诺或持续联系",7:"关系里有绕弯、竞争或隐情",6:"态度不明、信息不透明",21:"距离或现实阻碍",23:"热度被消耗",18:"熟悉感与朋友式支持"}},
 work:{good:[14,15,19,27,31,33,34,35],bad:[6,8,10,21,23,36],notes:{14:"工作安排、策略或岗位职责",15:"资源、管理者或资金支持",19:"机构流程与制度",27:"书面消息或录用通知",35:"岗位稳定与长期留任",21:"流程卡点或竞争门槛",23:"工作消耗与隐性损失"}},
 money:{good:[2,15,31,33,34],bad:[8,10,21,23,36],notes:{34:"现金流、收入或交易款项",15:"较大资源或资金掌控",23:"小额但持续的损耗",21:"回款或资金周转受阻",33:"找到解决资金问题的关键"}},
 exam:{good:[16,26,27,31,33],bad:[6,8,21,23,36],notes:{26:"知识储备、教材与复习资料",16:"学习方向逐渐清晰",27:"考试通知、成绩或书面结果",21:"知识瓶颈或备考拖延",6:"理解混乱、复习重点不清"}},
 car:{good:[2,15,27,31,33,34,35],bad:[6,8,10,21,23,36],notes:{15:"预算实力或资金支持",34:"购车款、贷款与现金流",27:"合同、手续或车辆文件",33:"关键手续解决、交易条件谈妥",35:"车辆交付后的稳定使用",21:"审批、手续或交付延迟",23:"维修、费用或隐性成本"}},
 lost:{good:[1,4,18,20,27,33],bad:[8,10,21,23,36],notes:{4:"家中、固定空间或熟悉地点",20:"公共区域或人来人往处",27:"文件夹、纸张或信息载体附近",23:"被杂物遮挡或小物件混在一起",21:"被隔开、压住或暂时难以接近"}},
 travel:{good:[2,3,9,17,20,31,33],bad:[6,10,21,36],notes:{3:"远行、跨区或交通路线",17:"行程调整、搬动或改期",20:"公共场所、活动与人群",21:"路程受阻或延误",10:"临时取消、突发变更"}},
 home:{good:[4,15,17,19,25,31,33,35],bad:[6,8,10,21,23,36],notes:{4:"住所、房屋本身或家庭居住条件",15:"购房预算、资金实力或资源支持",17:"搬迁、换房或居住变化",19:"房产机构、审批或正式流程",25:"购房合同、租约或长期约定",21:"房源、审批或交接卡点",23:"维修、额外支出或隐性成本"}},
 timing:{good:[1,2,9,10,12,27,31],bad:[6,8,21,23,36],notes:{1:"消息触发",27:"通知或文件触发",21:"明显延迟",8:"阶段结束或停摆",2:"短暂窗口、机会稍纵即逝"}}
};
const domainOverrides={
 petlost:{4:[1,"熟悉住所、院落、楼道或常活动范围"],5:[1,"安静、隐蔽、温暖或有遮蔽物的藏身位置"],6:[-1,"状态与位置不明，视线或信息受阻"],7:[-1,"路线复杂、受惊绕行或环境中存在风险"],8:[-1,"暂时躲藏、停留不动或阶段性失联"],10:[-1,"突发惊吓、危险路段或不宜贸然接近"],18:[1,"熟悉的人、邻居、照料者或可信任的协助"],20:[1,"公共区域、社区活动地点及目击者所在环境"],21:[-1,"被围挡、隔离、藏在狭窄空间或难以接近"],23:[-1,"体力消耗、受困或线索逐渐散失"],27:[1,"社区消息、寻宠启事、电话或目击通知"],33:[1,"确认关键线索、获得有效方向或寻回突破"]},
 investment:{7:[-1,"交易结构复杂、利益冲突或信息不透明"],15:[1,"本金规模、资金实力或仓位资源"],16:[1,"市场研究方向与信息指引"],21:[-1,"流动性不足、退出受阻或交易限制"],23:[-1,"手续费、回撤或持续资金损耗"],26:[1,"标的研究、资料分析与基本面核验"],31:[1,"行情改善或阶段性收益信号，但不等于收益保证"],33:[1,"关键判断、退出方案或风险处理"],34:[1,"投入资金、成交金额与现金流"]},
 love:{7:[-1,"关系中的竞争、试探或复杂纠葛"],14:[-1,"感情中偏向自我保护、算计或保留真实意图"],18:[1,"朋友式支持、稳定陪伴与可信任感"],24:[1,"真实好感、情感投入与吸引"],25:[1,"关系定位、承诺或持续绑定"],34:[0,"现实条件、金钱观或资源议题影响关系"],35:[0,"关系中的稳定性与长期投入"]},
 work:{7:[-1,"职场竞争、暗中较劲或复杂人际"],14:[1,"岗位职责、工作策略与专业执行"],15:[1,"管理权、资源调配或上级支持"],19:[1,"机构平台、制度资源与正式组织"],24:[0,"工作中的人情、热情或个人偏好"],26:[1,"专业知识、培训资料与业务学习"],27:[1,"工作通知、合同文件或录用消息"],34:[1,"业务收入、预算或可调配资金"],35:[1,"岗位稳定、长期任职与工作落实"]},
 money:{7:[-1,"资金安排绕弯、交易复杂或隐藏成本"],15:[1,"可动用资金、资本实力或重要资源"],21:[-1,"资金被冻结、审批卡住或回款受阻"],23:[-1,"持续的小额流失、费用增加或账目缩水"],31:[1,"收益改善、交易成功或资金状况转好"],33:[1,"找到解决资金问题的关键渠道"],34:[1,"现金流、收入来源与实际到账"],35:[0,"收入稳定性或长期资金安排"]},
 exam:{6:[-1,"知识理解混乱、重点不清或信息干扰"],11:[-1,"重复练习中的压力、粗心与失误"],12:[-1,"临场紧张、注意力分散或反复确认"],16:[1,"复习方向清晰、目标感增强"],21:[-1,"知识瓶颈、备考拖延或难点未突破"],26:[1,"知识储备、教材资料与系统学习"],27:[1,"考试安排、准考信息或成绩通知"],31:[1,"发挥顺利、成绩明朗或取得成功"],33:[1,"掌握关键方法、突破难点"],35:[0,"长期学习习惯与持续备考"]},
 car:{3:[1,"异地车源、选车范围或车辆运输"],6:[-1,"车辆信息不透明、描述不清或资料疑点"],7:[-1,"卖方说法反复、交易绕弯或隐藏条件"],15:[1,"购车预算、资金实力或贷款支持"],19:[1,"车管、金融机构或正式审批流程"],21:[-1,"审批、手续、车源或交付环节受阻"],23:[-1,"维修、整备、保险或其他隐性成本"],27:[1,"车辆文件、合同、手续与书面确认"],31:[1,"交易顺利、车况明朗或购车成功"],33:[1,"关键手续解决、谈妥条件或完成过户"],34:[1,"购车款、贷款额度与现金流"],35:[1,"车辆交付后稳定使用或长期持有"]},
 lost:{4:[1,"家中、固定住所或熟悉的室内空间"],20:[1,"公共场所、活动地点或人来人往处"],23:[-1,"物品被杂物遮挡、混放或不易察觉"],27:[1,"文件夹、纸张、信件或办公资料附近"],21:[-1,"被隔开、压住或暂时难以接近"]},
 travel:{3:[1,"远行、跨区路线或交通移动"],17:[1,"行程调整后出现新安排"],20:[1,"公共场所、活动区域或人群聚集处"],21:[-1,"路程受阻、交通延误或行程卡点"],10:[-1,"临时取消、突发变更或安全风险"]},
 home:{4:[1,"房屋本身、住所条件与家庭居住基础"],15:[1,"购房预算、资金实力或资源支持"],17:[1,"搬迁、换房或居住环境变化"],19:[1,"房产机构、审批或正式流程"],25:[1,"购房合同、租约或长期居住约定"],21:[-1,"房源、审批或交接卡点"],23:[-1,"维修、额外支出或隐性成本"]},
 general:{31:[1,"事情明朗、取得进展或获得成功"],33:[1,"关键问题出现解决办法"],21:[-1,"现实阻碍或进展延迟"],23:[-1,"持续损耗或资源流失"]}
};
const cardEventNotes={
 1:"消息到达、事情启动或有人主动接触",2:"短暂机会出现，但窗口不一定持久",3:"跨区域、远距离或外部环境发生移动",4:"家庭、固定场所或基础条件成为焦点",5:"长期积累、恢复过程或缓慢变化",6:"情况不清、信息混乱或判断受干扰",7:"竞争、绕行、复杂关系或利益纠葛",8:"停止、结束、暂停或旧阶段收尾",9:"邀约、认可、礼物或善意表达",10:"突然决定、切断、变更或即时风险",11:"重复劳动、争执、压力或反复拉扯",12:"谈话、电话、短讯或焦虑沟通",13:"新尝试、小规模起步或尚未成熟的阶段",14:"策略选择、谨慎处理或自利考量",15:"资源掌控、重要人物、资金实力或权力",16:"目标规划、网络渠道、远景或信息指引",17:"环境调整、迁移、改善或状态转换",18:"熟人支持、可信协助或稳定陪伴",19:"机构、制度、边界或正式流程",20:"公开环境、社交圈、群体或公共场所",21:"门槛、距离、延迟或难以突破的限制",22:"分岔选择、多方案或犹豫不决",23:"持续消耗、遗漏、损耗或小问题累积",24:"情感投入、喜好、吸引或热情",25:"承诺、合同、约定或长期绑定",26:"资料、知识、研究或尚未公开的信息",27:"书面通知、明确答复、邮件或凭证",28:"男性当事人或男性相关角色成为焦点",29:"女性当事人或女性相关角色成为焦点",30:"成熟态度、长期相处或稳定关系",31:"进展清晰、正面反馈、成功表现或认可",32:"情绪反应、声誉评价、公众反馈或直觉",33:"关键突破、确认、决定或解决办法",34:"现金流、收入、交易金额或可用资金",35:"长期岗位、稳定状态或持续投入",36:"责任负担、压力、考验或不得不承担的事"
};
const domainEventFrames={
 love:"放在感情关系里，重点看双方互动、关系定位、回应方式和情绪变化",
 work:"放在工作求职里，重点看岗位职责、招聘流程、团队关系和正式条件",
 money:"放在财务问题里，重点看收入支出、欠款回收、实际到账和现金流",
 investment:"放在投资交易里，重点看标的资料、仓位风险、费用、流动性和退出条件",
 exam:"放在考试问题里，重点看知识掌握、复习节奏、答题发挥和正式成绩",
 car:"放在购车问题里，重点看预算、车源、车况、贷款手续和实际交付",
 home:"放在房产居住问题里，重点看房源、房屋质量、资金合同和交接",
 travel:"放在出行问题里，重点看路线交通、订单手续、同行安排和临时变更",
 lost:"放在失物问题里，重点看物品状态、收纳环境、经手环节和移动路径",
 petlost:"放在宠物寻回问题里，重点看熟悉环境、受惊躲藏、接触者和搜寻路线",
 timing:"放在时间问题里，重点看触发消息、流程节点、延迟因素和阶段窗口",
 general:"放在当前问事里，重点看现实人物、具体事件、外部条件和结果变化"
};
function contextualCardNote(c,d){
 const frame=domainEventFrames[d]||domainEventFrames.general;
 const event=cardEventNotes[c.id]||"某个现实环节发生变化";
 const implication={
  love:"它描述的是关系中可能出现的互动情境，不可直接当成对方内心事实",
  work:"它需要对应到岗位、人员、制度或书面反馈等具体环节",
  money:"要区分账面数字、应收款与真正到账的现金",
  investment:"必须再核对原始资料、最大可承受损失和退出条件",
  exam:"要看它是否真正影响知识掌握、答题过程或正式成绩",
  car:"必须落实到车源、检测报告、合同、贷款和交付凭证",
  home:"应落实到实地看房、产权资料、合同条款和资金安排",
  travel:"应落实到交通订单、证件、天气和同行安排",
  lost:"它只能缩小寻找方向，仍需按最后出现地点逐项排查",
  petlost:"它只能提供搜寻线索，不能替代实地寻找和联系救援资源",
  timing:"它代表事件阶段或触发条件，不应机械换算成某个日期",
  general:"仍需与牌位职责及相邻牌互相验证"
 };
 return frame+"；"+c.name+"在本领域对应「"+event+"」。"+(implication[d]||implication.general)+"。";
}
const domainCardPolarity={
 love:{good:[2,9,12,16,18,24,25,30,31,33],bad:[6,7,8,10,11,21,23,36]},
 work:{good:[1,2,9,14,15,17,18,19,26,27,31,33,34,35],bad:[6,7,8,10,11,21,23,36]},
 money:{good:[2,9,15,27,31,33,34],bad:[6,7,8,10,21,23,36]},
 exam:{good:[2,5,9,13,16,18,26,27,30,31,33],bad:[6,8,10,11,12,21,23,36]},
 car:{good:[2,3,9,15,17,19,27,31,33,34,35],bad:[6,7,8,10,21,23,36]},
 investment:{good:[2,15,16,17,26,31,33,34],bad:[6,7,8,10,21,23,36]},
 home:{good:[2,4,9,15,17,19,25,27,31,33,35],bad:[6,8,10,21,23,36]},
 lost:{good:[1,2,4,9,12,18,20,27,31,33],bad:[6,7,8,10,21,23,36]},
 petlost:{good:[1,4,5,18,20,27,33],bad:[6,7,8,10,21,23,36]},
 travel:{good:[1,2,3,9,17,20,27,31,33],bad:[6,8,10,21,23,36]},
 timing:{good:[1,2,9,12,17,27,31,33],bad:[6,8,11,21,23,36]},
 general:{good:[2,9,16,17,31,33],bad:[6,8,21,23,36]}
};
function cardImpact(c,d){
 const override=domainOverrides[d]&&domainOverrides[d][c.id];
 if(override)return {value:override[0],note:override[1]};
 const cfg=domainCardNotes[d]||{good:[],bad:[],notes:{}};
 const polarity=domainCardPolarity[d]||domainCardPolarity.general;
 const value=cfg.good.includes(c.id)?1:cfg.bad.includes(c.id)?-1:polarity.good.includes(c.id)?1:polarity.bad.includes(c.id)?-1:0;
 return {value,note:cfg.notes[c.id]||cardEventNotes[c.id]||contextualCardNote(c,d)};
}
const criticalPositionsBySpread={
 three:[1],five:[2],seven:[4],nine:[4,5],
 relationship:[3,5],decision:[0,2,4],timing:[2],lost:[1,6,7],
 work:[2,5,7],money:[4,5,7],exam:[3,4,8],car:[3,5,7],
 travel:[1,4],feelings:[3],contact:[2,4],reconciliation:[3,5,6],
 romance:[5,6],thirdparty:[2,3,4,5,7],housing:[3,5,6],
 investment:[4,5,7],petlost:[2,7]
};
function crossPositionAnalysis(cs,spread,weighted){
 if(spread==="decision"&&weighted.length===5){
  const optionA=weighted[0].rawValue+2*weighted[1].rawValue,optionB=weighted[2].rawValue+2*weighted[3].rawValue,decisionFactor=weighted[4],preferred=optionA>optionB?"A":optionB>optionA?"B":"平衡";
  return {level:"decision_comparison",criticalPositions:weighted.filter(x=>x.critical),criticalBlockers:weighted.filter(x=>x.critical&&x.rawValue<0),criticalSupports:weighted.filter(x=>x.critical&&x.rawValue>0),outcome:null,conflict:false,decisionOptions:{optionA,optionB,preferred,decisionFactor:{card:decisionFactor.card,note:decisionFactor.note}},conclusion:preferred==="平衡"?"A、B两方案各有得失，最后一张牌提示的取舍因素是"+decisionFactor.note+"。":"对照各自条件与发展落点，"+preferred+"方案目前更占优势；仍需权衡"+decisionFactor.note+"。"};
 }

 const indexes=criticalPositionsBySpread[spread]||[];
 const critical=indexes.map(i=>weighted[i]).filter(Boolean);
 const blocked=critical.filter(x=>x.value<0);
 const supported=critical.filter(x=>x.value>0);
 const outcome=weighted[weighted.length-1]||null;
 const outcomePositive=!!outcome&&outcome.value>0;
 const outcomeNegative=!!outcome&&outcome.value<0;
 const conflict=outcomePositive&&blocked.length>0;
 let level="balanced",conclusion="";
 if(blocked.length>=2){level="critical_blockers";conclusion="虽然部分牌位有利，但关键检查位"+blocked.map(x=>x.position+"出现"+x.card).join("、")+"同时形成关键环节阻碍，不能把结果位的好牌直接解释为事情顺利完成。";}
 else if(blocked.length===1&&outcomePositive){level="mixed";conclusion="结果位有利，但"+blocked[0].position+"的"+blocked[0].card+"仍卡在关键环节，属于有机会、但需要先解决具体问题的局面。";}
 else if(blocked.length===1&&outcomeNegative){level="blocked";conclusion="关键环节的"+blocked[0].card+"与结果位的阻碍信号相互印证，事情推进难度偏高。";}
 else if(blocked.length===0&&outcomePositive){level="supported";conclusion="关键检查位暂未出现明显负面信号，且结果位偏有利，事情具备向前落实的条件。";}
 else if(blocked.length===0&&outcomeNegative){level="late_block";conclusion="过程中的关键检查位尚可，但结果位仍偏弱，问题更可能出在最后落实或外部变化。";}
 else {conclusion="关键检查位暂时没有形成一致的强烈信号，仍需结合牌组和现实条件判断。";}
 return {level,criticalPositions:critical,criticalBlockers:blocked,criticalSupports:supported,outcome,conflict,conclusion};
}
function contradictionAnalysis(cs,spread,weighted,intent,crossPosition){
 const outcome=weighted[weighted.length-1]||null;
 const blockers=weighted.filter(x=>x.rawValue<0&&["risk","contract","negotiation","trigger","action","neutral"].includes(x.role));
 const supports=weighted.filter(x=>x.rawValue>0&&["support","opportunity","trigger","action","contract","neutral"].includes(x.role));
 const conflicts=[];
 const add=(type,severity,title,detail,evidence)=>conflicts.push({type,severity,title,detail,evidence});
 if(outcome&&outcome.value>0&&blockers.length){
  add("good_outcome_blocked","high","结果牌有利，但过程仍有卡点","结果位显示可以推进，不过"+blockers.map(x=>x.position+"的"+x.card).join("、")+"仍指向现实阻碍；这类牌不能被结果牌抵消。",blockers.map(x=>x.card).concat(outcome.card));
 }
 if(outcome&&outcome.value<0&&supports.length){
  add("support_not_enough","medium","有支持条件，但暂时不足以扭转结果","前面的"+supports.map(x=>x.position+"的"+x.card).join("、")+"提供机会或资源，但结果位仍偏弱，说明有条件不等于最终落实。",supports.map(x=>x.card).concat(outcome.card));
 }
 const critical=crossPosition?.criticalPositions||[];
 const criticalBlockers=critical.filter(x=>x.value<0);
 const criticalSupports=critical.filter(x=>x.value>0);
 if(criticalBlockers.length&&criticalSupports.length){
  add("critical_positions_opposed","high","关键牌位内部出现正反对冲","关键检查位同时出现支持与阻碍："+criticalSupports.map(x=>x.position+"的"+x.card+"（"+x.note+"）").join("、")+"；但"+criticalBlockers.map(x=>x.position+"的"+x.card+"（"+x.note+"）").join("、")+"又形成相反信号。不能简单相加成吉或凶，应先处理阻碍牌对应的现实环节，再判断支持条件能否兑现。",criticalSupports.map(x=>x.card).concat(criticalBlockers.map(x=>x.card)));
 }
 if(outcome&&outcome.value>0&&criticalBlockers.length){
  add("critical_blocker_vs_outcome","high","关键环节受阻与最终结果牌相冲","结果牌虽偏正面，但关键检查位"+criticalBlockers.map(x=>x.position+"的"+x.card).join("、")+"仍有阻碍。更合理的判断是“有结果机会，但需要先排除卡点”，不能直接断成已经成功。",criticalBlockers.map(x=>x.card).concat(outcome.card));
 }else if(outcome&&outcome.value<0&&criticalSupports.length){
  add("critical_support_vs_outcome","medium","过程有利与最终结果偏弱","关键检查位"+criticalSupports.map(x=>x.position+"的"+x.card).join("、")+"提供条件，但结果位"+outcome.card+"仍偏弱。说明准备或资源存在，不代表最后一定落实，需继续核查收尾环节。",criticalSupports.map(x=>x.card).concat(outcome.card));
 }
 const roleReversals=weighted.filter(x=>(x.role==="support"&&x.rawValue<0)||(x.role==="risk"&&x.rawValue>0));
 for(const x of roleReversals){
  if(x.role==="support")add("support_slot_reversal","medium","支持位出现反向信号",x.position+"本应代表助力，却由"+x.card+"带出消耗或阻碍，说明这项支持并不可靠。",[x.card]);
  else add("risk_slot_relief","low","风险位出现缓和信号",x.position+"本应检查风险，但"+x.card+"在该领域偏正面，可能代表风险有缓冲或解决空间，不应机械判凶。",[x.card]);
 }
 const action=weighted.filter(x=>x.role==="action");
 const activeIds=[1,9,12,17,27,31,33],passiveIds=[6,7,8,21,23,36];
 if(intent==="action"&&action.length&&outcome){
  const actionCards=action.map(x=>cs[weighted.indexOf(x)]);
  const actionPositive=actionCards.some(c=>activeIds.includes(c.id));
  const actionNegative=actionCards.some(c=>passiveIds.includes(c.id));
  const outcomePositive=activeIds.includes(cs.length?cs[cs.length-1].id:0);
  const outcomeNegative=passiveIds.includes(cs.length?cs[cs.length-1].id:0);
  if(actionPositive&&outcomeNegative)add("action_not_landed","high","有行动迹象，但结果位没有落实","过程牌出现联系或推进信号，最后一张却显示拖延、停顿或距离；应判断为有动作苗头，不等于事情办成。",actionCards.map(c=>c.name).concat(outcome.card));
  else if(actionNegative&&outcomePositive)add("late_action_breakthrough","medium","前期行动受阻，但结果位出现转机","前面的行动条件偏弱，结果位却出现消息或突破信号；更像先拖延、后出现机会，需等待触发条件。",actionCards.map(c=>c.name).concat(outcome.card));
 }
 const priority={high:3,medium:2,low:1};
 conflicts.sort((a,b)=>priority[b.severity]-priority[a.severity]);
 const unique=conflicts.filter((x,i)=>conflicts.findIndex(y=>y.type===x.type)===i).slice(0,4);
 const summary=unique.length?unique.map(x=>x.title+"："+x.detail).join(" "):"关键牌位之间没有形成需要单独处理的明显矛盾。";
 return{status:unique.some(x=>x.severity==="high")?"conflict":unique.length?"tension":"aligned",conflicts:unique,summary};
}
function nineGridAnalysis(cs,d){
 const rows=[cs.slice(0,3),cs.slice(3,6),cs.slice(6,9)],impact=c=>cardImpact(c,d);
 const lines=[
  {name:"中心核心",cards:[cs[4]],purpose:"事情眼下真正聚焦的地方"},
  {name:"左列背景",cards:[cs[0],cs[3],cs[6]],purpose:"既有背景、已经发生的情况与可调用资源"},
  {name:"中列主轴",cards:[cs[1],cs[4],cs[7]],purpose:"潜在因素、核心问题与发展基础"},
  {name:"右列走向",cards:[cs[2],cs[5],cs[8]],purpose:"外部环境、临近变化与结果趋势"},
  {name:"上排影响",cards:rows[0],purpose:"潜在因素与外部环境如何影响当前局面"},
  {name:"下排落地",cards:rows[2],purpose:"资源、基础与最终趋势能否衔接"},
  {name:"主对角线",cards:[cs[0],cs[4],cs[8]],purpose:"从背景经过核心问题走向结果"},
  {name:"副对角线",cards:[cs[2],cs[4],cs[6]],purpose:"外部环境如何牵动核心，以及资源能否回应"}
 ];
 const score=list=>list.reduce((n,c)=>n+impact(c).value,0);
 return {center:{card:cs[4].name,meaning:impact(cs[4]).note},lines:lines.map(x=>({...x,cardNames:x.cards.map(c=>c.name),score:score(x.cards),reading:x.purpose+"："+x.cards.map(c=>c.name+"（"+impact(c).note+"）").join("→")+"。"})),columns:{background:score([cs[0],cs[3],cs[6]]),core:score([cs[1],cs[4],cs[7]]),outcome:score([cs[2],cs[5],cs[8]])},rows:{influences:score(rows[0]),current:score(rows[1]),landing:score(rows[2])}};
}
function scenarioNarrative(cs,spread,d,analysis){
 const e=i=>consultationCardMeaning(cs[i],d,positionLabel(spread,i,d),spread,i),n=i=>"「"+cs[i].name+"」";
 if(spread==="romance"&&cs.length===7){
  const parts=[
   "先看你目前的感情状态：「"+cs[0].name+"」落在自身位置，说明这次牌阵首先把焦点放在你本人；它不能单独证明你现在是否已经准备好恋爱，要结合第二张看机会有没有真正靠近。",
   "桃花靠近的信号是「"+cs[1].name+"」："+e(1)+"。这张牌描述的是机会的性质，不等于对象已经出现或关系已经确定。",
   "相识场景由「"+cs[2].name+"」指出："+e(2)+"。因此应优先留意这个渠道，而不是把它泛化成任何地方都可能认识。",
   "对象线索是「"+cs[3].name+"」："+e(3)+"。这说的是相处特征或现实处境，不足以据此锁定某个人。",
   "真正推动认识／互动的是「"+cs[4].name+"」："+e(4)+"。如果现实中没有对应的邀约、介绍、沟通或共同活动，机会仍停留在象征层面。",
   "时间与延迟看「"+cs[5].name+"」："+e(5)+"。它说明机会出现后是否容易拖延，不能只拿快慢牌直接换算成某个日期。",
   "最后看能否发展成恋爱：「"+cs[6].name+"」落在结果位，"+e(6)+"。这一张决定的是关系能否从认识走向明确交往，不能用前面出现桃花信号替代。"
  ];
  return parts.join("")+"综合来看，发展顺序是先看机会是否出现，再看是否发生真实互动，最后才判断能否确定关系；认识一个人不等于马上脱单。";
 }
 let story="";
 if(spread==="decision"&&cs.length===5){
  const A=cardImpact(cs[0],d).value+2*cardImpact(cs[1],d).value,B=cardImpact(cs[2],d).value+2*cardImpact(cs[3],d).value;
  story="把两个选择放进同一个现实场景比较：A方案先要处理"+e(0)+"，后续走向由"+n(1)+"体现（"+e(1)+"）；B方案先面对"+e(2)+"，之后由"+n(3)+"显示结果（"+e(3)+"）。";
  story+=A>B?"目前A方案的条件与发展更连贯，但仍要权衡"+n(4)+"提示的因素："+e(4)+"。":B>A?"目前B方案的条件与发展更连贯，但仍要权衡"+n(4)+"提示的因素："+e(4)+"。":"两个方案各有得失，真正需要权衡的是"+e(4)+"；建议把成本、时间和可执行性放在一起比较。";
 }else if(spread==="relationship"&&cs.length===7){
  story="放到两个人的相处过程里看，问卜者目前处于"+e(0)+"的状态，对方呈现"+e(1)+"；问卜者真正期待的是"+e(2)+"。接下来不要只听口头态度，要观察对方会不会通过"+e(3)+"表现出来，以及双方互动是否出现"+e(4)+"。";
  story+="如果"+n(5)+"所代表的问题没有处理，关系容易停在有想法却难推进的阶段；近期走向看"+n(6)+"（"+e(6)+"）。";
 }else if(spread==="thirdparty"&&cs.length===9){
  story="这组牌更适合当作关系边界与信息透明度的排查图：先看双方现状（"+e(0)+"）和对方态度（"+e(1)+"），再检查外部互动迹象（"+e(2)+"）是否落实为具体互动（"+e(3)+"），以及信息是否不透明（"+e(4)+"）。";
  story+="第七张"+n(6)+"提供现实核验入口（"+e(6)+"），这不是事实证明，仍应通过明确沟通、可核对时间线和实际行为确认；蛇、鸟、花园也可能只是复杂社交或传闻，不能据此认定第三者。第九张"+n(8)+"只描述关系趋势，不证明事实。";
 }else if(spread==="nine"&&cs.length===9){
  story="九宫格要看位置如何互相解释，而不是把九张牌简单排成一条线。左列从背景"+n(3)+"（"+e(3)+"）延伸到应对资源"+n(6)+"（"+e(6)+"）；中列由潜在因素"+n(1)+"（"+e(1)+"）穿过中心"+n(4)+"（"+e(4)+"），再落到发展基础"+n(7)+"（"+e(7)+"）；右列从外部环境"+n(2)+"（"+e(2)+"）经过临近变化"+n(5)+"（"+e(5)+"），最后落在趋势"+n(8)+"（"+e(8)+"）。";
  story+="中心牌是当前要处理的主题，右列决定事情接下来如何显现，左列说明已有条件和可调用资源。";
 }else if(spread==="work"&&cs.length===9){
  story="工作机会要经过招聘方评估、竞争、沟通和合同才能落地。当前职业处境是"+e(0)+"，目标岗位是"+e(1)+"，招聘方或上级态度看"+n(2)+"（"+e(2)+"）；竞争与自身优势分别看"+e(3)+"、"+e(4)+"。";
  story+="若"+e(5)+"所代表的阻碍未解决，即使出现"+e(6)+"这样的沟通进展，也要等合同条件"+e(7)+"确认，才接近最终落实（"+e(8)+"）。";
 }else if(spread==="money"&&cs.length===9){
  story="财务局面要把进账和留存分开看。现有资金状况是"+e(0)+"，主要收入与额外进账分别看"+e(1)+"、"+e(2)+"；固定支出"+e(3)+"和隐性损耗"+e(4)+"会影响最后能留下多少。";
  story+="回款或债务因素看"+e(5)+"，可用资源看"+e(6)+"，风险控制重点看"+e(7)+"。即使有进账机会，也要等实际到账并扣除支出后，才能判断近期财务结果（"+e(8)+"）。";
 }else if(spread==="exam"&&cs.length===9){
  story="考试结果要看知识能否转化成答题表现。当前基础与知识掌握分别是"+e(0)+"、"+e(1)+"，复习效率看"+e(2)+"，薄弱环节看"+e(3)+"，考试难度或外部条件看"+e(4)+"。";
  story+="临场状态由"+n(5)+"体现（"+e(5)+"），资料准备和关键提升点分别看"+e(6)+"、"+e(7)+"；最后是否通过要以第九张"+n(8)+"为落点，准备充分不等于临场一定发挥出来。";
 }else if(spread==="car"&&cs.length===9){
  story="购车过程要经过选车、验车、谈价、付款和交付。预算资金看"+e(1)+"，车源选择看"+e(2)+"，重点核验车辆状况"+n(3)+"（"+e(3)+"）和卖方情况"+e(4)+"。";
  story+="之后还要确认贷款手续"+e(5)+"、价格谈判"+e(6)+"及交付时间"+e(7)+"。车况、合同、费用和过户未确认前，不能把喜欢的车当作已经买成；最终趋势看"+e(8)+"。";
 }else if(spread==="housing"&&cs.length===9){
  story="房屋交易要从需求、资金、房源和房屋实况一路核对到合同交接。当前需求是"+e(0)+"，预算看"+e(1)+"，房源与房屋状况分别看"+e(2)+"、"+e(3)+"，卖方／房东／中介配合度看"+e(4)+"。";
  story+="能否落实取决于合同手续"+e(5)+"、交易或搬迁阻碍"+e(6)+"及时间安排"+e(7)+"；最后趋势"+e(8)+"要结合前面条件判断，不能忽略隐性成本。";
 }else if(spread==="investment"&&cs.length===9){
  story="投资牌阵把收益来源和风险控制分开。先看资金与标的状况（"+e(0)+"；"+e(1)+"），再看市场环境"+e(2)+"及潜在收益来源"+e(3)+"；第五张"+n(4)+"是主要风险，不能被收益信号盖过去。";
  story+="还要检查资金流动性"+e(5)+"、信息与判断依据"+e(6)+"及退出／止损条件"+e(7)+"。只有这些环节互相支持，最后交易趋势"+e(8)+"才有现实参考价值；牌面不构成收益保证。";
 }else if(spread==="petlost"&&cs.length===9){
  story="寻宠先分开判断宠物状态和熟悉范围：当前状态看"+e(0)+"，是否仍在熟悉范围看"+e(1)+"，藏身环境和周边空间分别看"+e(2)+"、"+e(3)+"，这些只是搜索方向，不是精确坐标。";
  story+="再核实是否有人接触或收留"+e(4)+"、是否出现移动迹象"+e(5)+"，优先搜索区域看"+e(6)+"；同时处理"+e(7)+"所示阻碍，并联系邻里、兽医、收容机构和动物救援组织。";
 }else if(spread==="lost"&&cs.length===9){
  story="找东西先分清仍在原处、被挪动，还是被其他物品遮住。当前状态看"+e(0)+"，是否仍在原处看"+e(1)+"；环境与附近特征分别看"+e(2)+"、"+e(3)+"。";
  story+="第五张看移动迹象（"+e(4)+"），第六张看经手人或接触因素（"+e(5)+"），再按第七张提示的方向排查（"+e(6)+"），并留意第八张带来的寻找障碍（"+e(7)+"）。";
 }else if(spread==="travel"&&cs.length===7){
  story="出行要看准备、交通、同行安排和手续能否衔接。出行准备是"+e(0)+"，交通状况看"+e(1)+"，同行者或外部环境看"+e(2)+"，手续与预订核对"+e(3)+"。";
  story+="真正可能改变行程的是"+e(4)+"，之后可能出现"+e(5)+"这样的调整；最后能否成行看"+e(6)+"，建议把交通、住宿、证件和备用安排逐项确认。";
 }else if(spread==="romance"&&cs.length===7){
  story="桃花不只看有没有人出现，还要看相识场景能否转成持续互动。当前感情状态是"+e(0)+"，桃花是否靠近看"+e(1)+"；可能出现的场景看"+e(2)+"，对方特征线索看"+e(3)+"。";
  story+="第五张显示相识或互动契机（"+e(4)+"），可能先从邀约、共同活动、朋友介绍或日常接触开始；第六张提示时间顾虑或延迟（"+e(5)+"），最后看第七张能否发展成实际恋爱机会（"+e(6)+"）。";
 }else if(spread==="feelings"&&cs.length===5){
  story="这组牌要把对方心里的关注点与现实表现分开。表层态度是"+e(0)+"，真实关注点是"+e(1)+"，情感或利益动机由"+n(2)+"体现（"+e(2)+"）；第四张提示对方不愿直接表达的顾虑（"+e(3)+"）。";
  story+="最后一张"+n(4)+"不是内心独白，而是近期可观察表现（"+e(4)+"）；即使前面有好感，也要看对方是否主动沟通、持续回应并兑现说过的话。";
 }else if(spread==="contact"&&cs.length===5){
  story="联系这件事分成意愿、阻碍、触发和真正发出消息几个环节。对方当前状态是"+e(0)+"，是否想联系看"+n(1)+"（"+e(1)+"）；阻止联系的因素是"+e(2)+"。";
  story+="如果第四张"+n(3)+"带来契机，可能先出现试探、回复或间接消息；但是否真的联系仍以第五张"+n(4)+"为准（"+e(4)+"），不能把心里想联系等同于行动。";
 }else if(spread==="reconciliation"&&cs.length===7){
  story="复合要看双方是否还保留连接，也要看当初分开的问题有没有变化。当前关系状态和双方态度分别是"+e(0)+"、"+e(1)+"、"+e(2)+"；第四张追查分开或冷淡根源（"+e(3)+"）。";
  story+="第五张看是否仍有情感或现实连接（"+e(4)+"），第六张看复合阻碍（"+e(5)+"）；即使还有牵挂，旧问题未处理、双方没有持续沟通，最后也未必重新在一起，近期趋势落在"+e(6)+"。";
 }else if(spread==="timing"&&cs.length===5){
  story="时间判断先看事情是否已经启动（"+e(0)+"），再看什么消息、邀约或手续会触发下一步（"+e(1)+"）。第三张是主要延迟因素（"+e(2)+"），第四张提示下一阶段能观察到的信号（"+e(3)+"）。";
  story+="第五张给出时间节奏（"+e(4)+"），应结合前面的触发和延迟理解：快节奏表示条件可能较快出现，慢节奏更像等待流程或现实条件成熟，不机械换算成具体日期。";
 }else{
  const m=Math.floor((cs.length-1)/2),z=cs.length-1;
  story="把这次"+(d==="love"?"感情":domains[d][0])+"问题放进现实过程：开头由"+n(0)+"带出"+e(0)+"；推进到中段，关键转折落在"+n(m)+"，表现为"+e(m)+"；最后由"+n(z)+"收束，显示"+e(z)+"。中途若出现沟通、手续、资金或现实安排变化，应重新核对后续走向，而不是只凭结果牌定论。";
 }
 // Question-intent layer: identical cards must tell a different event story when the user asks a different question.
 const roles=cs.map((c,i)=>({card:c,index:i,role:positionRole(positionLabel(spread,i,d),spread,i),impact:cardImpact(c,d).value,label:positionLabel(spread,i,d)}));
 const pick=(wanted,reverse=false)=>{const xs=roles.filter(x=>wanted.includes(x.role));return reverse?xs[xs.length-1]||null:xs[0]||null;};
 const describe=x=>x?("第"+(x.index+1)+"张「"+x.card.name+"」"+e(x.index)):"牌阵没有单独设置这一职责位";
 const resultSlot=pick(["outcome"],true)||roles[roles.length-1];
 const riskSlots=roles.filter(x=>x.role==="risk"||x.impact<0).slice(0,2);
 const supportSlots=roles.filter(x=>["support","opportunity","trigger","action","contract","collection"].includes(x.role)&&x.impact>0).slice(0,2);
 const triggerSlots=roles.filter(x=>x.role==="trigger");
 let intentStory="";
 if(analysis.intent==="success"){
  const domainScene={love:"关系能否从好感、接触走到明确交往",work:"机会能否经过面试反馈、岗位确认和书面条件后真正录用",money:"收入或回款能否扣除支出后真正留在手里",exam:"复习掌握能否转化为临场答题和正式成绩",car:"车源、车况、预算、贷款与交付能否逐项谈妥",home:"房屋实况、资金、合同和交接能否全部落实",investment:"收益机会能否经受风险、流动性和退出条件检验",travel:"交通、手续和行程安排能否衔接并按计划成行"}[d]||"事情能否从机会推进到最后落实";
  intentStory="【按成功问题推演】这次真正要回答的是："+domainScene+"。结果落点由"+describe(resultSlot)+"决定";
  if(supportSlots.length)intentStory+="；能把事情往前推的条件是"+supportSlots.map(describe).join("，");
  if(riskSlots.length)intentStory+="；最容易让结果落空或延期的环节是"+riskSlots.map(describe).join("，");
  intentStory+="。所以不能只看到中途出现机会就说成功，必须确认结果位所代表的最后一步是否兑现。";
 }else if(analysis.intent==="suitability"){
  const domainFit={love:"双方的相处方式、关系期待与投入是否匹配",work:"岗位内容、薪酬、团队环境和长期发展是否值得接受",money:"收入稳定性、资金占用和实际支出是否在承受范围内",exam:"目标难度、备考基础、时间投入与通过收益是否匹配",car:"车况、总价、贷款压力、养车成本和实际需求是否匹配",home:"房屋条件、地段、产权、贷款与长期居住需求是否匹配",investment:"标的风险、资金期限、波动承受力和退出机制是否匹配"}[d]||"机会、成本、风险和长期承受能力是否匹配";
  intentStory="【按适合性问题推演】这次不是问能不能办成，而是问："+domainFit+"。可利用的条件是"+(supportSlots.map(describe).join("；")||"牌面暂未显示明确助力")+"；需要付出的代价或承受的风险是"+(riskSlots.map(describe).join("；")||"牌面未突出明显风险")+"。即使结果位有利，也不代表这件事一定适合长期选择；关键是风险和成本是否在你能接受的范围内。";
 }else if(analysis.intent==="action"){
  const actionSlot=pick(["action"],true)||pick(["trigger"],true)||resultSlot;
  const triggerSlot=pick(["trigger"]);
  intentStory="【按实际行动问题推演】这次判断的不是对方心里有没有想法，而是"+(analysis.intentEvidence?.actionSubject||"相关行动")+"会不会发生。行动线索集中在"+describe(actionSlot)+"；可能促成行动的契机是"+describe(triggerSlot)+"；最后是否真正做出来，仍要回到"+describe(resultSlot)+"。";
  if(riskSlots.length)intentStory+="目前最可能让行动停在口头或想法阶段的是"+riskSlots.map(describe).join("；")+"。";
  intentStory+="现实中要以主动联系、明确邀约、正式回复、付款或交付等可观察动作作为验证。";
 }else if(analysis.intent==="feelings"){
  const warm=roles.filter(x=>[9,18,24,25,30,31,32].includes(x.card.id));
  const reserve=roles.filter(x=>[6,7,8,21,23,36].includes(x.card.id));
  intentStory="【按情感态度问题推演】牌面中的情绪线索主要来自"+(warm.map(describe).slice(0,2).join("；")||"没有集中出现的情感牌")+"；保留、顾虑或距离感来自"+(reserve.map(describe).slice(0,2).join("；")||"没有特别突出的防备信号")+"。这更适合描述对方可能呈现的情绪状态，不能当作对方亲口承认；是否愿意发展关系，还要看后续行动位和结果位。";
 }else if(analysis.intent==="timing"){
  const tempo=cs.map((c,i)=>({card:c,index:i})).filter(x=>x.card.tempo==="快"||x.card.tempo==="慢");
  const fast=tempo.filter(x=>x.card.tempo==="快").length,slow=tempo.filter(x=>x.card.tempo==="慢").length;
  const pace=fast>slow?"整体节奏偏快，触发条件出现后较容易较快推进":slow>fast?"整体节奏偏慢，更像先经历等待、流程或现实条件成熟":"整体节奏中等，通常要先出现信号，再逐步落实";
  intentStory="【按时间问题推演】最值得观察的启动信号是"+(triggerSlots.map(describe).join("；")||describe(roles[0]))+"；主要拖延因素是"+(riskSlots.map(describe).join("；")||"牌面没有指出单一的强延迟点")+"。"+pace+"。最终阶段由"+describe(resultSlot)+"收束。这里给的是节奏和触发条件，不把牌速硬换算成没有依据的具体日期。";
 }
 if(intentStory)story+=" "+intentStory;
 const conflict=analysis.contradictions?.conflicts?.length||["critical_blockers","mixed","blocked","late_block"].includes(analysis.contradictions?.level);
 return story+(conflict?" 这条发展线并非毫无阻力：牌阵出现相互牵制的信号，要把过程卡点与最后结果分开看。":" 以上是牌面组合给出的情境推演，不代表现实必然照此发生；应以实际消息、行动、手续、资金或可核实环境变化为准。");
}
function spreadStructureAnalysis(cs,spread,d,weighted){
 const grid=spread==="nine";
 const geometry=grid
  ?{type:"3×3九宫格",axes:[{name:"横向发展",indexes:[[0,1,2],[3,4,5],[6,7,8]]},{name:"纵向根基",indexes:[[0,3,6],[1,4,7],[2,5,8]]},{name:"对角观察",indexes:[[0,4,8],[2,4,6]]}]}
  :spread==="decision"
   ?{type:"双方案对照",axes:[{name:"方案A",indexes:[[0,1]]},{name:"方案B",indexes:[[2,3]]},{name:"决策取舍",indexes:[[0,1,4],[2,3,4]]}]}
   :{type:"按牌阵牌位职责推演",axes:[{name:"牌阵主序",indexes:[cs.map((_,i)=>i)]}]};
 const relations=[];
 const usedPairs=new Set();
 const addRelation=(a,b,label)=>{
  const key=a+":"+b+":"+label;if(usedPairs.has(key))return;usedPairs.add(key);
  const reading=pairRead(cs[a],cs[b],d);
  relations.push({from:a+1,to:b+1,label,cards:reading.cards,meaning:reading.meaning,source:reading.source});
 };
 if(grid){
  for(let r=0;r<3;r++)for(let c=0;c<3;c++){
   const at=r*3+c;if(c<2)addRelation(at,at+1,"横向相邻");
   if(r<2)addRelation(at,at+3,"纵向相邻");
  }
  addRelation(0,4,"左上至中心");addRelation(4,8,"中心至右下");
  addRelation(2,4,"右上至中心");addRelation(4,6,"中心至左下");
 }else if(spread==="decision"){
  addRelation(0,1,"方案A条件到趋势");addRelation(2,3,"方案B条件到趋势");
  addRelation(1,4,"方案A趋势与决策因素");addRelation(3,4,"方案B趋势与决策因素");
 }else{
  for(let i=0;i<cs.length-1;i++)addRelation(i,i+1,"前后相邻");
 }
 const axisReadings=geometry.axes.map(axis=>{
  const lines=axis.indexes.map(indexes=>indexes.map(i=>cs[i].name).join(" → "));
  const details=axis.indexes.map(indexes=>{
   const pairs=[];for(let i=0;i<indexes.length-1;i++){
    const a=indexes[i],b=indexes[i+1],r=pairRead(cs[a],cs[b],d);pairs.push(r.meaning);
   }
   return {positions:indexes.map(i=>i+1),cards:indexes.map(i=>cs[i].name),pairMeanings:pairs};
  });
  return {name:axis.name,lines,details};
 });
 const roleStages=[];
 const buckets=[["起因与现状",["neutral","motivation","person","location","opportunity"]],["触发与行动",["trigger","action","movement","negotiation"]],["现实条件与阻碍",["risk","expense","contract","evidence"]],["支持与落实",["support","collection","outcome"]]];
 for(const [name,roles] of buckets){
  const entries=weighted.filter(x=>roles.includes(x.role)).map(x=>({position:x.positionNumber,label:x.position,role:x.role,card:x.card,note:x.note,impact:x.value}));
  if(entries.length)roleStages.push({name,entries,reading:name+"："+entries.map(x=>x.label+"落"+x.card+"（"+x.note+"）").join("；")});
 }
 const tripletIndexes=[];
 const addTriplet=(indexes,label)=>{if(indexes.length!==3)return;const key=indexes.join("-");if(!tripletIndexes.some(x=>x.key===key))tripletIndexes.push({key,indexes,label});};
 if(grid){
  [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]].forEach((x,i)=>addTriplet(x,["第一横排","第二横排","第三横排","第一纵列","第二纵列","第三纵列","左上至右下斜线","右上至左下斜线"][i]));
 }else if(spread==="decision"){
  addTriplet([0,1,4],"方案A与共同取舍");addTriplet([2,3,4],"方案B与共同取舍");
 }else{
  for(let i=0;i<cs.length-2;i++)addTriplet([i,i+1,i+2],"连续事件段");
 }
 const tripletChains=tripletIndexes.map((x,i)=>({label:x.label,positions:x.indexes.map(n=>n+1),cards:x.indexes.map(n=>cs[n].name),...tripletRead(cs[x.indexes[0]],cs[x.indexes[1]],cs[x.indexes[2]],d,i)}));
 const ledger=weighted.map(x=>({position:x.positionNumber,card:x.card,role:x.role,rawImpact:x.rawValue,positionImpact:x.value,weight:x.scoreWeight,usedOnce:true}));
 const roleCounts=Object.fromEntries([...new Set(weighted.map(x=>x.role))].map(role=>[role,weighted.filter(x=>x.role===role).length]));
 const relationNarrative=relations.map(x=>"第"+x.from+"张"+x.cards[0]+"→第"+x.to+"张"+x.cards[1]+"（"+x.label+"）："+x.meaning).join("；");
 const tripletNarrative=tripletChains.map(x=>x.label+"（"+x.positions.join("、")+"位）："+x.reading).join("；");
 const structuralNarrative=(grid?"九宫结构核对：中心第5张为核心，横向观察同层条件，纵向观察背景到结果，斜线只作补充呼应；":spread==="decision"?"双方案结构核对：A方案第1、2张与B方案第3、4张分别比较，第5张只作为共同取舍条件；":"牌阵结构核对：每张牌先按自身牌位承担职责，再结合相邻牌的先后关系推演，不把所有牌简单累加成吉凶数量。")
  + "事件分层："+roleStages.map(x=>x.reading).join("。")+"。"
  + "结构轴线："+axisReadings.map(x=>x.name+"（"+x.lines.join("；")+"）").join("；")+"。牌间关系："+relationNarrative+"。三牌事件段："+tripletNarrative+"。";
 return {geometry,axisReadings,relations,relationNarrative,tripletChains,tripletNarrative,roleStages,evidenceLedger:ledger,roleCounts,structuralNarrative,method:"每张牌以唯一牌位编号记账；相邻组合和交叉轴线用于解释关系，不重复计入总分。"};
}

function buildSpreadEventModel(cs,spread,d){
 const labels=spreadDefinitions[spread]?.positions||extraSpreadDefinitions[spread]?.positions||[];
 const specs={
  three:[["起因到结果",[0,1,2]]],
  five:[["当前条件与主要矛盾",[0,1,2]],["阻碍如何影响行动与结果",[2,3,4]]],
  seven:[["事情如何启动",[0,1,2]],["外部变化与主要阻碍",[2,3,4]],["阻碍之后如何推进",[4,5,6]]],
  nine:[["上排：背景与外部条件",[0,1,2]],["中排：当前核心与临近变化",[3,4,5]],["下排：应对资源与结果趋势",[6,7,8]],["左列：背景到可用资源",[0,3,6]],["中列：潜在因素到发展基础",[1,4,7]],["右列：外部环境到结果",[2,5,8]]],
  decision:[["A方案：条件、趋势与共同取舍",[0,1,4]],["B方案：条件、趋势与共同取舍",[2,3,4]]],
  timing:[["事件启动、触发与延迟",[0,1,2]],["延迟之后的信号与时间窗口",[2,3,4]]],
  lost:[["物品状态与原处环境",[0,1,2]],["环境线索与移动／经手因素",[2,3,4]],["移动线索到寻找方向",[4,5,6]],["寻找阻碍与找回趋势",[6,7,8]]],
  work:[["职业处境、岗位机会与招聘方",[0,1,2]],["招聘方、竞争因素与自身优势",[2,3,4]],["优势如何面对阻碍并推动沟通",[4,5,6]],["沟通、合同条件与最终落实",[6,7,8]]],
  money:[["当前资金与收入来源",[0,1,2]],["进账如何被支出与损耗影响",[2,3,4]],["损耗、回款与可用资源",[4,5,6]],["资源、风险控制与财务趋势",[6,7,8]]],
  exam:[["基础、掌握程度与复习效率",[0,1,2]],["复习效率、薄弱环节与考试条件",[2,3,4]],["考试条件、临场表现与准备",[4,5,6]],["准备、提升重点与成绩趋势",[6,7,8]]],
  car:[["购车需求、预算与车源",[0,1,2]],["车源、车辆状况与卖方",[2,3,4]],["卖方、贷款手续与价格谈判",[4,5,6]],["谈价、交付安排与交易结果",[6,7,8]]],
  travel:[["出行准备、交通与外部环境",[0,1,2]],["外部环境、预订手续与延误风险",[2,3,4]],["风险变化、行程调整与能否成行",[4,5,6]]],
  relationship:[["双方处境与各自诉求",[0,1,2]],["对方态度与双方实际互动",[1,3,4]],["互动、阻碍与近期走向",[4,5,6]]],
  feelings:[["表层态度、关注点与内在动机",[0,1,2]],["动机、顾虑与可观察表现",[2,3,4]]],
  contact:[["对方状态、联系意愿与阻碍",[0,1,2]],["阻碍、触发契机与实际联系结果",[2,3,4]]],
  reconciliation:[["双方状态与关系根源",[0,1,2]],["关系根源、情感连接与现实阻碍",[2,3,4]],["情感连接、阻碍与复合趋势",[4,5,6]]],
  romance:[["当前状态、桃花信号与相识场景",[0,1,2]],["相识场景、对象特征与互动契机",[2,3,4]],["互动契机、时间阻力与恋爱结果",[4,5,6]]],
  thirdparty:[["关系现状、对方态度与外部迹象",[0,1,2]],["外部迹象、实际互动与信息透明度",[2,3,4]],["信息透明度、竞争因素与现实核验",[4,5,6]],["现实核验、风险与关系趋势",[6,7,8]]],
  housing:[["居住需求、预算与房源",[0,1,2]],["房源、房屋状况与卖方配合",[2,3,4]],["卖方、合同手续与交易阻碍",[4,5,6]],["阻碍、时间安排与最终落实",[6,7,8]]],
  investment:[["资金、标的与市场环境",[0,1,2]],["市场环境、收益来源与主要风险",[2,3,4]],["风险、流动性与信息判断",[4,5,6]],["信息依据、退出条件与交易趋势",[6,7,8]]],
  petlost:[["宠物状态、熟悉范围与藏身环境",[0,1,2]],["藏身环境、周边空间与接触者",[2,3,4]],["接触者、移动方向与优先搜索区域",[4,5,6]],["搜索区域、现实阻碍与寻回趋势",[6,7,8]]]
 };
 const groups=specs[spread]||[["事件起点、过程与结果",Array.from({length:cs.length},(_,i)=>i).slice(0,3)]];
 const stages=groups.map(([name,indexes],n)=>{
  const cardsAt=indexes.map(i=>cs[i]);
  const positions=indexes.map(i=>({position:i+1,label:labels[i]||("第"+(i+1)+"张"),card:cs[i].name,role:positionRole(labels[i]||"",spread,i),meaning:consultationCardMeaning(cs[i],d,labels[i]||("第"+(i+1)+"张"),spread,i),impact:cardImpact(cs[i],d).value}));
  const combined=cardsAt.length===3?tripletRead(cardsAt[0],cardsAt[1],cardsAt[2],d,n):cardsAt.length===2?pairRead(cardsAt[0],cardsAt[1],d):null;
  const positionNarrative=positions.map(x=>"第"+x.position+"位「"+x.label+"」落「"+x.card+"」"+(x.role==="risk"?"，承担风险核验":x.role==="outcome"?"，承担结果落点":x.role==="support"?"，承担助力条件":x.role==="trigger"?"，承担事件触发":"，承担背景或过程说明")+"："+x.meaning).join("；");
  const reading=(combined?combined.reading:positions.map(x=>x.label+"落"+x.card+"，"+x.meaning).join("；"))+" 结合牌位职责核对："+positionNarrative+"。";
  const riskPositions=positions.filter(x=>x.role==="risk"&&x.impact<0).map(x=>({position:x.position,card:x.card,role:x.role}));
  const outcomePositions=positions.filter(x=>x.role==="outcome").map(x=>({position:x.position,card:x.card,impact:x.impact}));
  return{name,positions:positions.map(x=>x.position),cards:cardsAt.map(x=>x.name),reading,flow:combined?.flow||"牌位核验",source:combined?.source||"position-based",details:positions,riskPositions,outcomePositions};
 });
 const covered=[...new Set(stages.flatMap(x=>x.positions))].sort((a,b)=>a-b);
 const uncovered=cs.map((_,i)=>i+1).filter(n=>!covered.includes(n));
 const coverageNote=uncovered.length?"另有第"+uncovered.join("、")+"张为独立核验位："+uncovered.map(n=>labels[n-1]+"落"+cs[n-1].name).join("；")+"。":"所有牌位均已进入至少一条事件关系链。";
 const narrative=stages.map((x,i)=>"第"+(i+1)+"段「"+x.name+"」："+x.reading).join(" ");
 return{spread,domain:d,stages,coveredPositions:covered,uncoveredPositions:uncovered,coverageNote,narrative,method:"双牌按先后顺序解释起因与落点；三牌按起点、转折、结果组织为事件句。不同轴线只作结构互证，同一实体牌不重复计分。"};
}

function spreadAnalysis(cs,spread,d,q){
 const intent=questionIntent(q), impacts=cs.map(c=>cardImpact(c,d));
 const criticalIndexes=criticalPositionsBySpread[spread]||[];
 const weighted=impacts.map((x,i)=>{
  const position=positionLabel(spread,i,d),role=positionRole(position,spread,i);
  // rawValue保留牌本身极性；value体现牌与牌位职责的匹配度，风险位的正牌代表缓解风险而非额外加分，支持位的负牌则加重问题。
  let value=x.value;
  if(role==="risk"&&value>0)value=0;
  if(role==="support"&&value<0)value=-2;
  if(role==="outcome")value*=2;
  const scoreWeight=criticalIndexes.includes(i)?1.5:1;
  return{card:cs[i].name,position,positionNumber:i+1,value,rawValue:x.value,note:x.note,role,weight:1,scoreWeight,critical:criticalIndexes.includes(i),cardId:cs[i].id};
 });
 const points=weighted.reduce((n,x)=>n+x.value*x.scoreWeight,0);
 const totalWeight=weighted.reduce((n,x)=>n+x.scoreWeight,0);
 const scoreRatio=totalWeight?points/totalWeight:0;
 const crossPosition=crossPositionAnalysis(cs,spread,weighted);
 const structural=spreadStructureAnalysis(cs,spread,d,weighted);
 const contradictions=contradictionAnalysis(cs,spread,weighted,intent,crossPosition);
 const gridAnalysis=spread==="nine"?nineGridAnalysis(cs,d):null;
 const blockers=weighted.filter(x=>x.value<0),supports=weighted.filter(x=>x.value>0);
 const outcomeCard=cs[cs.length-1],outcomeImpact=cardImpact(outcomeCard,d).value;
 const domainEvidenceMap={
  work:{positive:[14,15,19,27,31,33,35],risk:[6,7,8,10,21,23,36]},
  money:{positive:[15,27,31,33,34],risk:[6,8,10,21,23,36]},
  exam:{positive:[16,26,27,31,33],risk:[6,8,11,12,21,23,36]},
  car:{positive:[3,15,19,25,27,31,33,34,35],risk:[6,7,8,10,21,23,36]},
  home:{positive:[4,15,17,19,25,27,31,33,34,35],risk:[6,8,10,21,23,36]},
  investment:{positive:[15,16,26,27,31,33,34],risk:[6,7,8,10,21,23,36]},
  love:{positive:[9,18,24,25,27,30,31,33],risk:[6,7,8,11,21,23,36]},
  travel:{positive:[2,3,9,17,20,27,31,33],risk:[6,8,10,21,23,36]},
  lost:{positive:[1,4,18,20,27,33],risk:[6,8,10,21,23,36]},
  petlost:{positive:[4,5,18,20,27,33],risk:[6,7,8,10,21,23,36]},
  general:{positive:[1,2,9,12,17,27,31,33],risk:[6,7,8,10,21,23,36]}
 };
 const domainEvidenceRule=domainEvidenceMap[d]||domainEvidenceMap.general;
 const domainEvidence=weighted.map((x,i)=>({...x,cardId:cs[i].id})).filter(x=>domainEvidenceRule.positive.includes(x.cardId)||domainEvidenceRule.risk.includes(x.cardId));
 const domainPositive=domainEvidence.filter(x=>domainEvidenceRule.positive.includes(x.cardId));
 const domainRisk=domainEvidence.filter(x=>domainEvidenceRule.risk.includes(x.cardId));
 // 过程风险必须落在风险职责位或关键核验位才升级为事件阻碍，避免仅凭牌名把任意位置都判凶。
 const stageRisk=weighted.map((x,i)=>({...x,cardId:cs[i].id})).filter((x,i)=>i<cs.length-1&&x.rawValue<0&&domainEvidenceRule.risk.includes(x.cardId)&&(x.role==="risk"||x.critical));
 const stageSupport=weighted.map((x,i)=>({...x,cardId:cs[i].id})).filter((x,i)=>i<cs.length-1&&x.rawValue>0&&domainEvidenceRule.positive.includes(x.cardId)&&["support","action","trigger","opportunity","contract","collection"].includes(x.role));
 const outcomeAssessment={
  domain:d,outcomeCard:outcomeCard.name,outcomeValue:outcomeImpact,
  criticalBlockers:(crossPosition.criticalBlockers||[]).map(x=>({position:x.positionNumber,card:x.card,note:x.note,role:x.role})),
  positiveProcess:domainPositive.map(x=>({position:x.positionNumber,card:x.card,note:x.note,role:x.role})),
  riskProcess:domainRisk.map(x=>({position:x.positionNumber,card:x.card,note:x.note,role:x.role})),
  stageRiskEvidence:stageRisk.map(x=>({position:x.positionNumber,card:x.card,note:x.note,role:x.role,critical:x.critical})),
  stageSupportEvidence:stageSupport.map(x=>({position:x.positionNumber,card:x.card,note:x.note,role:x.role})),
  rule:"结果位决定趋势方向；关键阻碍与落在风险职责位的领域风险共同核验能否落地；其他过程牌只作条件证据，不以吉牌数量代替现实核验。"
 };
 const roleGroups=Object.fromEntries(["action","trigger","risk","support","outcome","contract","evidence"].map(role=>[role,weighted.map((x,i)=>({...x,card:cs[i]})).filter(x=>x.role===role)]));
 const outcomeSlots=roleGroups.outcome.length?roleGroups.outcome:[{...weighted[weighted.length-1],card:cs[cs.length-1]}];
 const actionSignalIds=[1,2,9,12,17,18,24,27,31,33],blockedSignalIds=[6,7,8,21,23,36];
 const roleCrossCheck={
  action:roleGroups.action.map(x=>({position:x.positionNumber,card:x.card.name,signal:actionSignalIds.includes(x.card.id)?1:blockedSignalIds.includes(x.card.id)?-1:0})),
  trigger:roleGroups.trigger.map(x=>({position:x.positionNumber,card:x.card.name,signal:actionSignalIds.includes(x.card.id)?1:blockedSignalIds.includes(x.card.id)?-1:0})),
  risks:roleGroups.risk.map(x=>({position:x.positionNumber,card:x.card.name,impact:x.value})),
  outcome:outcomeSlots.map(x=>({position:x.positionNumber,card:x.card.name,impact:x.value,signal:actionSignalIds.includes(x.card.id)?1:blockedSignalIds.includes(x.card.id)?-1:0})),
  note:"所有牌阵统一核对行动位、触发位、风险位与结果位；结果牌不能覆盖前面尚未解决的阻碍。"
 };
 const roleCrossNarrative="牌位交叉核验：行动位"+(roleCrossCheck.action.map(x=>x.card).join("、")||"未单独设置")+"；触发位"+(roleCrossCheck.trigger.map(x=>x.card).join("、")||"未单独设置")+"；风险位"+(roleCrossCheck.risks.map(x=>x.card).join("、")||"不突出")+"；结果位"+outcomeSlots.map(x=>x.card.name).join("、")+"。";
 let verdict=scoreRatio>=0.22?"整体条件偏向有利":scoreRatio<=-0.22?"整体条件偏向受阻":"利弊并见，暂不宜下绝对结论";
 let intentEvidence=null;
 if(intent==="action"){
  const active=[1,9,12,17,27,31,33],passive=[6,7,8,21,23,36];
  if(spread==="contact"&&cs.length===5){
   const desire=cs[1],obstacle=cs[2],trigger=cs[3],outcome=cs[4];
   const desireScore=active.includes(desire.id)?1:passive.includes(desire.id)?-1:0;
   const obstacleScore=passive.includes(obstacle.id)?-1:active.includes(obstacle.id)?1:0;
   const triggerScore=active.includes(trigger.id)?1:passive.includes(trigger.id)?-1:0;
   const outcomeScore=active.includes(outcome.id)?2:passive.includes(outcome.id)?-2:0;
   const total=desireScore+obstacleScore+triggerScore+outcomeScore;
   intentEvidence={desire:desire.name,obstacle:obstacle.name,trigger:trigger.name,outcome:outcome.name,score:total};
   verdict=total>=2?"对方有联系意愿，且近期存在实际行动或消息落地的迹象":total<=-2?"联系意愿或行动条件偏弱，近期更像观望、拖延或保持距离":"存在联系可能，但意愿、触发条件或最终行动尚未同时形成";
  }else{
   const subject=actionSubject(q),last=cs[cs.length-1];
   const signals={
    "联系或见面":{good:[1,9,12,18,24,27,31,33],bad:[6,7,8,21,23,36]},
    "回复消息":{good:[1,12,27,31,33],bad:[6,7,8,21,23,36]},
    "付款":{good:[1,15,27,31,33,34],bad:[6,7,8,21,23,36]},
    "交付":{good:[1,17,27,31,33,35],bad:[6,8,10,21,23,36]},
    "录用或录取通知":{good:[1,14,15,19,27,31,33,35],bad:[6,8,21,23,36]},
    "推进事情":{good:[1,2,9,12,17,27,31,33],bad:[6,7,8,21,23,36]},
    "实际行动":{good:active,bad:passive}
   };
   const rule=signals[subject]||signals["实际行动"];
   const signal=c=>rule.good.includes(c.id)?1:rule.bad.includes(c.id)?-1:0;
   const actionSlots=weighted.map((x,i)=>({...x,card:cs[i]})).filter(x=>x.role==="action");
   const triggerSlots=weighted.map((x,i)=>({...x,card:cs[i]})).filter(x=>x.role==="trigger");
   const actionScore=actionSlots.reduce((n,x)=>n+signal(x.card)*2,0);
   const triggerScore=triggerSlots.reduce((n,x)=>n+signal(x.card),0);
   const processCards=cs.slice(0,-1).filter((c,i)=>weighted[i].role!=="action"&&weighted[i].role!=="trigger");
   const processScore=processCards.reduce((n,c)=>n+signal(c)*0.5,0);
   const outcomeScore=signal(last)*2;
   const total=actionScore+triggerScore+processScore+outcomeScore;
   intentEvidence={actionPositions:actionSlots.map(x=>({position:x.positionNumber,label:x.position,card:x.card.name,signal:signal(x.card)})),triggerPositions:triggerSlots.map(x=>({position:x.position,card:x.card.name,signal:signal(x.card)})),processScore,outcome:last.name,outcomeScore,total,actionSubject:subject};
   verdict=total>=2?"牌面显示"+subject+"有较明确的行动条件，且结果位提供支持；仍以实际发生为准":total<=-2?"目前"+subject+"的行动条件偏弱，行动位或结果位受到拖延、顾虑或现实阻碍":"存在"+subject+"的可能，但行动意愿、触发条件与最后落实尚未形成一致信号";
  }
 }else if(intent==="thirdparty"){
  const has=ids=>c=>ids.includes(c.id);
  const thirdPartySignals=cs.map((c,i)=>({card:c.name,position:i+1,role:weighted[i].role})).filter(x=>[7,12,20,32].includes(cs[x.position-1].id));
  const interaction=cs.map((c,i)=>({card:c.name,position:i+1})).filter(x=>[12,18,20,25,27].includes(cs[x.position-1].id));
  const opacity=cs.map((c,i)=>({card:c.name,position:i+1})).filter(x=>[6,7,26,27,32].includes(cs[x.position-1].id));
  const evidenceSlot=spread==="thirdparty"?{card:cs[6].name,position:7}:null;
  const outcome=cs[cs.length-1];
  const channelCount=[thirdPartySignals.length>0,interaction.length>0,opacity.length>0,evidenceSlot&&[19,26,27,33].includes(cs[6].id)].filter(Boolean).length;
  intentEvidence={thirdPartySignals,interaction,opacity,evidenceSlot,outcome:outcome.name,independentChannels:channelCount,proofRequired:true,warning:"牌面没有任何一张牌能证明现实中的出轨或第三者；所谓证据位只是提醒核查，不是事实证明。"};
  verdict=channelCount>=3?"多条关系线索在不同牌位呼应，值得核实关系边界、沟通时间线与现实行为；但仍不能据此认定第三者，牌面不是现实事实证明":channelCount>=2?"出现部分复杂社交或信息不透明信号，但证据链不完整，不能据此认定存在第三者":"第三方线索不集中，当前牌面不足以支持存在第三者的判断";
 }else if(intent==="reconciliation"){
  const root=spread==="reconciliation"?cs[3]:null,link=spread==="reconciliation"?cs[4]:null,block=spread==="reconciliation"?cs[5]:null,out=cs[cs.length-1];
  const rootObstructed=!!(root&&[6,7,8,11,21,23,36].includes(root.id));
  const rootRepair=!!(root&&[1,9,12,18,27,31,33].includes(root.id));
  const emotionalTie=!!(link&&[18,24,25,30,32].includes(link.id));
  const contactEvidence=!!(link&&[1,12,27,33].includes(link.id));
  const blocked=!!(block&&[6,7,8,11,21,23,36].includes(block.id));
  const outcomeSupport=[1,2,9,12,18,24,25,27,31,33].includes(out.id),outcomeBlock=[6,8,21,23,36].includes(out.id);
  const channels=[emotionalTie,contactEvidence,rootRepair,outcomeSupport].filter(Boolean).length;
  intentEvidence={root:root?.name||null,rootObstructed,rootRepair,connection:link?.name||null,emotionalTie,contactEvidence,blocker:block?.name||null,blocked,outcome:out.name,outcomeSupport,outcomeBlock,independentChannels:channels};
  verdict=blocked||rootObstructed||outcomeBlock?"即使仍有感情牵连，分开根源、现实阻碍或结果位仍未打通；短期复合条件偏弱":channels>=3?"情感连接、沟通修复与结果信号有多处呼应，存在重新建立关系的空间，但仍需双方持续行动":emotionalTie?"仍可能有牵挂，但情感连接尚未转化为足够明确的沟通和复合条件":"复合依据不足，不能只凭单张感情牌推断会重新在一起";
 }else if(intent==="comparison"||spread==="decision"){
  if(spread==="decision"&&cs.length===5){
   const a=cardImpact(cs[0],d).value+2*cardImpact(cs[1],d).value;
   const b=cardImpact(cs[2],d).value+2*cardImpact(cs[3],d).value;
   intentEvidence={optionA:a,optionB:b,decisionFactor:cs[4].name};
   verdict=a>b?"A方案的条件与发展落点更有利":b>a?"B方案的条件与发展落点更有利":"两个方案各有得失，暂时没有足够证据支持单方面选择";
  }else verdict="这是比较型问题，需要把每个选项的条件、代价和结果位逐项对应；当前牌阵未提供完整的A/B对应结构";
 }else if(intent==="feelings"){
  const warmth=cs.slice(0,-1).filter(c=>[9,18,24,25,30,31,32].includes(c.id)).length;
  const reserve=cs.slice(0,-1).filter(c=>[6,7,8,21,23,36].includes(c.id)).length;
  const behavior=cs[cs.length-1],behaviorWarm=[9,12,18,24,27,31,33].includes(behavior.id),behaviorCold=[6,8,21,23,36].includes(behavior.id);
  intentEvidence={warmth,reserve,observableBehavior:behavior.name};
  verdict=warmth>reserve&&behaviorWarm?"有好感或情绪牵连，而且近期行为有机会表现出来":reserve>warmth||behaviorCold?"顾虑、防备或现实距离更突出，内心感受不能直接等同于愿意靠近":"态度并不单一，可能有情绪但表达克制，需观察后续互动";
 }else if(intent==="suitability"){
  verdict=points>=2?"条件整体较合适，但仍要核对成本与细节":points<=-2?"目前条件不够理想，主要风险不宜忽略":"并非完全不可行，关键取决于阻碍能否解决";
 }else if(intent==="timing"){
  if(spread==="timing"&&cs.length===5){
   const trigger=cs[1],delay=cs[2],window=cs[4];
   const triggerScore=[1,2,9,10,12,27].includes(trigger.id)?1:0;
   const delayScore=[6,8,21,23,36].includes(delay.id)?-2:0;
   const windowScore=window.tempo==="快"?2:window.tempo==="慢"?-1:0;
   const total=triggerScore+delayScore+windowScore;
   intentEvidence={trigger:trigger.name,delay:delay.name,window:window.name,triggerScore,delayScore,windowScore,total};
   verdict=total>=2?"触发条件较近，窗口打开后有望较快出现结果":total<=-2?"时间明显受延迟因素牵制，需先等阻碍松动":"时间节奏偏渐进，关键看触发因素何时出现、延迟因素能否解除";
  }else{
   const fast=cs.filter(c=>c.tempo==="快").length,slow=cs.filter(c=>c.tempo==="慢").length;
   const final=cs[cs.length-1];
   intentEvidence={fastCards:fast,slowCards:slow,finalCard:final.name};
   verdict=slow>fast+1||[8,21,36].includes(final.id)?"时间容易延后，先处理停滞因素":fast>=2||[1,2,9,12,27,31].includes(final.id)?"近期存在触发点，留意消息、邀约或手续动静":"节奏偏渐进，需要等待条件逐步成熟";
  }
 }else if(intent==="location"){
  verdict=d==="petlost"?"宠物位置不能只靠牌面锁定；先回到最后出现地点，检查附近可藏身空间，并同步询问邻里、商户、兽医与收容机构。":cs.some(c=>[4,19,20,23,27].includes(c.id))?"牌面给出可追查的具体环境线索，优先按相关场景排查": "位置线索暂不集中，需结合最后出现地点继续缩小范围";
 }
 if(intent==="success"){
  const hard=outcomeAssessment.criticalBlockers;
  const processRisk=outcomeAssessment.riskProcess;
  const processGood=outcomeAssessment.positiveProcess;
  if(outcomeImpact<0)verdict="结果位「"+outcomeCard.name+"」偏受阻，"+domains[d][2]+"；先处理"+(hard.map(x=>x.card).join("、")||processRisk.slice(0,2).map(x=>x.card).join("、")||"最后落实环节")+"，不能把过程中的机会当成成功";
  else if(hard.length>=2)verdict="结果位虽有正面信号，但多个关键检查位同时受阻："+hard.map(x=>x.card).join("、")+"；当前属于有机会却难顺利落地，必须先逐项排除卡点";
  else if(outcomeImpact>0&&hard.length===1)verdict="结果位有利，但关键环节尚未打通："+hard[0].position+"位"+hard[0].card+"仍是必须解决的卡点；属于有机会、需先排除阻碍";
  else if(outcomeImpact>0&&stageRisk.length>=2)verdict="结果位虽偏有利，但过程中的"+stageRisk.slice(0,3).map(x=>x.positionNumber+"位"+x.card).join("、")+"同时落在关键风险职责上；目前是有机会但过程不稳，必须先处理这些现实卡点，不能直接判定成功";
  else if(outcomeImpact>0&&stageRisk.length===1)verdict="结果位偏有利，"+domains[d][1]+"；但第"+stageRisk[0].positionNumber+"位"+stageRisk[0].card+"显示一个尚未解决的过程风险，属于有机会、需带条件推进，不能把结果牌当作流程已经完成";
  else if(outcomeImpact>0)verdict="结果位偏有利，"+domains[d][1]+"；"+(processGood.length?"过程牌也出现"+processGood.slice(0,3).map(x=>x.card).join("、")+"等领域条件支持":"但过程证据尚不充分")+",最终仍以实际通知、付款、成绩、签约或交付为准";
  else verdict="结果位没有给出明确的成败信号，当前条件仍未定型；需要核实"+(processRisk.slice(0,2).map(x=>x.card).join("、")||"关键流程")+"，再判断能否落实";
 }
 if(["general","suitability"].includes(intent)&&(crossPosition.level==="critical_blockers"||crossPosition.level==="mixed"||crossPosition.level==="blocked")){
  verdict=crossPosition.level==="critical_blockers"?"关键环节存在多处阻碍，暂不能判为顺利":crossPosition.level==="mixed"?"有望推进，但关键环节尚未打通": "关键环节与最终结果均偏受阻，推进难度较高";
 }
 let special=structural.structuralNarrative+" "+crossPosition.conclusion;
 if(spread==="decision"&&cs.length===5){
  const a=cardImpact(cs[0],d).value+2*cardImpact(cs[1],d).value;
  const b=cardImpact(cs[2],d).value+2*cardImpact(cs[3],d).value;
  special=a>b?"A方案的条件与后续趋势更占优势":b>a?"B方案的条件与后续趋势更占优势":"A、B两方案各有得失，最后一张牌所示因素是决策关键";
 }
 if(spread==="relationship"&&cs.length===7){
  special="关系牌阵必须分开问卜者与对方：第1张「"+cs[0].name+"」是问卜者处境，第2张「"+cs[1].name+"」是对方处境，第3张「"+cs[2].name+"」是问卜者诉求，第4张「"+cs[3].name+"」看对方可观察态度，第5张「"+cs[4].name+"」看双方互动，第6张「"+cs[5].name+"」看关系阻碍，第7张「"+cs[6].name+"」看近期走向。若对方态度牌与互动牌不一致，以实际行为和持续性为准。";
 }
 if(spread==="nine"&&gridAnalysis){
  special="九宫格不能只按九张牌顺序串读。中心第5张「"+cs[4].name+"」是核心；左列看背景与资源，中列看潜在因素、核心与基础，右列看外部环境、临近变化和结果。四条轴线：左列「"+[cs[0].name,cs[3].name,cs[6].name].join("→")+"」；中列「"+[cs[1].name,cs[4].name,cs[7].name].join("→")+"」；右列「"+[cs[2].name,cs[5].name,cs[8].name].join("→")+"」。";
 }
 if(spread==="car"&&cs.length===9){
  special="购车判断必须把预算、车况、手续和交付分开核验；第4张车况「"+cs[3].name+"」与第6张手续「"+cs[5].name+"」出现阻碍牌时，不应仅凭结果位吉牌认定交易稳妥。";
 }
 if(spread==="lost"&&cs.length===9){
  special="寻物先看第2张是否仍在原处「"+cs[1].name+"」，再结合第3、4张环境线索「"+cs[2].name+"、"+cs[3].name+"」缩小范围；第5张若显示移动迹象，再追查经手人或移动路径。";
 }
 if(spread==="contact"&&cs.length===5){special="判断联系要分开看意愿、阻碍与触发点；第2张「"+cs[1].name+"」看联系意愿，第3张「"+cs[2].name+"」看卡点，第5张「"+cs[4].name+"」才是近期联系落点。";}
 if(spread==="feelings"&&cs.length===5){special="不要把对方内心动机直接当成行动承诺；第1至4张呈现态度与顾虑，第5张「"+cs[4].name+"」用于核对近期可观察表现。";}
 if(spread==="reconciliation"&&cs.length===7){special="复合不能只看是否仍有感情，还要同时看分开根源、第5张连接状态与第6张现实阻碍；最终以第7张「"+cs[6].name+"」判断近期走向。";}
 if(spread==="romance"&&cs.length===7){special="桃花时间要把出现线索、第3至5张场景与契机、第6张延迟因素一起看；第7张「"+cs[6].name+"」判断是否能发展成实际恋爱机会。";}
 if(spread==="thirdparty"&&cs.length===9){special="第三方牌阵只提供关系结构线索：第3张看外部异性／第三方迹象「"+cs[2].name+"」，第4张看实际互动「"+cs[3].name+"」，第5张看信息透明度「"+cs[4].name+"」，第7张「"+cs[6].name+"」才是现实核验入口；第3、4、5、7张若彼此呼应，才可能形成需要进一步核查的证据链。蛇、鸟、花园也可能代表复杂社交、传闻或普通交往，不能直接断定出轨；必须以可核实事实确认。";}
 if(spread==="housing"&&cs.length===9){special="房屋交易要分别核查房源、房屋状况、合同手续和时间安排；第4张房屋状况与第6张合同手续比单看结果位更重要。";}
 if(spread==="investment"&&cs.length===9){special="投资牌阵重点不是单看收益牌，而是同时检查第5张风险、第6张流动性与第8张退出条件；若风险与流动性同时受阻，不宜把趋势牌当作收益保证。";}
 if(spread==="petlost"&&cs.length===9){special="宠物寻回不能只按吉凶判断：第2张看是否仍在熟悉范围，第3、4张看藏身环境，第5张看是否有人接触，第6张看移动迹象，第7张给出优先搜索区域。请同步联系邻里、附近兽医、收容机构与动物救援组织；牌面线索不能替代现实搜寻。"}
 if(spread==="timing"&&cs.length===5){
  special="时间判断以第2张触发因素「"+cs[1].name+"」和第3张延迟因素「"+cs[2].name+"」为核心，不把牌速机械换算成具体日期。";
 }
 special=crossPosition.conclusion+(special&&special!==crossPosition.conclusion?" "+special:"")+" "+roleCrossNarrative;
 if(contradictions.conflicts.length)special+=" 矛盾牌位处理："+contradictions.summary;
 const roleSummary=weighted.filter(x=>x.critical||["outcome","risk","support","action","contract","location","evidence"].includes(x.role)).map(x=>x.position+"位"+x.role+"："+x.card+"（"+x.note+"）").join("；");
 if(roleSummary)special+=" 重点牌位逐项核对："+roleSummary+"。";
 const eventModel=buildSpreadEventModel(cs,spread,d);
 const scenarioBase=scenarioNarrative(cs,spread,d,{intent,verdict,contradictions,positionEvidence:weighted,intentEvidence,eventModel});
 const scenario=(eventModel.narrative?eventModel.narrative+" "+eventModel.coverageNote+" ":"")+scenarioBase;
 return {intent,verdict,points,scoreRatio,totalWeight,supports,blockers,intentEvidence,outcomeAssessment,positionEvidence:weighted,crossPosition,contradictions,gridAnalysis,roleCrossCheck,roleCrossNarrative,structural,eventModel,scenario,special,summary:(special?special+"；":"")+verdict+"。支持因素："+(supports.map(x=>x.card+"（"+x.note+"）").join("、")||"不明显")+"；阻碍因素："+(blockers.map(x=>x.card+"（"+x.note+"）").join("、")||"不突出")+"。"};
}


const deepCardProfiles={
1:["消息、主动接触、启动与短程移动","事情有人推动，信息或机会开始流动","来得快、去得也快，消息可能不完整或只停留在口头","核对是谁发起、消息是否明确、后续有没有实际动作"],
2:["小机会、短暂顺风、轻量收益与偶然契机","低成本尝试容易打开一个小窗口","机会窗口短、规模有限，不能把小利夸大成长期保障","抓住具体时机，同时确认机会能否持续"],
3:["远方、跨界、贸易、旅行、扩张与距离","走出原有范围后出现新资源或新方向","距离带来成本、等待、陌生环境与分离感","核对路程、运输、异地条件及额外成本"],
4:["家庭、住所、固定基础、私人空间与安全感","稳定基础、熟悉资源或长期积累可以依靠","封闭保守、惯性太强，或问题藏在内部环境","检查家庭意见、场地条件、固定资产与基础安排"],
5:["根基、长期生长、恢复、耐心与身心状态","慢慢积累后形成持久成果，适合长期经营","进展慢、问题可能长期存在，短期难见明显变化","观察长期趋势、基础状态与持续性，不只看眼前"],
6:["迷雾、信息缺口、判断摇摆与暂时看不清","混乱有机会随着信息补齐而消散","误解、传闻、焦虑或判断失准，暂时不能贸然定论","先核实来源、补齐资料，暂缓不可逆决定"],
7:["迂回、复杂利益、竞争、诱惑与策略性行动","灵活应对复杂局面，能发现隐藏路径","绕弯、隐瞒、利益冲突或关系纠葛，容易失去透明度","检查动机、利益关系与前后说法是否一致"],
8:["结束、关闭、停摆、休整、耗尽与阶段转换","结束旧阶段后腾出空间，必要时及时止损","中断、失去、冻结或长期没有进展","确认究竟是暂时暂停还是实质结束，避免继续投入沉没成本"],
9:["礼物、邀约、善意、认可、审美与社交礼节","得到帮助、好评、机会或友善回应","表面漂亮但未必持久，可能只有礼貌和短暂好感","区分客气、宣传与真实承诺，观察后续兑现"],
10:["突然切断、快速决定、收割、风险与不可逆变化","果断处理能迅速解决拖延问题","突发损失、意外、冲动决定或关系骤变","重要动作前检查风险，避免仓促签字、付款或断然决定"],
11:["重复、争执、压力、训练、摩擦与循环模式","反复练习能形成熟练度，问题也可通过正面交锋处理","争吵、过劳、重复犯错或陷入消耗循环","找出反复发生的根源，改变做法而非只重复努力"],
12:["对话、电话、短讯、协商、双向交流与神经紧张","沟通能带来消息、协调与快速反馈","闲言、焦虑、反复确认或沟通噪声","确认原话、对象与时间，重要事项留下书面记录"],
13:["新生、初学、试运行、小规模与尚未成熟","从小处开始，出现新项目或新的可能性","经验不足、规模小、尚未具备独立承担能力","先试运行、学习和验证，不要过早要求成熟结果"],
14:["工作技能、策略、观察、自保、精打细算与自利","务实、机敏、懂得保护资源并处理细节","过度算计、隐瞒、投机或只顾自身利益","核对对方实际利益、工作方法和承诺是否可靠"],
15:["力量、掌控、保护、权威、大额资源与资本","得到强力支持、资源调动或关键人物帮助","控制欲、权力不对等、资金集中或过度依赖","确认谁掌握决定权、资源是否可支配及条件代价"],
16:["远景、指引、理想、网络、规划与灵感","目标明确、信息渠道打开，能看到长期方向","理想化、过度期待或只停留在计划与线上互动","把愿景拆成可执行步骤，核对信息与现实进度"],
17:["迁移、变化、更新、改善、身份转换与适应","旧状态得到调整，环境或条件有改善机会","变化带来不稳定、反复或适应成本","确认改变的方向、时间、成本及是否真正完成"],
18:["朋友、盟友、忠诚、协助、熟悉感与信任","有人愿意帮忙，合作基础较稳","人情依赖、偏袒或信任被滥用","看对方是否持续提供实际帮助，而非只说支持"],
19:["机构、规则、层级、专业体系、边界与独立","正规渠道、制度或专业平台提供秩序与保障","官僚流程、隔离、冷漠或权限壁垒","查清负责部门、规则、审批权限与正式渠道"],
20:["公众场合、社群、人脉、团体、曝光与市场","借助平台、人群或社交网络扩大机会","公开评价、隐私暴露、从众或人多但关系浅","分清公开信息与私下事实，核实平台与参与者"],
21:["高墙、门槛、阻滞、距离、封锁与漫长等待","明确障碍后可以制定绕行或突破方案","短期难以推进，外部限制不容易靠意愿消除","找出真正卡住的条件、审批人或资源缺口"],
22:["岔路、选项、分流、取舍、自由与犹豫","有选择空间，可以根据条件调整路线","迟迟不决、机会成本增加或两头兼顾失败","列出可比条件、代价和退出方案，设定决定期限"],
23:["慢性损耗、遗失、侵蚀、焦虑与细节漏洞","及时发现损耗后可以止漏、修复和减少损失","持续漏财、效率下降、遗漏、腐蚀或精力被消耗","查账、查细节、查重复损失源头，先止损再扩张"],
24:["情感、热爱、吸引、兴趣、愿望与主观投入","真诚投入带来动力、亲近与认同","感情用事、偏爱影响判断，热情不等于承诺","区分喜欢与责任，观察投入是否双向且稳定"],
25:["契约、承诺、合作关系、周期、绑定与重复约定","形成稳定合作、明确关系或可持续安排","被合同或关系绑定，义务增加、退出成本上升","看清期限、责任、违约条件与双方是否真正履约"],
26:["知识、档案、研究、秘密、未公开信息与专业学习","深入研究后掌握关键资料或形成专业能力","信息不透明、知识不足或关键情况尚未揭晓","查原始资料、证据和细节，不把未知当成事实"],
27:["书面消息、文件、通知、凭证、申请与正式答复","信息明确化，手续和沟通有据可查","文件遗漏、通知延误、文字歧义或形式未完成","核对日期、金额、条款、收件人和正式回执"],
28:["男性当事人、男性角色、主动方或特定决策者","代表明确的人物主体，能看其行动与承担角色","人物身份容易被误认，不能仅凭性别牌断定具体对象","结合提问者身份、牌位与邻牌确认所指人物"],
29:["女性当事人、女性角色、接收方或特定决策者","代表明确的人物主体，能看其处境与选择","人物身份容易被误认，不能仅凭性别牌断定具体对象","结合提问者身份、牌位与邻牌确认所指人物"],
30:["成熟、经验、长辈、节制、和谐与长期相处","稳健处理、专业经验或成熟协商带来持久性","进展缓慢、保守、传统束缚或过度讲究体面","参考经验与长期影响，同时避免因求稳而错过时机"],
31:["成功、活力、清晰、公开、认可与成果显现","结果容易被看见，信心和执行力增强","过度乐观、骄傲或只看表面成绩而忽略细节","确认成果是否可量化、可持续并已正式兑现"],
32:["情绪、名声、评价、认可、周期与潜意识反应","得到关注、口碑或情感层面的回应","情绪起伏、在意评价、名声波动或判断受心境影响","分清客观反馈与个人感受，观察评价是否稳定"],
33:["关键、答案、开门、确认、解决与决定性条件","找到关键入口，复杂问题有明确解决办法","把单一线索当成万能答案，忽略执行条件","确认关键条件是否齐备，并落实到实际行动"],
34:["资金流、现金、商品交易、营收、资源交换与流动性","资金或业务流动增强，交易与收入渠道打开","现金流波动、资金分散或收入规模不等于净利润","核对净额、到账时间、成本、负债与资金可用性"],
35:["工作、锚定、稳定、耐力、长期职位与持续状态","有长期积累、稳定岗位或持续经营能力","停滞、固守旧局、被工作或责任困住","判断稳定是否有成长空间，区分可靠与僵化"],
36:["责任、负担、考验、义务、压力与不得不面对的现实","承担责任后完成阶段任务，压力也可能促成成熟","负担过重、长期受压或被义务拖住","确认责任边界、承受能力和可分担资源"]
};
const deepDomainFrames={
love:"感情里要落到双方真实互动、关系定位、情绪投入和是否兑现承诺",
work:"工作里要落到岗位职责、招聘方决策、团队协作、考核与书面条件",
money:"财务里要落到收入来源、固定支出、欠款回收、净现金流和实际到账",
exam:"考试里要落到知识掌握、复习方法、薄弱章节、临场发挥和正式成绩",
car:"购车里要落到预算、具体车源、车况检测、贷款总成本、合同和交付",
investment:"投资里要落到标的质量、信息来源、仓位规模、费用、流动性和退出纪律",
home:"房产里要落到房源质量、产权、资金贷款、合同条款、维修与交接",
lost:"失物里要落到物品是否移动、收纳容器、经手人、最后出现地点和搜索路径",
petlost:"寻宠里要落到最后出现位置、熟悉藏身处、受惊反应、目击者和移动路线",
travel:"出行里要落到交通工具、路线、证件订单、同行安排和延误变更",
timing:"时间问题里要区分事情启动、触发消息、推进节点、延迟和真正完成",
general:"当前问事里要结合当事人、现实条件、事件经过和可验证的结果"
};
function deepCardMeaning(c,d,base){
 const p=deepCardProfiles[c.id],frame=deepDomainFrames[d]||deepDomainFrames.general;
 if(!p)return base||c.core;
 return (base?base+"；":"")+p[0]+"。"+frame+"时，这张牌的建设性一面是"+p[1]+"；需要防的是"+p[2]+"。实际判断应核对："+p[3]+"。";
}

const domainCardEventFrames={
 love:{
 1:"突然收到主动消息，或有人开始搭话；看后续是否连续联系",
 2:"短暂的心动、偶遇或轻松邀约，机会小但来得快",
 3:"异地、旅行、跨城或生活圈外的对象，距离也会增加见面成本",
 4:"家庭、住处、邻里或固定日常圈子里的接触",
 5:"慢热培养、长期观察，也可能是关系进展缓慢",
 6:"态度暧昧、信息不清或忽冷忽热，容易产生猜测",
 7:"关系复杂、试探、竞争或有所隐瞒，不能单凭此牌认定第三者",
 8:"旧关系结束、互动停摆或感情阶段告一段落",
 9:"被欣赏、收到邀约、礼貌示好或浪漫表达",
 10:"突然心动或突然切断，必须看邻牌判断是快速开始还是中断",
 11:"反复争执、暧昧拉扯、旧问题重复出现",
 12:"电话、聊天、私信和频繁交流，也可能只是紧张闲聊",
 13:"新认识、刚萌芽的好感，关系还不成熟",
 14:"先观察再行动，衡量利弊，不轻易透露心意",
 15:"有主见、保护欲或掌控感较强的人，也可能现实条件较好",
 16:"网络平台、社群、远程互动或对未来关系抱有期待",
 17:"换工作、搬迁、行程变化带来新的接触",
 18:"朋友介绍、熟人牵线或朋友关系逐渐升温",
 19:"单位、机构、正式场合，或独立且边界感强的人",
 20:"聚会、社交活动、朋友圈或公开场合认识",
 21:"距离、时间安排或现实门槛使关系难推进",
 22:"多种选择并存，尚未决定要不要投入某个人",
 23:"热情被消耗、联系减少或反复内耗",
 24:"真实喜欢、吸引、心动与情感投入",
 25:"明确关系、承诺、稳定交往或长期约定",
 26:"对方背景、真实状态或关键情况尚未公开",
 27:"消息、私信、邮件、明确邀约或书面联系",
 28:"男性当事人或男性对象，需由邻牌确认角色",
 29:"女性当事人或女性对象，需由邻牌确认角色",
 30:"成熟、慢热、讲分寸，重视长期相处质量",
 31:"互动明朗、态度坦率、好感容易被看见",
 32:"情绪敏感、在意评价，容易受心情影响",
 33:"关系出现关键突破，或一次明确行动打开局面",
 34:"经济条件、消费观、收入与现实资源影响相处",
 35:"工作场所、固定日常、长期合作或稳定生活节奏",
 36:"责任、工作压力、家庭负担或旧经历压住感情进展"
 },
 work:{
 1:"招聘方来电、面试消息、工作任务或短期差事启动",
 2:"临时岗位、小项目、试用机会或短期收益",
 3:"异地岗位、出差、跨区域业务或远程调动",
 4:"固定办公地点、单位基础、家庭因素影响职业安排",
 5:"资历、经验、长期积累和缓慢晋升",
 6:"岗位职责、薪酬或招聘信息不清楚",
 7:"职场竞争、利益冲突、策略性沟通或不透明操作",
 8:"项目结束、岗位取消、离职或业务停摆",
 9:"面试邀约、认可、奖励或工作表现得到好评",
 10:"突然调整、裁撤、临时决定或合同中断",
 11:"重复劳动、同事争执、考核压力和过劳",
 12:"会议、面试沟通、电话协调或团队讨论",
 13:"实习、初级岗位、新项目或刚起步的职责",
 14:"专业技能、工作策略、谨慎执行，也要防办公室自利行为",
 15:"老板、主管、管理权限、预算与资源调配",
 16:"线上招聘、远程工作、职业规划与长期目标",
 17:"调岗、转型、换团队或工作环境变化",
 18:"同事支持、熟人推荐、团队协助",
 19:"公司制度、机构审批、组织层级与正式规则",
 20:"团队氛围、人脉、招聘活动或公开竞争",
 21:"学历门槛、审批、岗位竞争或流程延迟",
 22:"多个岗位或职业方向需要取舍",
 23:"工作消耗、隐性成本、效率下降或小错累积",
 24:"工作热情、兴趣、团队认同与投入意愿",
 25:"劳动合同、长期合作、岗位绑定与续约",
 26:"专业资料、培训、证书、保密信息或行业研究",
 27:"录用邮件、书面通知、排班或正式工作文件",
 28:"男性上级、同事、客户或男性决策者",
 29:"女性上级、同事、客户或女性决策者",
 30:"资深人员、经验传承、成熟管理与稳定合作",
 31:"业绩被看见、面试表现好、结果明确或获得认可",
 32:"职场评价、口碑、公众形象与情绪状态",
 33:"解决关键问题、拿到关键许可或流程突破",
 34:"薪资、奖金、部门预算、业务收入与现金流",
 35:"长期岗位、固定职责、留任与职业稳定",
 36:"责任过重、考核负担、工作压力或不得不承担的任务"
 },
 money:{
 1:"短期进账消息、付款通知或新交易线索",
 2:"小额收益、临时收入或短暂赚钱机会",
 3:"异地汇款、跨境交易、运输成本或远期资金安排",
 4:"家庭固定开支、房屋成本或家庭资产",
 5:"长期储蓄、慢慢累积的资产，也可能是资金增长缓慢",
 6:"账目不清、收入不确定或资金信息有误",
 7:"复杂交易、利益纠纷、隐性收费或不透明资金安排",
 8:"收入来源中断、款项损失或某项支出结束",
 9:"奖金、礼金、优惠、客户馈赠或额外小收入",
 10:"突然支出、扣款、罚金或一次性损失",
 11:"反复支出、循环欠款或多次付款压力",
 12:"谈价、催款、账务沟通或电话确认",
 13:"新收入来源、小额副业或刚启动的生意",
 14:"工作收入、经营策略、精打细算与防范利益陷阱",
 15:"大额资金、掌握资金的人、资本或可调用资源",
 16:"线上收入、网络渠道、长期财务目标",
 17:"资金结构变化、换收入渠道或资产调整",
 18:"熟人协助、客户支持或朋友间资金往来",
 19:"银行、税务、金融机构、制度与账户限制",
 20:"公开市场、客户群体、平台流量或社交销售",
 21:"回款延迟、资金冻结、贷款门槛或现金周转困难",
 22:"不同收入方案、投资选择或支出取舍",
 23:"小额持续漏财、手续费、损耗与账目漏洞",
 24:"消费欲望、情感性消费或因喜欢而花钱",
 25:"贷款、分期、合同、长期付款义务",
 26:"财务资料、账本、未公开账目或需要调查的信息",
 27:"账单、发票、转账凭证、付款通知与回款记录",
 28:"男性付款方、债务人、客户或资金决策者",
 29:"女性付款方、债务人、客户或资金决策者",
 30:"长期财务规划、保守理财与稳定积累",
 31:"收入改善、收益兑现或账面状况变好",
 32:"市场评价、情绪消费或名声带来的收入变化",
 33:"找到资金解决办法、追回款项或打通付款环节",
 34:"现金流、营收、货款、账户余额与流动性",
 35:"固定工资、长期客户、稳定业务与持续收入",
 36:"债务、责任性支出、家庭负担或长期财务压力"
 },
 exam:{
 1:"考试通知、临时消息或复习任务启动",
 2:"小测验、短期进步或临近考试的额外机会",
 3:"异地考试、通勤、考试地点或跨领域学习",
 4:"学习环境、固定自习地点与家庭支持",
 5:"基础知识、长期积累、记忆巩固与学习耐力",
 6:"知识混乱、概念误解、复习重点不清",
 7:"偏题、复杂题型、投机押题或学习方法绕弯",
 8:"某阶段复习结束、放弃某科或备考停滞",
 9:"老师鼓励、答题得到认可或学习奖励",
 10:"临场失误、突然改题、时间分配错误",
 11:"刷题、反复训练、压力与重复错题",
 12:"口试、讨论、课堂提问或临场紧张",
 13:"新知识、新课程、初学阶段或基础薄弱",
 14:"解题策略、审题技巧、谨慎作答与防粗心",
 15:"老师、导师、学习资源或强势竞争者",
 16:"学习规划、网课、网络资料与目标感",
 17:"学习方法调整、换老师、换专业或进度变化",
 18:"同学互助、学习小组、老师帮助",
 19:"学校制度、考场规则、资格审核与考试机构",
 20:"公开考试、集体测评、面试或群体竞争",
 21:"难题、分数门槛、知识瓶颈或考试延期",
 22:"科目选择、专业方向与复习取舍",
 23:"粗心失分、遗忘、注意力消耗与复习漏洞",
 24:"学习兴趣、考试动机与主观投入",
 25:"报名资格、考试约定、学籍或长期学习安排",
 26:"教材、笔记、题库、研究资料与未掌握内容",
 27:"准考证、考试安排、成绩单与录取通知",
 28:"男性老师、考官、同学或竞争者",
 29:"女性老师、考官、同学或竞争者",
 30:"资深老师、成熟学习方法与长期训练",
 31:"发挥清楚、成绩提升、答题成功与被认可",
 32:"心理状态、考场情绪、评价压力",
 33:"突破难点、掌握关键方法或找到提分入口",
 34:"学费、培训费用、考试成本与奖学金",
 35:"长期备考、稳定学习习惯与持续训练",
 36:"考试压力、责任负担、升学压力与高要求"
 },
 car:{
 1:"车商来电、车源消息、报价或看车安排",
 2:"短期优惠、二手车小机会或低成本选择",
 3:"异地车源、跨城提车、运输或长途看车",
 4:"家庭用车需求、停车环境与日常使用条件",
 5:"车辆长期车况、机械基础、保养记录与耐用性",
 6:"车况信息不清、事故记录或报价条件模糊",
 7:"车商话术、隐瞒问题、复杂交易或利益陷阱",
 8:"车源售出、交易终止或某款车不再考虑",
 9:"优惠、赠品、销售服务或不错的看车体验",
 10:"突发故障、临时变价或交易突然中止",
 11:"反复谈价、维修争议或购车过程拉扯",
 12:"与销售沟通、电话询价、试驾预约",
 13:"新车、新手用车或刚上市的车型",
 14:"销售策略、验车细节、谈价技巧与防范误导",
 15:"购车预算、贷款资力、家庭出资或资金掌控者",
 16:"线上车源、汽车平台、车型研究与配置比较",
 17:"换车、调车、车源变化或提车计划调整",
 18:"熟人介绍、朋友陪同看车或维修建议",
 19:"车管部门、金融机构、登记保险与正式手续",
 20:"车展、车市、经销商门店或公开车源平台",
 21:"贷款审批、手续卡点、车源稀缺或交付延迟",
 22:"车型选择、配置比较与新旧车取舍",
 23:"维修费、保险费、隐性费用与车辆损耗",
 24:"对车型的喜爱、驾驶体验与主观偏好",
 25:"购车合同、贷款协议、质保与长期责任",
 26:"车辆档案、维修记录、检测报告与隐藏信息",
 27:"报价单、合同文件、登记通知与付款凭证",
 28:"男性销售、卖方、车主或男性决策者",
 29:"女性销售、卖方、车主或女性决策者",
 30:"成熟车型、长期使用、舒适度与稳健选择",
 31:"交易条件明朗、验车满意或购车流程顺利",
 32:"车辆口碑、品牌评价与个人驾驶感受",
 33:"解决手续、谈妥价格或找到合适车源",
 34:"车款、首付、贷款、保险和现金流",
 35:"车辆耐用性、长期通勤与稳定使用",
 36:"贷款负担、养车压力、维修责任或额外义务"
 },
 investment:{
 1:"行情消息、公告、交易信号或短期价格变化",
 2:"小仓位机会、短期窗口或有限收益",
 3:"海外市场、跨市场配置、跨境资产与长周期资金",
 4:"资产基础、稳健配置与长期持有底仓",
 5:"长期基本面、复利积累、资产质量与耐心",
 6:"信息不完整、行情判断混乱或数据可信度不足",
 7:"操纵风险、复杂结构、利益冲突与隐藏条款",
 8:"投资逻辑失效、标的退出或仓位清理",
 9:"市场利好、分红、奖励或短期正面反馈",
 10:"急跌、突发风险、止损触发或不可逆损失",
 11:"高频交易、反复操作、波动压力与过度交易",
 12:"市场讨论、分析沟通、交易确认与消息噪声",
 13:"新标的、新策略、小额试仓或初创项目",
 14:"交易策略、平台规则、利益动机与操作纪律",
 15:"本金规模、仓位集中、机构资金与资金实力",
 16:"市场趋势、研究方向、网络信息与投资预期",
 17:"资产轮动、市场风格变化或投资组合调整",
 18:"投研伙伴、可信信息来源与合作支持",
 19:"监管规则、交易所制度、金融机构与账户限制",
 20:"公众情绪、市场热度、社群观点与资金关注",
 21:"流动性不足、锁定期、卖出受限或退出困难",
 22:"标的比较、仓位选择、买卖时点与策略取舍",
 23:"手续费、回撤、滑点、税费与持续损耗",
 24:"投资偏好、贪婪恐惧与情绪化决策",
 25:"基金条款、锁定协议、合约义务与长期绑定",
 26:"财报、公告、研究报告、尽调与未公开信息",
 27:"交易记录、成交通知、披露文件与账户凭证",
 28:"男性交易决策者、分析师或资金管理者",
 29:"女性交易决策者、分析师或资金管理者",
 30:"稳健策略、长期配置与成熟投资框架",
 31:"阶段性盈利、行情改善或投资逻辑得到验证",
 32:"市场情绪、舆论评价与投资者心理",
 33:"关键价格位、退出方案或解决交易问题的条件",
 34:"现金头寸、成交金额、资金流入与流动性",
 35:"长期持仓、稳定现金流与持续经营",
 36:"风险敞口、责任压力、保证金或难以承受的损失"
 },
 home:{
 1:"房源消息、看房邀约、租售通知或中介联系",
 2:"短期房源机会、优惠或小范围选择",
 3:"异地房产、远距离搬迁或跨区置业",
 4:"住宅本身、家庭居住需求与社区环境",
 5:"房屋结构、地基维护、长期居住质量",
 6:"产权、房屋信息或交易条件不清",
 7:"中介利益、产权纠纷、隐瞒瑕疵或复杂交易",
 8:"放弃房源、租约结束或原居住安排终止",
 9:"看房体验好、房东友善或得到优惠",
 10:"突然变价、交易取消或房屋突发问题",
 11:"议价反复、邻里纠纷或维修争议",
 12:"与房东、中介、家人沟通和看房协商",
 13:"新房源、新住所或首次置业",
 14:"中介策略、房屋细节核验与谈判",
 15:"首付、贷款能力、家庭资金与房产决策权",
 16:"线上房源、市场趋势与置业规划",
 17:"搬家、换房、装修或居住状态变化",
 18:"亲友介绍房源、家人协助或邻里支持",
 19:"房产机构、物业、产权登记和审批",
 20:"开放看房、社区环境与公开房源平台",
 21:"贷款审批、产权问题、房源门槛或交接延迟",
 22:"房型、地段、租买选择与预算取舍",
 23:"维修、物业、税费与持续居住成本",
 24:"对房屋的喜好、家庭归属感与居住舒适度",
 25:"买卖合同、租约、贷款协议与长期承诺",
 26:"产权档案、房屋报告、未披露瑕疵与文件",
 27:"合同通知、产权文件、付款凭证与交接清单",
 28:"男性房东、中介、卖方或家庭决策者",
 29:"女性房东、中介、卖方或家庭决策者",
 30:"成熟社区、长期居住与稳健房产选择",
 31:"交易条件明朗、房源满意或手续顺利",
 32:"社区口碑、居住感受与周边评价",
 33:"解决产权、贷款或交接问题的关键条件",
 34:"房款、首付、贷款、租金与现金流",
 35:"长期居住、稳定租约与固定住所",
 36:"房贷压力、家庭责任、维修负担与长期支出"
 },
 lost:{
 1:"最后一次发现物品的消息、提醒或短暂移动线索",
 2:"物品可能在容易忽略的小范围、临时放置处",
 3:"物品可能随出行、交通或跨地点移动",
 4:"家中固定位置、房间、柜子或常用收纳处",
 5:"长期放置处、植物附近、床边或不常移动的角落",
 6:"记忆不清、位置判断混乱或线索不完整",
 7:"物品夹在复杂物件之间，或经手过程不清楚",
 8:"物品可能已被清理、丢弃或无法恢复原状",
 9:"礼品袋、衣物、装饰品或别人整理过的区域",
 10:"物品突然掉落、被剪断或在移动中遗失",
 11:"杂物反复翻动、收纳过程混乱或多次寻找无果",
 12:"询问经手人、电话联系或向同行者核实",
 13:"小件物品、新包装或临时收纳容器",
 14:"工作台、办公物品、工具箱或人为整理环节",
 15:"贵重物品、现金、重要物资或掌握物品的人",
 16:"电子设备、网络订单、定位记录或线上线索",
 17:"物品被搬动、换位置或随行李转移",
 18:"朋友、家人、同事或曾经接触物品的人",
 19:"单位、办公室、公共机构或门禁管理处",
 20:"商场、餐厅、活动场地或人流区域",
 21:"夹层、柜后、家具底部或难以触及的地方",
 22:"多个可能放置点，需要按顺序排查",
 23:"小物件被杂物覆盖、混放或滑落到缝隙",
 24:"随身物品、衣物口袋或经常使用的私人空间",
 25:"盒子、袋子、钱包、文件夹或固定收纳容器",
 26:"书本、资料夹、抽屉文件或未打开的包装",
 27:"票据、信件、快递单、记录或电子通知附近",
 28:"男性经手人、同行者或可能拿过物品的人",
 29:"女性经手人、同行者或可能拿过物品的人",
 30:"整齐收纳、旧物存放处或长期固定位置",
 31:"物品有机会被找到，线索可能变清楚",
 32:"凭记忆、照片或监控回想最后使用场景",
 33:"关键线索、明确位置或有效寻找方法",
 34:"钱包、现金、购物袋或与付款交易有关的物品",
 35:"固定工作位置、车内常放处或长期使用区域",
 36:"物品对你有重要责任或使用负担，也可能涉及不得不处理的遗失后果"
 },
 petlost:{
 1:"最后出现时的动静、呼唤回应或短距离移动线索",
 2:"附近小范围、短暂躲藏点或偶然目击机会",
 3:"离开熟悉区域、沿道路移动或被带往较远地点",
 4:"家中、院落、楼道、车库或熟悉活动范围",
 5:"安静、温暖、有遮蔽物的角落，可能长时间不动",
 6:"宠物具体位置不明，受惊后不容易被发现",
 7:"复杂路线、狭窄通道或受惊后绕路躲避",
 8:"长时间停留不动、躲藏或暂时失去活动线索",
 9:"食物、气味、善意投喂者或愿意帮助的人",
 10:"突发惊吓、道路危险或不宜贸然追赶",
 11:"反复叫唤、搜寻动静或宠物受惊后的紧张反应",
 12:"邻里询问、电话联络、叫声或目击者交流",
 13:"幼小宠物、体型较小或刚到新环境的宠物",
 14:"熟悉宠物习性、谨慎接近或可能接触宠物的人",
 15:"掌握线索的照料者、邻居或有资源协助的人",
 16:"社群寻宠信息、线上扩散与定位线索",
 17:"移动路线、转移方向或活动范围变化",
 18:"熟悉的人、邻居、常喂养者或帮助寻找的人",
 19:"兽医、收容机构、动物管理部门或正式场所",
 20:"公园、社区、市场、停车场等公共活动区域",
 21:"围栏、地下空间、狭窄处或难以进入的藏身位置",
 22:"多个搜索方向，需要分区逐一排查",
 23:"受困、体力消耗、受伤风险或线索减弱",
 24:"宠物熟悉的人、依恋对象或常回应的声音",
 25:"宠物固定住所、笼舍、项圈或熟悉物件",
 26:"芯片登记、领养记录、医疗资料或未公开信息",
 27:"寻宠启事、社区群、电话通知或目击消息",
 28:"男性邻居、照料者、目击者或接触宠物的人",
 29:"女性邻居、照料者、目击者或接触宠物的人",
 30:"熟悉的休息习惯、长期活动范围与稳定藏身处",
 31:"清楚目击、成功回应或找到宠物的积极线索",
 32:"叫声、情绪反应、照片识别或公众关注",
 33:"关键目击、有效方向或寻回突破口",
 34:"食物、医疗费用、救援资源或照料成本",
 35:"固定栖息点、熟悉路线或长期停留区域",
 36:"受惊压力、疲惫、危险处境或救援责任"
 },
 travel:{
 1:"行程消息、车票通知或出发安排启动",
 2:"短途出游、小窗口优惠或临时行程机会",
 3:"长途、跨境、异地交通与远程目的地",
 4:"住宿、家中安排与出发前准备",
 5:"身体状态、旅程耐力与长期行程安排",
 6:"行程信息不清、天气或预订情况不确定",
 7:"绕路、复杂路线、行程纠纷或额外风险",
 8:"行程取消、暂停或原计划结束",
 9:"旅行邀约、旅游体验与接待安排",
 10:"临时取消、突发变更或交通中断",
 11:"旅途争执、反复改签或奔波劳累",
 12:"同行沟通、电话确认与行程协调",
 13:"新目的地、首次出行或短期尝试",
 14:"行程规划、谨慎选择服务商与防范套路",
 15:"旅行预算、资源安排或掌握决策权的同行者",
 16:"线上订票、地图导航与旅行规划",
 17:"改期、换路线、搬动或交通方式变化",
 18:"同行朋友、熟人帮助与当地协助",
 19:"边检、机场、车站、机构规定与证件手续",
 20:"景点、活动场地、人群与公共交通枢纽",
 21:"堵车、延误、封路或行程门槛",
 22:"目的地、交通方式或出行日期的选择",
 23:"额外开支、行李遗失或旅途消耗",
 24:"旅行期待、休闲目的与个人偏好",
 25:"机票、酒店订单、保险和行程约定",
 26:"证件、攻略、预订资料与隐藏限制",
 27:"车票、登机信息、订单与出行通知",
 28:"男性同行者、司机或男性联系人",
 29:"女性同行者、司机或女性联系人",
 30:"舒适稳妥的安排、成熟路线与长期停留",
 31:"行程顺利、天气转好或顺利抵达",
 32:"旅行心情、评价与旅途体验",
 33:"解决交通或手续问题的关键办法",
 34:"交通费用、住宿预算与消费现金流",
 35:"固定路线、稳定交通或长期出行安排",
 36:"行程责任、照顾同行者与旅途压力"
 },
 timing:{
 1:"消息、电话或突然出现的动静启动事件",
 2:"短暂窗口很快出现，但机会持续时间有限",
 3:"需要经过路程、等待或较长周期",
 4:"等家庭、场地或基础条件准备好才启动",
 5:"缓慢积累、长期酝酿，不会立即完成",
 6:"信息不明导致时间难以确定",
 7:"过程绕路、反复或出现额外等待",
 8:"原有进程暂停或结束，需要重新启动",
 9:"邀约、善意回应或外部机会带来进展",
 10:"突然变化、快速决定或突发中断",
 11:"反复沟通、重复流程或多轮处理",
 12:"电话、聊天或协商成为触发节点",
 13:"新阶段刚开始，还需要成长时间",
 14:"工作流程、审核策略或谨慎处理造成节奏变化",
 15:"等关键人物、资源或资金到位",
 16:"线上通知、计划明确或远期目标推进",
 17:"环境变化、调动或安排改变后启动",
 18:"他人帮助、熟人介绍或协助促成",
 19:"机构审批、制度流程或官方时间表",
 20:"公开活动、社交场合或群体事件触发",
 21:"明显延迟、门槛或外部条件卡住",
 22:"需要先作选择，决定后才有明确时间线",
 23:"反复损耗、遗漏导致延期",
 24:"情绪意愿成熟后才采取行动",
 25:"等合同、承诺或周期条件落实",
 26:"等资料、调查或未公开信息确认",
 27:"正式消息、通知或文件是明确时间信号",
 28:"男性行动或男性决策者成为触发点",
 29:"女性行动或女性决策者成为触发点",
 30:"慢节奏、成熟条件或长期安排",
 31:"进展清楚、结果快速显现",
 32:"情绪周期、公众反馈或阶段性认可",
 33:"关键条件满足后快速突破",
 34:"资金到账、交易结算或资源流动决定时点",
 35:"固定工作流程或长期稳定安排决定节奏",
 36:"责任压力、手续负担或现实考验造成等待"
 },
 general:{
 1:"消息、接触或短期事件启动",
 2:"小机会、短暂顺风或偶然契机",
 3:"远方、旅行、贸易或距离带来的变化",
 4:"家庭、住所、固定基础与私人空间",
 5:"根基、长期成长、恢复与耐心",
 6:"信息缺口、疑虑、混乱与判断摇摆",
 7:"复杂关系、竞争、隐情与策略",
 8:"结束、停止、损失或阶段转换",
 9:"邀约、礼物、善意与认可",
 10:"突然切断、决定、风险或不可逆变化",
 11:"重复、争执、压力与循环模式",
 12:"对话、电话、协商与焦虑",
 13:"新开始、初学、试运行与小规模",
 14:"工作技能、谨慎、策略与自利",
 15:"力量、掌控、保护、权威与资源",
 16:"远景、网络、指引与规划",
 17:"迁移、变化、更新与改善",
 18:"朋友、盟友、忠诚与协助",
 19:"机构、规则、层级与边界",
 20:"公众场合、社群、人脉与曝光",
 21:"门槛、阻滞、距离与等待",
 22:"选择、分流、取舍与犹豫",
 23:"慢性损耗、遗失、侵蚀与焦虑",
 24:"情感、热爱、吸引与主观投入",
 25:"契约、承诺、合作关系与绑定",
 26:"知识、档案、研究、秘密与未公开信息",
 27:"书面消息、文件、通知与凭证",
 28:"男性当事人、男性角色或决策者",
 29:"女性当事人、女性角色或决策者",
 30:"成熟、经验、长辈、节制与和谐",
 31:"成功、活力、清晰、公开与成果",
 32:"情绪、名声、评价与认可",
 33:"关键、答案、开门、确认与解决",
 34:"资金流、现金、交易、营收与流动性",
 35:"工作、锚定、稳定与长期状态",
 36:"责任、负担、考验、义务与压力"
 }
};

function consultationCardMeaning(c,d,label,spread,index){
 const id=c.id;
 const love={
 1:"对方主动发消息、开启聊天或突然出现联系",
 2:"短暂的心动机会、轻松搭话或一次偶然的接触，机会来得快但未必持续",
 3:"异地、旅行、跨城市往来，或与生活圈之外的人产生联系",
 4:"家庭生活、熟悉环境、住处附近，或通过家庭与日常圈子认识",
 5:"慢热、长期观察、需要时间培养的关系，也可能代表对方目前把精力放在个人生活",
 6:"态度反复、信息不清，容易让人猜不透对方真实想法",
 7:"关系复杂、竞争、试探或不够直接的互动；不能单凭此牌断定第三者",
 8:"旧关系结束、感情停摆，或一段互动暂时没有发展",
 9:"收到邀约、被欣赏、有人示好，或在聚会中获得关注",
 10:"突然心动、快速决定，也可能是突然冷却或关系被打断，需看相邻牌",
 11:"反复争论、暧昧拉扯、话题重复，互动容易一热一冷",
 12:"聊天、电话、私讯、频繁交流，也可能是紧张试探或朋友间闲聊",
 13:"新的恋情苗头、年纪或心态较年轻、刚开始接触但尚未成熟",
 14:"谨慎观察、先衡量利弊，不会轻易暴露真实想法；也可能通过工作场合接触",
 15:"有存在感、主见强或较成熟务实的人；也可指经济条件、保护欲或控制感较强",
 16:"网络平台、社群、线上认识，或对未来伴侣抱有明确期待",
 17:"生活状态变化、搬迁、换工作或行程变化带来新接触",
 18:"朋友介绍、熟人牵线、同事朋友，或从熟悉关系慢慢发展",
 19:"单位、机构、正式场合，或边界感强、较独立的人",
 20:"聚会、活动、社交平台、公开场合或朋友圈扩展",
 21:"距离、现实门槛、时间安排不合，接触机会容易被拖延",
 22:"同时出现不同选择，或自己仍在比较、犹豫，不容易马上定下来",
 23:"热情被消耗、联系频率下降，或因为不安而反复内耗",
 24:"真实好感、心动、情绪吸引与想要亲近的愿望",
 25:"希望确定关系、建立稳定联系，或讨论承诺与关系边界",
 26:"尚未公开的信息、私下接触、线上资料或学习进修场景；对象目前可能还不够熟悉",
 27:"短信、私信、聊天软件、邮件或明确邀约，是通过消息建立联系的典型线索",
 28:"男性对象或男性相关人物成为重点，需结合其他牌判断是否就是恋爱对象",
 29:"女性当事人／女性本人是这次感情问题的焦点；若问桃花，先看你自身状态与选择",
 30:"成熟、慢热、重视相处品质，倾向稳定而有分寸的关系",
 31:"积极、坦率、容易被看见的好感，互动气氛明朗，见面机会增加",
 32:"情绪敏感、在意评价，或容易因对方反应而心情起伏",
 33:"关键机会出现、关系障碍被打开，或一次明确行动让关系有突破",
 34:"现实条件、金钱观、消费方式或工作收入会影响择偶与相处",
 35:"工作环境、固定日常、长期合作场景，也代表重视稳定与持续投入",
 36:"责任压力、现实负担或过去经历压在感情上；对方可能顾虑较多，进展不轻松"
 };
 const byDomain={
 work:{1:"工作消息、面试通知或招聘方主动联系",2:"短期岗位机会或临时项目",3:"异地岗位、出差或跨地区业务",4:"固定单位、办公地点或家庭因素影响工作",5:"长期积累、资历与慢速成长",6:"岗位信息不清、职责模糊",7:"职场竞争、复杂人际或策略博弈",8:"项目结束、离职或岗位暂停",9:"认可、面试邀约或好评",10:"突然调整、裁撤或临时决策",11:"重复工作、冲突与高压",12:"会议、沟通与面试交流",13:"新岗位、实习或初级机会",14:"工作策略、专业执行与谨慎判断",15:"上级、管理权、预算或资源",16:"线上招聘、远程工作与长期目标",17:"调岗、转型或工作环境变化",18:"同事支持、熟人推荐",19:"公司制度、机构审批",20:"团队、人脉与公开招聘活动",21:"门槛、审批延迟或竞争阻力",22:"多个岗位选择",23:"工作消耗、隐性成本",24:"工作热情与团队氛围",25:"劳动合同、长期合作",26:"专业知识、培训和资质",27:"书面通知、录用邮件",28:"男性同事或男性上级",29:"女性同事或女性上级",30:"资深人员、稳定工作关系",31:"表现被认可、结果明朗",32:"评价、口碑与情绪状态",33:"关键问题解决、流程突破",34:"薪资、预算与业务资金",35:"长期岗位、稳定任职",36:"责任过重、压力与考核"},
 money:{15:"可调动资金或重要资源",23:"持续的小额支出、费用增加",31:"收入改善或款项进展",33:"找到解决资金问题的办法",34:"现金流、收入、回款或交易金额",27:"账单、付款通知或转账凭证",21:"回款延迟、资金周转受阻",36:"债务压力或必须承担的支出"},
 exam:{26:"教材、知识储备与复习资料",16:"复习方向、学习规划",31:"答题发挥与成绩表现",27:"考试安排或成绩通知",33:"突破难点、找到解题方法",21:"知识瓶颈或备考拖延",6:"概念混乱、重点不清",11:"刷题压力、反复失误",12:"临场紧张、注意力分散"},
 car:{15:"购车预算与资金实力",34:"车款、贷款和现金流",27:"合同、车辆文件与手续通知",33:"谈妥条件、解决手续或完成关键步骤",31:"交易进展顺利",21:"审批、车源或交付延误",23:"维修、保险及隐性成本",14:"销售策略、卖方说法与谨慎核验",19:"车管、金融机构或正式审批"},
 investment:{14:"交易策略、平台操作与利益动机",15:"资金实力、本金规模与可调动仓位",34:"资金投入、成交金额与现金流",26:"财报、研究资料与标的分析",16:"市场方向与投资预期",21:"流动性不足或退出受阻",23:"费用、回撤与资金损耗",31:"阶段性收益或行情改善",33:"关键判断与退出方案"},
 lost:{4:"家中固定位置、家具或熟悉空间",23:"被杂物遮挡、混放或遗漏",27:"文件、纸张、信件附近",20:"公共场所或活动地点",21:"被隔开、压住或难以接近",18:"经手的熟人或愿意协助的人"},
 petlost:{4:"家中、楼道、院落或熟悉活动范围",5:"安静、隐蔽、温暖或有遮蔽物的地方",18:"邻居、熟人、照料者或协助寻找的人",20:"公共区域、社区活动地点或目击者",27:"寻宠启事、社区消息或目击通知",33:"确认线索、找到突破方向",21:"围挡、狭窄空间或难以进入的位置",23:"受困、体力消耗或线索变弱"},
 travel:{3:"远行路线或跨区交通",17:"改期、路线变化或行程调整",20:"公共场所与活动地点",21:"交通延误或行程卡点",10:"临时取消或突发变化",27:"车票、订单或行程通知"},
 home:{4:"房屋本身与居住环境",15:"购房预算与资金实力",17:"搬迁或换房",19:"房产机构与审批流程",25:"租售合同与长期约定",21:"房源、审批或交接受阻",23:"维修与额外支出"}
 };
 const event=(domainCardEventFrames[d]&&domainCardEventFrames[d][id])||domainCardEventFrames.general[id];
 const base=(byDomain[d]&&byDomain[d][id])||(d==="love"?love[id]:null)||event;
 return base||c.core;
}
function cardInPosition(c,d,label,spread,index,q){
 const meaning=consultationCardMeaning(c,d,label,spread,index);
 if(spread==="decision"&&index<4){const option=index<2?"A":"B";return "这张牌说明"+option+"方案的"+meaning+"；要与另一方案相同位置横向比较，不能只按单张牌的吉凶决定。";}
 if(spread==="romance"){
  if(index===0)return c.id===29?"你目前更像把注意力放在自己的感情状态上，想遇到合适的人，但还没有明确进入一段稳定关系。": "你现在的感情状态受"+meaning+"影响，先看自己是否已经从旧关系或观望状态中走出来。";
  if(index===1)return "桃花靠近的信号是"+meaning+"；这代表有接触机会，但要看后面是否出现持续互动。";
  if(index===2)return "更可能在"+meaning+"这样的场景出现接触，不是凭空出现，而是通过这个渠道遇见或认识。";
  if(index===3)return "对方给出的特征线索偏向"+meaning+"；这是性格／处境线索，不是精确身份或外貌断定。";
  if(index===4)return "真正促成认识的契机是"+meaning+"；留意是否有人发起聊天、邀约、介绍或共同活动。";
  if(index===5)return "时间节奏受"+meaning+"影响；它说明机会出现后仍有"+(c.id===36||c.id===21?"现实压力或延迟":"观察与磨合")+"，不要把认识等同于马上确定关系。";
  if(index===6)return "最后能否发展成恋爱，落在"+meaning+"："+(c.id===26?"目前仍有未知和未公开部分，需要先了解对方真实情况，关系不会一开始就完全明朗。":c.id===31||c.id===33||c.id===24||c.id===25?"存在发展或明确关系的机会，但要以双方实际投入为准。":"结果仍取决于前面出现的对象是否愿意持续互动并明确关系。");
 }
 if(spread==="feelings"&&index===4)return "这张牌看的是近期能观察到的表现，不是对方心里的独白："+meaning+"；重点看对方是否真的发消息、约见面或持续投入。";
 if(spread==="contact"&&index===4)return "这张牌才是近期是否真正联系的落点："+meaning+"；有想法或触发点不等于消息已经发出。";
 if(spread==="relationship"&&index===3)return "对方的可观察态度表现为"+meaning+"；以实际主动、回应和兑现安排来核对。";
 if(spread==="relationship"&&index===6)return "近期关系走向由"+meaning+"决定；它描述趋势，不替代双方后续选择。";
 if(spread==="reconciliation"&&index===6)return "近期复合趋势落在"+meaning+"；若分开根源和现实阻碍没有改变，仍不能只凭牵挂认定会复合。";
 if(spread==="thirdparty"&&index===6)return "这张牌是现实核验入口，指向"+meaning+"；没有具体证据不能认定第三者或出轨。";
 if(spread==="decision"&&index<4)return "这张牌说明该方案的"+meaning+"；必须与另一方案相同位置比较，不能单独按吉凶选。";
 const role=positionRole(label,spread,index);
 if(role==="outcome")return "这件事最后落在"+meaning+"；"+(cardImpact(c,d).value>0?"牌面给出推进信号，但仍要看过程是否落实。":cardImpact(c,d).value<0?"这一环节会拖住结果，不能被前面的机会牌抵消。":"目前还不能仅凭这张牌定结果。");
 if(role==="risk")return "这张牌落在「"+label+"」，实际要留意"+meaning+"；它是本牌阵需要重点处理的环节。";
 if(role==="support"||role==="opportunity")return "这张牌显示可利用的条件是"+meaning+"；有机会不等于已经落实，要看能否真正用上。";
 if(role==="trigger")return "事情往下推进的触发点是"+meaning+"；留意现实中是否出现相应消息、邀约或手续。";
 if(role==="person")return "这张牌指向"+meaning+"相关的人物或接触渠道，需结合前后牌确认具体是谁。";
 if(role==="contract")return "这一环要落实到"+meaning+"；"+(d==="car"?"尤其核对贷款与手续、车辆文件、费用和过户条件。":d==="home"?"尤其核对产权、贷款、房屋交付和合同条款。":d==="work"?"尤其核对岗位职责、薪酬、入职日期和书面合同。":"需核对正式条款、手续、金额和双方确认。")+"口头承诺不算完成。";
 if(role==="negotiation")return "这里的关键是"+meaning+"能否谈妥；重点核对报价、附加条件、时间安排和双方底线。";
 if(role==="evidence")return "这张牌提供的是"+meaning+"的核查入口；它提示去哪里找记录或信息，不等于现实证据已经成立。";
 if(role==="expense")return "这部分要把"+meaning+"计入真实成本，尤其留意持续支出、隐性收费和后续维护负担。";
 if(role==="collection")return "这里要确认"+meaning+"是否真正到账或完成交接；通知、账面数字和口头承诺都不能替代实际入账。";
 if(role==="movement")return "这张牌提示"+meaning+"方面可能出现变化；要结合前后牌判断是主动调整、外部变动，还是被迫移动。";
 if(role==="motivation")return "这张牌反映的内在推动因素偏向"+meaning+"；它说明对方或当事人的考量，不等于已经说出口或采取行动。";
 if(role==="location")return d==="petlost"?"优先排查"+meaning+"相关的藏身环境，并从最后出现地点向外逐段核实；这不是精确定位。":"优先核查"+meaning+"相关环境或经手环节，把它作为排查方向而不是已经确认的地点。";
 return "在「"+label+"」这一环，"+c.name+"具体表现为"+meaning+"。它说明这一步的现实情况，不代表整件事已经定局；要看后续牌位是否把这项条件落实。";
}

function positionConsultationText(c,d,label,spread,index,q){
 return cardInPosition(c,d,label,spread,index,q);
}
/* legacy implementation retained below for reference */
function legacyPositionConsultationText(c,d,label,spread,index){
 const impact=cardImpact(c,d),role=positionRole(label,spread,index),note=d==="general"?(cardEventNotes[c.id]||impact.note):impact.note;
 const active=[1,9,12,17,27,31,33],passive=[6,7,8,21,23,36];
 if(spread==="decision"&&index<4)return "这张牌属于方案比较，不能单独定输赢；要与另一方案的对应位置横向比较，重点看"+note+"是否更符合你的现实需求。";
 if(role==="outcome"){
  return impact.value>0?"这件事的落点偏向"+note+"，有落实或改善的空间，但仍要看前面的关键环节能否走通。":impact.value<0?"最终卡在"+note+"这一类问题上；前面即使有机会，也不能直接当作已经办成。":"最后结果还没有定下来，重点要看"+note+"是否出现实际变化。";
 }
 if(role==="action"){
  return active.includes(c.id)?"对方这边有机会出现"+note+"所代表的实际动作；要看是否主动、持续，而不是只看一时回应。":passive.includes(c.id)?"对方行动容易被"+note+"压住，短期更像犹豫、拖延或保持距离。":"对方可能有想联系或考虑靠近的念头，但这张牌还不能证明会付诸行动，要结合触发条件和结果位判断。";
 }
 if(role==="risk"){
  return impact.value<0?"眼下最需要处理的是「"+label+"」："+note+"；它会直接拖慢事情，不能被其他有利牌带过。":impact.value>0?"「"+label+"」这个原本需要留意的环节有缓冲空间，"+note+"反而可能成为解决入口。":"「"+label+"」是需要核实的环节，重点确认"+note+"是否真的构成问题。";
 }
 if(role==="support"||role==="opportunity"){
  return impact.value>0?"能帮事情推进的是"+note+"，这是目前可以利用的条件。":impact.value<0?"原本可依靠的条件并不稳，"+note+"可能反过来消耗时间或资源。":"这项条件暂时没有明显助力，不能把它当作已经到位。";
 }
 if(role==="trigger")return "事情往下走的关键触发点是"+note+"；留意它是否出现，以及出现后有没有后续安排。";
 if(role==="location")return d==="petlost"?"优先排查"+note+"等藏身环境，并沿最后出现地点向外核实；这只是搜索方向，不是已经确认的具体位置。":"优先核查"+note+"，把它当作排查方向，不当作已经确认的具体位置。";
 if(role==="person")return "这张牌指向"+note+"相关的人或接触环节，建议通过实际沟通和可核对信息确认。";
 if(role==="contract")return "「"+label+"」这一环要落实到"+note+"，口头说法不够，最好核对书面条款和实际手续。";
 if(role==="collection")return "这里重点看"+note+"是否真正到账或完成交接，不能只看对方承诺。";
 if(role==="expense")return "需要把"+note+"算进实际成本，避免只看表面价格或收入。";
 if(role==="movement")return "这张牌提示"+note+"，事情可能出现位置、安排或进度上的变化。";
 if(role==="evidence")return "这里提供的是"+note+"的核验方向；没有现实证据前，不宜据此认定事实。";
 return "目前「"+label+"」这一环主要表现为"+note+"；要和前后牌合起来看，不能单独把它当作最终结论。";
}
function consultationAdvice(d,intent,spread){
 if(spread==="romance")return "不要只等着桃花自己出现。把社交范围打开，接受朋友介绍或活动邀约；如果有人先通过消息接近，先自然聊天、约一次轻松见面，观察对方是否持续主动。牌面提示对象或机会尚有未明之处，先了解对方的感情状态、现实责任和相处方式，不要因为一开始热情就急着投入。";
 if(intent==="action")return d==="love"?"别替对方补足没有发生的行动。给对方留出回应空间，观察是否主动发起联系、提出见面并持续兑现。":"把下一步落实为可核对的动作和时间点，不要只凭口头表示判断事情已经推进。";
 if(intent==="feelings")return "把对方的感受和实际行动分开看。与其反复猜测，不如观察对方是否愿意沟通、回应并持续投入。";
 if(intent==="thirdparty")return "不要仅凭牌面指控或下结论。核对具体时间线、公开信息和对方能否给出一致解释，再决定如何沟通。";
 if(intent==="timing")return "先盯住牌面指出的触发信号，同时处理延迟因素；等通知、约定、手续或实际行动出现，再收窄时间判断。";
 if(intent==="location")return d==="petlost"?"从最后出现地点向外逐段排查，并同步联系邻居、商户、兽医和收容机构；不要只依赖牌面定位。":"按最后确认的位置和时间倒推，优先检查牌面指向的环境与经手环节。";
 if(d==="car")return "先核验车况、事故维修记录、贷款总成本、合同费用和过户条件；这些没有确认前，不要先付不可退的定金。";
 if(d==="money"||d==="investment")return "把账面机会和实际到账分开，逐项核对本金、费用、现金流及退出条件，不要只凭乐观信号扩大投入。";
 if(d==="exam")return "用模拟题和错题检验真实掌握程度，把时间优先留给最薄弱的知识点，并预留临场检查时间。";
 if(d==="work")return "把岗位职责、薪酬、入职时间和书面合同问清楚，重要进展以正式通知为准。";
 if(d==="home")return "核实房屋状况、产权或租赁资格、合同条款、贷款和额外费用，别只根据口头承诺做决定。";
 if(d==="travel")return "再次确认交通、住宿、证件和预订信息，并准备延误或改期方案。";
 if(d==="lost"||d==="petlost")return "按牌面提示的环境逐项实地排查，并询问可能接触过物品／宠物的人；把搜索范围建立在最后出现地点上。";
 return "先处理报告中指出的关键阻碍，再推进最有把握的一步；每一步都以实际反馈核实，不要把可能性当成已经发生。";
}
function spreadSpecificConclusion(cs,d,spread,analysis,labels,cardAt,note){
 const impact=i=>cs[i]?cardImpact(cs[i],d).value:0;
 const card=i=>cs[i]?"「"+cs[i].name+"」":"";
 const text=i=>cs[i]?cardAt(i):"";
 const result=cs.length-1,rv=impact(result);
 const resultLine=rv>0?"结果位给出推进或改善信号，但仍要看现实条件是否落实。":rv<0?"结果位显示最终落实仍有阻碍，前面的机会不能直接算成功。":"结果位尚未定型，暂时不能把可能性说成确定结果。";
 if(spread==="three")return "直接回答：当前背景由"+card(0)+"说明，"+text(0)+"；事情的关键变化看"+card(1)+"，"+text(1)+"；近期结果落在"+card(2)+"，"+text(2)+"。"+resultLine;
 if(spread==="five")return "直接回答：这件事的核心问题是"+card(0)+"所代表的"+text(0)+"。可利用的条件来自"+card(1)+"（"+text(1)+"）；目前最需要处理的是"+card(2)+"（"+text(2)+"）。牌阵给出的应对方向是"+card(3)+"（"+text(3)+"），最终趋势由"+card(4)+"决定。"+resultLine;
 if(spread==="seven")return "直接回答：事情最初的背景是"+card(0)+"（"+text(0)+"）；目前状态看"+card(1)+"（"+text(1)+"），正在形成的变化由"+card(2)+"体现。外部环境是"+card(3)+"（"+text(3)+"），主要卡点在"+card(4)+"（"+text(4)+"）。下一步值得观察"+card(5)+"所代表的变化，阶段结果落在"+card(6)+"。"+resultLine;
 if(spread==="nine"){
  const center=4;
  return "直接回答：九宫格的核心是中心牌"+card(center)+"，它说明"+text(center)+"。左列反映既有背景与可用资源（"+[0,3,6].map(i=>cs[i].name).join("、")+"）；中列显示潜在因素与发展基础（"+[1,4,7].map(i=>cs[i].name).join("、")+"）；右列是外部环境、临近变化与结果趋势（"+[2,5,8].map(i=>cs[i].name).join("、")+"）。上排与下排分别核对影响因素和落地条件，不能只凭右下角一张牌定论。"+resultLine;
 }
 if(spread==="relationship")return "直接回答：这段关系里，你目前的状态是"+text(0)+"；对方状态是"+text(1)+"。你真正想要的是"+text(2)+"，而对方可观察到的态度由"+card(3)+"体现："+text(3)+"。双方互动现状看"+text(4)+"，关系卡点是"+text(5)+"；近期走向由"+card(6)+"决定。"+resultLine;
 if(spread==="decision"){
  const a=impact(0)+2*impact(1),b=impact(2)+2*impact(3),winner=a>b?"A":b>a?"B":"暂时没有明显优势";
  return "直接回答：A方案的现实条件是"+text(0)+"，后续趋势是"+text(1)+"；B方案的现实条件是"+text(2)+"，后续趋势是"+text(3)+"。按对应位置比较，"+winner+(winner==="暂时没有明显优势"?"，两边需要进一步核实成本与可执行性。":"方案目前更占优势，但仍需结合第五张「"+cs[4].name+"」所指出的取舍条件："+text(4))+"。";
 }
 const domainPlans={
  work:"求职重点看目标岗位是否真实合适、招聘方是否认可、竞争与团队环境、面试反馈以及合同条件。牌面中岗位机会是"+text(1)+"；招聘方态度是"+text(2)+"；竞争与团队因素是"+text(3)+"；你的优势是"+text(4)+"；现实阻碍是"+text(5)+"；沟通进展和合同条件分别是"+text(6)+"、"+text(7)+"。最终能否入职看结果位"+card(8)+"："+text(8)+"。",
  money:"财务判断要把收入、支出、回款和可动用资源分开。主要收入来源是"+text(1)+"，额外进账机会是"+text(2)+"；固定支出与隐性损耗分别看"+text(3)+"、"+text(4)+"；债务或回款因素是"+text(5)+"，可用资源是"+text(6)+"。风险控制重点在"+text(7)+"，近期财务趋势看"+card(8)+"："+text(8)+"。",
  exam:"考试不能只看结果牌，要看基础是否足够、薄弱点能否补上以及临场发挥。当前基础是"+text(0)+"，知识掌握与复习效率分别是"+text(1)+"、"+text(2)+"；最薄弱的部分是"+text(3)+"，外部难度和临场状态看"+text(4)+"、"+text(5)+"。资料准备与提升方法是"+text(6)+"、"+text(7)+"；通过趋势由"+card(8)+"给出："+text(8)+"。",
  car:"购车能否落地要同时满足预算、车源、车况、卖方可信度、手续和交付。预算资金是"+text(1)+"，车源选择是"+text(2)+"，车辆状况要重点核验"+text(3)+"；卖方或经销商表现为"+text(4)+"，贷款手续是"+text(5)+"，价格谈判看"+text(6)+"，交付时间看"+text(7)+"。交易结果落在"+card(8)+"："+text(8)+"。",
  housing:"买房或搬家要分清需求、资金、房源质量、交易对手和手续。预算条件是"+text(1)+"，房源线索是"+text(2)+"，房屋状况是"+text(3)+"；卖方／房东／中介表现为"+text(4)+"，合同手续是"+text(5)+"，主要阻碍是"+text(6)+"，时间安排看"+text(7)+"。最终落实趋势是"+text(8)+"。",
  investment:"投资判断必须把收益预期与风险、流动性、信息质量和退出条件分开。标的状况是"+text(1)+"，市场环境是"+text(2)+"，潜在收益来源是"+text(3)+"；最大风险看"+text(4)+"，资金流动性看"+text(5)+"，信息依据是"+text(6)+"，退出／止损条件是"+text(7)+"。整体交易趋势由"+card(8)+"体现："+text(8)+"。",
  lost:"寻物先看物品状态和是否仍在原处，再用环境、容器、经手人和移动线索缩小范围。物品状态是"+text(0)+"，是否仍在原处看"+text(1)+"；优先检查的环境是"+text(2)+"，附近特征是"+text(3)+"；移动迹象与接触因素分别是"+text(4)+"、"+text(5)+"。优先寻找方向是"+text(6)+"，寻找阻碍是"+text(7)+"，找回趋势看"+text(8)+"。这提供排查方向，不是精确定位。",
  petlost:"寻宠先以最后出现地点为中心，结合宠物状态、熟悉范围、藏身环境、目击者和移动迹象并行排查。当前状态是"+text(0)+"，是否仍在熟悉范围看"+text(1)+"；可能藏身环境是"+text(2)+"，周边空间特征是"+text(3)+"；是否有人接触或收留看"+text(4)+"，移动方向看"+text(5)+"。优先搜索区域是"+text(6)+"，寻回阻碍是"+text(7)+"，寻回趋势是"+text(8)+"。牌面不能定位精确坐标，请同步联系邻里、兽医和收容机构。",
  travel:"出行要分别核对出行准备、交通、同行者、手续、延误风险和临时变化。交通状况是"+text(1)+"，同行者与外部环境是"+text(2)+"，手续和预订是"+text(3)+"；主要风险看"+text(4)+"，行程变化是"+text(5)+"，能否顺利成行看"+card(6)+"："+text(6)+"。",
  feelings:"对方表层态度是"+text(0)+"，真正关注点是"+text(1)+"，内在情感／利益动机是"+text(2)+"；顾虑或未说出口的因素看"+text(3)+"。近期可观察表现由"+card(4)+"体现："+text(4)+"。这只能描述牌面倾向，不能代替对方亲口表达。",
  contact:"对方目前状态是"+text(0)+"；是否有联系意愿看"+card(1)+"："+text(1)+"。阻止联系的因素是"+text(2)+"，可能触发联系的契机是"+text(3)+"；真正是否会发出消息，最终看"+card(4)+"："+text(4)+"。意愿、机会和实际联系必须分开判断。",
  reconciliation:"双方目前关系状态是"+text(0)+"；你和对方各自的态度分别是"+text(1)+"、"+text(2)+"。分开或冷淡的根源是"+text(3)+"，是否仍有连接看"+text(4)+"；复合的现实阻碍是"+text(5)+"，近期复合趋势由"+card(6)+"体现："+text(6)+"。仍有感情不等于能够复合。",
  thirdparty:"双方关系现状是"+text(0)+"，对方对你的态度是"+text(1)+"。外部异性／第三方迹象与互动分别看"+text(2)+"、"+text(3)+"；信息是否不透明看"+text(4)+"，关系竞争因素看"+text(5)+"。真正可核实的证据入口是"+text(6)+"，主要风险是"+text(7)+"，后续趋势是"+text(8)+"。牌面不能单独证明第三者或出轨。",
  timing:"事情是否启动看"+text(0)+"，近期触发因素是"+text(1)+"，主要延迟因素是"+text(2)+"；下一阶段信号看"+text(3)+"，时间节奏与窗口由"+text(4)+"决定。以现实中出现的通知、邀约、手续或阻碍解除作为时间节点，不机械换算具体日期。"
 };
 return "直接回答："+(domainPlans[spread]||("这组牌阵的核心判断是"+text(0)+"；关键条件是"+text(1)+"；需要留意的是"+text(2)+"；最终趋势看"+text(result)+"。"+resultLine));
}
function buildConsultation(cs,d,spread,q,analysis){
 const evidence=analysis.positionEvidence||[],outcome=[...evidence].reverse().find(x=>x.role==="outcome")||evidence[evidence.length-1];
 const supports=evidence.filter(x=>x.value>0&&["support","opportunity","trigger","action","contract"].includes(x.role));
 const blockers=evidence.filter(x=>x.value<0);
 const note=x=>x?consultationCardMeaning(cs[x.positionNumber-1],d,x.position,spread,x.positionNumber-1):"";
 let direct="";
 if(spread==="romance"){
  const self=cs[0],approach=cs[1],scene=cs[2],person=cs[3],meeting=cs[4],delay=cs[5],out=cs[6];
  const selfText=consultationCardMeaning(self,d,"当前感情状态",spread,0);
  const approachText=consultationCardMeaning(approach,d,"桃花是否靠近",spread,1);
  const sceneText=consultationCardMeaning(scene,d,"桃花出现的场景",spread,2);
  const personText=consultationCardMeaning(person,d,"对方特征",spread,3);
  const meetingText=consultationCardMeaning(meeting,d,"相识／互动契机",spread,4);
  const delayText=consultationCardMeaning(delay,d,"时间节奏与延迟因素",spread,5);
  const outcomeText=consultationCardMeaning(out,d,"恋爱机会结果",spread,6);
  const outcomeTone=cardImpact(out,d).value>0?"结果牌给出发展机会，但仍要看双方是否持续投入。":cardImpact(out,d).value<0?"结果牌显示关系发展受阻，前面即使有接触，也未必能走到恋爱。":"结果牌没有给出明确定局，现阶段更像有待观察，不能直接断定会脱单。";
  direct="直接回答：这组牌要区分「遇到人」和「确定恋爱」两件事。你目前的状态由"+self.name+"体现（"+selfText+"）；桃花靠近看"+approach.name+"（"+approachText+"）。相识渠道偏向"+sceneText+"；对方线索是"+personText+"。真正让双方接上的是"+meetingText+"，但进展还受"+delayText+"影响。最后"+out.name+"落在恋爱结果位（"+outcomeText+"），"+outcomeTone;
  if(analysis.intent==="timing")direct+=" 时间上先观察相识渠道对应的消息或邀约何时出现，再判断关系何时明确，两者不是同一个时间点。";
 }else if(["feelings","contact","reconciliation","thirdparty","timing"].includes(spread)){
  const at=i=>consultationCardMeaning(cs[i],d,positionLabel(spread,i,d),spread,i);
  const card=i=>"第"+(i+1)+"张「"+cs[i].name+"」";
  if(spread==="feelings"){
   direct="直接回答：对方目前呈现出来的态度是"+at(0)+"；真正牵动对方注意力的是"+at(1)+"。其内在动机更接近"+at(2)+"，但第4张显示"+at(3)+"是顾虑或保留。最后看近期可观察表现："+at(4)+"。因此，牌面更像在说明对方如何看待这段关系，不等于对方已经决定采取行动。";
  }else if(spread==="contact"){
   const desire=at(1),obstacle=at(2),trigger=at(3),resultText=at(4),v=cardImpact(cs[4],d).value;
   direct="直接回答：对方是否想联系，先看"+card(1)+"，显示"+desire+"；但目前受到"+obstacle+"影响。真正可能促成联系的契机是"+trigger+"。最终是否发出消息要看"+card(4)+"："+resultText+"。"+(v>0?"所以近期有实际联系的机会，但仍以收到消息或明确邀约为准。":v<0?"所以短期主动联系的条件偏弱，不宜把有想法当成一定会来找你。":"所以目前还不能断定对方会主动联系，需等触发条件出现。");
  }else if(spread==="reconciliation"){
   const v=cardImpact(cs[6],d).value;
   direct="直接回答：这段关系目前处于"+at(0)+"；你这边的态度是"+at(1)+"，对方的态度是"+at(2)+"。分开或冷淡的根源在"+at(3)+"，双方是否仍有连接看"+at(4)+"，但真正影响复合的是"+at(5)+"。结果位"+card(6)+"显示"+at(6)+"。"+(v>0?"因此存在重新接触或修复的空间，但要先解决分开时的核心问题。":v<0?"因此近期复合条件偏弱，即使仍有牵挂，也难直接恢复关系。":"因此目前仍处于未定状态，关键看双方是否愿意正面处理旧问题并采取行动。");
  }else if(spread==="thirdparty"){
   const v=cardImpact(cs[6],d).value;
   direct="直接回答：这组牌不能单凭象征确认对方有第三者。第3、4张显示的外部迹象与互动是"+at(2)+"；"+at(3)+"。信息是否不透明看"+at(4)+"，竞争因素看"+at(5)+"。真正值得核查的是"+card(6)+"所指向的"+at(6)+"；第8张风险为"+at(7)+"。关系后续趋势是"+at(8)+"。"+(v>0?"牌面没有把怀疑直接坐实，重点应放在核实具体互动和信息。":"牌面提示有疑点需要查证，但疑点不等于事实，更不能据此直接指控。");
  }else{
   direct="直接回答：事情是否已经启动，看"+at(0)+"；近期触发因素是"+at(1)+"，目前主要延迟来自"+at(2)+"。下一阶段值得观察的信号是"+at(3)+"，时间节奏与窗口由"+at(4)+"决定。"+(cs[4].tempo==="快"?"触发条件一旦出现，进展可能较快。":cs[4].tempo==="慢"?"这件事偏慢，通常要等前置条件或流程完成。":"目前更像需要经过一段变化后才看得出结果。")+"不要把时间牌机械换算成具体日期。";
  }
 }else if(["work","money","exam","car","housing","investment","travel","lost","petlost","relationship","decision","nine","five","seven","three"].includes(spread)&&analysis.intent==="general"){
  const labels=spreadDefinitions[spread]?.positions||extraSpreadDefinitions[spread]?.positions||[];
  const cardAt=i=>cs[i]?cs[i].name+"（"+consultationCardMeaning(cs[i],d,labels[i]||("第"+(i+1)+"张"),spread,i)+"）":"";
  const last=cs.length-1,finalCard=cs[last],finalImpact=finalCard?cardImpact(finalCard,d).value:0;
  const opening={
   work:"工作这件事，牌面重点不是有没有机会，而是机会能不能通过招聘方评估、沟通和合同真正落地。",
   money:"财务方面，这组牌要看收入能否覆盖支出、回款能否到账，以及近期现金流是否稳得住。",
   exam:"考试方面，重点是目前掌握程度、薄弱环节和临场发挥能否支撑通过，而不是只看有没有努力。",
   car:"购车方面，重点不只是能不能买到车，而是车源、车况、价格、贷款手续和交付能否同时谈妥。",
   housing:"房产方面，重点是房源条件、资金、房屋状况和合同手续能否匹配，不能把看中房子当作交易完成。",
   investment:"投资方面，牌面要分开看收益机会、风险暴露和退出条件；有获利信号不等于值得加仓。",
   travel:"出行方面，要看交通、同行安排、手续和临时变化能否协调，判断是否能按计划成行。",
   lost:"寻物方面，牌面提供的是物品状态和优先排查方向，不是已经确认的具体位置。",
   petlost:"寻宠方面，先按最后出现地点、可能藏身环境和移动线索缩小搜索范围，不能把牌面当作精确定位。",
   relationship:"这段关系要看双方状态是否对得上、互动有没有实际回应，以及阻碍是否能被处理。",
   reconciliation:"复合不能只看是否还有感情，还要看分开原因有没有改变、双方是否愿意采取实际行动。",
   feelings:"对方的想法要区分表面态度、真实关注、情感动机和顾虑；牌面不能把猜测直接当成对方亲口表达。",
   contact:"联系问题要分开看对方是否想联系、什么因素拦住、有没有触发机会，以及最后是否真的发出消息。",
   thirdparty:"第三方问题只能判断牌面是否出现值得核查的线索，不能把象征牌直接当成出轨证据。",
   decision:"两个选项要成对比较各自条件和发展结果，不能只挑一张看起来好的牌就替你决定。",
   timing:"时间问题要看事情是否启动、触发信号、延迟因素和下一阶段窗口，不能机械把牌换算成日期。",
   three:"这件事的起因、过程和近期结果要连起来看，不能只凭最后一张牌孤立断定。",
   five:"这件事要把当前状况、有利条件、主要阻碍、可采取方向和可能结果放在一起判断。",
   seven:"这件事的发展有先后过程，重点看目前变化、外部影响、主要阻碍和阶段结果是否连贯。",
   nine:"九宫格要以中心现状为核心，结合背景、外部环境、临近变化和结果趋势判断。"
  }[spread]||"这件事要结合牌位职责判断，不能只看单张牌的吉凶。";
  direct=spreadSpecificConclusion(cs,d,spread,analysis,labels,cardAt,note);
  if(blockers.length)direct+=" 当前最需要处理的是"+blockers.slice(0,2).map(x=>"第"+x.positionNumber+"张「"+x.card+"」所代表的"+note(x)).join("；")+"。";
  if(supports.length)direct+=" 可利用的支持条件是"+supports.slice(0,2).map(x=>"第"+x.positionNumber+"张「"+x.card+"」所代表的"+note(x)).join("；")+"。";
 }else if(analysis.intent==="action"){
  const ie=analysis.intentEvidence||{};
  if(spread==="contact"){
   direct=ie.score>=2?"对方并非完全没有联系意愿，牌面显示有机会出现主动联系或消息；但能否真正发出来，还要看阻碍是否松动、触发机会是否出现。":ie.score<=-2?"这次更偏向对方短期不会主动联系。即使心里有想法，现实中的顾虑或距离也压着行动，暂时不要把等待当成确定会有消息。":"对方是否联系还没有形成明确结果：有想法或触发机会，不代表一定会主动发消息，近期更像边观察边等待。";
  }else{
   direct=analysis.verdict+"。这次要判断的是"+(ie.actionSubject||"实际行动")+"能否真正发生，不把意愿、机会或口头表态当作已经行动。";
  }
 }else if(analysis.intent==="feelings"){
  direct=analysis.verdict+"。这里反映的是牌面呈现的情绪倾向，不等于对方已经决定发展关系；最后仍要看可观察的回应和持续投入。";
 }else if(analysis.intent==="thirdparty"){
  direct=analysis.verdict+"。这组牌最多提示需要核查的关系线索，不能单凭牌面认定出轨或第三者存在。";
 }else if(analysis.intent==="timing"){
  const trigger=evidence.filter(x=>x.role==="trigger"),delay=evidence.filter(x=>x.role==="risk");
  direct=analysis.verdict+"。时间上先看"+(trigger.map(x=>x.card+"带来的"+note(x)).join("、")||"事情何时出现明确触发")+(delay.length?"；需要留意"+delay.map(x=>x.card+"所示"+note(x)).join("、"):"")+"。这表示节奏和条件，不硬编具体日期。";
 }else if(analysis.intent==="location"){
  direct=analysis.verdict+"。牌面给出的是优先排查方向，不是精确坐标；要结合最后出现地点和现实线索确认。";
 }else if(analysis.intent==="success"){
   const fieldLead={exam:"考试方面，",car:"购车方面，",work:"工作方面，",money:"财务方面，",investment:"投资方面，",home:"房产方面，",love:"感情方面，",travel:"出行方面，",lost:"寻物方面，",petlost:"寻宠方面，"}[d]||"这件事上，";
   const assessment=analysis.outcomeAssessment||{};
   const hard=(assessment.criticalBlockers||[]);
   const processRisk=(assessment.riskProcess||[]);
   const processGood=(assessment.positiveProcess||[]);
   const blockerText=hard.map(x=>x.card+"（"+x.note+"）").join("、")||processRisk.slice(0,2).map(x=>x.card+"（"+x.note+"）").join("、")||note(outcome)||"关键条件";
   if(assessment.outcomeValue>0&&!hard.length)direct="直接回答："+fieldLead+"牌面倾向有机会办成，结果位「"+assessment.outcomeCard+"」给出正面落点"+(processGood.length?"，过程中的"+processGood.slice(0,3).map(x=>x.card).join("、")+"也提供了相应条件":"，但过程证据还不算充分")+"。这不是保证成功，仍要以正式通知、实际到账、成绩、合同或交付完成为准。";
   else if(assessment.outcomeValue>0&&hard.length)direct="直接回答："+fieldLead+"有机会，但不能说稳成。结果位「"+assessment.outcomeCard+"」偏正面，真正卡点在"+blockerText+"；先把这个环节解决，结果才有机会落实。";
   else if(assessment.outcomeValue<0)direct="直接回答："+fieldLead+"目前偏向不顺，短期成功条件不足。主要问题落在"+blockerText+"，不宜只凭前面的机会信号认定会成功。";
   else direct="直接回答："+fieldLead+"目前还不能下肯定或否定结论。结果位没有明确落定，需继续核实"+blockerText+"，再判断能否落实。";
  }else if(analysis.intent==="suitability"){
  direct=analysis.verdict+"。是否适合，关键不在表面机会，而在"+(blockers.slice(0,2).map(x=>note(x)).join("、")||"实际成本、长期稳定性和个人承受能力")+"能否接受。";
 }else if(spread==="decision"&&analysis.intent==="comparison"){
  direct=analysis.verdict+"。最后还要把"+note(evidence[evidence.length-1])+"作为取舍条件，结合现实成本和可执行性决定。";
 }else{
  direct=({"love":"感情方面，","work":"工作方面，","money":"财务方面，","exam":"考试方面，","car":"购车方面，","home":"房产方面，","investment":"投资方面，","lost":"失物方面，","petlost":"寻宠方面，","travel":"出行方面，"}[d]||"这件事上，")+"核心是"+(note(outcome)||note(evidence[Math.floor(evidence.length/2)])||"当前条件与后续变化")+"。"+analysis.verdict+"；真正需要关注的是"+(blockers.slice(0,2).map(x=>note(x)).join("、")||"后续是否出现持续、可核对的进展")+"。";
 }
 if(!["general"].includes(analysis.intent)&&["three","five","seven","nine","relationship","work","money","exam","car","travel","lost","housing","investment","petlost"].includes(spread)){
  const labels=spreadDefinitions[spread]?.positions||[];
  const focused=spreadSpecificConclusion(cs,d,spread,analysis,labels,(i)=>consultationCardMeaning(cs[i],d,labels[i]||("第"+(i+1)+"张"),spread,i),(x)=>x?consultationCardMeaning(cs[x.positionNumber-1],d,x.position,spread,x.positionNumber-1):"");
  if(focused&&focused!=="直接回答：")direct+=" 牌阵专项核对："+focused.replace(/^直接回答：/,"");
 }
 if(!direct.startsWith("直接回答："))direct="直接回答："+direct;

 const why=[];
 if(outcome)why.push("最后要看「"+outcome.position+"」的"+outcome.card+"："+note(outcome)+"。它是结果位置，不能拿前面的机会牌替代最终判断。");
 if(supports.length)why.push("真正能推动事情的是："+supports.slice(0,3).map(x=>"第"+x.positionNumber+"张"+x.card+"（"+note(x)+"）").join("；")+"。这些条件要落实成实际接触、消息、安排或行动。");
 if(blockers.length)why.push("目前最需要面对的是："+blockers.slice(0,3).map(x=>"第"+x.positionNumber+"张"+x.card+"（"+note(x)+"）").join("；")+"。这些不是泛泛的坏牌，而是对应牌位里的具体卡点。");
 const scenario=analysis.scenario||"";
 return {direct,evidence:why.map(line=>line).join("\n"),advice:consultationAdvice(d,analysis.intent,spread),scenario};
}

function interpret(input){
 let cs=normalize(input.cards),d=detectDomain(input.question||"",input.domain),spread=input.spread||"three";
 if(!cs.length)throw Error("没有可识别的雷诺曼牌");
 const def=spreadDefinitions[spread];
 if(!def)throw Error("不支持的牌阵："+spread);
 if(cs.length!==def.count)throw Error(def.name+"需要"+def.count+"张牌，当前收到"+cs.length+"张");
 if(spread==="grand_tableau")return tableau(cs,d,input);
 let pairs=[];
 for(let i=0;i<cs.length-1;i++)pairs.push(pairRead(cs[i],cs[i+1],d));
 for(let i=0;i<cs.length-2;i++)pairs.push(tripletRead(cs[i],cs[i+1],cs[i+2],d,i));
 let r=result(cs,d),chain=cs.map(c=>c.keyword).join(" → "),analysis=spreadAnalysis(cs,spread,d,input.question||"");
 r.status=analysis.points>=2?"positive":analysis.points<=-2?"negative":"neutral";r.judgement=analysis.verdict;
 const intent=analysis.intent;
 const timingReport=(intent==="timing"||spread==="timing"||spread==="romance")?timing(cs):null;
 const cautionReport=r.blockers.length?"重点核查"+r.blockers.join("、")+"所代表的风险或不确定性。":"没有突出的重阻碍牌，但仍需核实现实条件。";
 const consultation=buildConsultation(cs,d,spread,input.question||"",analysis);
 return{system:"Lenormand",question:input.question||"",domain:domains[d][0],spread,spreadName:def.name,intent,eventModel:null,cards:cs.map(c=>({id:c.id,name:c.name,core:c.core,position:c.position})),positions:cs.map((c,i)=>{const related=analysis.structural.relations.filter(x=>x.from===i+1||x.to===i+1);return {position:i+1,label:positionLabel(spread,i,d),card:c.name,keyword:c.keyword,role:positionRole(positionLabel(spread,i,d),spread,i),impact:cardImpact(c,d).value,relations:related,reading:positionConsultationText(c,d,positionLabel(spread,i,d),spread,i,input.question||"")+" 牌位关系："+(related.map(x=>x.meaning).join("；")||"本牌位以自身职责为主，结合全盘核对。")};}),mainLine:chain,pairReadings:pairs,judgement:r,spreadAnalysis:analysis,consultation,scenario:analysis.scenario,answer:consultation.direct,timing:timingReport,cautions:cautionReport,method:"独立采用雷诺曼象征、相邻组合、牌位句法与事件发展逻辑；不使用塔罗正逆位或塔罗牌义。"};
}
const api={version:"0.9.48",cards,domains,spreadDefinitions,detectDomain,normalize,interpret,tableau,pairRead,tripletRead,questionIntent,spreadAnalysis,cardImpact,nineGridAnalysis,scenarioNarrative,crossPositionAnalysis};if(typeof module!=="undefined"&&module.exports)module.exports=api;if(root)root.LENORMAND_ENGINE=api;
})(typeof globalThis!=="undefined"?globalThis:this);