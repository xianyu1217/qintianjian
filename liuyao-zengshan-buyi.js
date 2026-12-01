/**
 * 钦天鉴《增删卜易》首批独立规则包 v0.1.0
 * 状态：provisional。输出规则证据与待核查条件，不单独裁定吉凶。
 * 依据章节：用神/元神忌神、旬空、月破与伏神、应期总注。
 */
(function(root){
  "use strict";
  const VERSION="0.1.0";
  const STATUS="provisional";
  const GENERATES={木:"火",火:"土",土:"金",金:"水",水:"木"};
  const CONTROLS={木:"土",土:"水",水:"火",火:"金",金:"木"};
  const CLASH={子:"午",午:"子",丑:"未",未:"丑",寅:"申",申:"寅",卯:"酉",酉:"卯",辰:"戌",戌:"辰",巳:"亥",亥:"巳"};
  const STRENGTH=new Set(["旺","相"]);
  const WEAK=new Set(["休","囚","死"]);
  function relation(a,b){
    if(!a||!b)return "unknown";
    if(a===b)return "same";
    if(GENERATES[a]===b)return "generates";
    if(GENERATES[b]===a)return "generated-by";
    if(CONTROLS[a]===b)return "controls";
    if(CONTROLS[b]===a)return "controlled-by";
    return "unknown";
  }
  function classifySupport(line, role){
    const factors=[];
    const strength=line.seasonalStrength||"未知";
    if(STRENGTH.has(strength))factors.push({type:"support",code:"month-strong",text:"月令旺相，具备季节力量"});
    if(WEAK.has(strength))factors.push({type:"risk",code:"month-weak",text:"月令休囚，季节力量偏弱"});
    if(line.monthElementEffect==="得生"||line.monthElementEffect==="同五行")factors.push({type:"support",code:"month-element-help",text:"月令五行对该爻有扶助"});
    if(line.monthElementEffect==="受克")factors.push({type:"risk",code:"month-element-control",text:"月令五行对该爻有克制"});
    if(line.dayElementEffect==="得生"||line.dayElementEffect==="同五行")factors.push({type:"support",code:"day-help",text:"日辰五行扶助该爻"});
    if(line.dayElementEffect==="受克")factors.push({type:"risk",code:"day-control",text:"日辰五行克制该爻"});
    if(line.moving)factors.push({type:"context",code:"moving",text:"该爻发动，须继续审查变爻及动变关系"});
    if(line.monthBreak)factors.push({type:"risk",code:"month-break",text:"该爻月破；不能仅凭月破二字判为无用"});
    if(line.isVoid)factors.push({type:"context",code:"void",text:"该爻旬空；须结合旺衰、动静、生扶、冲合辨别"});
    if(line.dayClash)factors.push({type:"context",code:"day-clash",text:"该爻受日冲；旺相与休囚的意义不同"});
    return {role,factors};
  }
  function analyze(input){
    input=input||{};
    const use=input.useGod||{};
    const yuan=(input.yuanShen||[]).map(x=>({...x}));
    const ji=(input.jiShen||[]).map(x=>({...x}));
    const chou=(input.chouShen||[]).map(x=>({...x}));
    const useElement=use.element||"";
    const relationships={
      yuanShen:yuan.map(x=>({...classifySupport(x,"元神"),branch:x.branch,element:x.element,relation:relation(x.element,useElement),moving:!!x.moving})),
      jiShen:ji.map(x=>({...classifySupport(x,"忌神"),branch:x.branch,element:x.element,relation:relation(x.element,useElement),moving:!!x.moving})),
      chouShen:chou.map(x=>({...classifySupport(x,"仇神"),branch:x.branch,element:x.element,relation:relation(x.element,useElement),moving:!!x.moving}))
    };
    // 五行角色以“元神生用神、忌神克用神、仇神克元神并生忌神”为判别基准。
    relationships.yuanShen.forEach(x=>{x.roleCheck=x.relation==="generates"?"符合元神生用神关系":"需核对其是否真正生用神";});
    relationships.jiShen.forEach(x=>{x.roleCheck=x.relation==="controls"?"符合忌神克用神关系":"需核对其是否真正克用神";});
    relationships.chouShen.forEach(x=>{x.roleCheck="仇神需同时核查其克元神、助忌神的链条，单看与用神关系不足以定性";});
    const voidReview=[];
    const voidBranches=(input.xunKong&&input.xunKong.branches)||[];
    [use,...yuan,...ji,...chou].filter(x=>x&&x.branch).forEach(line=>{
      if(!voidBranches.includes(line.branch))return;
      const strong=STRENGTH.has(line.seasonalStrength);
      const supported=!!line.daySupport||!!line.monthSupport||!!line.movingLineSupport;
      const clashed=!!line.dayClash||!!line.voidClashed;
      voidReview.push({
        branch:line.branch,role:line.role||"爻",
        cues:[
          strong?"旺相空：古法有旺空不作全无之辨":"未提供旺相证据，不能套用旺空规则",
          line.moving?"动空：须结合动变继续审查":"静空：须核查日月及动爻是否生扶",
          supported?"有日月或动爻生扶线索":"尚未提供日月/动爻生扶证据",
          clashed?"逢冲空线索：须辨冲实、冲散及具体旺衰":"未见明确冲空线索"
        ],
        caution:"旬空不是自动等于事情落空；本模块只列出古法审查条件，不自动宣布出空或填实。"
      });
    });
    const monthBreakReview=[use,...yuan,...ji,...chou].filter(x=>x&&x.monthBreak).map(line=>({
      branch:line.branch,role:line.role||"爻",
      cues:[
        line.moving?"月破爻发动：古法仍须审查动爻是否有事机":"月破静爻：先审查日辰、动爻是否扶助",
        "可观察出月、逢值填实或逢合的时间线索"
      ],
      caution:"月破不应在所有情形下机械判作无用；具体仍须结合旺衰、动静及日月作用。"
    }));
    const flyingHidden=(input.hidden||[]).map(x=>({
      hiddenBranch:x.branch,hiddenElement:x.element,flyingBranch:x.flyingBranch,
      relation:relation(x.flyingElement,x.element),
      note:"伏神需分别检查自身旺衰、飞神对伏神的生克、伏神是否得日月扶助，以及是否有动爻引拔；伏藏不等于必然无望。"
    }));
    const limitations=[
      "本版只输出《增删卜易》首批规则的证据提示，不生成单一吉凶结论。",
      "仇神的双重关系必须同时有元神与忌神数据；缺少其一时不得自动确认。",
      "应期只提供出空、填实、出月、逢值逢合等观察条件，不凭单一条件给出具体日期。",
      "规则文本仍需按指定古籍版本逐条校勘，当前状态为 provisional。"
    ];
    return {version:VERSION,school:"zengshan-buyi",status:STATUS,relationships,voidReview,monthBreakReview,flyingHidden,limitations};
  }
  root.LIUYAO_ZENGSHAN_BUYI={version:VERSION,status:STATUS,analyze,relation};
  if(typeof module!=="undefined"&&module.exports)module.exports=root.LIUYAO_ZENGSHAN_BUYI;
})(typeof window!=="undefined"?window:globalThis);
