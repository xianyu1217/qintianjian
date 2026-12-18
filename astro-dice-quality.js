/* Astrology Dice quality layer v0.3.0
 * Keeps astrology dice independent from Tarot/Lenormand.
 * Adds plain-language timing windows and practical, domain-specific next steps.
 */
(function(root) {
  "use strict";
  const E = root.ASTRO_DICE_ENGINE;
  if (!E) return;
  const previous = E.interpret.bind(E);

  const TIMING = {
    sun: ["约2—8周", "先等到态度、决定或可见进展", "之后看决定能否转成实际安排"],
    moon: ["约数日—3周", "先出现情绪变化、环境动静或短消息", "后续容易受心情和外部情况影响"],
    mercury: ["约数日—2周", "先有消息、电话、谈话或资料流转", "确认信息后再看是否真正办妥"],
    venus: ["约2—6周", "先通过邀约、缓和、协商或关系互动启动", "需要双方持续配合才能落实"],
    mars: ["约数日—3周", "较容易先出现直接行动或明确表态", "行动快，但要防止冲动后又改变"],
    jupiter: ["约1—3个月", "先出现机会、资源、帮助或条件放宽", "后续要把机会落实成具体结果"],
    saturn: ["约3—6个月或更久", "先处理审批、责任、资金或现实门槛", "条件成熟后才容易有稳定结果"],
    uranus: ["时间不规则，可能突然变化", "可能临时出现消息、机会或计划变动", "不适合按固定日期等待，需留意突发调整"],
    neptune: ["时间信号较模糊，暂不宜定具体期限", "容易先有含糊说法、等待或反复", "信息未核实前不要把口头表示当成结果"],
    pluto: ["偏数月以上，通常需要较长过程", "先出现深层问题、立场或权力关系变化", "等关键问题真正改变后才会落实"]
  };
  const DOMAIN_NEXT = {
    "感情关系": "把注意力放在双方是否持续互动、是否愿意见面，以及关系定位能否说清；不要只凭一句话判断关系已经确定。",
    "对方心理与行动": "观察对方有没有主动发起联系、提出具体安排并持续跟进；单次回复、点赞或旁敲侧击不等于真正行动。",
    "事业工作": "把岗位要求、薪酬、时间安排和正式通知逐项核实；重要进展以书面确认或明确流程为准。",
    "财务金钱": "先核对到账时间、合同约定、手续费、税费和实际现金流；账面收益或口头承诺不等于钱已落袋。",
    "学习考试": "回到考试范围、错题和评分标准，优先补最影响结果的薄弱环节；不要只凭临场感觉判断能否通过。",
    "购车交易": "先核实车况、总价、贷款利率、保险及附加费用，再确认合同、交付和上牌流程；不要只看月供或销售口头承诺。",
    "房产居住": "先核验产权、贷款、税费、房屋状况和长期持有成本，再决定是否签约或付款。",
    "出行安排": "先确认证件、票务、住宿、天气及退改规则；把关键预约和交通衔接留出余量。",
    "寻找失物": "按最后一次确认使用的时间倒推路线，优先检查宫位对应的具体场所，并联系最近经手或接触过物品的人。",
    "人际合作": "把双方分工、利益分配和沟通边界说清楚；涉及钱或责任时尽量留下明确记录。",
    "综合事项": "把当前最关键的一项现实条件列出来核实，先处理能由自己推进的部分，再判断后续变化。"
  };
  const HOUSE_NEXT = {
    2:"先核算预算、成本和可支配资源。",
    3:"先把消息、文件、合同或沟通记录核对清楚。",
    4:"先确认家庭、居所或基础条件是否稳定。",
    5:"先看实际意愿、兴趣和互动是否持续。",
    6:"先检查日常执行、流程和容易遗漏的细节。",
    7:"先确认对方、合作方或合同另一方的真实立场。",
    8:"先查清共同资金、债务、风险和隐藏成本。",
    9:"先核实远期安排、资格要求、政策或跨地域条件。",
    10:"优先确认正式结果、审批、职位或公开承诺。",
    11:"主动核实朋友、团队、推荐渠道能否提供实际帮助。",
    12:"不要只靠猜测，先查清未公开信息和容易被忽略的环节。"
  };

  function timingText(r) {
    const p = r.raw.planet, s = r.raw.sign, h = r.raw.house;
    const t = TIMING[p.id] || ["时间不易确定", "先观察最早出现的变化", "等实际条件落实后再确认"];
    const mode = s.mode === "基本" ? "基本宫会让事情较容易先启动，但不代表最终结果立刻完成。"
      : s.mode === "固定" ? "固定宫通常拖长等待，进展较慢，但一旦稳定下来不容易马上改变。"
      : "变动宫容易边走边调整，过程中可能改期、反复或出现新安排。";
    const houseType = [1,4,7,10].includes(Number(h.id)) ? "这颗骰子落在角宫，事情较容易出现看得见的动静。"
      : [2,5,8,11].includes(Number(h.id)) ? "这颗骰子落在续宫，资源和持续投入会影响最终速度。"
      : "这颗骰子落在果宫，前期更像准备、沟通或幕后处理，外在动静可能较少。";
    return "较早的启动窗口：" + t[0] + "。"
      + "第一阶段：" + t[1] + "。"
      + "第二阶段：" + t[2] + "。"
      + mode + houseType
      + "这是骰面象征的相对节奏，不是保证发生的日期；若现实流程有明确期限，应以实际通知和安排为准。";
  }

  function sceneText(r, domain, intent) {
    const p=r.raw.planet, s=r.raw.sign, h=r.raw.house;
    const n=Number(h.id);
    const focus=HOUSE_NEXT[String(n)] || "先核实当前最关键的现实条件。";
    const domainScene = {
      "感情关系": {
        3:"更可能先从聊天、回复或重新打开话题开始；真正的进展要看后面有没有持续交流和见面安排。",
        5:"容易先出现轻松互动、好感试探或约会氛围；热度能否变成稳定关系，还要看双方是否愿意认真投入。",
        7:"事情会落到双方如何定义关系、是否愿意回应承诺；只靠暧昧互动不足以确认关系。",
        8:"亲密、信任或过去没有解决的问题会影响靠近；需要把顾虑说开，不能只凭表面热情判断。",
        11:"朋友介绍、共同圈子或社交活动可能成为入口；关系能否发展，要看离开群体场景后是否仍有主动联系。",
        12:"有些情绪可能藏着不说，或关系暂时不方便公开；先分清真实意愿与自己的猜测。"
      },
      "对方心理与行动": {
        3:"最先能观察到的是消息、回复、聊天频率和对方是否主动找话题；这些比猜测内心更有验证价值。",
        5:"对方可能通过玩笑、轻松互动或邀约试探；这说明有互动意愿，但不自动等于认真承诺。",
        7:"重点看对方是否愿意正面谈你们的关系、安排见面并回应你的需求；回避关键话题就是重要信号。",
        8:"对方可能在意信任、亲密边界或过去的矛盾；即使有感觉，也可能先观察风险而不是马上行动。",
        10:"行动可能受身份、面子或现实安排影响；若对方认真，会逐渐给出明确说法和可执行计划。",
        12:"可能存在关注却不表态、想法反复或暂时回避；没有直接行动前，不宜把沉默解释成深情。"
      },
      "事业工作": {
        3:"先留意面试沟通、邮件、电话或材料补交；口头反馈之后，还要等正式流程确认。",
        6:"结果取决于日常执行、工作量和细节质量；把任务完成度做扎实，比等待别人表态更有效。",
        7:"客户、合作方或合同条件会左右进展；职责、报价和交付边界需要提前谈清。",
        8:"预算审批、分成、欠款或责任归属可能卡住项目；先把资金和责任条件核实清楚。",
        10:"重点落在上级评价、录用审批、职位安排或正式结果；以书面通知和明确条件作为判断依据。",
        11:"机会可能来自团队、人脉、推荐或长期合作；要主动跟进，不要只停留在口头支持。"
      },
      "财务金钱": {
        2:"先看收入、报价、预算和可动用余额；要把实际到账与账面数字区分开。",
        3:"钱款进展可能先表现为对账、通知、催款或补充资料；确认付款时间和凭证很重要。",
        8:"贷款、分账、税费、利息或隐藏成本是关键；表面金额看起来可行，不代表最终净收益合算。",
        10:"资金结果可能与正式结算、职位收入或项目验收挂钩；需要等流程确认和款项实际入账。",
        11:"收益可能通过团队、客户、人脉或长期渠道出现；先确认分配规则和兑现条件。"
      },
      "购车交易": {
        2:"先卡预算、车价、首付和月供承受力；不要只看销售给出的月供数字。",
        3:"销售沟通、车况资料、合同条款和预约进度是第一观察点；关键承诺要留有书面记录。",
        4:"重点在交车、车辆安置和最终提车；确认车况、交付清单和后续手续是否齐全。",
        6:"验车、维修记录、保险、保养和使用成本决定这笔交易是否省心；细节不清不要急着签。",
        8:"贷款利率、保险、手续费和附加费用会明显影响总成本；先算总支出再决定。",
        10:"审批、上牌、发票和正式交付是结果关口；以手续办妥和车辆实际交付为准。"
      },
      "房产居住": {
        2:"首付、月供、税费和长期持有成本要先算清；不能只凭当前能否凑齐首付判断适不适合。",
        4:"房屋本身、家庭意见和长期居住舒适度是核心；实际看房和查验比中介描述更重要。",
        7:"卖方、中介、共有人和合同谈判会影响结果；产权、违约责任和付款节点要明确。",
        8:"贷款、抵押、产权负担和隐性债务需要重点核验；任何不透明条款都不应跳过。",
        10:"审批、过户、产权登记和正式交割决定是否真正完成；签约不等于产权已经落实。"
      },
      "学习考试": {
        3:"资料理解、知识提取和答题表达会影响发挥；复习时要训练限时输出而不只是反复阅读。",
        6:"练习量、错题复盘、作息和细节准确度最重要；稳定执行比临考突击更能改善结果。",
        8:"奖学金、学费、报名费用或成绩压力可能影响准备；先排除现实资源和心理负担。",
        9:"考试标准、资格要求、专业知识或录取规则是关键；先对照官方要求检查缺项。",
        10:"最终要看成绩、排名、面试或正式录取通知；不要把考后感觉当作最终结果。"
      },
      "出行安排": {
        3:"先核对票务、路线、联络和证件信息；小的沟通或订票错误容易影响整段行程。",
        6:"日程衔接、行李、身体状态和执行细节决定是否顺利；给交通换乘留出缓冲。",
        8:"押金、退款、保险和共同费用可能带来额外风险；付款前核对退改与保障条款。",
        9:"远行、跨境手续、签证和目的地规定是关键；出发前再次确认最新要求。",
        12:"可能有信息遗漏、临时变动或尚未公开的安排；重要环节准备备用方案。"
      },
      "寻找失物": {
        2:"先查钱包、常用收纳、包袋夹层和贵重物品固定位置；回忆最后一次确认物品在手的时刻。",
        3:"沿通勤路线、交通工具、随身物品和最近联系过的场所回溯；逐段核对而不是一次性扩大范围。",
        4:"优先检查家中、卧室、柜子、沙发缝和固定放置处，也可询问同住者是否移动过。",
        6:"重点检查办公室、工作台、日常工具附近和反复经过的路线；按使用顺序逐项排查。",
        8:"重点检查包袋暗层、夹层、带拉链的内袋和贵重物品临时收纳处；也要确认是否有人代为保管。",
        12:"可能被遮挡、塞入不常用空间或暂时不易发现；检查封闭夹层、衣物堆和低处暗角。"
      },
      "人际合作": {
        3:"误会可能来自消息传递不完整；把关键话说清楚，避免通过第三方转述。",
        7:"合作能否继续取决于双方是否认可分工、责任和边界；先谈清条件再谈信任。",
        8:"利益分配、隐性不满或责任风险可能是暗线；涉及钱和承诺时要留下记录。",
        11:"团队氛围、朋友意见和共同目标会影响关系；区分真正支持与只停留在口头的帮忙。"
      }
    };
    const byHouse=(domainScene[domain]||{})[n];
    const scene=byHouse || (domain==="综合事项"
      ? "事情先在"+h.theme+"这个环节显现；"+focus
      : "这一问的关键落在"+h.theme+"；"+focus);
    const manner = s.mode==="基本" ? "推进方式偏向先启动、先表态，初期容易看到动作，但要防止过快下结论。"
      : s.mode==="固定" ? "推进方式偏向维持、积累和反复确认，进度可能慢，但重点在能否持续兑现。"
      : "推进方式偏向沟通、调整和多次尝试，过程中可能改变方案，需要及时核对信息。";
    const drive = p.id==="mercury" ? "水星强调消息与资料，先核实说法和细节。"
      : p.id==="venus" ? "金星强调吸引、协商与价值交换，留意双方是否愿意互相投入。"
      : p.id==="mars" ? "火星强调行动和争取，动作可能快，但要避免冲动或冲突。"
      : p.id==="saturn" ? "土星强调规则、责任和门槛，现实条件不解决就难以快速落地。"
      : p.id==="jupiter" ? "木星强调机会与资源，机会出现后仍要确认是否有兑现能力。"
      : p.id==="moon" ? "月亮强调情绪和环境，进展容易受当下感受或周围情况影响。"
      : p.id==="uranus" ? "天王星强调突发变化，计划可能突然改变，不宜只押一个方案。"
      : p.id==="neptune" ? "海王星强调理想与模糊地带，信息未核实前不要把期待当事实。"
      : p.id==="pluto" ? "冥王星强调深层变化，表面问题背后可能还有未处理的根源。"
      : "太阳强调主动决定和可见态度，观察是否有人愿意承担并给出明确结果。";
    const intentLine = intent==="action" ? "判断行动时，以对方是否主动发起、提出具体安排并持续跟进为准。"
      : intent==="feelings" ? "判断内心时，只能看象征倾向；最终仍要通过对方稳定、直接的表达来验证。"
      : intent==="success" ? "判断成败时，不能只看有无机会，还要看关键条件是否真正完成。"
      : intent==="suitability" ? "判断适不适合，要把短期吸引与长期成本、责任和实际需求分开。"
      : intent==="timing" ? "判断时间时，先出现的消息或动作不等于最终办妥，三个阶段要分开看。"
      : intent==="why" ? "判断原因时，优先处理这个现实环节的阻塞点，而不是反复猜测动机。"
      : "后续观察应围绕这个现实环节是否出现可核实的变化。";
    const domainPlanet=domainPlanetText(p.id,domain);
    const domainLens=domainPlanet ? "这一领域里，"+domainPlanet : "";
    return scene+" "+manner+" "+drive+" "+domainLens+" "+intentLine;
  }


  // Planetary symbolism is translated separately for each practical domain.
  // These are interpretive lenses, not extra success-score bonuses.
  const DOMAIN_PLANET_LENS = {
    "事业工作": {
      sun:"太阳落在工作问题上，重点是你是否能站到台前承担责任、争取认可，或由负责人作出明确决定。",
      moon:"月亮让工作进展更受团队气氛、直属上级态度和安全感影响；环境稳定与否会影响发挥。",
      mercury:"水星把重点放在面试沟通、合同文字、资料传递和谈判细节；信息是否准确比场面话更重要。",
      venus:"金星强调人际关系、客户好感、团队协作与待遇协商；关系融洽有帮助，但不能替代能力和条件。",
      mars:"火星代表竞争、执行和主动争取，适合看谁先采取行动；也要防止急于表现引发冲突。",
      jupiter:"木星带来扩张、推荐、进修或更大平台的机会；要确认机会是否有实际职位、预算和成长空间。",
      saturn:"土星强调考核、资历、制度和责任门槛；短期推进慢，但能检验岗位是否稳定、要求是否现实。",
      uranus:"天王星提示岗位调整、团队重组或非传统机会；计划可能突然改变，需准备替代方案。",
      neptune:"海王星容易出现职责模糊、承诺不清或岗位描述过于理想化；薪酬、汇报关系和工作内容要书面确认。",
      pluto:"冥王星指向权力结构、资源控制或深层职场变动；表面岗位问题可能牵涉组织内部的利益调整。"
    },
    "财务金钱": {
      sun:"太阳强调收入来源、个人定价和主动掌握资金；关键是把预期收益变成可核实的实际收入。",
      moon:"月亮让现金流受家庭开支、生活需求和情绪性消费影响；要看钱是否够用、能否稳定留存。",
      mercury:"水星对应转账、账单、报价、合同和结算信息；核对账户、金额、日期与凭证，避免沟通差错。",
      venus:"金星强调购买价值、交易价格、分成和资源交换；看起来划算不代表净收益高，要比较真实成本。",
      mars:"火星带来主动争取收入或快速资金动作，也提示冲动交易、追涨和争执风险。",
      jupiter:"木星象征扩张、额外收入和资金机会；同时要防止高估收益、过度借贷或把机会当成保证。",
      saturn:"土星强调预算纪律、债务、回款周期和长期负担；钱可能来得慢，先确认偿付能力和合同期限。",
      uranus:"天王星提示突发支出、收入波动或非预期款项；不要把不稳定来源纳入固定预算。",
      neptune:"海王星容易让账目、收益预期或付款承诺变得模糊；警惕隐性费用、信息不对称和无法验证的回报。",
      pluto:"冥王星涉及大额资金、债务牵连、控制权和利益分配；要查清资金背后的条件与责任。"
    },
    "购车交易": {
      sun:"太阳强调购车决策权、明确车型目标和最终拍板；要确认你真正需要什么，而不是被销售节奏带着走。",
      moon:"月亮把重点放在家庭使用需求、乘坐舒适度和日常安全感；家人意见或生活安排可能改变选择。",
      mercury:"水星对应询价、车况资料、配置差异、合同和过户沟通；逐项核对车辆信息与书面条款。",
      venus:"金星强调外观、舒适度、品牌偏好和价格谈判；喜欢一辆车之外，还要比较配置与实际价值。",
      mars:"火星带来快速看车、试驾和推进交易的冲劲；避免冲动订车，尤其要留出验车和比价时间。",
      jupiter:"木星可能带来更多车型选择、优惠渠道或额外资源；要看优惠是否真实，是否附带贷款、保险等条件。",
      saturn:"土星强调贷款审批、预算上限、车龄车况和长期养护责任；手续与总持有成本比尽快提车更重要。",
      uranus:"天王星提示临时换车型、库存变化、政策或交付时间变动；不要只依赖单一车源或固定交车计划。",
      neptune:"海王星提醒车况描述、事故维修记录、里程和附加费用可能不透明；第三方检测与书面承诺不可省。",
      pluto:"冥王星强调交易中的议价权、隐藏问题和重大资金承诺；查清车辆历史、抵押状态及违约责任。"
    },
    "学习考试": {
      sun:"太阳强调目标感、临场表现和争取成绩；需要把优势科目转化为稳定得分，而不是只追求发挥亮眼。",
      moon:"月亮反映情绪、作息和熟悉程度对考试状态的影响；稳定睡眠与复习环境很关键。",
      mercury:"水星对应理解、记忆、答题表达和信息处理；重点检查知识点是否真正掌握并能准确写出来。",
      venus:"金星强调学习兴趣、表达协调和面试印象；有助于发挥优势，但仍要满足评分标准和硬性要求。",
      mars:"火星代表冲刺、竞争和限时答题；行动力强，但要防止粗心、抢时间或遇到难题后急躁。",
      jupiter:"木星对应高等知识、导师帮助、资格机会和拓展学习；机会增加时仍需核对报考条件与实际水平。",
      saturn:"土星强调基础、纪律、反复训练和评分门槛；进步可能慢，但持续补短板最能改善结果。",
      uranus:"天王星提示题型变化、临场灵感或计划被打乱；准备时要练习陌生题型，避免只背固定套路。",
      neptune:"海王星容易出现知识混淆、估分失真或复习重点不清；用真题和标准答案校验，不要凭感觉判断掌握程度。",
      pluto:"冥王星指向高压竞争、关键短板和深度攻坚；需要集中处理最影响总分的核心弱项。"
    }
  };
  function domainPlanetText(planet, domain) {
    const map=DOMAIN_PLANET_LENS[domain];
    return map && map[planet] ? map[planet] : "";
  }

  const SIGN_RULER = {aries:"mars",taurus:"venus",gemini:"mercury",cancer:"moon",leo:"sun",virgo:"mercury",libra:"venus",scorpio:"mars",sagittarius:"jupiter",capricorn:"saturn",aquarius:"saturn",pisces:"jupiter"};
  const HOUSE_RANK = {
    "感情关系":[5,7,8,3,11,4,1,12,9,10,2,6],
    "对方心理与行动":[7,3,5,8,12,1,4,10,11,2,6,9],
    "事业工作":[10,6,7,11,3,2,8,9,1,4,5,12],
    "财务金钱":[2,8,10,11,3,6,7,4,1,5,9,12],
    "学习考试":[9,6,3,10,11,2,5,1,7,4,8,12],
    "购车交易":[2,3,8,4,10,6,7,11,1,9,5,12],
    "房产居住":[4,2,8,10,7,6,11,1,3,9,5,12],
    "出行安排":[9,3,6,12,4,7,10,11,1,2,5,8],
    "寻找失物":[2,3,4,6,12,8,11,1,7,10,5,9],
    "人际合作":[7,11,3,8,5,6,10,1,4,2,9,12]
  };
  function combinationAssessment(r, domain, intent) {
    const p=r.raw.planet, s=r.raw.sign, h=r.raw.house;
    const ruler=SIGN_RULER[s.id];
    const rankedHouses=HOUSE_RANK[domain]||[];
    const rank=rankedHouses.indexOf(Number(h.id));
    // A single house shows where the matter manifests, not the whole outcome.
    // Core houses support a stronger reading; peripheral houses must reduce certainty.
    const houseFit=rank<0?-.08:rank===0?.14:rank<=2?.07:rank<=5?-.015:rank<=8?-.075:-.12;
    const houseTier=rank<0?"未匹配":rank<=2?"核心":rank<=5?"辅助":rank<=8?"外围":"弱关联";
    const coreHouses=rankedHouses.slice(0,3);
    const supportHouses=rankedHouses.slice(3,6);
    const houseEvidence={
      selected:Number(h.id),rank:rank+1,tier:houseTier,
      coreHouses,supportHouses,
      text:rank<=2
        ?"当前宫位属于该领域的核心位置，能直接反映主要议题，但仍需其他现实条件配合。"
        :rank<=5
          ?"当前宫位反映的是该领域的辅助环节，能说明过程或条件，不能单独证明最终结果。"
          :rank<=8
            ?"当前宫位偏外围，更多显示间接影响；判断成败需要回到该领域的核心宫位核实。"
            :"当前宫位与该领域的直接关联较弱，不能据此作出肯定结论，应重点检查核心宫位所代表的现实条件。"
    };
    // Reuse the base engine's planetary-element affinity; do not invent a second table.
    const elementFit=Number(r.raw.elementScore)||0;
    const rulerEcho=p.id===ruler ? .06 : ((p.id==="mercury"||p.id==="venus")&&(ruler==="mercury"||ruler==="venus") ? .025 : 0);
    // Modality describes pacing, not inherent success. Dignity is already
    // included in the base engine score, so neither is added a second time.
    const modalityText=s.mode==="基本" ? "基本宫强调启动与发起"
      : s.mode==="固定" ? "固定宫强调维持、积累与稳定"
      : "变动宫强调调整、沟通与多线变化";
    // Element compatibility is already included in the base engine score; do not add it again here.
    // The base engine already applied a coarse domain-house score. Replace it
    // with this finer ranking instead of counting the same house evidence twice.
    const baseHouseScore=r.raw.houseFit?.25:-.15;
    const adjustment=houseFit-baseHouseScore+rulerEcho;
    const houseText=rank===0 ? "宫位直接落在该领域最核心的位置"
      : rank<=2 ? "宫位与该领域关系较近，但仍需要其他环节配合"
      : rank<=5 ? "宫位属于辅助环节，不能单凭它认定事情已经落实"
      : "宫位并非该领域的直接落点，事情更可能从外围条件间接体现";
    const elementText=elementFit>.04 ? "行星动力与星座元素较协调"
      : elementFit<-.04 ? "行星动力与星座元素存在明显张力" : "行星动力与星座元素大体中性";
    const rulerName={sun:"太阳",moon:"月亮",mercury:"水星",venus:"金星",mars:"火星",jupiter:"木星",saturn:"土星"}[ruler];
    const planetName=p.name||p.id;
    const rulerText=p.id===ruler ? "骰出的"+planetName+"本身就是"+s.name+"的传统守护星，主星与所在星座一致，表达主题较直接" : s.name+"由"+rulerName+"守护；骰出的"+planetName+"落在这颗守护星管理的星座中，需通过"+rulerName+"所代表的规则、资源或中间环节来理解。当前只有一颗行星骰，不能据此虚构守护星自身的落座、尊贵状态或接纳关系";
    const scoreText=adjustment>=.12 ? "三骰配合度较好，核心环节与推进方式较一致"
      : adjustment<=-.08 ? "三骰之间存在较明显的错位，推进时容易出现节奏或现实条件不匹配"
      : "三骰配合度中等，有可用条件，也有需要协调的部分";
    return {adjustment,houseRank:rank+1,houseTier,houseEvidence,signRuler:ruler,rulerEcho,houseText,elementText,rulerText,scoreText,modalityText,
      text:scoreText+"。"+houseText+"；"+houseEvidence.text+"；"+elementText+"。"+rulerText+"。"+modalityText+"。"};
  }

  function intentHouseText(r, domain, intent, synthesis) {
    const house=r.raw.house;
    const rank=synthesis.houseRank;
    const name=house.name||("第"+house.id+"宫");
    const focus=HOUSE_NEXT[String(house.id)]||("第"+house.id+"宫所代表的"+house.theme+"环节");
    if(intent==="timing"){
      if(rank<=3) return "时间判断落在"+name+"，它属于"+domain+"的核心环节，因此更值得观察该环节何时出现明确进展；但这不等于整件事会在同一时间完成。";
      if(rank<=6) return "时间判断落在"+name+"，它更像"+domain+"的准备、沟通或配套阶段；这个阶段先动，不代表最终结果同步落地。";
      return "时间判断落在"+name+"，与"+domain+"核心流程的关联偏弱。即使这个宫位对应的事情先有动静，也不能直接当作目标事件的发生时间。";
    }
    if(intent==="why"){
      if(rank<=3) return "原因分析的焦点落在"+name+"，它与"+domain+"的核心环节直接相关。优先检查"+focus+"是否正是目前卡住事情的地方；这是象征上的排查方向，不等于已证实的现实原因。";
      if(rank<=6) return "原因线索落在"+name+"，更像是"+domain+"推进过程中的辅助条件。它可能放大问题，但不一定是根本原因；还要回头检查核心环节。";
      return "原因线索落在"+name+"，但它不是"+domain+"的主要环节。更适合把它视为外围压力或间接诱因，不宜据此认定真正原因。";
    }
    if(intent==="development"){
      if(rank<=3) return "后续发展直接牵涉"+name+"所代表的"+focus+"，这会是接下来最值得观察的主线；若这里有实质进展，事情才算真正向前。";
      if(rank<=6) return "后续发展先经过"+name+"所代表的辅助环节，可能需要协调、补资料或调整安排，之后才看得出核心结果。";
      return "后续发展目前更像从外围因素变化，"+name+"并非"+domain+"的核心落点。短期可能有旁支动静，但还不足以据此判断主线已经改变。";
    }
    return "当前宫位显示的现实焦点是"+focus+"。";
  }

  function threeFactorText(r, domain, intent) {
    const p=r.raw.planet, s=r.raw.sign, h=r.raw.house;
    const planetLens=domainPlanetText(p.id,domain)||("行星动力是"+p.drive+"，需要留意"+p.shadow+"。");
    const modeLine=s.mode==="基本"
      ?"它会先表现为启动、发起或表态，容易先有动作，再检验能否持续。"
      :s.mode==="固定"
        ?"它会表现为坚持、维持和反复确认，进度未必快，但要看能否稳定兑现。"
        :"它会表现为沟通、调整和多线尝试，过程中可能改变方法，信息需要反复核实。";
    const domainHouse=({
      "感情关系":{
        3:"消息往来与聊天",5:"约会、好感与互动",7:"双方关系定位与承诺",8:"信任、亲密边界与旧问题",
        11:"朋友圈、介绍与共同社交",12:"隐情、沉默与未表达的情绪"
      },
      "对方心理与行动":{
        3:"主动发消息和开启话题",5:"轻松互动、试探和邀约",7:"明确回应关系与见面安排",8:"信任顾虑和亲密压力",
        10:"公开态度与现实安排",12:"隐藏想法、回避和不表态"
      },
      "事业工作":{
        3:"面试沟通和材料流转",6:"日常执行与工作细节",7:"客户合作和合同协商",8:"预算审批与责任分配",
        10:"职位、录用和正式结果",11:"团队支持与人脉机会"
      },
      "财务金钱":{
        2:"个人收入、预算和可用余额",3:"对账、转账和付款沟通",8:"借贷、分账和隐藏成本",
        10:"正式结算与收入兑现",11:"收益渠道和资源回报"
      },
      "购车交易":{
        2:"购车预算、首付和月供",3:"询价、车况资料和合同沟通",4:"交车、提车和实际使用",
        8:"贷款、保险和附加费用",10:"审批、上牌和正式交付",6:"验车、维修记录和养护成本"
      },
      "房产居住":{
        2:"首付、月供和持有成本",4:"房屋条件与居住稳定",7:"卖方、中介和合同谈判",
        8:"贷款、抵押和产权负担",10:"审批、过户和产权登记"
      },
      "学习考试":{
        3:"知识理解、资料和答题表达",6:"训练量、错题和复习执行",9:"考试规则与资格要求",
        10:"成绩、排名和正式录取",5:"理解力、兴趣和临场发挥"
      }
    })[domain]||{};
    const manifestation=domainHouse[Number(h.id)]||h.theme;
    const riskLine=s.risk ? "这套表达方式的风险是"+s.risk+"，因此需要留意过程中的偏差。" : "";
    const intentLine=intent==="action"
      ?"这组组合最终要看是否出现主动发起并持续跟进的行为。"
      :intent==="feelings"
        ?"它只能描述情绪表达倾向，不能替代对方明确、持续的现实表达。"
        :intent==="timing"
          ?"它描述的是事情通过这个环节启动或变化的节奏，不等于最终结果完成时间。"
          :intent==="why"
            ?"它提供的是排查问题的线索，不能单凭象征描述认定现实原因。"
            :intent==="suitability"
              ?"判断是否适合，还要把这种推进方式与长期成本、责任和实际需求放在一起衡量。"
              :intent==="success"
                ?"结果能否落地，取决于这个环节是否真正完成，而不是只有意愿或机会。"
                :"后续变化应以这个环节是否出现可核实的进展为准。";
    return "三骰合看：以"+p.name+"为主动力。"+planetLens+"这股动力会通过"+s.name+"的方式（"+s.style+"）表现出来；"+modeLine+"最终落在"+h.name+"，现实焦点是"+manifestation+"。"+riskLine+intentLine;
  }

  function dignityContextText(r, domain, intent) {
    const raw=r.raw||{};
    const profile=raw.dignityProfile||{};
    if(!profile.isTraditionalPlanet){
      return "本题骰出的行星不属于传统七曜尊贵体系，因此不使用入庙、擢升、失势或落陷加减分；它仍可通过星座的传统守护星提供定位线索。";
    }
    const flags=profile.flags||[];
    const state=flags.length?flags.join("、"):"没有主要传统尊贵或失势状态";
    const contribution=Number(raw.dignityContribution)||0;
    const relevance=Number(raw.dignityDomainWeight)||0;
    const intentWeight=Number(raw.dignityIntentWeight)||0;
    const effect=contribution>.015?"提供有限的正向支持":contribution<-.015?"提示行星发挥受到一定牵制":"对本题结论的分数影响较轻";
    const relevanceText=relevance>=.8?"这颗行星与当前领域关系较密切":relevance>=.55?"这颗行星与当前领域有一定关联":"这颗行星不是当前领域最直接的判断指标";
    const intentText=({success:"成败判断",suitability:"适合度判断",action:"对方行动判断",feelings:"情感状态判断",timing:"时间判断",why:"原因排查",development:"后续发展判断"})[intent]||"本题判断";
    return "传统尊贵状态："+state+"。"+profile.note+"本题属于"+domain+"的"+intentText+"；"+relevanceText+"，因此尊贵状态只"+effect+"，不会单独决定成败、对方是否行动或事情发生时间。它对综合分数的修正限制在较小范围，仍须结合骰出的宫位、问题本身和现实条件。";
  }

  function interpret(input) {
    let r = previous(input);
    const sections = r.sections.map(x => ({...x}));
    const intent = r.intent;
    const q = String((input && input.question) || "");
    let domain = r.domain;
    // Catch natural phrasing that can evade the base keyword classifier.
    if (/对我.{0,5}(有没有意思|有没有感觉|有好感|喜欢|在意)/.test(q)) domain = "感情关系";
    else if (/买.{0,3}车|购车|汽车|车辆|提车|车子/.test(q)) domain = "购车交易";
    else if (/买房|买.{0,5}房|房产|租房|搬家|房屋|房子/.test(q)) domain = "房产居住";
    else if (/考试|成绩|录取|升学|证书|考过|通过考试/.test(q)) domain = "学习考试";
    else if (/投资|理财|财运|收入|赚钱|回款|欠款|到账|款项|资金|盈利|付款|贷款|钱款|这笔钱/.test(q)) domain = "财务金钱";
    else if (/工作|事业|求职|面试|升职|跳槽|客户|项目|入职|offer|录用|岗位/.test(q)) domain = "事业工作";
    else if (/旅行|出行|旅游|出差|远行/.test(q)) domain = "出行安排";
    else if (/失物|丢失|找回|寻找/.test(q)) domain = "寻找失物";
    else if (/朋友|人际|同事|合作|合伙|团队/.test(q)) domain = "人际合作";
    else if (/对我.{0,5}(有没有意思|有没有感觉|有好感|喜欢|在意)|感情|恋爱|桃花|婚姻|复合|关系修复|修复关系|关系能|约会|暧昧|喜欢|好感|在意|对象|在一起|谈恋爱/.test(q)) domain = "感情关系";
    else if (/对方|他|她|联系我|找我|回复我|主动/.test(q)) domain = "对方心理与行动";
    // Recalculate the base engine under the refined domain so planetary relevance,
    // dignity weighting, and base domain scores all use the same question category.
    if(domain!==r.domain) r=previous({...input,topic:domain});
    domain=r.domain;
    const houseId = String(r.raw.house.id);
    if (intent === "timing") {
      sections[0] = {
        title: "先说时间判断",
        text: "这组骰子更适合判断事情先从哪里启动、消息何时出现，以及最后落实要等多久；不能把第一个动静直接当成最终结果。"
      };
      const baseTiming=sections.find(x=>x.title==="时间与进展阶段");
      const refinedTiming=timingText(r);
      sections[5] = {title:"时间与进展阶段", text:(baseTiming?baseTiming.text+" ":"")+"补充节奏判断："+refinedTiming};
    }
    const diceEvidence="本次建议依据当前骰面："+r.raw.planet.name+"（"+r.raw.planet.drive+"）、"+r.raw.sign.name+"（"+r.raw.sign.style+"）、第"+houseId+"宫（"+r.raw.house.theme+"）。三项合起来看，建议把"+r.raw.planet.drive+"落实到"+r.raw.house.theme+"，并留意"+r.raw.sign.risk+"。";
    const practical = (DOMAIN_NEXT[domain] || DOMAIN_NEXT["综合事项"])
      + (HOUSE_NEXT[houseId] ? " 这次尤其要：" + HOUSE_NEXT[houseId] : "")
      + " " + diceEvidence;
    sections[6] = {title:"实际建议", text:practical};
    sections.push({title:"现实情景推演", text:sceneText(r, domain, intent)});
    const synthesis=combinationAssessment(r,domain,intent);
    const intentHouseEvidence=intentHouseText(r,domain,intent,synthesis);
    const integratedEvidence=threeFactorText(r,domain,intent);
    const dignityEvidence=dignityContextText(r,domain,intent);
    const adjustedScore=Math.max(-1.5,Math.min(2.0,r.raw.score+synthesis.adjustment));
    const updatedRaw={...r.raw,score:adjustedScore,combinationQuality:synthesis};
    let verdict=r.verdict;
    const weakHouseEvidence=synthesis.houseRank>=7;
    if(intent==="success"){
      verdict=adjustedScore>=.62
        ?"整体条件偏有利，事情有较清楚的推进空间，但仍要完成关键步骤。"
        :adjustedScore<=-.34
          ?"目前阻力较明显，短期不宜看成稳妥结果；先处理现实卡点。"
          :"有机会，但条件并不完全顺畅；成败取决于核心环节能否落实。";
      if(weakHouseEvidence && adjustedScore>=.20)
        verdict="目前能看到一些有利条件，但骰出的宫位偏外围，尚不足以确认事情能成；需要再核实该领域的核心环节。";
    } else if(intent==="suitability"){
      verdict=adjustedScore>=1.12
        ?"整体较值得考虑，可以在核实成本与条件后推进。"
        :adjustedScore<=-.22
          ?"目前不建议急着决定，现实成本或后续压力需要先处理。"
          :"并非完全不合适，但更适合谨慎评估、分阶段决定。";
      if(weakHouseEvidence && adjustedScore>=-.22)
        verdict="暂时不能直接判定适合。当前宫位没有落在这个领域的核心位置，建议先核实预算、实际需求和长期责任，再作决定。";
    } else if(intent==="action" && Number.isFinite(r.raw.actionScore)){
      const actionScore=r.raw.actionScore+synthesis.rulerEcho;
      updatedRaw.actionScore=actionScore;
      verdict=actionScore>=.48
        ?"对方主动行动的倾向较明显，比较可能自己开启联系或提出具体安排。"
        :actionScore<=-.12
          ?"对方短期主动性偏弱，更像观望、拖延或有顾虑，不能把零星回应当成主动推进。"
          :"存在行动可能，但容易先试探、间歇回应或等待合适时机，是否落实还不稳定。";
      if(weakHouseEvidence)
        verdict="对方是否行动暂时不能下得太实。当前宫位并非联系、互动或关系推进的核心位置，更多只能看出间接倾向；要以对方是否主动发起并持续跟进来验证。";
      if(sections[2]){
        const oldDetail=sections[2].text;
        const split=oldDetail.indexOf("。");
        sections[2].text=verdict+(split>=0?" "+oldDetail.slice(split+1):"")+" 星座行动表达："+r.raw.actionStyle
      }
    } else if(intent==="feelings" && Number.isFinite(r.raw.feelingsScore)){
      const feelingsScore=r.raw.feelingsScore;
      updatedRaw.feelingsScore=feelingsScore;
      verdict=feelingsScore>=.55
        ?"对方的情感关注度偏高，较容易有好感、在意或想靠近的感受，但仍不能直接等同于承诺。"
        :feelingsScore<=-.05
          ?"对方的情感表达偏收敛，可能更受现实顾虑、距离感或自我保护影响。"
          :"对方并非完全没有感觉，但情绪和理性并存，态度可能不够明确。";
      if(weakHouseEvidence)
        verdict="这组骰子不足以确认对方真实感情。当前宫位偏外围，更多显示关系中的间接因素；不能把好感想象或偶尔互动当成明确情感证据。";
      if(sections[2]){
        const oldDetail=sections[2].text;
        const split=oldDetail.indexOf("。");
        sections[2].text=verdict+(split>=0?" "+oldDetail.slice(split+1):"")+" 星座情感表达："+r.raw.feelingsStyle
      }
    }
    const openingTitle=intent==="timing"?"先说时间判断":intent==="action"?"先说行动判断":intent==="feelings"?"先说态度倾向":"先说结论";
    sections[0]={title:openingTitle,text:verdict};
    sections.push({title:"宫位证据与判断边界",text:"本题领域的核心宫位是第"+synthesis.houseEvidence.coreHouses.join("、")+"宫，辅助宫位是第"+synthesis.houseEvidence.supportHouses.join("、")+"宫。当前骰出第"+houseId+"宫，属于"+synthesis.houseTier+"位置。"+synthesis.houseEvidence.text});
    sections.push({title:"本题意图的宫位解释",text:intentHouseEvidence});
    sections.push({title:"行星×星座×宫位联合判读",text:integratedEvidence});
    sections.push({title:"传统尊贵状态与本题权重",text:dignityEvidence});
    sections.push({title:"三骰组合强弱",text:synthesis.text+"。综合配合度修正后，参考分值为"+adjustedScore.toFixed(2)+"；分值只用于同一套规则下比较组合倾向，不代表现实成功概率。"});
    return {...r,domain,verdict,summary:verdict,sections,raw:updatedRaw,qualityVersion:"1.5.0"};
  }

  E.interpret = interpret;
  if (typeof module !== "undefined" && module.exports) module.exports = E;
})(typeof window !== "undefined" ? window : globalThis);
