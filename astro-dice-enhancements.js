/* Astrology Dice interpretation refinement layer.
 * Keeps the independent astrology-dice method; improves question intent,
 * domain wording, and the practical answer responsibility of each report.
 */
(function(root) {
  "use strict";
  const E = root.ASTRO_DICE_ENGINE || (typeof module !== "undefined" ? require("./astro-dice-engine.js") : null);
  if (!E) return;
  const baseInterpret = E.interpret.bind(E);

  const TOPICS = {
    "感情婚恋":"感情关系", "感情关系":"感情关系",
    "对方心理与行动":"对方心理与行动",
    "事业工作":"事业工作", "财务投资":"财务金钱", "财务金钱":"财务金钱",
    "学习考试":"学习考试", "购车买房":"购车买房",
    "购车交易":"购车交易", "房产居住":"房产居住",
    "出行旅行":"出行安排", "出行安排":"出行安排",
    "人际关系":"人际合作", "人际合作":"人际合作",
    "寻找失物":"寻找失物"
  };

  function classify(question, topic) {
    const q = String(question || "");
    let domain = TOPICS[topic] || "";
    if (/买房|房产|租房|搬家|房屋/.test(q)) domain = "房产居住";
    else if (/买车|购车|汽车|车辆|提车/.test(q)) domain = "购车交易";
    else if (/考试|学习|成绩|录取|升学|证书|通过考试/.test(q)) domain = "学习考试";
    else if (/投资|理财|财运|收入|赚钱|回款|盈利|付款|贷款|钱/.test(q)) domain = "财务金钱";
    else if (/工作|事业|求职|面试|升职|跳槽|客户|项目|入职|offer|录用|岗位/.test(q)) domain = "事业工作";
    else if (/旅行|出行|旅游|出差|远行/.test(q)) domain = "出行安排";
    else if (/失物|丢失|找回|寻找/.test(q)) domain = "寻找失物";
    else if (/朋友|人际|同事关系|合作关系|团队/.test(q)) domain = "人际合作";
    else if (/感情|恋爱|桃花|婚姻|复合|约会|暧昧|喜欢|好感|在意|想我|对象|在一起|有没有意思|有意思|有没有感觉|对我感觉/.test(q)) domain = "感情关系";
    else if (/对方|他|她|联系我|找我|回复我|主动/.test(q)) domain = "对方心理与行动";
    if (!domain || domain === "购车买房") {
      if (domain === "购车买房") domain = /买房|房产|租房|搬家|房屋/.test(q) ? "房产居住" : "购车交易";
      else domain = "综合事项";
    }

    // Inner feelings take precedence over observable behavior; reconciliation
    // and defining a relationship are outcomes, not merely a message/action.
    let intent = "development";
    if (/什么时候|几时|多久|几月份|何时|时间点|哪段时间/.test(q)) intent = "timing";
    else if (/真实想法|真实感受|怎么想|什么想法|心里想|喜欢我吗|会不会喜欢我|是不是喜欢|有没有喜欢|有好感|有感觉|在意我|心里有我|想不想我|会想我|对我什么感觉|对我有没有意思|对我有意思|对我是什么态度|对我态度|对我认真吗|把我当什么|怎么看我/.test(q)) intent = "feelings";
    else if (/复合|确定关系|在一起|结婚|成为男女朋友/.test(q) && /(会不会|能不能|能否|是否|可以|有机会)/.test(q)) intent = "success";
    else if (/会不会.{0,8}(联系|行动|主动|回复|找我|答应|出现|付款|回来|约我|见面|表白)|会.{0,6}(主动|联系|行动|回复|找我|答应|付款|回来|约我|见面|表白|回消息)|是否会.{0,6}(联系|行动|回复|付款|找我)|主动联系|回来找我/.test(q)) intent = "action";
    else if (/适合|值不值得|该不该|应该不应该|是否应该|要不要|是否合适/.test(q)) intent = "suitability";
    else if (/为什么|原因是什么|为何|怎么回事|怎么解决|如何解决|怎么处理|如何处理|怎么改善|如何改善/.test(q)) intent = "why";
    else if (/还能.{0,5}(找回来|寻回)|找回来吗|寻回吗|能不能|能否|能买到|可以买|能.{0,5}(找到|找回来|寻回|考上|录取|通过|买到|成交|入职|拿下|收到|拿到|赚到|办妥|办成)|会不会.{0,5}(成功|考上|录取|成交|买到|入职|通过|找到)|成功吗|能成吗|谈下来吗|办成吗|买到吗|考上吗|录取吗|通过吗|能过吗|入职吗|成交吗|找到吗|拿到吗|盈利吗|能通过|能顺利|能赚到|能收到/.test(q)) intent = "success";
    return { domain, intent };
  }

  const DOMAIN_HOUSE_LENS = {
    "感情关系": {
      3:"聊天、消息和见面邀约",5:"吸引力、暧昧与约会",7:"双方定位、承诺和关系回应",
      8:"信任、亲密压力和旧问题",11:"朋友介绍与社交圈",12:"未说出口的情绪和暂时退缩"
    },
    "对方心理与行动": {
      1:"对方自己的意愿和状态",3:"是否发消息、回复或主动开话题",5:"是否试探好感或提出邀约",
      7:"是否正面回应关系并提出见面",10:"是否公开表态或给出明确安排",12:"是否暗中关注但暂时不行动"
    },
    "事业工作": {3:"面试沟通和通知",6:"日常任务与执行细节",7:"客户、合作方和合同",10:"录用、职位和正式结果",11:"团队人脉与推荐机会"},
    "财务金钱": {2:"收入、预算和可支配资金",3:"付款通知和交易沟通",8:"贷款、分账、税费和隐性成本",10:"正式结算与收入结果"},
    "学习考试": {3:"资料理解和信息表达",6:"练习量、复习计划和细节",9:"考试标准、资格和录取规则",10:"成绩、排名和正式结果"},
    "购车交易": {2:"车价、首付和月供",3:"销售沟通、合同和资料",4:"交车、车辆安置和最终提车",8:"贷款、保险和附加费用",10:"审批、上牌和正式成交"},
    "房产居住": {2:"首付、月供和持有成本",4:"房屋条件和长期居住",7:"卖方、中介和合同",8:"贷款、产权负担和风险",10:"审批、过户和产权登记"},
    "出行安排": {3:"票务、路线和联络",6:"日程、行李和执行细节",9:"远行条件、签证和目的地规则"},
    "寻找失物": {2:"常用收纳和贵重物品",3:"通勤路线、交通工具和随身物品",4:"家中、卧室和固定放置处",6:"办公室和日常使用路线",12:"遮挡处、遗忘角落和封闭空间"},
    "人际合作": {3:"日常沟通和误会",7:"一对一关系与合作边界",8:"信任、利益和责任风险",11:"朋友圈、团队和共同目标"}
  };

  function houseFocus(domain, house) {
    const n = Number(house.id);
    return (DOMAIN_HOUSE_LENS[domain] || {})[n] || house.theme;
  }

  function actionScore(p, s, h, dignityState) {
    const planet = {sun:.12,moon:-.08,mercury:.34,venus:.12,mars:.38,jupiter:.12,saturn:-.32,uranus:.16,neptune:-.34,pluto:-.12};
    const mode = {"基本":.12,"固定":-.07,"变动":.04};
    const house = {1:.02,2:-.08,3:.25,4:-.08,5:.16,6:-.08,7:.20,8:-.18,9:.02,10:.08,11:.10,12:-.28};
    const dignity = dignityState === "入庙" ? .06 : dignityState === "擢升" ? .04 : (dignityState === "失势" || dignityState === "落陷") ? -.06 : 0;
    return (planet[p.id] || 0) + (mode[s.mode] || 0) + (house[Number(h.id)] || 0) + dignity;
  }

  function feelingsScore(p, s, h) {
    const planet = {sun:.08,moon:.30,mercury:.02,venus:.38,mars:.03,jupiter:.12,saturn:-.18,uranus:-.08,neptune:.08,pluto:.04};
    const house = {1:.04,2:.02,3:.04,4:.12,5:.18,6:-.04,7:.16,8:-.08,9:.02,10:-.04,11:.08,12:-.12};
    return (planet[p.id] || 0) + (house[Number(h.id)] || 0) + (s.element === "水" ? .08 : s.element === "火" ? .03 : 0) + (s.mode === "固定" ? .03 : 0);
  }

  function interpret(input) {
    const r = baseInterpret(input);
    const c = classify(input.question, input.topic);
    const domain = c.domain === "综合事项" ? r.domain : c.domain;
    const intent = c.intent;
    const p = r.raw.planet, s = r.raw.sign, h = r.raw.house;
    const focus = houseFocus(domain, h);
    const evidence = "这组骰面不是单看某一颗：行星显示" + p.drive + "；" + s.name + "表现为" + s.style + "；" + h.name + "把事情落到" + focus + "。";
    let verdict = r.verdict;
    let detail = r.sections[2] ? r.sections[2].text : "";
    let title = r.sections[2] ? r.sections[2].title : "三颗骰子共同作用";

    if (intent === "action") {
      const score = actionScore(p, s, h, r.raw.dignityState);
      verdict = score >= .42
        ? "对方主动行动的倾向较明显，比较可能自己开启联系或提出具体安排。"
        : score <= -.12
          ? "对方短期主动性偏弱，更像观望、拖延或有顾虑，不能把零星回应当成主动推进。"
          : "存在行动可能，但更像先试探、间歇回应或等待合适时机，是否落实还不稳定。";
      const scene = Number(h.id) === 3 ? "现实中更可能先出现消息、回复或找话题。"
        : Number(h.id) === 5 ? "更像通过轻松互动、试探好感或邀约来靠近。"
        : Number(h.id) === 7 ? "关键在于对方是否愿意正面回应你们的关系，并提出实际见面或安排。"
        : Number(h.id) === 10 ? "如果行动发生，较可能伴随公开表态、明确身份或现实安排。"
        : Number(h.id) === 12 ? "即使有关注，也可能先藏着不说，短期不一定转成直接行动。"
        : "行动会受到" + focus + "这一现实环节影响。";
      detail = verdict + scene + "表达方式偏向" + s.style + "；" + s.gift + "有助于推动，但" + s.risk + "会让行动打折。";
      title = "对方会怎样行动";
    } else if (intent === "feelings") {
      const score = feelingsScore(p, s, h);
      verdict = score >= .52
        ? "对方的情感关注度偏高，较容易有好感、在意或想靠近的感受，但这还不等于承诺。"
        : score <= -.04
          ? "对方的情感表达偏收敛，可能更受现实顾虑、距离感或自我保护影响。"
          : "对方并非完全没有感觉，但情绪和理性并存，态度可能不够明确。";
      const motive = p.id === "venus" ? "更偏向欣赏、吸引和享受相处。"
        : p.id === "moon" ? "更受安全感、熟悉程度和当下情绪影响。"
        : p.id === "saturn" ? "会先衡量责任、风险和关系后果。"
        : p.id === "neptune" ? "容易理想化，也可能把真实想法藏在模糊表达里。"
        : p.id === "mars" ? "可能有明显吸引或情绪反应，但也夹杂急躁和竞争心。"
        : "内心关注点主要围绕" + p.drive + "。";
      detail = verdict + motive + "外在更可能以" + s.style + "表现；重点落在" + focus + "。要区分心里有感觉和愿意采取行动，这两件事不能混为一谈。";
      title = "对方真实想法";
    } else if (intent === "timing") {
      title = "时间与进展阶段";
      detail = (r.sections.find(x => x.title === "时间与进展阶段") || {}).text || "";
      verdict = "时间上要分开看启动、消息出现和最终落实；骰面更适合判断相对快慢，不宜硬推某个具体日期。";
    } else if (intent === "success") {
      title = "结果判断与成败关键";
      verdict = r.raw.score >= .55
        ? "整体条件偏有利，事情有较清楚的推进空间，但仍需落实关键步骤。"
        : r.raw.score <= -.3
          ? "目前阻力较明显，短期不宜看成稳妥结果，先处理现实卡点更重要。"
          : "有机会，但有利与不利因素交错，成败取决于关键条件能否落实。";
      detail = verdict + "成败关键在" + focus + "。" + p.drive + "提供推动力，" + s.style + "是推进方式；尤其要核实" + s.risk + "对应的现实问题。";
    } else if (intent === "suitability") {
      title = "是否适合";
      verdict = r.raw.score >= 1.1
        ? "整体值得考虑，条件具备时可以推进。"
        : r.raw.score <= -.2
          ? "目前不建议急着决定，现实成本或后续压力需要先处理。"
          : "并非完全不合适，但应先核实条件，适合谨慎推进。";
      detail = verdict + "先检查" + focus + "，再核算" + p.shadow + "可能带来的成本；不要只凭一时心动或口头承诺做决定。";
    } else if (intent === "why") {
      title = "问题卡点";
      verdict = "卡点主要在" + focus + "，不是单靠催促就能解决。";
      detail = p.shadow + "；" + s.risk + "可能让事情停在" + s.style + "这一环节，建议把" + focus + "拆成可核实的具体问题逐项检查。";
    } else {
      detail = evidence + " " + detail;
    }

    const sections = r.sections.map((section, index) => ({...section}));
    sections[0] = { title:"先说结论", text:verdict };
    sections[1] = {
      title:"结合问题领域",
      text: evidence + " " + (sections[1] ? sections[1].text : "")
    };
    sections[2] = { title, text:detail };
    sections[3] = {
      title:"有利条件",
      text:p.drive + "；" + s.gift + "。"
        + (r.raw.dignityState ? "行星状态：" + r.raw.dignityState + "。":"")
        + (s.mode === "基本" ? "适合先启动、先表态。" : s.mode === "固定" ? "有利于持续投入，但不容易迅速改变。" : "适合边推进边调整。")
    };
    sections[4] = {
      title:"阻碍与提醒",
      text:p.shadow + "；" + s.risk + "。"
        + (intent === "action" ? "不要把对方一次性回复误当成持续主动。" :
           intent === "feelings" ? "不要把内心感受直接等同于承诺或行动。" :
           "口头意向不等于实际落实，重要条件需要核实。")
    };
    return {...r, domain, intent, intentLabel:({action:"是否行动",feelings:"内心想法",success:"结果成败",suitability:"是否适合",timing:"时间进程",why:"原因分析",development:"后续发展"})[intent],
      verdict, summary:verdict, sections, raw:{...r.raw, questionDomain:domain, questionIntent:intent, houseFocus:focus}};
  }

  E.interpret = interpret;
  if (typeof module !== "undefined" && module.exports) module.exports = E;
})(typeof window !== "undefined" ? window : globalThis);
