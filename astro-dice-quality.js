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

  function interpret(input) {
    const r = previous(input);
    const sections = r.sections.map(x => ({...x}));
    const intent = r.intent;
    const q = String((input && input.question) || "");
    let domain = r.domain;
    // Catch natural phrasing that can evade the base keyword classifier.
    if (/买.{0,3}车|购车|汽车|车辆|提车|车子/.test(q)) domain = "购车交易";
    else if (/买房|买.{0,5}房|房产|租房|搬家|房屋|房子/.test(q)) domain = "房产居住";
    else if (/考试|成绩|录取|升学|证书|考过|通过考试/.test(q)) domain = "学习考试";
    else if (/投资|理财|财运|收入|赚钱|回款|盈利|付款|贷款|钱款|这笔钱/.test(q)) domain = "财务金钱";
    else if (/工作|事业|求职|面试|升职|跳槽|客户|项目|入职|offer|录用|岗位/.test(q)) domain = "事业工作";
    else if (/旅行|出行|旅游|出差|远行/.test(q)) domain = "出行安排";
    else if (/失物|丢失|找回|寻找/.test(q)) domain = "寻找失物";
    else if (/感情|恋爱|桃花|婚姻|复合|约会|暧昧|喜欢|好感|在意|对象|在一起|谈恋爱/.test(q)) domain = "感情关系";
    else if (/对方|他|她|联系我|找我|回复我|主动/.test(q)) domain = "对方心理与行动";
    const houseId = String(r.raw.house.id);
    if (intent === "timing") {
      sections[0] = {
        title: "先说时间判断",
        text: "这组骰子更适合判断事情先从哪里启动、消息何时出现，以及最后落实要等多久；不能把第一个动静直接当成最终结果。"
      };
      sections[5] = {title:"时间与进展阶段", text:timingText(r)};
    }
    const practical = (DOMAIN_NEXT[domain] || DOMAIN_NEXT["综合事项"])
      + (HOUSE_NEXT[houseId] ? " 这次尤其要：" + HOUSE_NEXT[houseId] : "");
    sections[6] = {title:"实际建议", text:practical};
    return {...r, domain, sections, qualityVersion:"0.3.0"};
  }

  E.interpret = interpret;
  if (typeof module !== "undefined" && module.exports) module.exports = E;
})(typeof window !== "undefined" ? window : globalThis);
