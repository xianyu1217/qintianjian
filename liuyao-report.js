/**
 * 钦天鉴 QINTIANJIAN 六爻证据化分析引擎 v0.2
 * 只输出排盘数据可支持的判断；不以简化分数代替传统断卦。
 */
const LIUYAO_REPORT = (() => {
  const ELEMENTS={子:"水",丑:"土",寅:"木",卯:"木",辰:"土",巳:"火",午:"火",未:"土",申:"金",酉:"金",戌:"土",亥:"水"};
  const GENERATES={木:"火",火:"土",土:"金",金:"水",水:"木"};
  const CONTROLS={木:"土",土:"水",水:"火",火:"金",金:"木"};
  const CLASH=[["子","午"],["丑","未"],["寅","申"],["卯","酉"],["辰","戌"],["巳","亥"]];
  const COMBINE=[["子","丑"],["寅","亥"],["卯","戌"],["辰","酉"],["巳","申"],["午","未"]];
  const HARM=[["子","未"],["丑","午"],["寅","巳"],["卯","辰"],["申","亥"],["酉","戌"]];
  const BREAK=[["子","酉"],["丑","辰"],["寅","亥"],["卯","午"],["巳","申"],["未","戌"]];
  const SAN_HE=[{b:["申","子","辰"],n:"水局"},{b:["亥","卯","未"],n:"木局"},{b:["寅","午","戌"],n:"火局"},{b:["巳","酉","丑"],n:"金局"}];
  const SAN_HUI=[{b:["亥","子","丑"],n:"北方水会"},{b:["寅","卯","辰"],n:"东方木会"},{b:["巳","午","未"],n:"南方火会"},{b:["申","酉","戌"],n:"西方金会"}];
  const POS=["初爻","二爻","三爻","四爻","五爻","上爻"];
  const SIX_SPIRIT_GUIDE={
    "青龙":"常见象意包括喜庆、助力、关系缓和、资源与愿意配合的人；要看它落在哪个六亲和爻位，不能单凭青龙就断吉。",
    "朱雀":"常见象意包括消息、沟通、文书、表达与争辩；现实中可核对通知、合同、聊天内容及沟通误会。",
    "勾陈":"常见象意包括手续、固定条件、房屋土地、拖延与旧事牵连；现实中可检查流程、材料和未结事项。",
    "螣蛇":"常见象意包括顾虑、反复、担心、虚惊与纠缠；先区分已经发生的事实和自己担忧的部分。",
    "白虎":"常见象意包括压力、损耗、冲突、急迫与强硬处理；涉及健康或安全时必须以专业检查和现实证据为准。",
    "玄武":"常见象意包括私下信息、隐情、遗漏、信息不透明或失物线索；只能提示核查方向，不能据此指认欺骗或盗窃。"
  };
  function classifyDomain(question, topic) {
    const q=(question||"")+" "+(topic||"");
    if(/宠物|宠物狗|宠物猫|猫咪|猫|狗狗|小狗|小猫|狗|兔子|仓鼠|鹦鹉|鸟|乌龟|金鱼|刺猬|龙猫/.test(q)&&/生病|疾病|病情|身体|健康|治疗|手术|检查|康复|受伤|受伤了/.test(q))
      return {kind:"health",subtype:"pet_health",label:"宠物健康与就医"};
    if(/宠物|宠物狗|宠物猫|猫咪|猫|狗狗|小狗|小猫|狗|兔子|仓鼠|鹦鹉|鸟|乌龟|金鱼|刺猬|龙猫/.test(q)&&/走失|走丢|跑丢|丢失|不见|找回|寻回/.test(q))
      return {kind:"lost",subtype:"pet",label:"宠物寻回"};
    if(/复合|挽回|前任|和好/.test(q)) return {kind:"romance",subtype:"reconcile",label:"复合与挽回"};
    if(/婚姻|结婚|领证|订婚/.test(q)) return {kind:"romance",subtype:"marriage",label:"婚姻与确定关系"};
    if(/单身|桃花|脱单|相亲|认识新人|谈恋爱|恋爱机会|遇到对象|新对象/.test(q)) return {kind:"romance",subtype:"single",label:"单身桃花与认识新人"};
    if(/感情|恋爱|对象|男友|女友|伴侣|丈夫|妻子/.test(q)) return {kind:"romance",subtype:"relationship",label:"现有感情关系"};
    if(/朋友|友情|友谊|闺蜜|同学|同事|人际关系|不联系我|不理我|突然冷淡/.test(q)) return {kind:"relationship",subtype:"friendship",label:"友情与人际关系"};
    if(/考试|考研|升学|成绩|证书|论文|毕业|录取/.test(q)) return {kind:"exam",subtype:/录取|升学/.test(q)?"admission":"exam",label:/录取|升学/.test(q)?"升学与录取":"考试与成绩"};
    if(/失物|丢失|遗失|找东西|找回|丢了/.test(q)) return {kind:"lost",subtype:/证件|文件|合同|资料/.test(q)?"document":/钱包|现金|首饰|财物|钱/.test(q)?"valuable":"item",label:"失物寻回"};
    if(/买.{0,4}车|购车|车辆|汽车|买房|购房|房子|房屋|置业/.test(q)) return {kind:"purchase",subtype:/买房|购房|房子|房屋|置业/.test(q)?"property":"vehicle",label:/买房|购房|房子|房屋|置业/.test(q)?"购房置业":"购车与车辆"};
    if(/收入|赚钱|财运|工资|回款|欠款|投资|生意|利润|借钱|借款/.test(q)) return {kind:"money",subtype:/工资|薪水|收入/.test(q)?"income":/回款|欠款|借款|借钱/.test(q)?"receivable":/投资/.test(q)?"investment":/生意|利润/.test(q)?"business":"wealth",label:"财运与资金"};
    if(/面试|求职|找工作|入职|录用|offer|工作|事业|升职|跳槽|职位|合同续签/.test(q)) return {kind:"career",subtype:/面试|求职|找.{0,2}工作|录用|offer/.test(q)?"job":/升职|职位/.test(q)?"promotion":/跳槽/.test(q)?"change":"career",label:/面试|求职|找.{0,2}工作|录用|offer/.test(q)?"求职与录用":/升职|职位/.test(q)?"升职与职位":"工作发展"};
    if(/出行|旅行|出差|搬家|迁居|远行/.test(q)) return {kind:"travel",subtype:/搬家|迁居/.test(q)?"move":"journey",label:/搬家|迁居/.test(q)?"搬迁与迁居":"出行与旅行"};
    if(/健康|疾病|病情|身体|治疗|手术|检查|康复/.test(q)) return {kind:"health",subtype:"health",label:"健康与就医"};
    if(/子女|孩子|怀孕|生育/.test(q)) return {kind:"children",subtype:"children",label:"子女与生育"};
    return {kind:"general",subtype:"general",label:"其他事项"};
  }
  const pair=(list,a,b)=>list.some(x=>x.includes(a)&&x.includes(b));
  function elementRelation(a,b){
    const x=ELEMENTS[a]||a,y=ELEMENTS[b]||b;
    if(!x||!y)return "未知";
    if(x===y)return "同五行";
    if(GENERATES[y]===x)return "得生";
    if(GENERATES[x]===y)return "泄气";
    if(CONTROLS[y]===x)return "受克";
    if(CONTROLS[x]===y)return "克制对方";
    return "无直接生克";
  }
  function branchRelation(a,b){
    if(a===b)return "同支";
    if(pair(CLASH,a,b))return "六冲";
    if(pair(COMBINE,a,b))return "六合";
    if(pair(HARM,a,b))return "六害";
    if(pair(BREAK,a,b))return "六破";
    return "无直接关系";
  }
  function inferRelative(question,topic,gender){
    const q=(question||"")+" "+(topic||"");
    if(/考试|考研|升学|成绩|证书|论文|毕业|录取/.test(q))
      return {relative:"父母",reason:"考试、成绩与升学以父母爻观察试卷、知识、成绩与录取文书；同时要看世爻代表应试者的状态、官鬼所代表的名次/资格压力，以及子孙对官鬼的制约。",secondary:["世爻","官鬼","子孙"]};
    if(/宠物|宠物狗|宠物猫|猫咪|猫|狗狗|小狗|小猫|狗|兔子|仓鼠|鹦鹉|鸟|乌龟|金鱼|刺猬|龙猫/.test(q)&&/生病|疾病|病情|身体|健康|治疗|手术|检查|康复|受伤/.test(q))
      return {relative:"子孙",reason:"所问对象是宠物本身的健康状态，先以子孙爻观察动物状态，同时兼看官鬼爻所示病症/病因线索、世爻所示照料者与应爻所示外部就医条件；卦象不能替代兽医检查。",secondary:["官鬼","世爻","应爻"]};
    if(/宠物|宠物狗|宠物猫|猫咪|猫|狗狗|小狗|小猫|狗|兔子|仓鼠|鹦鹉|鸟|乌龟|金鱼|刺猬|龙猫/.test(q)&&/走失|走丢|跑丢|丢失|不见|找回|寻回/.test(q))
      return {relative:"子孙",reason:"宠物寻回先以子孙爻作为动物/宠物的观察用神候选，同时兼看世爻代表问卦者、应爻代表外部环境与接触者，并结合父母爻所示住所、遮蔽处和相关信息；具体仍须按卦中实际爻位、旺衰与动变核验。",secondary:["世爻","应爻","父母"]};
    if(/证件|文件|合同|资料/.test(q)&&/失物|丢失|遗失|找东西|找回|丢了/.test(q))
      return {relative:"父母",reason:"所寻为证件、文件或合同，父母爻比泛用妻财更贴近物品属性；仍须结合世应、伏神与物品是否有明确对应爻。",secondary:["世爻","应爻"]};
    if(/出行|旅行|出差|远行|搬家|迁居/.test(q))
      return {relative:"父母",reason:"出行、交通与迁居可先以父母爻观察行程、车辆、手续或住所，同时兼看世爻自身、应爻外部环境及官鬼所示阻碍。",secondary:["世爻","应爻","官鬼"]};
    if(/买.{0,4}车|购车|车辆|汽车|买房|购房|房子|房屋|置业/.test(q))
      return {relative:"父母",reason:"车辆与房屋属于可承载、可使用的物件，常以父母爻为主要用神；妻财辅助看预算与资金，世应观察买方与卖方/房车及外部条件。",secondary:["妻财","世爻","应爻"]};
    if(/感情|恋爱|婚姻|结婚|订婚|领证|对象|男友|女友|丈夫|妻子|伴侣|复合|桃花|相亲/.test(q)){
      if(gender==="男")return {relative:"妻财",reason:"感情/桃花占，按传统六爻常用取法以妻财爻观察异性缘与感情对象，并兼看世应、子孙及动变；仍需结合具体关系阶段。",secondary:["世爻","应爻","子孙"]};
      if(gender==="女")return {relative:"官鬼",reason:"感情/桃花占，按传统六爻常用取法以官鬼爻观察异性缘与感情对象，并兼看世应、子孙及动变；仍需结合具体关系阶段。",secondary:["世爻","应爻","子孙"]};
      return {relative:null,reason:"感情/桃花占需先明确问卦者性别，传统取用通常男问感情看妻财、女问感情看官鬼，同时兼看世应与动变。",secondary:["世爻","应爻"]};
    }
    if(/朋友|友情|友谊|闺蜜|同学|同事|人际关系|不联系我|不理我|突然冷淡/.test(q) && !/恋爱|感情对象|前任|男友|女友|伴侣|复合|桃花/.test(q))
      return {relative:"兄弟",reason:"本题问的是朋友或同辈人际关系，先以兄弟爻观察同辈、朋友及同类关系；同时重点看应爻代表的对方状态、世爻代表的问卜者处境，以及父母爻所示沟通消息。若问题实际涉及恋爱关系，应改按感情用神另行取用。",secondary:["应爻","世爻","父母"]};
    if(/考试|考研|升学|学业|成绩|证书|论文|毕业|文书|合同|消息|通知|录取|offer|出行|旅行|车辆|汽车|购车|买.{0,2}车|房产|房子|房屋|搬家/.test(q))
      return {relative:"父母",reason:"事项涉及文书、考试资料、消息、交通工具或房屋，父母爻可作为主要用神候选。",secondary:[]};
    if(/工作|事业|求职|面试|升职|职位|官职|事业编|公务员|入职|跳槽/.test(q))
      return {relative:"官鬼",reason:"事项涉及职位、工作机会或职务，官鬼爻为主要用神候选；若具体问录用通知/合同，可兼看父母爻。",secondary:["父母"]};
    if(/收入|赚钱|财运|钱|工资|投资|生意|利润|欠款|回款|财物|失物|寻物|丢失|遗失|找东西/.test(q))
      return {relative:"妻财",reason:"事项涉及财物、收入、资金或寻找财物，妻财爻为主要用神候选。",secondary:[]};
    if(/子女|孩子|怀孕|生育/.test(q))
      return {relative:"子孙",reason:"事项涉及子女、生育，子孙爻为主要用神候选。",secondary:[]};
    if(/疾病|病情|身体|健康|治疗|手术|检查/.test(q))
      return {relative:"官鬼",reason:"疾病占官鬼可代表病症/病因线索，但判断本人状态必须同时重点观察世爻；本工具不作医疗诊断。",secondary:["世爻"]};
    return {relative:"世爻",reason:"问题描述不足以可靠确定专用六亲，暂以世爻观察问卦者自身；这不是最终取用结论。",secondary:["应爻"]};
  }
  function describeLine(y,s,mv,sp,calendar){
    const notes=[];
    const month=s?.seasonalStrength||"未知";
    notes.push("月令"+month);
    if(s?.monthElementEffect)notes.push("月令五行"+s.monthElementEffect);
    if(s?.dayElementEffect)notes.push("日辰五行"+s.dayElementEffect);
    if(s?.monthBranchEffect&&s.monthBranchEffect!=="无直接关系")notes.push("月支"+s.monthBranchEffect);
    if(s?.dayBranchEffect&&s.dayBranchEffect!=="无直接关系")notes.push("日支"+s.dayBranchEffect);
    if(sp?.monthBreak)notes.push("月破");
    if(sp?.dayClash)notes.push("日冲");
    if(sp?.hiddenMovementCandidate)notes.push("静爻日冲，暗动候选（须核旺衰）");
    if(s?.isVoid)notes.push("旬空");
    if(s?.dayFills)notes.push("日辰临空支，日填线索");
    if(s?.monthFills)notes.push("月建临空支，月填线索");
    if(s?.voidClashed)notes.push("空爻逢日冲，冲空线索");
    if(s?.voidCombined)notes.push("空爻逢合，合空线索");
    if(s?.movingTransformsToVoid)notes.push("动化旬空");
    if(mv)notes.push("动变"+mv.elementEffect+"，变支"+mv.changedBranch+"，六亲"+mv.originalRelative+"变"+mv.changedRelative);
    if(sp?.transformation&&sp.transformation!=="无进退神")notes.push(sp.transformation);
    if(sp?.echo&&sp.echo!=="无伏吟反吟")notes.push(sp.echo);
    const positive=[];
    const negative=[];
    // 月令季节旺衰与月令五行生克是同一组根本因素，不重复计作两票。
    // 日辰是另一层即时作用；月破、旬空单列为状态提示，不直接等同于失去作用。
    if(month==="旺"||month==="相")positive.push("月令旺相");
    else if(month==="囚"||month==="死")negative.push("月令休囚偏弱");
    if(s?.dayElementEffect==="得生"||s?.dayElementEffect==="同五行")positive.push("日辰五行扶助");
    if(s?.dayElementEffect==="受克")negative.push("日辰五行克制");
    if(sp?.monthBreak)negative.push("月破");
    if(s?.isVoid)negative.push("旬空（须辨旺衰、冲合与出空）");
    if(sp?.dayClash&&!s?.moving){
      if(month==="旺"||month==="相")positive.push("旺相静爻受日冲，暗动候选");
      else if(month==="囚"||month==="死")negative.push("休囚静爻受日冲，冲散/日破风险");
    }
    let tendency="扶抑因素并见";
    if(positive.length>=2&&negative.length===0)tendency="扶助因素较多";
    else if(negative.length>=2&&positive.length===0)tendency="受制因素较多";
    else if(positive.length>negative.length)tendency="扶助因素略多";
    else if(negative.length>positive.length)tendency="受制因素略多";
    return {position:y.position,relative:y.relative,gan:y.gan,branch:y.branch,element:y.element,isShi:!!y.isShi,isYing:!!y.isYing,moving:!!s?.moving,seasonalStrength:month,isVoid:!!s?.isVoid,monthBreak:!!sp?.monthBreak,dayClash:!!sp?.dayClash,move:mv||null,notes,tendency,positive,negative};
  }
  function analyzeBranchNetwork(yaoList,movingPositions){
    const found=[];
    for(let i=0;i<yaoList.length;i++)for(let j=i+1;j<yaoList.length;j++){
      const a=yaoList[i],b=yaoList[j],r=branchRelation(a.branch,b.branch);
      if(r!=="无直接关系")found.push({type:r,branches:a.branch+b.branch,positions:[a.position,b.position],text:POS[a.position-1]+"（"+a.branch+"）与"+POS[b.position-1]+"（"+b.branch+"）为"+r+"。"+(movingPositions.includes(a.position)||movingPositions.includes(b.position)?"其中至少一爻发动，关系有动态参与；仍须结合月日与旺衰。":"两爻均按主卦静态地支列示，不据此单独断事。")});
    }
    [...SAN_HE.map(x=>({...x,type:"三合"+x.n})),...SAN_HUI.map(x=>({...x,type:x.n}))].forEach(rule=>{
      const matched=yaoList.filter(y=>rule.b.includes(y.branch));
      const unique=[...new Set(matched.map(y=>y.branch))];
      if(unique.length>=2){
        const all=unique.length===3;
        const moving=matched.some(y=>movingPositions.includes(y.position));
        found.push({type:rule.type,branches:unique.join(""),positions:matched.map(y=>y.position),text:"卦中见"+unique.join("、")+"，"+(all?"三支齐全":"仅具部分地支")+"；"+(moving?"有动爻参与":"未见动爻参与")+"。三合/三会是否成局，仍须看月日、动静、位置及冲破，不把地支齐全直接等同于合化成功。"});
      }
    });
    return found.length?found:[{type:"无明显组合",branches:"",positions:[],text:"主卦六爻未检出明确的六合、六冲、六害、六破或三合、三会地支组合。"}];
  }

  function buildPlainReading(input, targetDetails, hidden, multiTarget, movingEffects, target) {
    const q = (input.question || "").trim();
    const cal = input.calendar || {};
    const mainName = (input.data && input.data.hexagram && input.data.hexagram.name) || "主卦";
    const changedName = (input.data && input.data.changedHexagram && input.data.changedHexagram.name) || "变卦";
    const palace = input.data && input.data.palace;
    let headline, detail, certainty = "中低";
    if (!targetDetails.length && !hidden.length) {
      headline = "目前还不能对这件事作出可靠的吉凶判断。";
      detail = "尚未找到明确的用神落点。先确认占问对象与用神，再看用神是否得月日扶助、是否发动，以及动爻怎样作用于用神。";
    } else if (!targetDetails.length && hidden.length) {
      headline = "所取用神没有在主卦明现，当前落在伏神。";
      detail = "伏神不等于没有希望，也不能直接判弱。关键要看伏神自身是否得月日生扶、飞神是否空破，以及有没有动爻引拔。";
    } else if (multiTarget) {
      headline = "同类用神出现多个候选，目前不宜把它们合并成一个结论。";
      detail = "需要逐个比较候选爻的动静、月令、日辰、空破、世应位置，以及动爻对各候选的生克。当前候选：" + targetDetails.map(x => POS[x.position-1] + x.gan + x.branch + "（" + x.tendency + "）").join("；") + "。";
    } else {
      const x = targetDetails[0];
      headline = "本次暂以" + target + "为用神，落在" + POS[x.position-1] + " " + x.gan + x.branch + "。";
      detail = "该爻月令为" + x.seasonalStrength + "，当前综合线索为「" + x.tendency + "」。" + (x.notes && x.notes.length ? "具体盘面依据：" + x.notes.join("、") + "。" : "当前未取得完整的月日与空破细项。");
      if (x.positive.length && x.negative.length) detail += "扶助与受制因素同时存在，属于有利、不利并见，不能只凭单一因素定结果。";
      else if (x.positive.length) detail += "目前可见扶助线索较多，但仍需检查动爻是否对用神造成反向作用。";
      else if (x.negative.length) detail += "目前可见受制线索较多，但仍需核对日月、空亡及动爻是否有解救。";
      else detail += "目前没有形成明显单向倾向，需结合全卦动变与问事背景继续判断。";
    }
    const movers = [];
    targetDetails.forEach(t => movingEffects.forEach(m => {
      if (m.position === t.position) return;
      const source = (input.data.mainYao || [])[m.position-1];
      if (!source) return;
      const relation = elementRelation(t.branch, source.branch);
      let label = "";
      if (relation === "得生") label = "动爻生扶用神";
      else if (relation === "受克") label = "动爻克制用神";
      else if (relation === "泄气") label = "用神生动爻，存在泄气关系";
      else if (relation === "克制对方") label = "用神克动爻";
      else if (relation === "同五行") label = "动爻与用神五行比和";
      if (label) movers.push({targetPosition:t.position, movingPosition:m.position, label:label, relative:source.relative, branch:source.branch, changedBranch:m.changedBranch});
    }));
    const conflicts = [];
    targetDetails.forEach(t => {
      if (t.positive.length) conflicts.push(POS[t.position-1] + "扶助线索：" + t.positive.join("、") + "。");
      if (t.negative.length) conflicts.push(POS[t.position-1] + "受制线索：" + t.negative.join("、") + "。");
    });
    const structure = "主卦：" + mainName + "；变卦：" + changedName +
      (palace ? "；" + (palace.palace || "") + "，" + (palace.type || "") : "") +
      "。起卦时点：" + ((cal.monthJian && cal.monthJian.name) || "月建未知") + "，" + ((cal.dayChen && cal.dayChen.ganzhi) || "日辰未知") + "。";
    const technicalSummary = targetDetails.length
      ? targetDetails.map(x => POS[x.position-1] + x.relative + "用神" + x.gan + x.branch + "，月令" + x.seasonalStrength + "，" + x.tendency + (x.positive.length ? "；扶助：" + x.positive.join("、") : "") + (x.negative.length ? "；受制：" + x.negative.join("、") : "") + (x.moving ? "；用神发动" : "；用神静爻")).join("。")
      : hidden.length ? "用神伏藏于" + hidden.map(x => POS[x.position-1] + x.branch).join("、") + "，须先审飞伏关系。" : "用神尚未落实，暂不作吉凶判断。";
    const plainConclusion = [];
    if (!q) plainConclusion.push("你还没有填写具体占问，因此目前只能说明卦象结构，无法准确对应现实事件。");
    if (!targetDetails.length && !hidden.length) {
      plainConclusion.push("说白了：现在连这件事该重点看哪一爻都还没确定，所以不能负责任地说成或不成。先把用神选准。");
    } else if (!targetDetails.length && hidden.length) {
      plainConclusion.push("说白了：代表这件事的用神藏起来了，事情的关键因素暂时不在明面上。不是直接等于没戏，而是需要看有没有条件把它带出来、扶起来。");
    } else if (multiTarget) {
      plainConclusion.push("说白了：卦里出现了不止一个代表目标的爻，信号不统一。现在不能简单说好或坏，必须先分清哪一个才是本次真正对应的人、事或结果。");
    } else {
      const x = targetDetails[0];
      if (x.positive.length && x.negative.length) {
        plainConclusion.push("说白了：这件事有支持条件，也有阻碍，属于一边有机会、一边有压力的局面。不是完全没希望，但也不是顺顺当当就能成，关键要看阻力能不能化解。");
      } else if (x.positive.length) {
        plainConclusion.push("说白了：代表这件事的核心爻目前得到一些支持，条件相对有利；但这只是卦中支持信号较多，不等于现实结果已经确定，还要看动爻和后续变化。");
      } else if (x.negative.length) {
        plainConclusion.push("说白了：代表这件事的核心爻目前承受的压力较多，推进可能不轻松，容易遇到条件不足、拖延或外部阻力；但仍要检查有没有日月扶助、动爻解救，不能直接断死局。");
      } else {
        plainConclusion.push("说白了：目前看不出明显的一边倒优势。事情更像处在待观察状态，不能只凭这一爻就说一定成功或失败。");
      }
      if (x.moving) plainConclusion.push("用神自己发动，说明事情的核心因素有变化趋势；变爻代表变化后的状态，必须结合回头生克、变爻旺衰再判断变化是帮忙还是添阻力。");
      else plainConclusion.push("用神本身没有发动，事情的核心暂时没有显示出主动变化；更要看其他动爻、月日和外部条件怎样影响它。静爻不代表现实绝对不动。");
    }
    if (movers.length) plainConclusion.push("另外，卦中有动爻直接对用神形成五行作用：" + movers.map(x => POS[x.movingPosition-1] + "的" + x.relative + x.branch + x.label).join("；") + "。这表示变化力量会影响事情核心，需重点观察。");
    else if (movingEffects.length) plainConclusion.push("卦里虽有动爻，但没有直接生扶或克制核心用神；它们仍可能通过合冲或变爻产生间接影响，不能简单视为无关。");
    plainConclusion.push("这份卦显示的是目前的趋势与主要影响因素。后续仍要看现实条件是否变化、关键阻碍能否缓解；卦象不是不可改变的定局。");
    const termExplanations = [
      ["用神","这次占问里最能代表目标、对象或核心结果的那一爻。"],
      ["原神","五行上能生助用神的力量，可以理解为资源、帮助或补给线索。"],
      ["忌神","五行上会克制用神的力量，可以理解为压力、障碍或竞争因素；还要看它有没有力量、是否发动。"],
      ["仇神","会生助忌神的力量，可能间接增加用神压力，不代表它一出现就必然为凶。"],
      ["月建","起卦当月的地支力量，像事情所处的大环境、季节背景。"],
      ["日辰","起卦当天的地支力量，像当下即时条件，也会参与生克冲合。"],
      ["旺相","当令或得到月令扶助，力量相对足。"],
      ["休囚死","相对失令或受制，力量偏弱；仍须结合日辰、动爻和通关扶助。"],
      ["旬空","该爻地支落在当旬空亡，象征力量或事情暂时不落实；旺衰、动静不同，不能一概当作没有。"],
      ["月破","爻支被月建冲，通常表示当月受冲击或不稳；需再看日辰、发动及出月情况。"],
      ["日冲","爻支被日辰冲，可能是冲起、冲动，也可能是冲散，须看爻本身旺衰。"],
      ["伏神","用神没有明现在主卦，而藏在某爻之下；需要看飞神、月日及动爻能否引出。"],
      ["回头生/回头克","动爻变化后，变爻反过来生助或克制原动爻，表示变化后的力量对原爻有扶助或压制。"]
    ];
    return {
      question:q || "未填写", headline:headline, detail:detail, certainty:certainty, structure:structure, moverInfluences:movers, conflicts:conflicts,
      technicalSummary:technicalSummary, plainConclusion:plainConclusion, termExplanations:termExplanations,

      readingGuide:"先看用神是否选对，再看用神本身旺衰；随后看动爻是否生扶或克制用神，最后核对空亡、月破、世应与应期。某一项单独出现，不足以直接定吉凶。",
      nextFocus:hidden.length ? "优先核查伏神、飞神及伏神是否得月日扶起。" :
        multiTarget ? "优先比较多个用神候选的动静、旺衰与世应位置。" :
        movers.length ? "重点核查动爻对用神的生克，以及变爻是否回头生克。" :
        "重点核查用神与全卦动变关系，再结合具体占事细断。"
    };
  }
  function analyze(input){
    const {question,topic,data,calendar,strengths=[],movingEffects=[],specialEffects=[],useGodChoice="auto",gender=""}=input;
    const inferred=inferRelative(question,topic,gender);
    const target=useGodChoice==="auto"?inferred.relative:useGodChoice;
    const selectedUseGodReason=useGodChoice==="auto"?inferred.reason:(target==="世爻"?"你手动指定世爻观察问卦者自身；若事项另有明确六亲用神，仍应兼看对应六亲。":target==="应爻"?"你手动指定应爻观察对方或外部条件；仍需结合事项本身的专用用神。":"你手动指定"+target+"爻为本次用神；系统将按该六亲比较明现爻与伏神，不再沿用自动取用理由。");
    const main=data.mainYao||[];
    const movingPositions=data.movingLines||[];
    let targets=[],hidden=[];
    if(target==="世爻")targets=main.filter(y=>y.isShi);
    else if(target==="应爻")targets=main.filter(y=>y.isYing);
    else if(target)targets=main.filter(y=>y.relative===target);
    if(target&& !["世爻","应爻"].includes(target)&&targets.length===0)hidden=(data.fuShen||[]).filter(f=>f.relative===target);
    const lineDetails=main.map(y=>describeLine(y,strengths.find(s=>s.position===y.position),movingEffects.find(m=>m.position===y.position),specialEffects.find(s=>s.position===y.position),calendar));
    let targetDetails=targets.map(y=>lineDetails.find(x=>x.position===y.position));
    // 多个同类六亲出现时，不用自设分数自动择一；保留并列候选，等待问事背景或人工指定。
    const candidateAssessment=targetDetails.map(x=>({
      position:x.position,branch:x.branch,relative:x.relative,tendency:x.tendency,
      positive:x.positive,negative:x.negative,moving:x.moving,isShi:x.isShi,isYing:x.isYing,
      strength:x.seasonalStrength,isVoid:x.isVoid,monthBreak:x.monthBreak
    }));
    const selectedCandidate=null;
    const multiTarget=targets.length>1;
    const candidateSummary=candidateAssessment;
    const supportGods=[];
    const bases=targetDetails.length?targetDetails.map(x=>({position:x.position,element:x.element,label:POS[x.position-1]+"明现用神"})):hidden.map(f=>({position:f.position,element:f.element,label:POS[f.position-1]+"伏神用神"}));
    const uniqueBases=[...new Map(bases.map(x=>[x.position+"-"+x.element,x])).values()];
    uniqueBases.forEach(base=>{
      const original=Object.keys(GENERATES).find(e=>GENERATES[e]===base.element);
      const taboo=Object.keys(CONTROLS).find(e=>CONTROLS[e]===base.element);
      const enemy=Object.keys(GENERATES).find(e=>GENERATES[e]===taboo);
      const roles=[{name:"原神",element:original,desc:"五行生用神"},{name:"忌神",element:taboo,desc:"五行克用神"},{name:"仇神",element:enemy,desc:"五行生忌神"}];
      supportGods.push({useLabel:base.label,useElement:base.element,items:roles.map(role=>{
        const lines=main.filter(y=>y.position!==base.position&&y.element===role.element).map(y=>{
          const s=strengths.find(z=>z.position===y.position),sp=specialEffects.find(z=>z.position===y.position);
          const mv=movingEffects.find(z=>z.position===y.position);
          return {position:y.position,relative:y.relative,branch:y.branch,strength:s?.seasonalStrength||"未知",moving:movingPositions.includes(y.position),isVoid:!!s?.isVoid,monthBreak:!!sp?.monthBreak,dayClash:!!sp?.dayClash,dayElementEffect:s?.dayElementEffect||"未知",monthBranchEffect:s?.monthBranchEffect||"无直接关系",moveEffect:mv?.elementEffect||""};
        });
        const active=lines.filter(line=>line.moving||["旺","相"].includes(line.strength));
        const weakened=lines.filter(line=>line.isVoid||line.monthBreak||["囚","死"].includes(line.strength));
        let assessment="卦中未见明现爻，不能据此认定该类力量不存在；还须查伏神。";
        if(lines.length){
          if(!active.length) assessment="虽有对应爻明现，但当前未见明显旺相或发动力量，暂不宜把它当作强势助力/阻力。";
          else if(active.every(line=>line.isVoid||line.monthBreak)) assessment="对应爻虽旺相或发动，但同时旬空/月破，力量表现有折损，不能直接按强势论。";
          else assessment="对应爻有"+active.map(line=>line.moving?"发动":line.strength+"有气").join("、")+"的有效线索；仍需结合日辰、空破、动变及是否直接作用用神判断。";
          if(weakened.length) assessment+="其中"+weakened.map(line=>POS[line.position-1]+(line.isVoid?"旬空":"")+(line.monthBreak?"月破":"")+(["囚","死"].includes(line.strength)?"失令":"")).join("、")+"存在减力因素。";
        }
        return {...role,lines,assessment,activeCount:active.length,weakenedCount:weakened.length};
      })});
    });
    const hiddenRelations=(data.fuShen||[]).map(f=>{
      const flying=main.find(y=>y.position===f.position);
      if(!flying)return {relative:f.relative,position:f.position,branch:f.branch,element:f.element,flyingLine:f.flyingLine,flyingRelative:f.flyingRelative,effect:"飞神数据缺失",meaning:"无法判断",assessment:"缺少同位飞神数据，暂不能评估伏神能否出伏。"};
      const relation=elementRelation(f.branch,flying.branch);
      const meaning=relation==="得生"?"飞神五行生伏神，伏神得飞神生扶":relation==="受克"?"飞神五行克伏神，伏神受飞神压制":relation==="泄气"?"伏神五行生飞神，伏神之气外泄":relation==="克制对方"?"伏神五行克飞神，伏神对飞神有制约":"伏神与飞神五行比和";
      const flyStrength=strengths.find(z=>z.position===f.position);
      const monthBranch=calendar.monthJian?.branch, dayBranch=calendar.dayChen?.branch;
      const monthEffect=monthBranch?elementRelation(f.branch,monthBranch):"未知";
      const dayEffect=dayBranch?elementRelation(f.branch,dayBranch):"未知";
      const seasonalStrength=monthEffect==="同五行"?"旺":monthEffect==="得生"?"相":monthEffect==="泄气"?"休":monthEffect==="克制对方"?"囚":monthEffect==="受克"?"死":"未知";
      const isVoid=(calendar.xunKong?.branches||[]).includes(f.branch);
      const monthBreak=!!(monthBranch&&pair(CLASH,f.branch,monthBranch));
      const dayClash=!!(dayBranch&&pair(CLASH,f.branch,dayBranch));
      const flyVoid=!!flyStrength?.isVoid;
      const flySpecial=specialEffects.find(z=>z.position===f.position);
      const flyMonthBreak=!!flySpecial?.monthBreak;
      const positive=[["旺","相"].includes(seasonalStrength),dayEffect==="得生"||dayEffect==="同五行",relation==="得生"].filter(Boolean).length;
      const negative=[["囚","死"].includes(seasonalStrength),dayEffect==="受克",monthBreak,isVoid,relation==="受克"||relation==="泄气"].filter(Boolean).length;
      let assessment="伏神自身月日力量资料不完整，暂不宜判断出伏条件。";
      if(monthBranch&&dayBranch){
        if(positive>negative)assessment="伏神自身得令或得日辰扶助，具备一定基础；";
        else if(negative>positive)assessment="伏神自身失令或受日辰制约，基础偏弱；";
        else assessment="伏神自身扶助与受制因素相近，力量暂不鲜明；";
        assessment+=relation==="得生"?"飞神又能生扶伏神，藏伏处有承接条件。":
          relation==="受克"?"飞神克伏神，伏神受压，出伏条件较差。":
          relation==="泄气"?"伏神生飞神，力量有外泄，不能只按飞神比和看待。":
          relation==="克制对方"?"伏神反克飞神，存在制约飞神的条件，但不等于已经出伏。":"飞伏五行比和，未见明显生克压制。";
        if(flyVoid||flyMonthBreak)assessment+="飞神"+(flyVoid?"旬空":"")+(flyVoid&&flyMonthBreak?"、":"")+(flyMonthBreak?"月破":"")+"，其压制/承载作用可能减弱，但不自动等于伏神出伏。";
        if(isVoid||monthBreak)assessment+="伏神自身"+(isVoid?"旬空":"")+(isVoid&&monthBreak?"、":"")+(monthBreak?"月破":"")+"，力量或落实程度受限。";
        if(dayClash)assessment+="伏神逢日冲，须辨旺衰判断冲起或冲散。";
        if(f.moving||movingPositions.includes(f.position))assessment+="同位有发动信息，需核实动爻是否确实引拔伏神；不能仅凭同位发动直接认定出伏。";
      }
      return {relative:f.relative,position:f.position,branch:f.branch,element:f.element,flyingLine:flying.branch,flyingRelative:f.flyingRelative,flyingElement:flying.element,effect:relation,meaning,seasonalStrength,monthEffect,dayEffect,isVoid,monthBreak,dayClash,flyVoid,flyMonthBreak,assessment,positiveCount:positive,negativeCount:negative};
    });
    const shi=main.find(y=>y.isShi),ying=main.find(y=>y.isYing);
    let shiYingText="世应数据不足。";
    if(shi&&ying){
      const er=elementRelation(shi.branch,ying.branch),br=branchRelation(shi.branch,ying.branch);
      const ss=lineDetails.find(x=>x.position===shi.position),ys=lineDetails.find(x=>x.position===ying.position);
      shiYingText="世爻"+POS[shi.position-1]+" "+shi.gan+shi.branch+"（"+shi.element+"），应爻"+POS[ying.position-1]+" "+ying.gan+ying.branch+"（"+ying.element+"）。以世爻为主体，应爻为对方/外部：应对世为「"+er+"」，地支为「"+br+"」。世爻状态："+ss.tendency+"；应爻状态："+ys.tendency+"。";
      if(er==="得生")shiYingText+="五行方向为应生世，外部一侧对主体有生扶象。";
      else if(er==="受克")shiYingText+="五行方向为应克世，主体承受外部压力象。";
      else if(er==="克制对方")shiYingText+="五行方向为世克应，主体对外部有制约象。";
      else if(er==="泄气")shiYingText+="五行方向为世生应，主体之气向外泄。";
      shiYingText+="世应五行关系只是双方作用方向，不等于现实中的态度或结果。";
    }
    const movingText=movingEffects.length?movingEffects.map(x=>{
      const original=main[x.position-1],changed=(data.changedYao||[])[x.position-1];
      return POS[x.position-1]+"发动："+original.relative+" "+original.gan+original.branch+"（"+original.element+"）变为"+changed.relative+" "+changed.gan+changed.branch+"（"+changed.element+"）；五行关系为"+x.elementEffect+"，地支关系为"+x.branchEffect+"。";
    }):["六爻皆静：没有动爻提供直接的变化方向，判断重点转向用神、世应、月日旺衰及空破合冲。静卦不等于事情不变。"];
    const movingAnalysis=movingEffects.map(m=>{
      const source=main[m.position-1], changed=(data.changedYao||[])[m.position-1];
      const strength=strengths.find(z=>z.position===m.position)||{};
      const special=specialEffects.find(z=>z.position===m.position)||{};
      const ownTarget=targetDetails.find(t=>t.position===m.position);
      const directTargets=targetDetails.filter(t=>t.position!==m.position).map(t=>{
        const rel=elementRelation(t.branch,source.branch);
        const labels={得生:"本动爻生扶用神",受克:"本动爻克制用神",泄气:"用神生本动爻，用神有泄耗",克制对方:"用神克制本动爻",同五行:"本动爻与用神五行比和"};
        return {position:t.position,relation:rel,label:labels[rel]||"无直接五行作用"};
      });
      const progress=special.transformation||"无进退神";
      const condition=[];
      if(strength.isVoid)condition.push("本爻旬空");
      if(special.monthBreak)condition.push("本爻月破");
      if(special.dayClash)condition.push("本爻受日冲");
      if(strength.seasonalStrength)condition.push("本爻月令"+strength.seasonalStrength);
      if(strength.movingTransformsToVoid)condition.push("变爻落旬空");
      let progressMeaning="未见进退神标记；不能据此推断事情必然停滞或进展。";
      if(progress==="化进神")progressMeaning="地支呈进神方向，表示该动爻所代表的力量有向前、增强或持续发展的象；仍须看本爻与变爻旺衰、空破及回头生克，不能单凭进神断吉。";
      if(progress==="化退神")progressMeaning="地支呈退神方向，表示该动爻所代表的力量有退缩、减弱或回头之象；若它是忌神，退去未必坏；若它是用神或原神，退去反而可能不利。";
      const transformMeaning={
        "回头生":"变爻五行回头生本动爻，本爻得到后续扶助；还要核对变爻自身是否空破、受制。",
        "回头克":"变爻五行回头克本动爻，本爻受到反向压制；若本爻承担用神/原神作用，需重点防力量受损。",
        "动化泄":"本动爻五行生变爻，力量向变爻外泄；若本爻为用神或原神，可能减力，若为忌神则未必不利。",
        "动化克":"本动爻五行克变爻，属于本爻耗力去克；不能误称为变爻回头克本爻。",
        "比和":"本爻与变爻五行比和，未见直接五行回头生克；仍需看地支合冲及六亲变化。"
      }[m.elementEffect]||"动变五行关系需结合本爻角色与旺衰判断。";
      return {
        position:m.position,originalBranch:m.originalBranch,changedBranch:m.changedBranch,
        originalRelative:m.originalRelative,changedRelative:m.changedRelative,
        elementEffect:m.elementEffect,branchEffect:m.branchEffect,
        transformMeaning,progress,progressMeaning,condition,
        ownTarget:!!ownTarget,directTargets,
        summary:POS[m.position-1]+" "+m.originalRelative+" "+m.originalBranch+"发动，变为"+m.changedRelative+" "+m.changedBranch+"；"+m.elementEffect+"。"+transformMeaning+
          (progress!=="无进退神"?" "+progress+"："+progressMeaning:"")+
          (condition.length?" 当前还见"+condition.join("、")+"，须折减其作用判断。":"")+
          (directTargets.length?" 对用神的直接作用："+directTargets.map(x=>POS[x.position-1]+x.label).join("；")+"。":"")
      };
    });
    const keyPositions=new Set([
      ...targetDetails.map(x=>x.position),
      ...hidden.map(x=>x.position),
      ...movingPositions,
      ...main.filter(y=>y.isShi||y.isYing).map(y=>y.position)
    ]);
    const sixSpiritCues=main.filter(y=>keyPositions.has(y.position)).map(y=>{
      const spirit=(calendar.liuShen||[]).find(x=>x.position===y.position);
      return spirit?{position:y.position,relative:y.relative,branch:y.branch,name:spirit.name,moving:movingPositions.includes(y.position),text:SIX_SPIRIT_GUIDE[spirit.name]||"六神象意待核对。"}:null;
    }).filter(Boolean);
    const branchNetwork=analyzeBranchNetwork(main,movingPositions);
    const evidence=[];
    if(question)evidence.push("占问："+question+"。自动取用只依据关键词作初筛，不能代替对具体问法的人工取用。");
    evidence.push("月建："+calendar.monthJian.name+"（"+calendar.monthJian.branch+"）；日辰："+calendar.dayChen.ganzhi+"；旬空："+calendar.xunKong.text+"。");
    if(targetDetails.length)targetDetails.forEach(x=>evidence.push(POS[x.position-1]+"用神："+x.relative+" "+x.gan+x.branch+"（"+x.element+"），"+x.tendency+"；依据："+x.notes.join("、")+"。"));
    if(hidden.length)hidden.forEach(f=>evidence.push("所取"+f.relative+"未在主卦明现，伏于"+POS[f.position-1]+"："+f.gan+f.branch+"；飞神"+f.flyingLine+"（"+f.flyingRelative+"）。伏神须结合飞神、月日、动爻判断，不能只因伏藏判弱。"));
    if(!targetDetails.length&&!hidden.length)evidence.push(selectedUseGodReason);
    const cautions=[];
    if(!question)cautions.push("未填写具体占问，报告不能围绕明确事项作判断。");
    if(!target)cautions.push("当前用神存在歧义。感情占尤其需要性别、对象身份及关系阶段；请手动选择妻财或官鬼，并结合世应。");
    if(multiTarget)cautions.push("主卦中同类六亲出现多个候选，当前各爻证据差距不足以可靠择一；报告保留并列判断，不强行选定。");
    if(selectedCandidate)cautions.push("多用神比较后暂列"+POS[selectedCandidate.position-1]+"为主候选。该排序是辅助筛选，不等于传统取用定论，仍须结合具体问事对象、世应关系及流派规则复核。");
    if(hidden.length)cautions.push("用神伏藏：需判断伏神是否得日月生扶、飞神是否空破、伏神是否受冲及是否有飞伏生克，不可仅凭伏神存在便断成败。");
    if(target==="世爻")cautions.push("当前以世爻代观察主体。若所问事项有明确六亲用神，应优先核对专用用神。");
    cautions.push("卦象反映的是当前趋势，不代表事情已经定局；现实条件、当事人的选择和后续行动发生变化时，结果也可能随之改变。");
    const conclusion=[];
    if(!targetDetails.length&&!hidden.length)conclusion.push("当前尚无可直接定论的明确用神，先不输出吉凶结论。"+selectedUseGodReason);
    else if(hidden.length)conclusion.push("所取用神伏藏而未明现，需先核查伏神与飞神关系及日月能否扶起；仅凭当前伏神信息，不宜判定结果。");
    else if(multiTarget)conclusion.push("同类用神有多个候选，不能把各爻状态平均成一个结论。请重点比较各候选的动静、月令、日辰、空破及是否临世应；当前报告保留并列判断。");
    else {
      const x=targetDetails[0];
      conclusion.push("本次以"+target+"为用神，落在"+POS[x.position-1]+" "+x.gan+x.branch+"（"+x.element+"）。该爻当前表现为："+x.tendency+"。");
      if(x.positive.length)conclusion.push("扶助依据："+x.positive.join("、")+"。");
      if(x.negative.length)conclusion.push("压力/受损依据："+x.negative.join("、")+"。");
      if(x.moving)conclusion.push("用神发动，变化需结合变爻"+(x.move?x.move.changedBranch:"")+"及"+(x.move?x.move.elementEffect:"")+"判断，不能只看主卦旺衰。");
      else conclusion.push("用神未发动，暂以月日作用及其他动爻对用神的生克冲合为观察重点。");
    }
    if(movingEffects.length)conclusion.push("本卦有"+movingEffects.length+"个动爻，变化因素集中在："+movingEffects.map(x=>POS[x.position-1]).join("、")+"。应逐一核查其是否生扶/克制用神，不能只因有动爻就判断事情必有变化。");
    // 结果倾向：把盘面支持、受制、动爻直接作用和用神自身动变合并呈现；证据不足时明确保留。
    const resultAssessment = (() => {
      if (!targetDetails.length || hidden.length || multiTarget) {
        const why = hidden.length ? "用神伏藏，尚需核验飞伏与引拔" : multiTarget ? "多个同类用神并现，目标尚未择定" : "用神尚未落实";
        return { verdict:"暂不能明确断成败", direction:"信息不足", basis:[why], divergences:[] };
      }
      const x=targetDetails[0], basis=[], divergences=[];
      const direct=[];
      movingEffects.forEach(m=>{
        if(m.position===x.position)return;
        const source=main[m.position-1]; if(!source)return;
        const rel=elementRelation(x.branch,source.branch);
        if(rel==="得生")direct.push({position:m.position,label:"动爻生用神",branch:source.branch});
        else if(rel==="受克")direct.push({position:m.position,label:"动爻克用神",branch:source.branch});
        else if(rel==="泄气")direct.push({position:m.position,label:"用神生动爻、用神泄气",branch:source.branch});
        else if(rel==="克制对方")direct.push({position:m.position,label:"用神克动爻",branch:source.branch});
      });
      const help=direct.filter(v=>v.label==="动爻生用神"||v.label==="用神克动爻");
      const harm=direct.filter(v=>v.label==="动爻克用神"||v.label==="用神生动爻、用神泄气");
      if(x.positive.length)basis.push("支持面："+x.positive.join("、"));
      if(x.negative.length)basis.push("压力面："+x.negative.join("、"));
      if(help.length)basis.push("直接动爻助力："+help.map(v=>POS[v.position-1]+v.label).join("、"));
      if(harm.length)basis.push("直接动爻阻力："+harm.map(v=>POS[v.position-1]+v.label).join("、"));
      if(x.moving&&x.move)basis.push("用神自身动变："+x.move.elementEffect+"（"+x.branch+"变"+x.move.changedBranch+"）");
      const ownMovement=movingAnalysis.find(m=>m.position===x.position);
      if(ownMovement&&ownMovement.progress!=="无进退神")basis.push("用神自身"+ownMovement.progress+"："+ownMovement.progressMeaning);
      if(ownMovement&&ownMovement.condition.length)basis.push("用神动爻状态："+ownMovement.condition.join("、")+"，会影响动变力量能否充分发挥");
      if(!basis.length)basis.push("当前未识别出足以定向的强支持或强阻碍证据");
      if(x.positive.length&&x.negative.length)divergences.push("用神同时出现扶助与受制："+x.positive.join("、")+" 对照 "+x.negative.join("、")+"，吉凶信号相反，不能只取其中一边。");
      if(help.length&&harm.length)divergences.push("动爻之间既有生扶用神，也有克制/泄耗用神，力量方向相互冲突。");
      if(x.moving&&x.move&&["回头克","动化泄","动化克"].includes(x.move.elementEffect))divergences.push("用神虽发动，但变爻显示"+x.move.elementEffect+"，自身变化带来压力；不能因发动就当作有利。");
      if(x.moving&&x.move&&x.move.elementEffect==="回头生")divergences.push("用神发动后得变爻回头生，属于变化后的补助信号；仍须看变爻是否空破及月日是否支持。");
      if(ownMovement&&ownMovement.progress!=="无进退神"&&(x.isVoid||x.monthBreak||["回头克","动化泄","动化克"].includes(x.move?.elementEffect)))divergences.push("用神虽见"+ownMovement.progress+"，但同时存在空破或动变受损因素，不能只按进退方向作吉凶判断。");
      if(x.isVoid)divergences.push("用神旬空：即使有扶助，也可能表现为暂未落实、延迟或落空，须结合出空、填实及冲合。");
      if(x.monthBreak)divergences.push("用神月破：与其他扶助信号并存时形成强弱矛盾，需看日辰、发动及出月后的变化。");
      let verdict="目前呈现有利与不利并见，结果有条件、易反复";
      let direction="条件性倾向";
      if(x.positive.length>=2&&!x.negative.length&&!harm.length){verdict="目前偏向有利，事情较有推进/达成机会";direction="偏有利";}
      else if(x.negative.length>=2&&!x.positive.length&&!help.length){verdict="目前偏向受阻，事情推进困难或较难按预期达成";direction="偏不利";}
      else if(help.length>harm.length&&x.negative.length===0){verdict="动爻助力较明显，整体偏向推进，但仍待现实条件落实";direction="偏有利";}
      else if(harm.length>help.length&&x.positive.length===0){verdict="动爻阻力较明显，整体偏向受阻，需防延误或结果不如预期";direction="偏不利";}
      else if(!x.positive.length&&!x.negative.length&&!help.length&&!harm.length){verdict="当前证据不足以判断成或不成，暂不强行给出肯定答案";direction="未定";}
      if(x.isVoid||x.monthBreak) {
        if(direction==="偏有利")verdict+="，但用神空/破使结果存在暂缓或不落实的风险";
        if(direction==="偏不利")verdict+="，但仍需观察出空、出月及日月扶助，不能直接断死";
      }
      return {verdict,direction,basis,divergences};
    })();
    // 面向普通问卦者的明确答复：给出倾向等级，不伪装成统计学概率。
    const questionText=(question||"")+" "+(topic||"");
    const domain = classifyDomain(question,topic);
    const romanceQuestion=domain.kind==="romance";
    const questionKind=domain.kind;
    const domainRoles = {
      romance: domain.subtype==="single" ? ["妻财","官鬼","世爻","应爻","兄弟","子孙"] : ["妻财","官鬼","世爻","应爻","兄弟","子孙"],
      relationship:["兄弟","应爻","世爻","父母","官鬼"],
      exam:["父母","世爻","官鬼","子孙"],
      career:["官鬼","父母","世爻","应爻","兄弟","子孙"],
      purchase:["父母","妻财","世爻","应爻","兄弟"],
      money:["妻财","子孙","兄弟","世爻","应爻"],
      lost:domain.subtype==="pet"?["子孙","世爻","应爻","父母"]:["妻财","父母","世爻","应爻","兄弟"],
      travel:["父母","世爻","应爻","官鬼","子孙"],
      health:["世爻","官鬼","子孙","父母"],
      children:["子孙","世爻","应爻","父母"],
      general:["世爻","应爻"]
    };
    const roleMeaning = {
      妻财:"目标、感情对象/财物/资金线索，须依问事类别取象",
      官鬼:"职位、约束、压力或感情对象线索，须依问事类别取象",
      父母:"文书、消息、车辆房屋、手续或考试资料",
      子孙:"资源、成果、缓解因素，也可代表子女",
      兄弟:"同类竞争、分财、同辈或阻耗线索",
      世爻:"问卦者自身及主动条件",
      应爻:"对方、交易另一端或外部环境"
    };
    const domainAnalysis = (() => {
      const adviceQuestion=String(question||"")+" "+String(topic||"");
      const adviceIntent=/(为什么|为何|原因|怎么回事|怎么会)/.test(adviceQuestion)?"why":
        /(对方|他|她|朋友|同事|前任).{0,14}(会不会|是否|能不能|会否).{0,10}(主动|联系|回复|回应|行动|找我)|(主动|联系|回复|回应|行动).{0,12}(对方|他|她|朋友)/.test(adviceQuestion)?"other_action":
        /(什么时候|何时|几月|多久|多长时间|时间点|时间范围)/.test(adviceQuestion)?"timing":
        /(适合|合不合适|值得|该不该|是否应该|是否值得)/.test(adviceQuestion)?"suitability":
        /(能不能|能否|会不会|是否能|可不可以|能成吗|能成功吗|通过吗|买到吗|找回来吗)/.test(adviceQuestion)?"outcome":"general";
      const roles=domainRoles[domain.kind]||domainRoles.general;
      const factors=roles.map(role=>{
        const found=role==="世爻"?main.filter(y=>y.isShi):role==="应爻"?main.filter(y=>y.isYing):main.filter(y=>y.relative===role);
        return {role,meaning:roleMeaning[role],lines:found.map(y=>{
          const d=lineDetails.find(x=>x.position===y.position);
          return {position:y.position,branch:y.branch,relative:y.relative,moving:!!d?.moving,strength:d?.seasonalStrength||"未知",tendency:d?.tendency||"未知",isVoid:!!d?.isVoid,monthBreak:!!d?.monthBreak};
        })};
      });
      const present=factors.filter(x=>x.lines.length);
      const absent=factors.filter(x=>!x.lines.length);
      let focus="";
      if(domain.kind==="relationship") focus="友情与同辈关系先看兄弟爻代表的朋友/同辈关系，再看应爻所代表的对方当前状态、世爻所代表的自己在关系中的位置，以及父母爻所代表的消息沟通。问原因时要分清关系本身的变化、对方的态度和沟通信息，不凭单一爻象指认第三方传话或恶意。";
      else if(domain.kind==="romance"){
        focus=domain.subtype==="single"?"单身求桃花重点看对象用神是否有气、是否发动来生合世爻，以及世应是否有接应；兄弟爻过旺发动可能形成竞争或分心，子孙爻还需结合具体关系阶段判断。":
          domain.subtype==="reconcile"?"复合不能只看对象用神旺衰，还要重点看世应是否仍有联系、双方是否相生相合、冲克来自哪一方，以及动爻是否显示关系重新接通或进一步疏离。":
          domain.subtype==="marriage"?"婚姻定局除对象用神外，还要看世应关系能否稳定、父母爻所示手续与家庭条件，以及用神是否空破或受冲；桃花有机会不等于婚姻一定落实。":
          "现有关系重点看双方用神与世应互动、用神是否受冲克、兄弟爻是否形成竞争/耗财因素，以及动爻显示的是靠近还是疏离；单看对象用神旺衰不足以断关系结果。";
      } else if(domain.kind==="exam") focus="考试/升学以父母爻观察试卷、成绩与录取文书，以世爻看应试者状态；官鬼可看名次、资格与压力，子孙发动克官鬼时须结合考试类型判断其是减压还是不利于名次/录取。";
      else if(domain.kind==="career") focus=domain.subtype==="job"?"求职录用重点看官鬼是否代表职位机会、父母爻是否代表通知/合同，世爻能否承接，应爻反映招聘方；官鬼有气不等于一定录用，还要看世应与父母爻是否接通。":
        domain.subtype==="promotion"?"升职重点看官鬼职位是否得力、父母爻是否有任命/制度支持、世爻能否承受，以及兄弟爻是否形成竞争。":
        "在职发展重点看官鬼代表的岗位/职责状态、世爻自身承载力、父母爻制度合同与应爻外部环境；跳槽还需分清新机会与当前岗位，不可把单一官鬼爻等同于最终去留。";
      else if(domain.kind==="purchase") focus=domain.subtype==="vehicle"?"购车以父母爻观察车辆本身、手续与交付，妻财看预算资金，世爻看买方承受能力，应爻看卖方/车源；父母爻受损或空破时尤其要核实车况、手续与交付条件。":
        "购房以父母爻观察房屋与产权手续，妻财看资金与贷款压力，世爻看购房者承受力，应爻看卖方/房源；房屋与资金须分开判断，不能只凭父母爻旺就断成交。";
      else if(domain.kind==="money") focus=domain.subtype==="receivable"?"回款/欠款重点看妻财是否代表应收款、应爻是否对应欠款方，兄弟爻可能代表分耗或拖欠因素，父母爻可辅助看合同凭据；须分清有款可收与何时到账。":
        domain.subtype==="investment"?"投资重点看妻财与资金回报，同时审兄弟爻分耗、子孙爻生财来源及世爻承受能力；不把卦象当作投资建议或收益保证。":
        domain.subtype==="business"?"生意经营重点看妻财与利润、子孙生财来源、兄弟分耗竞争，以及世应双方的合作/交易关系；账面营收不等于实际利润。":
        "收入与财运重点看妻财是否有源、子孙是否能生财、兄弟是否分耗，以及世爻能否承接；财爻出现不等于钱一定到账。";
      else if(domain.kind==="lost") focus=domain.subtype==="pet"?"宠物寻回以子孙爻作为动物/宠物的主要观察候选，兼看世爻、应爻、父母爻与伏神；判断重点是宠物是否仍有活动线索、是否受惊躲藏、是否发生移动，以及熟悉环境和他人协助能否形成寻回路径。不能仅凭单一地支断定具体地址，也不能把象义当成宠物当前健康状况的事实。":
        domain.subtype==="document"?"证件文件类失物优先核对父母爻及伏神，兼看世应、空亡与动爻；若父母爻多现或伏藏，需结合物品最后出现地点缩小对应，不凭单一地支断方位。":
        "一般失物需先确认物品属性：财物可看妻财，证件文书看父母，日用品还需按具体物品取用；再看用神是否明现、入墓/空破、受冲合及世应远近。当前若物品类型未明确，寻回结论应保留。";
      else if(domain.kind==="travel") focus=domain.subtype==="move"?"搬迁重点看父母爻所示住所、手续与车辆，世爻看本人是否能动，应爻看新环境，官鬼看阻碍；需区分能否搬成与搬后是否适应。":
        "出行重点看父母爻所示交通与行程、世爻自身状态、应爻目的地/外部环境及官鬼阻碍；能否成行与途中是否顺利是两个问题，应分别判断。";
      else if(domain.kind==="health") focus="健康类只作传统象义参考：世爻观察本人状态，官鬼为病症压力线索，子孙可作缓解/医药象义参考，父母可关联检查与医疗文书；不得据此诊断、停药或替代医生意见。";
      else if(domain.kind==="children") focus="子女、生育事项以子孙爻为主要观察点，并兼看世爻、应爻及父母爻；涉及怀孕、生殖健康或儿童健康，必须以正规医疗检查为准。";
      else focus="问题类型或细节不足，先以世应观察主体与外部条件；如需更明确结论，应补充具体目标、关系阶段或交易环节。";
      const getFactor=role=>factors.find(x=>x.role===role);
      const getLines=role=>getFactor(role)?.lines||[];
      const weak=line=>line&&(line.isVoid||line.monthBreak||["囚","死","受制因素较多"].includes(line.strength)||line.tendency==="受制因素较多");
      const active=line=>line&&(line.moving||["旺","相"].includes(line.strength));
      const externalCauses=[],recommendations=[];
      if(domain.kind==="romance"){
        const objectRole=gender==="男"?"妻财":gender==="女"?"官鬼":null;
        const objectLines=objectRole?getLines(objectRole):[],brotherLines=getLines("兄弟"),yingLines=getLines("应爻"),selfLines=getLines("世爻");
        if(!objectRole) externalCauses.push("你尚未填写占问者性别，因此涉及相关人物身份的取象还不够明确；补充性别后再核对，会更稳妥。");
        if(objectLines.some(weak)) externalCauses.push("感情对象一侧目前不够稳定，可能表现为对方还没准备好开始关系、态度不够明确、生活安排不稳定，或双方联系时断时续；这只是卦象提示的可能方向，不代表已经有第三者或对方一定不喜欢你。");
        if(objectRole&&!objectLines.length) externalCauses.push("目前看不清一个明确、稳定的对象线索，现实中可能还没有出现合适的人，或认识渠道尚未形成；不能把这理解成没有姻缘。");
        if(brotherLines.some(active)) externalCauses.push("身边同龄人、社交圈或其他选择可能分散注意力，也可能出现竞争和比较；不能仅凭这一点断定有人介入。");
        if(yingLines.some(weak)) externalCauses.push("外部互动条件偏弱，可能是认识机会少、对方回应慢、距离或时间安排不合，导致关系不容易自然推进。");
        if(selfLines.some(weak)) externalCauses.push("你自己的状态或主动条件可能也在影响进展，例如社交机会有限、顾虑较多、容易观望，或对合适对象的筛选标准尚未理清。");
        recommendations.push("把认识新人的机会放到现实日程里：固定参加兴趣活动、朋友聚会或可靠的交友渠道，不要只等别人主动出现。");
        recommendations.push("遇到有好感的人，先用轻松、具体的邀约观察对方是否愿意投入时间；看持续行动，不只看一时热情或聊天频率。");
        recommendations.push("不要急着把短暂暧昧当成稳定关系，也不要因为一两次冷淡就立刻否定自己；给彼此一段观察时间，同时保留自己的生活节奏。");
      } else if(domain.kind==="relationship"){
        const peer=getLines("兄弟"),ying=getLines("应爻"),self=getLines("世爻"),messages=getLines("父母");
        if(peer.some(weak))externalCauses.push("代表友情关系的线索目前偏弱，可能是彼此熟悉感、共同话题或维系关系的意愿有所下降；这不能单独证明对方讨厌你或关系已经结束。");
        if(ying.some(weak))externalCauses.push("对方一侧的回应和互动条件不稳定，可能在回避沟通、暂时不想解释，或正被自己的事情牵住；需要看后续是否有主动回应来区分。");
        if(messages.some(weak))externalCauses.push("沟通信息可能存在遗漏、误会或没有说开的部分，但仅凭父母爻状态不能认定有人背后传话，更不能据此指认具体的人。");
        if(self.some(weak))externalCauses.push("你目前可能比较被动或不容易确认对方真实想法，反复追问容易让双方都感到压力；先把已经发生的事实和猜测分开。");
        recommendations.push(adviceIntent==="why"?"先回顾最近一次正常互动之后发生了什么：是否有具体分歧、约定落空、信息误会或联系频率变化。只核对真实发生的事，不要先把原因归到某个第三方身上。":"先把联系频率放缓，给对方留出回应空间；观察对方是否会主动开启话题、解释情况或提出见面，而不是只看一句礼貌回复。");
        recommendations.push(adviceIntent==="other_action"?"如果你已经发过消息，暂时不要连续补发。给出一个明确但不施压的沟通机会，之后以对方是否主动回应、是否持续投入来判断关系意愿。":"如果仍想修复关系，可以只发一次简短、平和的信息，表达愿意沟通并询问是否有哪里让对方不舒服；不要在没有证据时质问或指责。");
        recommendations.push("若对方持续不回应，就先尊重对方的距离，也保护自己的精力；关系是否能恢复，要看双方之后是否都愿意付出行动。");
      } else if(domain.kind==="purchase"&&domain.subtype==="vehicle"){
        const parentLines=getLines("父母"),moneyLines=getLines("妻财"),yingLines=getLines("应爻"),selfLines=getLines("世爻"),brotherLines=getLines("兄弟");
        if(parentLines.some(weak)) externalCauses.push("车辆或交付环节可能有尚未查清的问题，例如车况、维修记录、配置与描述不一致、过户材料或交车时间；不等于一定买到问题车，但不能只听销售口头保证。");
        if(moneyLines.some(weak)) externalCauses.push("资金安排可能是现实卡点，例如首付款、贷款审批、保险税费、月供压力或购车后的维护成本，预算可能不只差车价这一项。");
        if(yingLines.some(weak)) externalCauses.push("卖方、车源或交易条件可能不够稳定，例如价格谈不拢、车源变化、优惠条件附带限制、手续办理慢，或对方承诺还没有落实。");
        if(brotherLines.some(active)) externalCauses.push("还要留意同类车源竞争、额外支出或临时加价，避免因为怕错过而仓促交定金。");
        if(selfLines.some(weak)) externalCauses.push("你自己的承受空间可能需要重新核算，尤其要把月供、保险、停车、保养和应急资金一起算进去。");
        recommendations.push("先确定落地总预算，不只比较裸车价；把首付、月供、保险、税费、上牌、停车和日常养车成本全部列出来。");
        recommendations.push("看车时核对车辆识别信息、维修保养记录、事故与泡水情况，尽量找独立第三方检测；合同里写清车况、交付时间、费用和退订条件。");
        recommendations.push("贷款先确认真实年化成本和提前还款规则；在车源、车况、贷款及过户条件都核实前，不要急着付不可退定金。");
        recommendations.push("如果当前预算或手续还没准备好，先把资金和资料补齐再买，比为了赶时间勉强接受不合适的车更稳妥。");
      } else if(domain.kind==="career"){
        const official=getLines("官鬼"),paper=getLines("父母"),ying=getLines("应爻"),brother=getLines("兄弟"),self=getLines("世爻");
        if(official.some(weak))externalCauses.push("岗位、职位要求或工作稳定性可能还不够明确，例如招聘条件变化、岗位权限不清、职位审批尚未完成；需要核对真实岗位与用工安排。");
        if(paper.some(weak))externalCauses.push("通知、合同、资格审核或入职材料可能拖慢进度，口头答复未必等于正式录用或任命。");
        if(ying.some(weak))externalCauses.push("招聘方、上级或外部单位的回应可能较慢，预算、编制、审批或内部安排也可能影响最终决定。");
        if(brother.some(active))externalCauses.push("同岗位竞争、内部候选人或团队资源分配可能增加压力；这只是竞争因素提示，不代表一定有人针对你。");
        if(self.some(weak))externalCauses.push("自身准备或承接条件可能还需要加强，例如经验呈现、面试表达、技能匹配或对待遇底线的判断。");
        recommendations.push("把目标岗位拆成必备条件和加分条件，针对岗位调整简历与案例，不要只投递同一份材料。");
        recommendations.push("面试结束时确认下一步流程、反馈时间和联系人；重要承诺尽量要求书面确认。");
        recommendations.push("比较薪资、职责、试用期、工作地点和合同条款；没有正式书面 offer 或任命前，不要贸然辞职或承担不可逆成本。");
      } else if(domain.kind==="exam"){
        const paper=getLines("父母"),official=getLines("官鬼"),self=getLines("世爻"),child=getLines("子孙");
        if(paper.some(weak))externalCauses.push("考试资料、报名信息、审核材料或评分规则可能有不清楚的地方，需核对官方通知和考试范围。");
        if(official.some(active))externalCauses.push("竞争、排名、资格门槛或考试纪律带来的压力可能较明显，不能只按是否答完题判断结果。");
        if(self.some(weak))externalCauses.push("个人准备节奏、临场状态或薄弱知识点可能影响发挥，需要用模拟测试找出具体短板。");
        if(child.some(active))externalCauses.push("答题时可能更容易追求速度、放松警惕或跳过检查；具体要结合考试类型和实际练习反馈核对。");
        recommendations.push("按考试大纲列出知识点清单，优先补最薄弱且分值较高的部分，并定期做限时模拟。");
        recommendations.push("提前确认报名资格、证件、考场、时间和评分/录取规则；考试后以官方成绩和通知为准。");
        recommendations.push("把失分原因分成知识不会、审题错误、时间不足和粗心四类，针对性调整，而不是盲目增加学习时长。");
      } else if(domain.kind==="money"){
        const money=getLines("妻财"),source=getLines("子孙"),brother=getLines("兄弟"),ying=getLines("应爻"),self=getLines("世爻");
        if(money.some(weak))externalCauses.push("款项、收入或交易回报可能存在延迟、金额变化或到账条件未满足的情况；需要分清账面数字与实际到手金额。");
        if(source.some(weak))externalCauses.push("收入来源、客户需求或业务渠道可能不够稳定，进账未必能持续。");
        if(brother.some(active))externalCauses.push("成本、分成、竞争、手续费或其他支出可能增加，容易出现收入看起来不错但结余不多的情况。");
        if(ying.some(weak))externalCauses.push("付款方、客户、合作方或交易另一端可能暂时无法给出明确时间表，承诺需要核实。");
        if(self.some(weak))externalCauses.push("自身现金流或风险承受空间可能有限，需防止为了追求回款或收益而追加投入。");
        recommendations.push("把应收、应付、到账日期、手续费和实际净额写清楚；涉及欠款或合作，保留合同、聊天和转账凭证。");
        recommendations.push("先确认对方的付款能力与明确时间表，必要时分阶段收款；不要把口头承诺当作已到账。");
        recommendations.push("投资或借贷先设定最大可承受损失，不借高息资金、不因沉没成本继续追加；重要决定以合同和专业意见为准。");
      } else if(domain.kind==="lost"){
        const parent=getLines("父母"),money=getLines("妻财"),ying=getLines("应爻"),brother=getLines("兄弟");
        if(parent.some(weak))externalCauses.push("若丢失的是证件、文件或资料，可能涉及收纳位置、文件夹、交接记录或办理流程；先查最后一次使用和复印/扫描记录。");
        if(money.some(weak))externalCauses.push("若丢失的是现金、钱包或贵重物品，可能涉及携带路线、临时放置、付款场所或他人代为保管；不能仅凭卦象认定被盗。");
        if(ying.some(weak))externalCauses.push("物品可能不在你当前常用的位置，或最后经手的人、场所暂时无法确认；先回溯具体时间和路线。");
        if(brother.some(active))externalCauses.push("可能有他人接触、代收、误拿或物品被移动的情况，但必须通过询问和现场核查确认，不能据此指认任何人。");
        recommendations.push("从最后一次确定见到物品的时间开始，按路线逐点回查：口袋/包、车辆、桌面、柜台、交通工具和到访场所。");
        recommendations.push("联系最后到访的商家、物业、交通服务或同行者，询问失物招领和监控保留情况；证件遗失同时办理必要挂失。");
        recommendations.push("先核实事实再判断是否被他人拿走，不要仅凭卦象指责某个人或采取冲突行动。");
      } else if(domain.kind==="travel"){
        const parent=getLines("父母"),ying=getLines("应爻"),official=getLines("官鬼"),self=getLines("世爻");
        if(parent.some(weak))externalCauses.push("交通工具、票务、住宿、行程材料或搬迁手续可能有变动，需要确认订单状态和关键时间。");
        if(ying.some(weak))externalCauses.push("目的地、接待方或外部安排可能临时调整，建议提前确认联系人、地址和到达方式。");
        if(official.some(active))externalCauses.push("规则限制、天气、交通管制、审核或突发安排可能增加行程压力；应以官方实时信息为准。");
        if(self.some(weak))externalCauses.push("个人体力、时间余量或准备程度可能不足，行程安排过紧会放大意外影响。");
        recommendations.push("出发前复核票务、证件、住宿、交通衔接和目的地要求，重要资料保留离线副本。");
        recommendations.push("关键行程预留缓冲时间，关注承运方和当地官方通知；遇到天气或安全警示优先调整计划。");
        recommendations.push("搬迁事项另行核对新住所、合同、交接和费用，不要把能搬成与搬后适应混为一谈。");
      } else if(domain.kind==="health"){
        const self=getLines("世爻"),official=getLines("官鬼"),child=getLines("子孙");
        if(self.some(weak))externalCauses.push("卦象只提示当前可能存在压力或状态起伏，现实原因需要通过症状记录、体检和医生问诊核实，不能据此推断疾病种类或严重程度。");
        if(official.some(active))externalCauses.push("你可能正受到症状、治疗安排或对健康的担忧影响；是否存在疾病及其原因只能由合格医疗人员评估。");
        if(child.some(weak))externalCauses.push("恢复、休息或支持条件可能需要加强；具体护理和治疗方式应听从医生建议。");
        recommendations.push("记录症状开始时间、变化、诱因、用药和既往检查结果，带给医生判断。");
        recommendations.push("按医嘱完成检查和治疗，不要依据卦象自行停药、换药或推迟就医；出现急症警讯及时寻求急救。");
      } else if(domain.kind==="children"){
        const child=getLines("子孙"),self=getLines("世爻"),ying=getLines("应爻"),parent=getLines("父母");
        if(child.some(weak))externalCauses.push("子女或生育相关事项可能受到时间、身体状况或现实安排影响；卦象不能确认怀孕、胎儿或儿童健康情况。");
        if(self.some(weak))externalCauses.push("个人身心状态、压力或准备条件可能需要照顾，具体情况应通过正规检查确认。");
        if(ying.some(weak))externalCauses.push("伴侣、家庭支持或外部安排可能尚未协调一致，建议把分工与时间安排谈清楚。");
        if(parent.some(weak))externalCauses.push("医疗资料、检查安排或相关手续可能需要补齐，避免遗漏必要检查。");
        recommendations.push("涉及备孕、怀孕、生殖健康或儿童健康，先咨询正规医疗机构并按检查结果决定。");
        recommendations.push("与伴侣明确时间安排、照护分工和现实支持，不要把责任全部压在一方身上。");
      } else {
        const self=getLines("世爻"),ying=getLines("应爻"),official=getLines("官鬼"),parent=getLines("父母");
        if(self.some(weak))externalCauses.push("自身可调动的时间、精力、资源或准备程度可能不足，需要先确认自己能实际承担哪些部分。");
        if(ying.some(weak))externalCauses.push("对方、合作方或外部环境的反馈可能不够明确，关键条件还没有落实。");
        if(official.some(active))externalCauses.push("制度、责任、审批或时间压力可能增加推进难度，需确认是否存在明确限制。");
        if(parent.some(weak))externalCauses.push("资料、合同、消息或手续可能尚未齐备，容易因信息不全而延误。");
        recommendations.push("把目标拆成最关键的两三个现实环节，逐项确认负责人、材料、费用和完成时间。");
        recommendations.push("对外部承诺尽量取得可核实的书面信息，先处理最容易卡住结果的环节，再决定是否继续投入。");
      }
      // 建议证据排序：先按占事领域和问题意图确定“该看哪类证据”，
      // 再结合自动用神、世应关系与爻的实际状态排序；弱爻只作同类证据的次级排序条件。
      const adviceQuestion=String(question||"")+" "+String(topic||"");
      const adviceIntent=/(为什么|为何|原因|怎么回事|怎么会)/.test(adviceQuestion)?"why":
        /(对方|他|她|朋友|同事|前任).{0,14}(会不会|是否|能不能|会否).{0,10}(主动|联系|回复|回应|行动|找我)|(主动|联系|回复|回应|行动).{0,12}(对方|他|她|朋友)/.test(adviceQuestion)?"other_action":
        /(什么时候|何时|几月|多久|多长时间|时间点|时间范围)/.test(adviceQuestion)?"timing":
        /(适合|合不合适|值得|该不该|是否应该|是否值得)/.test(adviceQuestion)?"suitability":
        /(能不能|能否|会不会|是否能|可不可以|能成吗|能成功吗|通过吗|买到吗|找回来吗)/.test(adviceQuestion)?"outcome":"general";
      const adviceRoleOrder=(()=>{
        if(domain.kind==="relationship"){
          if(adviceIntent==="why")return ["应爻","兄弟","父母","世爻","官鬼"];
          if(adviceIntent==="other_action")return ["应爻","兄弟","父母","世爻"];
          return ["兄弟","应爻","世爻","父母","官鬼"];
        }
        if(domain.kind==="romance"){
          if(adviceIntent==="why"||adviceIntent==="other_action")return ["应爻",gender==="男"?"妻财":"官鬼","兄弟","世爻","父母"];
          if(adviceIntent==="timing")return [gender==="男"?"妻财":"官鬼","世爻","应爻","父母","子孙"];
          return [gender==="男"?"妻财":"官鬼","世爻","应爻","兄弟","父母"];
        }
        if(domain.kind==="exam")return adviceIntent==="suitability"?["世爻","父母","官鬼","子孙"]:["父母","世爻","官鬼","子孙"];
        if(domain.kind==="career")return adviceIntent==="other_action"?["应爻","官鬼","父母","世爻","兄弟"]:["官鬼","父母","世爻","应爻","兄弟"];
        if(domain.kind==="purchase")return adviceIntent==="suitability"?["妻财","世爻","父母","应爻","兄弟"]:["父母","妻财","世爻","应爻","兄弟"];
        if(domain.kind==="money")return ["妻财","子孙","兄弟","应爻","世爻"];
        if(domain.kind==="lost")return domain.subtype==="pet"?["子孙","应爻","世爻","父母"]:["父母","妻财","应爻","世爻","兄弟"];
        if(domain.kind==="travel")return ["父母","世爻","应爻","官鬼","子孙"];
        if(domain.kind==="health")return ["世爻","官鬼","子孙","父母"];
        if(domain.kind==="children")return ["子孙","世爻","应爻","父母"];
        return ["世爻","应爻",target,"父母","官鬼","妻财","子孙","兄弟"].filter(Boolean);
      })();
      const shiLine=main.find(y=>y.isShi),yingLine=main.find(y=>y.isYing);
      const shiYingRelation=shiLine&&yingLine?elementRelation(shiLine.branch,yingLine.branch):"未知";
      const adviceCandidates=factors.flatMap(f=>(f.lines||[]).map(line=>({...line,role:f.role,roleMeaning:f.meaning})))
        .filter(line=>weak(line)||line.moving||line.role==="世爻"||line.role==="应爻"||line.role===target);
      const evidenceLines=adviceCandidates.map(line=>{
        const roleIndex=adviceRoleOrder.indexOf(line.role);
        const useGodMatch=line.role===target?0:1;
        const intentMatch=(adviceIntent==="why"||adviceIntent==="other_action")&&line.role==="应爻"?0:1;
        const relationMatch=line.role==="应爻"&&["得生","受克","克制对方","泄气"].includes(shiYingRelation)?0:1;
        const conditionRank=line.moving?0:weak(line)?1:2;
        return {...line,_rank:[roleIndex<0?99:roleIndex,intentMatch,useGodMatch,relationMatch,conditionRank,line.position]};
      }).sort((a,b)=>{
        for(let i=0;i<a._rank.length;i++)if(a._rank[i]!==b._rank[i])return a._rank[i]-b._rank[i];
        return 0;
      }).slice(0,3).map(({_rank,...line})=>line);
      const adviceEvidence={intent:adviceIntent,rolePriority:adviceRoleOrder,shiYingRelation,lines:evidenceLines.map(x=>({position:x.position,role:x.role,relative:x.relative,branch:x.branch,moving:x.moving,isVoid:x.isVoid,monthBreak:x.monthBreak,strength:x.strength}))};
      if(evidenceLines.length){
        const evidenceText=evidenceLines.map(line=>{
          const state=[line.strength,line.moving?"发动":"静爻",line.isVoid?"旬空":"",line.monthBreak?"月破":""].filter(Boolean).join("、");
          return line.role+"（"+line.roleMeaning+"）第"+line.position+"爻 "+line.relative+line.branch+"，当前"+state;
        }).join("；");
        recommendations.unshift("结合这类占事真正需要核对的证据，建议优先看："+evidenceText+"。排序先看问题对应的用神和世应角色，再看动静、旺衰与空破；不要因为某一爻最弱，就把它机械地当成第一处理事项。");
      }
      if(!externalCauses.length) externalCauses.push("这次盘面没有显示出足够明确的外部阻碍来源，不能为了让报告显得具体而编造某个第三方原因；更适合结合现实反馈继续核对。");
      return {kind:domain.kind,subtype:domain.subtype,label:domain.label,focus,factors,externalCauses,recommendations,adviceEvidence,presentRoles:present.map(x=>x.role),missingRoles:absent.map(x=>x.role),note:"外部原因属于根据盘面线索提出的现实核查方向，不代表已经证实的事实。"};
    })();
    const likelihood = resultAssessment.direction==="偏有利" ? "偏大" :
      resultAssessment.direction==="偏不利" ? "偏小" :
      resultAssessment.direction==="未定" || resultAssessment.direction==="信息不足" ? "暂无法判断" : "中等、存在变数";
    const directAnswer = (() => {
      const d=resultAssessment.direction;
      if(!targetDetails.length || hidden.length || multiTarget || (romanceQuestion&&!gender))
        return romanceQuestion&&!gender ? "暂不能判断桃花有无：请先选择占问者性别，核准妻财/官鬼用神后再断。" : resultAssessment.verdict+"。目前关键用神尚未落实，不能为了给出肯定答复而跳过取用与核验。";
      const asksAction=/(对方|他|她|前任|这个人).{0,12}(主动|联系|回复|回应|找我|回消息|行动|回来)|(主动|联系|回复|回应|找我|回消息).{0,12}(对方|他|她|前任)/.test(String(question||""));
      const asksSuitability=/适合|合不合适|值得|该不该|是否应该|是否值得|适配|匹配度/.test(String(question||""));
      const asksWhy=/为什么|为何|原因|怎么回事|怎么会/.test(String(question||""));
      const asksTime=/什么时候|何时|几月|多久|多长时间|时间点|时间范围/.test(String(question||""));
      if(asksAction)return d==="偏有利"?"对方主动联系或采取实际行动的倾向偏强，比较值得留意主动消息、明确回应或见面安排。":d==="偏不利"?"对方短期主动性偏弱，更像观望、拖延或暂时保持距离，不宜把零星回应当成主动推进。":"对方并非完全没有行动可能，但目前信号不稳定；要看是否主动发起联系并持续落实安排。";
      if(asksSuitability)return d==="偏有利"?"整体适配度偏高，可以考虑推进；仍要确认预算、资源、时间和长期责任是否承受得起。":d==="偏不利"?"目前不太适合急着决定，主要问题在现实成本或关键条件尚未成熟。":"属于有条件适合，先把关键条件和潜在代价核实清楚，再决定是否投入。";
      if(asksWhy){const reasons=(domainAnalysis.externalCauses||[]).slice(0,2);return reasons.length?"主要卡点在于："+reasons.join("；")+"。这些是盘面提示的核查方向，需用现实情况确认。":"目前卦中没有足够证据锁定单一原因，不宜凭空归因；先核对用神受制、外部反馈和资料手续。";}
      if(asksTime){const x=targetDetails[0];return x&&x.moving?"时间上已有变化信号，用神发动说明事情不是完全静止；但具体应期还要结合变爻地支、值日值月及冲合条件细定，现阶段不硬报某一天。":"目前缺少足以锁定具体日期的应期触发点；更适合继续观察动爻、用神值日值月及现实通知／手续进展，不把趋势直接换算成月份。";}
      const labels={
        romance:{good:"有机会遇到桃花或推进感情，机会偏大",bad:"近期感情机会偏少，顺利遇到合适对象或推进关系的可能性偏小",mixed:"并非完全没有机会，但有机会与阻碍并存，属于有机会但不够稳定"},
        career:{good:"工作、求职或事业推进偏有希望，达成目标的机会偏大",bad:"工作或事业推进阻力较明显，按预期达成的机会偏小",mixed:"工作或事业有推进机会，但过程容易受阻或反复，结果尚不稳定"},
        exam:{good:"考试、成绩或录取方面偏有希望，但仍须看父母、世爻与官鬼之间是否配合",bad:"考试或录取方面阻力较明显，结果可能不及预期",mixed:"考试或录取有机会，但发挥、成绩或资格环节仍存在变数"},
        children:{good:"子女相关事项出现一定支持信号，但涉及生育或健康须以医学检查为准",bad:"子女相关事项当前阻力较多，涉及生育或健康须以医学检查为准",mixed:"子女相关事项支持与压力并见，不宜仅凭卦象作现实决定"},
        purchase:{good:"买到或落实目标物品的机会偏大",bad:"近期买成或顺利落实的机会偏小，条件可能尚未成熟",mixed:"有落实机会，但预算、手续、选择或外部条件仍可能带来反复"},
        money:{good:"求财或款项落实偏有希望，进账机会偏大",bad:"求财或回款不算顺，近期落实的机会偏小",mixed:"有进财或回款机会，但过程可能拖延、折损或伴随支出"},
        lost:{good:domain.subtype==="pet"?"宠物寻回方面仍有支持线索，建议沿熟悉活动范围、邻里目击与可核实消息并行寻找":"失物有找回线索，寻回机会偏大",bad:domain.subtype==="pet"?"宠物寻回线索偏弱，可能受惊躲藏或发生移动；应扩大搜索并联系周边救助资源":"寻回线索较弱，短期找回机会偏小",mixed:domain.subtype==="pet"?"宠物仍有待核实的线索，熟悉环境与外部目击信息都要查，暂不能断定具体位置":"并非全无线索，但寻找过程可能反复，暂不能断定一定找回"},
        travel:{good:"出行或变动整体偏有利，顺利成行的机会偏大",bad:"出行或变动阻力较多，按计划顺利完成的机会偏小",mixed:"有成行或变动机会，但安排、过程或外部条件仍有变数"},
        health:{good:"卦象显示缓解与改善方面的支持因素较多，但不能据此替代医学判断",bad:"卦象显示压力因素较多，宜重视现实症状并及时寻求专业医疗意见",mixed:"卦象中支持与压力并见，不能据此判断病情走向，应以医生评估和检查为准"},
        general:{good:"所问之事整体偏向有望推进或达成，机会偏大",bad:"所问之事目前阻力较多，按预期达成的机会偏小",mixed:"所问之事有推进机会，但支持与阻碍并存，结果存在变数"}
      };
      const p=labels[questionKind]||labels.general;
      const specialized = {
        romance: {
          reconcile:{good:"复合或重新建立联系有机会，主动沟通后关系回暖的可能性偏大",bad:"复合推进较困难，双方重新靠近或恢复稳定关系的机会偏小",mixed:"仍有重新联系或缓和的空间，但旧问题、态度差异或外部因素可能反复"},
          marriage:{good:"关系向稳定承诺或婚姻落实的条件偏有利",bad:"短期内落实婚姻或确定关系的条件不足，容易受到现实问题牵制",mixed:"关系并非没有走向稳定的机会，但现实条件、双方意愿或手续安排仍需磨合"},
          single:{good:"近期出现新桃花、认识合适对象的机会偏大",bad:"近期桃花机会偏少，较难快速遇到合适且能发展的对象",mixed:"有认识新人或出现好感的机会，但能否持续发展还不稳定"},
          relationship:{good:"现有关系继续推进、改善互动的倾向偏有利",bad:"现有关系容易受到矛盾或距离影响，短期改善的机会偏小",mixed:"关系有缓和或推进空间，但双方互动仍有反复，不能只看一方的态度"}
        },
        career:{
          job:{good:"求职与获得录用的趋势偏有利",bad:"求职或录用推进阻力较多，短期获得理想结果的机会偏小",mixed:"有面试、沟通或录用机会，但招聘方决定、岗位匹配或通知手续仍有变数"},
          promotion:{good:"升职或职责提升的趋势偏有利",bad:"升职竞争或组织条件方面阻力较大",mixed:"有争取职位提升的空间，但竞争、制度或上级决策仍可能影响结果"},
          change:{good:"跳槽或转换工作环境的趋势偏有利",bad:"近期换工作容易遇到岗位、待遇或时机方面的阻碍",mixed:"存在转换机会，但新旧岗位取舍和实际条件仍需比较"},
          career:{good:"当前工作发展与事业推进偏有利",bad:"当前工作推进承压，短期内较难完全按预期发展",mixed:"工作有推进空间，但职责、团队或外部环境可能带来反复"}
        },
        exam:{
          exam:{good:"本次考试通过或取得较理想成绩的趋势偏有利",bad:"本次考试发挥或成绩方面阻力较多，通过结果不宜乐观",mixed:"存在通过机会，但临场发挥、评分或竞争情况仍有变数"},
          admission:{good:"升学或录取结果偏有希望",bad:"升学或录取竞争压力较大，结果可能不及预期",mixed:"有录取机会，但排名、名额或审核环节仍可能影响最终结果"}
        },
        money:{
          income:{good:"工资或收入增加、落实的趋势偏有利",bad:"收入增长或款项落实的条件偏弱",mixed:"有收入或进账机会，但金额、时间或实际到手情况可能打折"},
          receivable:{good:"欠款或应收款追回的趋势偏有利",bad:"回款阻力较明显，对方履约或到账可能拖延",mixed:"仍有追回款项的机会，但对方态度、分期或到账时间可能反复"},
          investment:{good:"投资事项出现有利信号，但不构成投资收益保证",bad:"投资风险或资金受损信号较多，不宜仅凭卦象贸然投入",mixed:"收益与风险并见，需谨慎核实标的、仓位和承受能力"},
          business:{good:"经营收入与利润改善的趋势偏有利",bad:"经营回报承压，需防成本、竞争或回款问题",mixed:"有业务或收入机会，但成本、竞争与实际利润仍有不确定性"},
          wealth:{good:"求财与资金进账的趋势偏有利",bad:"求财不易，进账或资金留存方面阻力较多",mixed:"有进财机会，但同时可能伴随支出、分耗或延迟"}
        },
        lost:{
          document:{good:"证件或文件找回的线索偏强",bad:"证件或文件短期找回线索偏弱",mixed:"仍可能找到相关线索，但需要仔细回溯放置、交接与使用过程"},
          item:{good:"失物寻回的线索偏强",bad:"短期找回失物的线索偏弱",mixed:"并非完全没有寻回机会，但位置、保管人或遗失经过仍不清楚"},
          valuable:{good:"财物找回或追回的趋势偏有利",bad:"财物找回或追回的阻力较大",mixed:"有追回可能，但需留意转移、他人经手或时间拖延"}
        },
        purchase:{
          vehicle:{good:"购车及车辆交付落实的趋势偏有利",bad:"购车条件尚不成熟，车源、预算或手续方面阻力较多",mixed:"有买成的机会，但车况、价格、贷款或过户手续仍需仔细核实"},
          property:{good:"购房或置业推进的趋势偏有利",bad:"购房条件或交易流程阻力较多，短期成交不易",mixed:"存在购房机会，但资金、产权、贷款或卖方条件仍有变数"}
        },
        travel:{
          journey:{good:"出行或出差按计划成行、完成的趋势偏有利",bad:"出行容易受行程、交通或外部条件阻碍",mixed:"大体有成行机会，但途中安排、时间或外部环境仍可能变化"},
          move:{good:"搬迁或迁居落实的趋势偏有利",bad:"搬迁条件尚不成熟，手续、房屋或时间安排容易受阻",mixed:"有搬迁机会，但住所、手续和实际安排仍需协调"}
        }
      };
      const phrase=specialized[questionKind]?.[domain.subtype];
      if(phrase){
        if(d==="偏有利")return phrase.good+"。";
        if(d==="偏不利")return phrase.bad+"。";
        if(d==="未定"||d==="信息不足")return "目前证据不足，暂不能判断"+domain.label+"能否落实；需先核准用神及关键动爻。";
        return phrase.mixed+"。";
      }
      if(d==="偏有利") return p.good+"。";
      if(d==="偏不利") return p.bad+"。";
      if(d==="未定"||d==="信息不足") return "目前卦象证据不足，不能负责任地断成或不成；需要先核准用神、旺衰及关键动爻。";
      return p.mixed+"。";
    })();
    const ordinaryReading = [directAnswer,
      resultAssessment.basis.length ? "这样判断的原因是："+resultAssessment.basis.join("；")+"。" : "",
      resultAssessment.divergences.length ? "卦里需要留意的矛盾是："+resultAssessment.divergences.join("；")+"。" : "",
      "所以我会把目前的把握看作："+likelihood+"。这说的是眼下卦里呈现出来的趋势，不是说现实结果已经板上钉钉。"
    ].filter(Boolean);
    const narrativeMovers=[];
    targetDetails.forEach(t=>movingEffects.forEach(m=>{
      if(m.position===t.position)return;
      const source=main[m.position-1];if(!source)return;
      const rel=elementRelation(t.branch,source.branch);
      let label="";
      if(rel==="得生")label="动爻生扶用神";
      else if(rel==="受克")label="动爻克制用神";
      else if(rel==="泄气")label="用神生动爻、用神泄气";
      else if(rel==="克制对方")label="用神克动爻";
      else if(rel==="同五行")label="动爻与用神比和";
      if(label)narrativeMovers.push({position:m.position,branch:source.branch,label});
    }));
    // 将结构化证据组织成连贯的“卦师式”解读。它仍是本地规则生成，不调用外部大模型。
    const consultationNarrative = (() => {
      const paragraphs = [];
      const asked = (question||"").trim() ? "你问的是「"+(question||"").trim()+"」。" : "这次没有填写具体占问。";
      paragraphs.push(asked + directAnswer + "我再把卦里几处最关键的地方说清楚，你就能知道我为什么这么看，也能分清哪些是已经有的迹象、哪些还只是可能。");
      if (targetDetails.length === 1) {
        const x = targetDetails[0];
        paragraphs.push("本次取"+target+"为核心用神，落在"+POS[x.position-1]+" "+x.gan+x.branch+"（"+x.element+"）。这样取，是因为"+selectedUseGodReason+"从盘面看，该爻月令处于"+x.seasonalStrength+"，"+(x.notes.length ? "同时可见"+x.notes.join("、")+"等状态。" : "暂未识别出明显的空破冲合状态。")+(x.positive.length ? "扶助方面有"+x.positive.join("、")+"。" : "目前没有识别出明确的月日扶助因素。")+(x.negative.length ? "需要留意"+x.negative.join("、")+"带来的压力。" : "目前没有识别出明确的月令受克或月破因素。"));
      } else if (hidden.length) {
        paragraphs.push("本次所取"+target+"没有在主卦六爻中明现，而是藏在伏神之下。事情的关键条件目前不够明朗，仍要看压在上面的爻是否形成阻碍，以及后续有没有力量把这条线索带出来。");
      } else if (multiTarget) {
        paragraphs.push("主卦中出现多个"+target+"候选，分别落在"+targetDetails.map(x=>POS[x.position-1]+" "+x.gan+x.branch+"（"+x.tendency+"）").join("；")+"。这些爻都可能与所问之事有关，但代表的侧重点不同，不能把它们当成同一个信号。结合你问的具体对象和事情，现阶段仍需保留一定条件。");
      } else {
        paragraphs.push("目前未能在主卦或伏神中落实可靠的专用用神，所以不宜仅凭世爻或卦名强行断成败。");
      }
      if (narrativeMovers.length) {
        paragraphs.push("变化方面，关键在于动爻究竟是在帮事情推进，还是给核心环节增加压力。本卦中，"+narrativeMovers.map(x=>POS[x.position-1]+" "+x.branch+" "+x.label).join("；")+"。这些作用需要与动爻自身旺衰、变爻回头生克及空破合冲合看，不能把动爻数量直接等同于吉凶强弱。");
      } else if (movingEffects.length) {
        paragraphs.push("卦中虽然有动爻，但它们没有直接生扶或克制代表这件事的核心爻。它们仍可能通过地支合冲或变爻带来间接影响，所以不能完全忽略。");
      } else {
        paragraphs.push("本卦六爻皆静，表示盘面没有动爻直接展示变化路径。此时判断重点放在用神自身旺衰、世应关系以及月日对关键爻的作用；静卦不等于现实中一定没有变化。");
      }
      if (resultAssessment.divergences.length) {
        paragraphs.push("这里不是一边倒的情况："+resultAssessment.divergences.join("；")+"。所以我不会简单地说一定好或一定坏。对你来说，眼下更重要的是看有利的一面能不能落实，以及这些阻力会不会继续影响事情。");
      } else {
        paragraphs.push("目前盘面没有出现特别突出的正反冲突，整体信号相对集中；不过，现实中仍可能有尚未显现的因素影响结果。");
      }
      return paragraphs;
    })();
    const timing=[];
    if(targetDetails.length||hidden.length){
      const refs=[...targetDetails.map(x=>x.branch),...hidden.map(x=>x.branch)];
      const voids=calendar.xunKong.branches||[];
      refs.forEach(b=>{if(voids.includes(b))timing.push("用神地支"+b+"落旬空：留意出空、填实（逢该支值日/值月等）作为时间观察点；空亡是否解除仍须看旺衰、动静及冲合。");});
      targetDetails.forEach(x=>{
        const sp=specialEffects.find(z=>z.position===x.position);
        if(sp?.monthBreak)timing.push("用神爻"+x.branch+"月破：可观察出月或得日月扶助时的变化，不直接给定具体日期。");
        if(sp?.dayClash&&!x.moving)timing.push("用神静爻受日冲：先辨旺衰，旺而受冲可作暗动候选，衰弱逢冲也可能受损，不能一概而论。");
        if(x.moving&&x.move)timing.push("用神发动，变支"+x.move.changedBranch+"可作为后续值日/值月线索；仍需核查变爻是否有力及是否受冲合。");
      });
    }
    if(!timing.length)timing.push("目前卦中没有出现足够明确的时间触发信号，不宜强行给出具体日期。可以先观察事情何时真正启动、相关人员何时回应，再结合后续变化判断时间。");
    return {
      useGod:target||"待明确",useGodReason:selectedUseGodReason,useGodSource:useGodChoice==="auto"?"自动建议":"手动指定",
      targets:targetDetails,hidden,candidateSummary, candidateAssessment, selectedCandidate,multiTarget,lineDetails,shiYingText,movingText,movingAnalysis,branchNetwork,
      branchEvidence:branchNetwork.map(x=>x.text),supportGods,hiddenRelations,sixSpiritCues,evidence,timing,cautions,
      conclusion:[directAnswer],summary:directAnswer,resultAssessment,directAnswer,answer:directAnswer,likelihood,ordinaryReading,consultationNarrative,domainAnalysis,readable:(()=>{const view=buildPlainReading(input,targetDetails,hidden,multiTarget,movingEffects,target);view.headline=directAnswer;view.plainConclusion=[directAnswer];view.detail=String(view.detail||"");return view;})()
    };
  }
  return {analyze,inferRelative,classifyDomain};
})();
if(typeof module!=="undefined")module.exports=LIUYAO_REPORT;
if(typeof window!=="undefined")window.LIUYAO_REPORT=LIUYAO_REPORT;
