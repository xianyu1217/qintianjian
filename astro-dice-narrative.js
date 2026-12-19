/* Astrology Dice Narrative Layer v1.0
 * Adds question-led synthesis and practical, non-repetitive advice.
 * Keeps astrology-dice symbolism independent from Tarot/Lenormand methods.
 */
(function(root) {
  "use strict";
  const E = root.ASTRO_DICE_ENGINE || (typeof module !== "undefined" ? require("./astro-dice-engine.js") : null);
  if (!E) return;
  const previous = E.interpret.bind(E);

  const DOMAIN_RULES = [
    ["证件与手续", /签证|护照|证件|执照|许可|审批|申请材料|公证|认证|报批|手续办理/],
    ["宠物与动物", /宠物|猫咪|猫|狗狗|狗|小动物|走失的猫|走失的狗/],
    ["家庭事务", /家人|父母|母亲|父亲|兄弟|姐妹|亲戚|家庭矛盾|家庭关系|家里人/],
    ["健康与身心", /身体|健康|恢复|康复|睡眠|状态好转|检查结果|治疗进展/],
    ["法律与纠纷", /官司|诉讼|仲裁|纠纷|投诉|维权|赔偿|调解|判决/],
    ["创作与内容", /创作|写作|作品|发布|账号|流量|粉丝|视频|文章|自媒体/],
    ["社交与活动", /活动|聚会|演出|比赛|报名|参赛|社群|社交平台/],
    ["搬迁与定居", /移民|定居|搬迁|迁居|海外生活|出国生活|留学申请/],
    ["技术与项目", /开发|程序|软件|网站|系统|产品上线|技术项目|上线|发布版本/]
  ];

  function classifyIntent(q) {
    if (/什么时候|几时|多久|几月份|何时|时间点|哪段时间|何时开始/.test(q)) return "timing";
    if (/真实想法|真实感受|怎么想|什么想法|心里想|喜欢我吗|有好感|有感觉|在意我|心里有我|想不想我|对我什么态度|怎么看我/.test(q)) return "feelings";
    if (/会不会.{0,8}(联系|行动|主动|回复|找我|答应|出现|付款|回来|约我|见面|表白)|会.{0,6}(主动|联系|行动|回复|找我|答应|付款|回来|约我|见面|表白)|是否会.{0,6}(联系|行动|回复|付款|找我)|主动联系|回来找我/.test(q)) return "action";
    if (/适合|值不值得|该不该|应该不应该|是否应该|要不要|是否合适/.test(q)) return "suitability";
    if (/为什么|原因是什么|为何|怎么回事|为什么会|问题出在哪里|主要问题出在哪/.test(q)) return "why";
    if (/怎么解决|如何解决|怎么处理|如何处理|怎么改善|如何改善|怎样才能|如何才能|怎么做|该怎么做|有什么办法|怎么办/.test(q)) return "howto";
    if (/和.{0,12}相比|比较|哪个更好|哪一个更|二选一|选哪个|哪个更适合/.test(q)) return "comparison";
    if (/在哪里|哪儿|什么地方|哪个位置|能找到.*吗|会出现在哪里/.test(q)) return "where";
    if (/是谁|会是谁|什么人|哪类人|什么样的人|谁会/.test(q)) return "who";
    if (/是什么|是什么情况|是什么性质|属于哪种|到底是什么/.test(q)) return "identification";
    if (/目前.*情况|现状如何|现在.*怎么样|目前怎么样|目前.*(进展|状态|情况).*(如何|怎么样)|处于什么状态/.test(q)) return "status";
    if (/能不能|能否|可不可以|会不会|是否|有没有机会|成功吗|成不成|能成吗|可以吗|办成吗|顺利吗|能.{0,8}(得到|获得|拿到|取得|顺利|完成|解决|找到|恢复|通过|拿下|收到|提车|上线)|能.{0,6}(办妥|办下来|实现|达成)/.test(q)) return "success";
    if (/后续|接下来|未来|发展|趋势|之后会/.test(q)) return "development";
    return "development";
  }

  function inferSubject(q) {
    let s = String(q || "").trim().replace(/[？?！!。,.，、；;：:]/g, "");
    if (/为什么|为何|怎么回事|原因是什么|问题出在哪里|主要问题出在哪里/.test(s)) {
      s = s.replace(/^(请问|麻烦问一下|我想问一下|我想问|想问一下|我想知道|帮我看看|占问|问题是)/, "");
    s = s.replace(/^(主要问题出在哪里|问题出在哪里|主要原因是什么)/, "");
      s = s.replace(/为什么|为何|原因是什么|怎么回事|主要问题出在哪里|问题出在哪里/g, "").trim();
      return s.slice(0, 48) || "这件事";
    }
    s = s.replace(/^(请问|麻烦问一下|我想问一下|我想问|想问一下|我想知道|帮我看看|占问|问题是)/, "");
    s = s.replace(/^(我这次|我现在|我最近|我今年|我们这次|我们现在|我的|我们|我|自己|对方|他|她)/, "");
    s = s.replace(/^(什么时候|几时|多久|几月份|何时|哪段时间|什么时间)/, "");
    s = s.replace(/^(能不能|能否|可不可以|是否能够|是否可以|是否会|会不会|会|能|可以|是否|有没有)/, "");
    s = s.replace(/^(顺利地|顺利|成功地|成功)/, "");
    s = s.replace(/(什么时候|几时|多久|几月份|何时|哪段时间|什么时间).*/, "");
    s = s.replace(/(会不会|能不能|可不可以|是否能够|是否可以|是否会|能否|是否|怎么解决|如何解决|怎么处理|如何处理|怎么改善|如何改善|怎样才能|如何才能|怎么办|怎么做|该怎么做|为什么|为何|怎么回事|值不值得|适不适合|是否合适|该不该|要不要|吗|呢|啊|呀|了).*$/, "");
    s = s.replace(/^(这次|现在|最近|这件事|这件|这个|这项|这份|这笔|的|去|拿到|获得|得到|完成|解决|处理|找回|找到|通过|顺利)/, "");
    s = s.replace(/^和/, "");
    s = s.replace(/(吗|呢|啊|呀|了)$/, "").trim();
    return s.slice(0, 48) || "这件事";
  }
  function domainFor(q, baseDomain) {
    const found = DOMAIN_RULES.find(x => x[1].test(q));
    if (found) return { name: found[0], custom: true };
    if (baseDomain && baseDomain !== "综合事项") return { name: baseDomain, custom: false };
    return { name: "自定义事项", custom: true };
  }

  const CUSTOM_HOUSE_RANK = {
    "证件与手续":[9,3,10,6,7,2,1,11,4,8,5,12],
    "宠物与动物":[6,4,3,12,2,5,11,1,7,10,8,9],
    "家庭事务":[4,7,2,3,8,5,6,1,11,10,9,12],
    "健康与身心":[6,1,8,4,9,2,3,10,5,7,11,12],
    "法律与纠纷":[9,7,8,10,3,2,6,11,1,4,5,12],
    "创作与内容":[5,3,10,11,2,6,1,9,7,4,8,12],
    "社交与活动":[11,5,3,7,10,6,1,9,2,4,8,12],
    "搬迁与定居":[9,4,2,10,3,7,8,6,11,1,5,12],
    "技术与项目":[6,3,10,11,2,7,1,8,9,4,5,12]
  };

  const CUSTOM_HOUSE_FOCUS = {
    "证件与手续":{3:"申请材料、邮件往来和受理通知",6:"补件、格式检查与办理细节",7:"经办人员、受理窗口和审核沟通",9:"申请资格、政策规则和跨地域要求",10:"审批决定、正式签发和结果通知",12:"未公开审核、遗漏材料或后台等待"},
    "宠物与动物":{3:"走失前后的路线、交通和目击消息",4:"家中、熟悉环境和固定休息处",6:"日常活动路线、喂养地点和照护安排",11:"邻居、社群和救助资源",12:"遮挡处、隐蔽角落和暂时无法确认的线索"},
    "家庭事务":{2:"家庭预算、共同资源和实际分担",3:"家人之间的沟通、消息和误会",4:"家庭根基、居住环境和长期安排",7:"家人之间的立场、协商和责任边界",8:"共同财务、旧矛盾和未说开的压力"},
    "健康与身心":{1:"自身状态和主观感受",6:"日常作息、检查安排和恢复执行",8:"治疗负担、隐性压力和需要专业评估的问题",9:"专业意见、检查规则和进一步评估",12:"尚未明确的症状、等待结果和心理压力"},
    "法律与纠纷":{3:"证据材料、沟通记录和书面往来",7:"对方立场、协商和责任边界",8:"赔偿、债务和潜在法律风险",9:"法律依据、程序规则和专业意见",10:"正式裁决、审批或书面处理结果"},
    "创作与内容":{3:"选题、脚本、资料和表达方式",5:"创意、作品表现和受众兴趣",6:"制作流程、更新节奏和细节执行",10:"发布结果、平台反馈和公开影响",11:"粉丝社群、合作资源和传播渠道"},
    "社交与活动":{3:"报名消息、通知和活动联络",5:"现场氛围、兴趣和参与体验",7:"共同参与者、合作方和组织沟通",10:"活动正式安排、公开呈现和主办方决定",11:"社群、人脉和朋友邀约"},
    "搬迁与定居":{2:"搬迁预算、资金储备和生活成本",3:"申请材料、交通信息和沟通",4:"新居、家庭安置和居住稳定",7:"共同居住者、合同和协商",9:"签证政策、资格和跨境规定",10:"审批、录取或正式安置结果"},
    "技术与项目":{2:"项目预算、资源和成本",3:"需求沟通、文档和信息同步",6:"开发执行、测试、修复和日常流程",7:"客户、合作团队和需求方确认",10:"上线验收、正式发布和交付结果",11:"团队支持、用户反馈和外部资源"}
  };

  function domainFocus(r, domain) {
    const n=String(r.raw.house.id);
    return (CUSTOM_HOUSE_FOCUS[domain]||{})[n] || r.raw.houseFocus || r.raw.house.theme;
  }

  function customDomainScore(r, domain) {
    const ranking = CUSTOM_HOUSE_RANK[domain];
    if (!ranking) return { score:Number(r.raw.score)||0, rank:null, evidence:"" };
    const houseId=Number(r.raw.house.id), rank=ranking.indexOf(houseId);
    const fit=rank===0?.14:rank<=2?.07:rank<=5?-.015:rank<=8?-.075:-.12;
    const priorRank=Number(r.raw.combinationQuality?.houseRank)||0;
    const priorFit=priorRank===1?.14:priorRank>=2&&priorRank<=3?.07:priorRank>=4&&priorRank<=6?-.015:priorRank>=7&&priorRank<=9?-.075:priorRank>0?-.12:0;
    const score=(Number(r.raw.score)||0)+fit-priorFit;
    const tier=rank<=2?"核心环节":rank<=5?"辅助环节":rank<=8?"外围环节":"关联较弱";
    return {score,rank:rank+1,tier,evidence:"按"+domain+"重新核对宫位：第"+houseId+"宫属于"+tier+"，在本题对应的宫位顺序中排第"+(rank+1)+"位。"};
  }

  const DOMAIN_GUIDANCE = {
    "证件与手续": "把申请资格、材料清单、有效期、受理部门和补件要求逐项核实，关键沟通留存书面记录。",
    "宠物与动物": "优先核对最后出现地点、日常活动路线、熟悉的人和环境变化；涉及走失应尽快联系附近救助点与相关机构。",
    "家庭事务": "先区分事实、情绪和各方期待，避免在情绪最高时逼迫表态；把能协商的具体事项拆开处理。",
    "健康与身心": "把象征性解读当作情绪与行动参考，不替代检查、诊断或专业治疗；按专业意见观察变化并记录实际指标。",
    "法律与纠纷": "整理时间线、合同、票据、聊天记录和正式通知；涉及权利义务时以法律专业意见及正式文件为准。",
    "创作与内容": "把创意拆成选题、制作、发布、反馈和持续更新几个环节，先用小规模测试验证受众反应。",
    "社交与活动": "核实主办方、时间地点、报名条件和参与者安排，主动确认关键联系人，避免只凭口头消息安排行程。",
    "搬迁与定居": "先确认资格政策、资金储备、居住安排和时间窗口，分别核对申请获批与真正搬迁不是同一个节点。",
    "技术与项目": "明确需求范围、负责人、依赖条件、测试标准和上线回滚方案，先解决阻塞项目落地的关键依赖。"
  };

  const HOUSE_GUIDANCE = {
    1:"先确认自己真正想要的结果、可投入的精力，以及哪些部分能由自己主动推动。",
    2:"先盘点预算、资源、成本和可承受的损失，不要只看眼前收益或表面条件。",
    3:"把消息、文件、约定和沟通记录核对清楚；重要信息尽量获得明确答复。",
    4:"回到基础环境、家庭支持、稳定条件或事情的根基，确认底层条件是否可靠。",
    5:"留意兴趣、吸引力、创意和主动表达，但不要把一时热情直接当成长期承诺。",
    6:"把日常执行、流程、时间安排和细节逐项落实，避免计划停留在口头层面。",
    7:"明确相关人的立场、合作边界、责任分配和双方是否愿意配合。",
    8:"重点检查隐性成本、风险、共同责任、信任问题和容易被忽略的条件。",
    9:"核实规则、资格、跨地域因素、专业知识或较长远的安排。",
    10:"确认正式决定、审批、公开结果、负责人和最终交付标准。",
    11:"善用团队、人脉、朋友或平台资源，同时辨别建议是否真正可执行。",
    12:"不要忽略幕后流程、未公开信息、拖延因素和自己尚未掌握的部分。"
  };

  function scene(r, domain, intent, subject) {
    const p=r.raw.planet, s=r.raw.sign, h=r.raw.house;
    const focus = domainFocus(r,domain);
    const drive = p.drive;
    const style = s.style;
    const risk = s.risk;
    const houseNo = Number(h.id);
    const opening = "这件事（"+subject+"）的动力来自"+drive+"，但它不会凭空变成结果；"+s.name+"说明事情更可能通过“"+style+"”的方式推进。";
    const domainLine = domain === "自定义事项"
      ? "目前没有必要把它硬塞进感情、工作或财务等预设类别，报告按你问题里的具体对象“"+subject+"”来判断。"
      : "放在"+domain+"里看，真正需要观察的是"+focus+"，而不是泛泛地看事情顺不顺。";
    const houseLine = "第"+houseNo+"宫把焦点落在"+h.theme+"；"+(HOUSE_GUIDANCE[houseNo]||"先核对最关键的现实条件。");
    const intentLine = ({
      success:"因此这题要看目标能否跨过关键门槛：有推动力不等于已经成功，必须出现可验证的进展。",
      action:"因此重点不是对方有没有一闪而过的念头，而是有没有主动发起、给出明确安排并持续跟进。",
      feelings:"因此骰面更适合观察情绪倾向与表达方式；内心感受不能直接当作承诺或长期投入。",
      timing:"因此时间要分成启动、消息或阶段性反馈、最终落实三个节点，不能把最早的动静当成完成日期。",
      suitability:"因此适不适合要同时看眼前吸引力和长期成本，不能只凭一时顺手或期待做决定。",
      why:"因此要从事情卡住的环节倒查原因，骰面指出的是值得优先核实的方向，不是对某个人动机的定罪。",
      howto:"因此解决方式应从最具体、最可控的环节开始，先补条件，再推进下一步。",
      comparison:"因此比较时要用同一套标准衡量双方的成本、可行性和长期结果，不能只比较表面优势。",
      where:"因此地点线索应结合宫位所指的生活场景与实际路线排查，骰子不能提供精确地址。",
      who:"因此人物线索应看谁掌握资源、承担责任或处于关键关系位置，不宜凭骰面断定具体身份。",
      identification:"因此当前更适合判断事情的性质和主要特征，再用现实信息确认，不把象征描述当成事实证明。",
      status:"因此要把当前状态拆成已经发生、正在酝酿和仍未落实三部分，避免把潜在动向误认为既成事实。",
      development:"因此后续更像围绕关键环节逐步变化，先出现"+s.style+"式的动静，再看能否形成持续结果。"
    })[intent] || "因此需要围绕问题本身的目标，观察动力、表达方式和现实落点能否形成一致。";
    const friction = "需要防范的是"+p.shadow+"，以及"+risk+"；这两点容易让事情出现“看似有动静、关键处却没有落实”的落差。";
    return [opening,domainLine,houseLine,intentLine,friction].join("\n\n");
  }

  function comprehensive(r, domain, intent, subject, custom, assessment) {
    const p=r.raw.planet, s=r.raw.sign, h=r.raw.house;
    const focus=domainFocus(r,domain);
    const score=Number(assessment?.score ?? r.raw.score)||0;
    const direction=score>=.62?"整体象征偏支持，事情有可推进的空间":score<=-.34?"整体象征偏受阻，当前更需要处理限制条件":"整体呈现机会与阻力并存，不能简单看成顺利或失败";
    const intentText=({
      success:"这件事能否办成，关键不只在机会是否出现，还要看最后的条件能不能真正落实。",
      action:"对方是否主动联系或推进，比一时的回应更值得留意；持续、明确的行动才有实际分量。",
      feelings:"牌面更偏向情绪关注与顾虑的表现，真实感受和是否愿意承担关系责任，需要分开看。",
      timing:"事情可能先出现动静或消息，之后才进入实际推进；收到消息不等于最终办妥。",
      suitability:"这件事是否适合，除了眼前机会，也要考虑长期成本、责任和自己能否承受。",
      why:"我觉得现在最值得查的是"+focus+"这一块。它可能是事情迟迟没有往前走的原因，但先别急着把责任推到某个人身上；看看有没有具体对话、安排或现实变化能印证。",
      howto:"这件事更适合从"+focus+"入手，先处理眼前最具体、最能改变局面的部分。",
      comparison:"比较两种选择时，除了眼前好处，也要看长期成本、执行难度和后续能否调整。",
      where:"地点线索更偏向"+h.theme+"所代表的环境或活动场景，适合用来缩小排查范围。",
      who:"相关人物可能与"+focus+"有关，重点留意实际掌握信息、资源或决定权的人。",
      identification:"目前最突出的情况是"+p.drive+"，具体性质还要结合后续出现的现实信息确认。",
      status:"目前更像处于"+(direction.includes("偏支持")?"有条件推进":"仍有变数")+"的阶段，尚需留意关键环节的实际进展。",
      development:"后续能否继续向前，取决于"+focus+"有没有持续、看得见的变化。"
    })[intent] || "这件事仍要围绕你真正关心的目标来看，不能用其他领域的固定说法代替。";
    const relation = domain==="自定义事项"
      ? "你真正想问的是“"+subject+"”，我就围绕这件事本身来讲，不把它硬套成感情、工作或财运问题。"
      : "我觉得这件事的关键在"+focus+"。眼下别只看表面有没有动静，更要看这一环有没有真正变化。";
    const evidence = "这三颗骰子放在一起看，反复提醒你的其实是"+focus+"。也就是说，事情不是完全没有机会，而是要看这个环节能不能从想法、消息变成实际行动。";
    const boundary = "有利的地方在于"+p.drive+"；但也别忽略"+p.shadow+"，再加上"+s.risk+"，所以这件事不适合只凭一时的好消息就认定稳了。最后还是要看现实条件有没有跟上。";
    const next = intent==="timing"
      ? "留意事情何时真正启动、何时收到明确反馈，以及最后何时完成；这几个节点可能并不同步。"
      : intent==="action"
        ? "观察对方是否主动开启下一轮互动、提出具体时间或安排，并在之后按约兑现；单次点赞、简短回复或含糊寒暄都不足以证明持续行动。"
        : intent==="feelings"
          ? "留意对方是否愿意稳定投入时间、坦诚沟通并尊重边界；一时热情和真正愿意经营关系不是一回事。"
          : intent==="why"
            ? "把已经发生的事实与自己的猜测分开，先留意最可能影响进展的环节，不要把象征线索直接当成事实证据。"
            : "接下来最值得留意的是“"+focus+"”有没有出现具体变化；如果这一环节迟迟没有动静，其他有利条件也未必能带来最终结果。";
    return [relation,intentText,evidence,boundary,next].join("\n\n");
  }

  function advice(r, domain, intent, subject, custom) {
    const p=r.raw.planet, s=r.raw.sign, h=r.raw.house;
    const houseNo=Number(h.id);
    const focus=domainFocus(r,domain);
    const base = (DOMAIN_GUIDANCE[domain] || (custom
      ? "这件事需要结合实际参与者、时间安排和完成条件来看，尤其留意目前还没有落实的部分。"
      : "先确认手头资源是否足够、相关人员是否配合，以及时间安排能否承受。"));
    const house = HOUSE_GUIDANCE[houseNo] || "先核对最关键的现实条件。";
    const intentAdvice = ({
      success:"先写清楚达成目标必须满足的三项条件，逐一核实；缺少关键条件时先补齐，不要提前把机会当成结果。",
      action:"给对方留下自然回应的空间，不要替对方完成全部沟通；只把主动发起、明确安排并兑现的行为算作有效行动。",
      feelings:"不要靠猜测填补对方没有表达的部分。可以坦诚表达一次自己的感受，再观察对方是否持续回应、投入和尊重你的界限。",
      timing:"把启动、反馈、最终落实分开记录，并给每个节点设一个复查时间；象征性时间窗口不是保证日期。",
      suitability:"列出实际需求、总成本、长期责任和至少一个替代方案；关键条件无法承受时，就算有吸引力也不宜仓促投入。",
      why:"按“事实—可能原因—验证方式”逐项排查，先查最可能影响进展的环节，避免未经核实就归咎于某个人。",
      howto:"先做一件成本低、能验证方向的小行动；根据反馈再决定下一步，不要一次性投入全部资源。",
      comparison:"先统一预算、时间、风险、长期收益和退出难度等标准，再逐项比较；不要因为某一项特别亮眼就忽略短板。",
      where:"从最近一次确认的线索开始，按路线、场景和接触人员逐步排查；不要把骰面当成精确定位工具。",
      who:"先列出实际参与者及其职责、信息和资源，再判断谁对结果有影响；不要仅凭象征线索指认具体个人。",
      identification:"把骰面提示当作待核对的假设，找一到两条现实证据验证；信息不足时保留判断，不急着定性。",
      status:"把已确认事实、正在发生的变化和未知事项分开记录，避免把推测当成现状。",
      development:"先处理眼前最关键的环节，再观察下一阶段是否出现持续进展；如果只有口头承诺而无实际行动，就及时调整预期。"
    })[intent] || "围绕你提出的具体目标制定下一步，并用可以观察或核实的结果检查判断。";
    const tailored = custom
      ? "这件事的关键在于“"+subject+"”能否落实。现实中尤其要留意参与者的态度、必要条件和最终完成标准。"
      : "本题尤其要盯住“"+focus+"”，因为它是骰面落到现实中的主要环节。";
    const caution = "骰面显示的推进方式偏向"+s.style+"；尽量发挥"+p.drive+"，同时防止"+p.shadow+"和"+s.risk+"。";
    const realityCheck = "本题真正需要核实的是“"+focus+"”。把“"+subject+"”拆成已经完成、仍未落实和下一步由谁处理三部分，尽量用明确消息、文件、安排或实际结果确认；如果关键条件没有变化，就不要仅凭短暂动静改变判断。";
    const nextStep = ({success:"不要急着把眼前的机会当成最终结果，等关键条件真正落实后再作决定。",action:"给对方留出主动回应的空间，观察是否有持续联系、明确安排和实际兑现。",feelings:"可以坦诚表达自己的感受，但也要看对方是否用稳定行动回应，而不只听口头表达。",timing:"把最初出现动静和最终办妥分开看，给现实流程留出时间，不必因短暂延迟就认定失败。",suitability:"在投入之前，先确认长期成本和责任是否在自己能够接受的范围内。",why:"先核实最直接的现实原因，不要仅凭一次沟通或单个迹象判断他人的动机。",howto:"先采取一个风险较低、能看出实际反馈的行动，再决定是否继续投入。",comparison:"选择时优先考虑条件是否稳定、成本是否可承受，以及后续是否容易调整。",where:"沿着最近一次确切线索回想和排查，骰面只能提示场景方向，不能代替实际定位。",who:"结合对方实际承担的职责和做出的决定来判断，不要只凭印象认定身份。",identification:"先保留判断，等出现能够核实的现实信息后再定性。",status:"不要把暂时的沉默或短期变化直接当成最终状态，留意后续是否持续。",development:"关注接下来是否出现持续、可见的进展；如果长期只有口头承诺，就需要调整预期。"})[intent] || "以现实进展为准，条件有变化时及时调整安排。";
    // Advice cites the exact three dice already rolled; no reroll or extra signal.
    const diceEvidence="本次建议依据当前骰面："+p.name+"（"+p.drive+"）、"+s.name+"（"+s.style+"）、第"+houseNo+"宫（"+focus+"）。三项合起来看，行动重点是把"+p.drive+"落实到"+focus+"，并留意"+s.risk+"；不额外掷骰补充信息。";
    const selected=[tailored,intentAdvice,diceEvidence,base,caution,nextStep,realityCheck,house].filter(Boolean);
    const unique=[]; const seen=new Set();
    for(const item of selected){const key=String(item).replace(/\\s+/g," ").trim();if(key&&!seen.has(key)){seen.add(key);unique.push(key);}}
    return unique.slice(0,6).join("\n\n");
  }

  function interpret(input) {
    const r=previous(input);
    const q=String(input && input.question || "").trim();
    const classification=domainFor(q,r.domain);
    const domain=classification.name;
    const custom=classification.custom;
    const subject=inferSubject(q);
    const intent=classifyIntent(q);
    const customAssessment=customDomainScore(r,domain);
    const decisionScore=customAssessment.score;
    const houseFocus=domainFocus(r,domain);
    const narrativeR={...r,raw:{...r.raw,houseFocus}};
    const sections=(r.sections||[]).map(x=>({...x}));
    const overview=comprehensive(narrativeR,domain,intent,subject,custom,customAssessment);
    const sceneText=scene(narrativeR,domain,intent,subject);
    const adviceText=advice(narrativeR,domain,intent,subject,custom);
    const score=decisionScore;
    const tailoredVerdict=({
      success:decisionScore>=.62?"整体条件偏有利，"+subject+"有较清楚的推进空间，但仍要完成关键步骤。":decisionScore<=-.34?"目前阻力较明显，"+subject+"短期不宜看成稳妥结果；先处理现实卡点。":"有机会，但"+subject+"的条件并不完全顺畅；成败取决于核心环节能否落实。",
      action:r.verdict,
      feelings:r.verdict,
      timing:"时间上先看"+houseFocus+"何时出现启动信号，再看是否进入持续推进；最终落实通常晚于最初动静，不能把象征节奏当成保证日期。",
      suitability:decisionScore>=1.12?"整体较值得考虑"+subject+"，但仍要核实成本与长期责任。":decisionScore<=-.22?"目前不建议急着决定"+subject+"，现实成本或后续压力需要先处理。":"并非完全不合适"+subject+"，但应先核实条件，适合谨慎推进。",
      why:"牌面更偏向"+r.raw.planet.shadow+"与"+r.raw.sign.risk+"共同影响了事情，使沟通或推进停在当前状态；关于"+subject+"，目前更像卡在"+houseFocus+"相关的信息不完整、顾虑或现实安排压力上。现实中要核实的是"+houseFocus+"是否确实出现变化；这些只是可能原因线索，不能当成对方真实动机的证据。",
      howto:"先从"+houseFocus+"这个最具体的环节入手，采取小步验证、逐项推进的方式；不要一开始就把所有问题混在一起处理。",
      comparison:score>=.35?"当前骰面更支持先选择条件清楚、能持续落实的一边；比较时仍要核对两边的成本和长期责任。":score<=-.2?"目前不宜急着在两个选项中拍板，先补齐信息并排除明显风险，再作决定。":"两边暂时各有利弊，当前骰面不足以直接替你定胜负；应以实际成本、可执行性和长期结果作最后比较。",
      where:"地点只能给出场景方向：优先围绕"+r.raw.house.theme+"所代表的环境或环节排查，不能把骰面当成精确地址。",
      who:"目前更适合判断关键人物的角色：重点留意掌握"+houseFocus+"资源、信息或决定权的人，不能仅凭骰面认定具体身份。",
      identification:"这件事目前更突出的是"+r.raw.planet.drive+"，并通过"+r.raw.sign.style+"表现；还需要结合现实信息确认具体性质。",
      status:decisionScore>=.35?"当前状态偏向有进展，"+subject+"已经具备一定推动条件，但仍要确认关键环节是否真正完成。":decisionScore<=-.2?"当前状态偏受阻，"+subject+"可能停在条件不足、沟通不畅或现实安排未落实的阶段。":"当前处于有动静但尚未完全明朗的阶段，既有推进因素，也有需要核实的部分。",
      development:"后续要看"+houseFocus+"能否从准备或意向转成实际动作；如果这一环节持续没有变化，其他外围信号也难以单独推动结果。"
    })[intent] || r.verdict;
    const finalVerdict=tailoredVerdict;
    const cleanSections=[
      {title:"先说结论",text:finalVerdict},
      {title:"综合解读",text:overview+(customAssessment.evidence?"\n\n"+customAssessment.evidence:"")},
      {title:"现实情景推演",text:sceneText},
      {title:"师傅给你的建议",text:adviceText}
    ].filter(x=>x.text&&String(x.text).trim());
    return {
      ...r, domain, intent, verdict:finalVerdict, summary:[finalVerdict,overview].filter(Boolean).join("\n\n"),
      intentLabel:({
        success:"结果成败",action:"是否行动",feelings:"内心想法",timing:"时间进程",
        suitability:"是否适合",why:"原因分析",howto:"解决办法",comparison:"比较选择",
        where:"地点线索",who:"人物线索",identification:"性质判断",status:"当前状态",development:"后续发展"
      })[intent] || "后续发展",
      sections:cleanSections,
      raw:{...r.raw,score:customAssessment.score,questionDomain:domain,questionIntent:intent,customQuestion:custom,customSubject:custom?subject:null,customDomainAssessment:customAssessment,houseFocus:r.raw.houseFocus||r.raw.house.theme}
    };
  }

  E.interpret=interpret;
  if(typeof module!=="undefined" && module.exports) module.exports=E;
})(typeof window!=="undefined"?window:globalThis);
