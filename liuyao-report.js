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
    if(/感情|恋爱|婚姻|对象|男友|女友|丈夫|妻子|伴侣|复合|桃花|相亲/.test(q)){
      if(gender==="男")return {relative:"妻财",reason:"感情/桃花占，按传统六爻常用取法以妻财爻观察异性缘与感情对象，并兼看世应、子孙及动变；仍需结合具体关系阶段。",secondary:["世爻","应爻","子孙"]};
      if(gender==="女")return {relative:"官鬼",reason:"感情/桃花占，按传统六爻常用取法以官鬼爻观察异性缘与感情对象，并兼看世应、子孙及动变；仍需结合具体关系阶段。",secondary:["世爻","应爻","子孙"]};
      return {relative:null,reason:"感情/桃花占需先明确问卦者性别，传统取用通常男问感情看妻财、女问感情看官鬼，同时兼看世应与动变。",secondary:["世爻","应爻"]};
    }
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
    if(month==="旺"||month==="相")positive.push("月令旺相");
    if(s?.monthElementEffect==="得生"||s?.monthElementEffect==="同五行")positive.push("月令五行扶助");
    if(s?.dayElementEffect==="得生"||s?.dayElementEffect==="同五行")positive.push("日辰五行扶助");
    if(s?.monthElementEffect==="受克")negative.push("月令五行克制");
    if(s?.dayElementEffect==="受克")negative.push("日辰五行克制");
    if(sp?.monthBreak)negative.push("月破");
    if(s?.isVoid)negative.push("旬空");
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
    if (!q) plainConclusion.push("你没有填写具体问题，因此系统只能解释卦的结构，不能准确对应现实事件。");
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
    else if (movingEffects.length) plainConclusion.push("卦里虽有动爻，但当前规则没有识别到它们对用神的直接五行生克；它们仍可能通过合冲、变爻或其他结构起作用，不能简单当作无关。");
    plainConclusion.push("这份卦更适合当作趋势与问题结构的参考：先找出真正的关键因素，再看支持和阻碍分别来自哪里，最后结合现实行动验证，不要把卦象当成不可改变的定局。");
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
    const main=data.mainYao||[];
    const movingPositions=data.movingLines||[];
    let targets=[],hidden=[];
    if(target==="世爻")targets=main.filter(y=>y.isShi);
    else if(target==="应爻")targets=main.filter(y=>y.isYing);
    else if(target)targets=main.filter(y=>y.relative===target);
    if(target&& !["世爻","应爻"].includes(target)&&targets.length===0)hidden=(data.fuShen||[]).filter(f=>f.relative===target);
    const lineDetails=main.map(y=>describeLine(y,strengths.find(s=>s.position===y.position),movingEffects.find(m=>m.position===y.position),specialEffects.find(s=>s.position===y.position),calendar));
    const targetDetails=targets.map(y=>lineDetails.find(x=>x.position===y.position));
    const candidateSummary=targetDetails.map(x=>({position:x.position,branch:x.branch,relative:x.relative,tendency:x.tendency,positive:x.positive,negative:x.negative,moving:x.moving,isShi:x.isShi,isYing:x.isYing}));
    const multiTarget=targets.length>1;
    const supportGods=[];
    const bases=targetDetails.length?targetDetails.map(x=>({position:x.position,element:x.element,label:POS[x.position-1]+"明现用神"})):hidden.map(f=>({position:f.position,element:f.element,label:POS[f.position-1]+"伏神用神"}));
    const uniqueBases=[...new Map(bases.map(x=>[x.position+"-"+x.element,x])).values()];
    uniqueBases.forEach(base=>{
      const original=Object.keys(GENERATES).find(e=>GENERATES[e]===base.element);
      const taboo=Object.keys(CONTROLS).find(e=>CONTROLS[e]===base.element);
      const enemy=Object.keys(GENERATES).find(e=>GENERATES[e]===taboo);
      const roles=[{name:"原神",element:original,desc:"五行生用神"},{name:"忌神",element:taboo,desc:"五行克用神"},{name:"仇神",element:enemy,desc:"五行生忌神"}];
      supportGods.push({useLabel:base.label,useElement:base.element,items:roles.map(role=>({...role,lines:main.filter(y=>y.position!==base.position&&y.element===role.element).map(y=>{const s=strengths.find(z=>z.position===y.position);const sp=specialEffects.find(z=>z.position===y.position);return {position:y.position,relative:y.relative,branch:y.branch,strength:s?.seasonalStrength||"未知",moving:movingPositions.includes(y.position),isVoid:!!s?.isVoid,monthBreak:!!sp?.monthBreak,dayClash:!!sp?.dayClash};})}))});
    });
    const hiddenRelations=(data.fuShen||[]).map(f=>{
      const flying=main.find(y=>y.position===f.position);
      if(!flying)return {relative:f.relative,position:f.position,branch:f.branch,element:f.element,flyingLine:f.flyingLine,flyingRelative:f.flyingRelative,effect:"飞神数据缺失",meaning:"无法判断"};
      const relation=elementRelation(f.branch,flying.branch);
      const meaning=relation==="得生"?"飞神五行生伏神，伏神得飞神生扶":relation==="受克"?"飞神五行克伏神，伏神受飞神压制":relation==="泄气"?"伏神五行生飞神，伏神之气外泄":relation==="克制对方"?"伏神五行克飞神，伏神对飞神有制约":"伏神与飞神五行比和";
      const s=strengths.find(z=>z.position===f.position);
      return {relative:f.relative,position:f.position,branch:f.branch,element:f.element,flyingLine:flying.branch,flyingRelative:f.flyingRelative,flyingElement:flying.element,effect:relation,meaning,void:!!(s&&s.isVoid)};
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
    const branchNetwork=analyzeBranchNetwork(main,movingPositions);
    const evidence=[];
    if(question)evidence.push("占问："+question+"。自动取用只依据关键词作初筛，不能代替对具体问法的人工取用。");
    evidence.push("月建："+calendar.monthJian.name+"（"+calendar.monthJian.branch+"）；日辰："+calendar.dayChen.ganzhi+"；旬空："+calendar.xunKong.text+"。");
    if(targetDetails.length)targetDetails.forEach(x=>evidence.push(POS[x.position-1]+"用神："+x.relative+" "+x.gan+x.branch+"（"+x.element+"），"+x.tendency+"；依据："+x.notes.join("、")+"。"));
    if(hidden.length)hidden.forEach(f=>evidence.push("所取"+f.relative+"未在主卦明现，伏于"+POS[f.position-1]+"："+f.gan+f.branch+"；飞神"+f.flyingLine+"（"+f.flyingRelative+"）。伏神须结合飞神、月日、动爻判断，不能只因伏藏判弱。"));
    if(!targetDetails.length&&!hidden.length)evidence.push(inferred.reason);
    const cautions=[];
    if(!question)cautions.push("未填写具体占问，报告不能围绕明确事项作判断。");
    if(!target)cautions.push("当前用神存在歧义。感情占尤其需要性别、对象身份及关系阶段；请手动选择妻财或官鬼，并结合世应。");
    if(multiTarget)cautions.push("主卦中同类六亲出现多爻。本报告逐爻列出，不把多个候选简单相加成一个总分；应结合动静、旺衰、世应、位置及问事背景择取。");
    if(hidden.length)cautions.push("用神伏藏：需判断伏神是否得日月生扶、飞神是否空破、伏神是否受冲及是否有飞伏生克，不可仅凭伏神存在便断成败。");
    if(target==="世爻")cautions.push("当前以世爻代观察主体。若所问事项有明确六亲用神，应优先核对专用用神。");
    cautions.push("本报告只按当前排盘字段做规则归纳；未纳入完整卦身、卦变取象、六神逐项象义、卦爻辞、纳音及流派差异。不能替代熟悉传统断卦规则的人工复核。");
    const conclusion=[];
    if(!targetDetails.length&&!hidden.length)conclusion.push("当前尚无可直接定论的明确用神，先不输出吉凶结论。"+inferred.reason);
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
      if(!basis.length)basis.push("当前未识别出足以定向的强支持或强阻碍证据");
      if(x.positive.length&&x.negative.length)divergences.push("用神同时出现扶助与受制："+x.positive.join("、")+" 对照 "+x.negative.join("、")+"，吉凶信号相反，不能只取其中一边。");
      if(help.length&&harm.length)divergences.push("动爻之间既有生扶用神，也有克制/泄耗用神，力量方向相互冲突。");
      if(x.moving&&x.move&&["回头克","动化泄","动化克"].includes(x.move.elementEffect))divergences.push("用神虽发动，但变爻显示"+x.move.elementEffect+"，自身变化带来压力；不能因发动就当作有利。");
      if(x.moving&&x.move&&x.move.elementEffect==="回头生")divergences.push("用神发动后得变爻回头生，属于变化后的补助信号；仍须看变爻是否空破及月日是否支持。");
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
    const romanceQuestion=/感情|恋爱|婚姻|对象|男友|女友|伴侣|复合|桃花|相亲/.test(questionText);
    const questionKind = (() => {
      if(/失物|丢失|遗失|找东西|找回/.test(questionText)) return "lost";
      if(/考试|考研|升学|成绩|录取|面试|求职|入职|工作|事业|升职|跳槽/.test(questionText)) return "career";
      if(/买车|购车|车辆|汽车|买房|购房|房子|房屋/.test(questionText)) return "purchase";
      if(/收入|赚钱|财运|工资|回款|欠款|投资|生意|利润/.test(questionText)) return "money";
      if(romanceQuestion) return "romance";
      if(/出行|旅行|出差|搬家|迁居/.test(questionText)) return "travel";
      if(/健康|疾病|病情|身体|治疗|手术/.test(questionText)) return "health";
      return "general";
    })();
    const likelihood = resultAssessment.direction==="偏有利" ? "偏大" :
      resultAssessment.direction==="偏不利" ? "偏小" :
      resultAssessment.direction==="未定" || resultAssessment.direction==="信息不足" ? "暂无法判断" : "中等、存在变数";
    const directAnswer = (() => {
      const d=resultAssessment.direction;
      if(!targetDetails.length || hidden.length || multiTarget || (romanceQuestion&&!gender))
        return romanceQuestion&&!gender ? "暂不能判断桃花有无：请先选择占问者性别，核准妻财/官鬼用神后再断。" : resultAssessment.verdict+"。目前关键用神尚未落实，不能为了给出肯定答复而跳过取用与核验。";
      const labels={
        romance:{good:"有机会遇到桃花或推进感情，机会偏大",bad:"近期感情机会偏少，顺利遇到合适对象或推进关系的可能性偏小",mixed:"并非完全没有机会，但有机会与阻碍并存，属于有机会但不够稳定"},
        career:{good:"工作、求职或事业推进偏有希望，达成目标的机会偏大",bad:"工作或事业推进阻力较明显，按预期达成的机会偏小",mixed:"工作或事业有推进机会，但过程容易受阻或反复，结果尚不稳定"},
        purchase:{good:"买到或落实目标物品的机会偏大",bad:"近期买成或顺利落实的机会偏小，条件可能尚未成熟",mixed:"有落实机会，但预算、手续、选择或外部条件仍可能带来反复"},
        money:{good:"求财或款项落实偏有希望，进账机会偏大",bad:"求财或回款不算顺，近期落实的机会偏小",mixed:"有进财或回款机会，但过程可能拖延、折损或伴随支出"},
        lost:{good:"失物有找回线索，寻回机会偏大",bad:"寻回线索较弱，短期找回机会偏小",mixed:"并非全无线索，但寻找过程可能反复，暂不能断定一定找回"},
        travel:{good:"出行或变动整体偏有利，顺利成行的机会偏大",bad:"出行或变动阻力较多，按计划顺利完成的机会偏小",mixed:"有成行或变动机会，但安排、过程或外部条件仍有变数"},
        health:{good:"卦象显示缓解与改善方面的支持因素较多，但不能据此替代医学判断",bad:"卦象显示压力因素较多，宜重视现实症状并及时寻求专业医疗意见",mixed:"卦象中支持与压力并见，不能据此判断病情走向，应以医生评估和检查为准"},
        general:{good:"所问之事整体偏向有望推进或达成，机会偏大",bad:"所问之事目前阻力较多，按预期达成的机会偏小",mixed:"所问之事有推进机会，但支持与阻碍并存，结果存在变数"}
      };
      const p=labels[questionKind]||labels.general;
      if(d==="偏有利") return p.good+"。";
      if(d==="偏不利") return p.bad+"。";
      if(d==="未定"||d==="信息不足") return "目前卦象证据不足，不能负责任地断成或不成；需要先核准用神、旺衰及关键动爻。";
      return p.mixed+"。";
    })();
    const ordinaryReading = [directAnswer,
      resultAssessment.basis.length ? "这样判断的原因是："+resultAssessment.basis.join("；")+"。" : "",
      resultAssessment.divergences.length ? "卦里需要留意的矛盾是："+resultAssessment.divergences.join("；")+"。" : "",
      "综合来看，可能性等级为："+likelihood+"。这不是统计学概率百分比，而是按本卦用神、旺衰、空破和动变证据给出的方向判断。"
    ].filter(Boolean);
    // 将结构化证据组织成连贯的“卦师式”解读。它仍是本地规则生成，不调用外部大模型。
    const consultationNarrative = (() => {
      const paragraphs = [];
      const asked = q ? "你问的是「"+q+"」。" : "这次没有填写具体占问。";
      paragraphs.push(asked + directAnswer + "下面按本卦能确认的证据说明理由，不把单一旺衰或某个动爻孤立地当成最终答案。");
      if (targetDetails.length === 1) {
        const x = targetDetails[0];
        paragraphs.push("本次取"+target+"为核心用神，落在"+POS[x.position-1]+" "+x.gan+x.branch+"（"+x.element+"）。这样取，是因为"+inferred.reason+"从盘面看，该爻月令处于"+x.seasonalStrength+"，"+(x.notes.length ? "同时可见"+x.notes.join("、")+"等状态。" : "暂未识别出明显的空破冲合状态。")+(x.positive.length ? "扶助方面有"+x.positive.join("、")+"。" : "目前没有识别出明确的月日扶助因素。")+(x.negative.length ? "需要留意"+x.negative.join("、")+"带来的压力。" : "目前没有识别出明确的月令受克或月破因素。"));
      } else if (hidden.length) {
        paragraphs.push("本次所取"+target+"没有在主卦六爻中明现，系统在伏神中找到对应线索。伏藏的含义是事情关键因素不在明面，并不等于事情必然无望；必须继续核对飞神是否压制、伏神是否得月日扶助，以及有无动爻引拔。");
      } else if (multiTarget) {
        paragraphs.push("主卦中出现多个"+target+"候选，分别落在"+targetDetails.map(x=>POS[x.position-1]+" "+x.gan+x.branch+"（"+x.tendency+"）").join("；")+"。这些候选不能简单相加或平均。需要结合你问的具体对象/目标，判断哪一爻真正对应所问之事，因此本次结论保留条件。");
      } else {
        paragraphs.push("目前未能在主卦或伏神中落实可靠的专用用神，所以不宜仅凭世爻或卦名强行断成败。");
      }
      if (movers.length) {
        paragraphs.push("变化方面，真正值得优先看的不是“有几个动爻”，而是动爻与用神之间的作用方向。本卦识别到："+movers.map(x=>POS[x.movingPosition-1]+" "+x.branch+" "+x.label).join("；")+"。这些作用需要与动爻自身旺衰、变爻回头生克及空破合冲合看，不能把动爻数量直接等同于吉凶强弱。");
      } else if (movingEffects.length) {
        paragraphs.push("本卦虽有动爻，但当前规则没有识别到动爻对用神的直接五行生克。这不代表动爻一定无关，还要看它们是否通过地支合冲、间接生克或变爻结构影响事情。");
      } else {
        paragraphs.push("本卦六爻皆静，表示盘面没有动爻直接展示变化路径。此时判断重点放在用神自身旺衰、世应关系以及月日对关键爻的作用；静卦不等于现实中一定没有变化。");
      }
      if (resultAssessment.divergences.length) {
        paragraphs.push("这卦并非单一信号，主要分歧在于："+resultAssessment.divergences.join("；")+"。因此即使有某些支持条件，也不能忽略另一面的阻力；本报告以用神状态和直接作用证据综合取向，而不是只挑有利信息。");
      } else {
        paragraphs.push("目前没有识别到特别突出的正反证据冲突，但这只代表现有字段未显示明显矛盾，不代表所有传统断卦因素都已覆盖。");
      }
      paragraphs.push("落到现实层面，建议把卦象当作观察趋势的辅助：先确认目标、条件和关键环节，再根据实际反馈调整行动。"+(questionKind==="health" ? "健康问题尤其不能依据卦象判断诊断、用药或是否需要治疗，请以医生检查和专业意见为准。" : "如果现实条件发生变化，事情结果也可能随之改变；卦象不是不可更改的定局。"));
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
    if(!timing.length)timing.push("目前未发现足以支持具体应期的用神空破或动变触发点，不强行推算日期。可在后续结合动爻地支、用神值日值月、冲合及出空条件细断。");
    return {
      useGod:target||"待明确",useGodReason:inferred.reason,useGodSource:useGodChoice==="auto"?"自动建议":"手动指定",
      targets:targetDetails,hidden,candidateSummary,multiTarget,lineDetails,shiYingText,movingText,branchNetwork,
      branchEvidence:branchNetwork.map(x=>x.text),supportGods,hiddenRelations,evidence,timing,cautions,
      conclusion,summary:conclusion.join(" "),resultAssessment,directAnswer,likelihood,ordinaryReading,consultationNarrative,readable:buildPlainReading(input,targetDetails,hidden,multiTarget,movingEffects,target)
    };
  }
  return {analyze,inferRelative};
})();
if(typeof module!=="undefined")module.exports=LIUYAO_REPORT;
if(typeof window!=="undefined")window.LIUYAO_REPORT=LIUYAO_REPORT;
