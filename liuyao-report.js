/**
 * 钦天鉴 QINTIANJIAN
 * 六爻断卦规则报告 v0.1
 * 只根据排盘数据生成可追溯的规则分析，不调用或伪装成 AI。
 */
const LIUYAO_REPORT = (() => {
  const ELEMENTS = {
    "子":"水","丑":"土","寅":"木","卯":"木","辰":"土","巳":"火",
    "午":"火","未":"土","申":"金","酉":"金","戌":"土","亥":"水"
  };
  const GENERATES = {"木":"火","火":"土","土":"金","金":"水","水":"木"};
  const CONTROLS = {"木":"土","土":"水","水":"火","火":"金","金":"木"};
  const CLASH = [["子","午"],["丑","未"],["寅","申"],["卯","酉"],["辰","戌"],["巳","亥"]];
  const BRANCHES = ["子","丑","寅","卯","辰","巳","午","未","申","酉","戌","亥"];
  const POS = ["初爻","二爻","三爻","四爻","五爻","上爻"];

  function branchRelation(a,b){
    if(a===b)return "同支";
    if(CLASH.some(p=>p.includes(a)&&p.includes(b)))return "六冲";
    return "无直接冲合";
  }
  function elementRelation(a,b){
    const x=ELEMENTS[a],y=ELEMENTS[b];
    if(!x||!y)return "未知";
    if(x===y)return "同五行";
    if(GENERATES[y]===x)return "得生";
    if(GENERATES[x]===y)return "泄气";
    if(CONTROLS[y]===x)return "受克";
    if(CONTROLS[x]===y)return "克制对方";
    return "无";
  }
  const SIX_COMBINE=[["子","丑"],["寅","亥"],["卯","戌"],["辰","酉"],["巳","申"],["午","未"]];
  const SIX_HARM=[["子","未"],["丑","午"],["寅","巳"],["卯","辰"],["申","亥"],["酉","戌"]];
  const SIX_BREAK=[["子","酉"],["丑","辰"],["寅","亥"],["卯","午"],["巳","申"],["未","戌"]];
  const SAN_HE=[{branches:["申","子","辰"],element:"水局"},{branches:["亥","卯","未"],element:"木局"},{branches:["寅","午","戌"],element:"火局"},{branches:["巳","酉","丑"],element:"金局"}];
  const SAN_HUI=[{branches:["亥","子","丑"],element:"北方水会"},{branches:["寅","卯","辰"],element:"东方木会"},{branches:["巳","午","未"],element:"南方火会"},{branches:["申","酉","戌"],element:"西方金会"}];
  const PUNISHMENTS=[{branches:["寅","巳","申"],name:"寅巳申三刑"},{branches:["丑","戌","未"],name:"丑戌未三刑"}];
  function hasPair(list,a,b){return list.some(p=>p.includes(a)&&p.includes(b));}
  function analyzeBranchNetwork(yaoList){
    const found=[];
    const entries=yaoList.map(y=>({position:y.position,branch:y.branch}));
    const pairRules=[
      {list:SIX_COMBINE,label:"六合"},{list:CLASH,label:"六冲"},
      {list:SIX_HARM,label:"六害"},{list:SIX_BREAK,label:"六破"}
    ];
    for(let i=0;i<entries.length;i++)for(let j=i+1;j<entries.length;j++){
      const a=entries[i],b=entries[j];
      pairRules.forEach(rule=>{if(hasPair(rule.list,a.branch,b.branch))found.push({type:rule.label,branches:a.branch+b.branch,positions:[a.position,b.position],text:POS[a.position-1]+"（"+a.branch+"）与"+POS[b.position-1]+"（"+b.branch+"）构成"+rule.label+"。"});});
    }
    const tripleRules=[
      ...SAN_HE.map(x=>({...x,type:"三合"+x.element})),
      ...SAN_HUI.map(x=>({...x,type:x.element}))
    ];
    tripleRules.forEach(rule=>{
      const matched=entries.filter(e=>rule.branches.includes(e.branch));
      const unique=[...new Set(matched.map(e=>e.branch))];
      if(unique.length>=2)found.push({type:rule.type,branches:unique.join(""),positions:matched.map(e=>e.position),text:"卦中见"+unique.join("、")+"，具备"+rule.type+"的部分组合条件；"+(unique.length===3?"三支齐全，仍须考察旺衰、动静及月日，不直接等同于合化成功。":"仅见部分地支，不能视为完整成局。")});
    });
    PUNISHMENTS.forEach(rule=>{
      const matched=entries.filter(e=>rule.branches.includes(e.branch));
      const unique=[...new Set(matched.map(e=>e.branch))];
      if(unique.length>=2)found.push({type:rule.name,branches:unique.join(""),positions:matched.map(e=>e.position),text:"卦中见"+unique.join("、")+"，出现"+rule.name+"的部分条件；刑的成立与作用需结合位置、动静及月日。"});
    });
    if(!found.length)found.push({type:"无明显组合",branches:"",positions:[],text:"六爻内部未检出上述六合、六冲、六害、六破、三合、三会或三刑组合。"});
    return found;
  }

  function inferRelative(question,topic){
    const q=(question||"")+" "+(topic||"");
    if(/考试|考研|升学|学业|成绩|证书|文书|合同|消息|通知|出行|旅行|车辆|汽车|购车|买.{0,2}车|房产|房子|房屋|搬家/.test(q)) return {relative:"父母",reason:"问题涉及学业文书、消息出行或车辆房屋，暂以父母爻为用神线索"};
    if(/工作|事业|求职|面试|升职|职位|官职|事业编|公务员|工作机会/.test(q)) return {relative:"官鬼",reason:"问题涉及工作职位，暂以官鬼爻为用神线索"};
    if(/收入|赚钱|财运|钱|工资|投资|生意|利润|欠款|回款|寻物|丢失|遗失|找东西/.test(q)) return {relative:"妻财",reason:"问题涉及财物、收入或失物，暂以妻财爻为用神线索"};
    if(/子女|孩子|怀孕|生育/.test(q)) return {relative:"子孙",reason:"问题涉及子女、生育，暂以子孙爻为用神线索"};
    if(/疾病|病情|身体|健康|治疗|手术/.test(q)) return {relative:"官鬼",reason:"疾病类问题先观察官鬼爻，同时必须结合世爻判断本人状态"};
    if(/感情|恋爱|婚姻|对象|男友|女友|丈夫|妻子|伴侣|复合|桃花/.test(q)) return {relative:null,reason:"感情问题需结合问卦者性别与所问对象身份确定妻财/官鬼；当前页面未收集性别，先以世应关系为主，建议手动指定用神"};
    return {relative:"世爻",reason:"问题关键词不足以可靠确定六亲用神，暂以世爻观察问卦者自身，不将其视为最终取用神"};
  }
  function analyze(input){
    const {question,topic,data,calendar,strengths,movingEffects,specialEffects,useGodChoice="auto"}=input;
    const inferred=inferRelative(question,topic);
    const target=useGodChoice==="auto"?inferred.relative:useGodChoice;
    let targets=[];
    if(target==="世爻") targets=data.mainYao.filter(y=>y.isShi);
    else if(target==="应爻") targets=data.mainYao.filter(y=>y.isYing);
    else if(target) targets=data.mainYao.filter(y=>y.relative===target);
    const hidden=[];
    if(target && !["世爻","应爻"].includes(target) && targets.length===0){
      (data.fuShen||[]).filter(f=>f.relative===target).forEach(f=>hidden.push(f));
    }
    const scoreLine=(y)=>{
      const s=strengths.find(x=>x.position===y.position);
      if(!s)return {score:0,notes:["缺少旺衰数据"]};
      let score=({旺:2,相:1,休:0,囚:-1,死:-2})[s.seasonalStrength]||0;
      const notes=["月令："+s.seasonalStrength];
      if(s.dayElementEffect==="得生"||s.dayElementEffect==="同五行"){score+=1;notes.push("日辰扶助（"+s.dayElementEffect+"）");}
      if(s.dayElementEffect==="受克"||s.dayElementEffect==="泄气"){score-=1;notes.push("日辰形成消耗/压力（"+s.dayElementEffect+"）");}
      if(s.monthBreak){score-=2;notes.push("月破");}
      if(s.dayBranchEffect==="六冲"){score-=1;notes.push("日冲");}
      if(s.isVoid){score-=1;notes.push("旬空");}
      if(s.dayFills||s.monthFills){score+=1;notes.push(s.dayFills?"日辰填实":"月建填实");}
      if(s.voidClashed)notes.push("空爻逢冲，冲空需结合旺衰，不直接判实");
      if(s.voidCombined)notes.push("空爻逢合，合空仅作关系提示");
      const mv=movingEffects.find(x=>x.position===y.position);
      if(mv){
        if(mv.elementEffect==="回头生"){score+=2;notes.push("动变回头生");}
        if(mv.elementEffect==="回头克"){score-=2;notes.push("动变回头克");}
        const sp=specialEffects.find(x=>x.position===y.position);
        if(sp?.transformation==="化进神"){score+=1;notes.push("化进神");}
        if(sp?.transformation==="化退神"){score-=1;notes.push("化退神");}
      }
      return {score,notes};
    };
    const scored=targets.map(y=>({...y,...scoreLine(y)}));
    const total=scored.reduce((n,x)=>n+x.score,0);
    let level="中和，利弊因素并见";
    if(scored.length){
      if(total>=2)level="整体偏有力";
      else if(total<=-2)level="整体偏受制";
    }else if(hidden.length){level="用神伏藏，暂不宜只凭伏神判定强弱";}
    else if(!target){level="用神尚待明确，当前以世应关系作辅助观察";}
    else{level="卦中未见明现用神，需结合伏神与取用规则复核";}
    // 按用神五行定位原神、忌神、仇神；只标记五行关系，不单独断吉凶。
    const supportGods=[];
    const useBases=scored.length?scored.map(y=>({position:y.position,element:y.element,label:POS[y.position-1]+"明现用神"})):
      hidden.map(f=>({position:f.position,element:f.element,label:POS[f.position-1]+"伏神用神"}));
    useBases.forEach(base=>{
      const useElement=base.element;
      const original=Object.keys(GENERATES).find(e=>GENERATES[e]===useElement);
      const taboo=Object.keys(CONTROLS).find(e=>CONTROLS[e]===useElement);
      const enemy=Object.keys(GENERATES).find(e=>GENERATES[e]===taboo);
      const roles=[{name:"原神",element:original,desc:"生助用神"},{name:"忌神",element:taboo,desc:"克制用神"},{name:"仇神",element:enemy,desc:"生助忌神"}];
      const items=roles.map(role=>({
        ...role,
        lines:data.mainYao.filter(y=>y.position!==base.position&&y.element===role.element).map(y=>{
          const st=strengths.find(x=>x.position===y.position);
          return {position:y.position,relative:y.relative,branch:y.branch,moving:!!st?.moving,
            strength:st?.seasonalStrength||"未计算",isVoid:!!st?.isVoid};
        })
      }));
      supportGods.push({useLabel:base.label,useElement,items});
    });
    const hiddenRelations=(data.fuShen||[]).map(f=>{
      const flying=data.mainYao.find(y=>y.position===f.position);
      if(!flying)return {relative:f.relative,position:f.position,branch:f.branch,flyingLine:f.flyingLine,flyingRelative:f.flyingRelative,effect:"飞神位置数据缺失"};
      return {relative:f.relative,position:f.position,branch:f.branch,element:f.element,
        flyingLine:flying.branch,flyingRelative:f.flyingRelative,flyingElement:flying.element,
        effect:elementRelation(f.branch,flying.branch)};
    });
    const shi=data.mainYao.find(y=>y.isShi), ying=data.mainYao.find(y=>y.isYing);
    let shiYingText="世应数据不足";
    if(shi&&ying){
      const rel=elementRelation(shi.branch,ying.branch);
      const br=branchRelation(shi.branch,ying.branch);
      shiYingText="世爻"+shi.branch+"（"+shi.element+"）与应爻"+ying.branch+"（"+ying.element+"）为"+rel+"，地支关系："+br+"。";
      if(rel==="得生")shiYingText+="应爻五行生世，外部/对方一侧对世爻有生扶象。";
      else if(rel==="受克")shiYingText+="应爻五行克世，外部/对方一侧对世爻形成压力象。";
      else if(rel==="克制对方")shiYingText+="世爻五行制应，主动性或掌控倾向较强，但仍需看双方旺衰。";
    }
    const movingText=movingEffects.length?movingEffects.map(x=>POS[x.position-1]+"："+x.originalBranch+"化"+x.changedBranch+"，"+x.elementEffect+"，六亲"+x.originalRelative+"变为"+x.changedRelative+"。"):[ "本卦无动爻，事情呈静态，需重点观察用神、世应及日月作用。" ];
    const timing=[];
    const relevantBranches=new Set();
    scored.forEach(y=>{
      const s=strengths.find(x=>x.position===y.position);
      if(s?.isVoid) relevantBranches.add(y.branch);
      const sp=specialEffects.find(x=>x.position===y.position);
      if(sp?.monthBreak||sp?.dayClash) relevantBranches.add(y.branch);
      const mv=movingEffects.find(x=>x.position===y.position);
      if(mv) relevantBranches.add(mv.changedBranch);
    });
    if(relevantBranches.size) timing.push("可留意用神相关地支及其冲、合、填实或动变之时："+[...relevantBranches].join("、")+"；这是应期线索，不是精确日期。");
    else timing.push("当前用神爻未形成明确的空、冲、动变触发点，暂不强行给出具体应期。");
    const branchNetwork=analyzeBranchNetwork(data.mainYao);
    const branchEvidence=branchNetwork.map(x=>x.text);
    const evidence=[];
    if(scored.length) scored.forEach(y=>evidence.push(POS[y.position-1]+"用神"+y.relative+"（"+y.gan+y.branch+"）："+y.notes.join("、")+"；综合分值"+(y.score>0?"+":"")+y.score+"。"));
    if(hidden.length) hidden.forEach(f=>evidence.push("用神"+f.relative+"伏于"+POS[f.position-1]+"爻，伏神"+f.gan+f.branch+"，飞神"+f.flyingLine+"（"+f.flyingRelative+"）。"));
    if(!scored.length&&!hidden.length)evidence.push(inferred.reason);
    const cautions=[];
    if(!question)cautions.push("未填写具体占问，结论只能作卦体结构参考。");
    if(!target)cautions.push("自动取用神存在歧义，请在页面手动选择妻财或官鬼等对应六亲。");
    if(target==="世爻")cautions.push("本次暂以世爻代观察主体，尚未完成针对事项的专用取用神校准。");
    if(scored.length>1)cautions.push("同类六亲出现多爻，需按动静、位置、旺衰及具体占事进一步筛选，当前并列展示。");
    cautions.push("本报告是本地规则引擎生成的证据化辅助断卦，不是人工师傅断语，也未接入生成式AI；不以单一旺衰标签直接断吉凶。");
    return {
      useGod:target||"待明确",useGodReason:inferred.reason,useGodSource:useGodChoice==="auto"?"自动建议":"手动指定",
      level,score:total,targets:scored,hidden,shiYingText,movingText,branchNetwork,branchEvidence,supportGods,hiddenRelations,evidence,timing,cautions,
      summary:scored.length?("本卦以"+target+"为观察重点，用神"+level+"。"+(movingEffects.length?"卦中有动爻，事情存在变化因素。":"卦中无动爻，变化信号较少。")):
        (hidden.length?"所取用神未明现而伏藏，当前信息不足以作强结论。":"目前无法可靠锁定专用用神，先保留结论，建议明确用神后复核。")
    };
  }
  return {analyze,inferRelative};
})();
if(typeof module!=="undefined")module.exports=LIUYAO_REPORT;
if(typeof window!=="undefined")window.LIUYAO_REPORT=LIUYAO_REPORT;
