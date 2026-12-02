/**
 * 钦天鉴 QINTIANJIAN
 * 六爻月日作用关系辅助模块 v1.0
 * 只列出五行生克及地支六合、六冲，不直接代替旺衰判断。
 */
const LIUYAO_RELATIONS = (() => {
  const ELEMENTS = {
    "子":"水","丑":"土","寅":"木","卯":"木","辰":"土","巳":"火",
    "午":"火","未":"土","申":"金","酉":"金","戌":"土","亥":"水"
  };
  const GENERATES = {"木":"火","火":"土","土":"金","金":"水","水":"木"};
  const CONTROLS = {"木":"土","土":"水","水":"火","火":"金","金":"木"};
  const CLASH = [["子","午"],["丑","未"],["寅","申"],["卯","酉"],["辰","戌"],["巳","亥"]];
  const COMBINE = [["子","丑"],["寅","亥"],["卯","戌"],["辰","酉"],["巳","申"],["午","未"]];

  function elementEffect(lineBranch, referenceBranch) {
    const line = ELEMENTS[lineBranch], ref = ELEMENTS[referenceBranch];
    if (!line || !ref) throw new Error("无效地支");
    if (line === ref) return "同五行";
    if (GENERATES[ref] === line) return "得生";
    if (GENERATES[line] === ref) return "泄气";
    if (CONTROLS[ref] === line) return "受克";
    if (CONTROLS[line] === ref) return "克制对方";
    return "无";
  }

  function branchEffect(a, b) {
    if (a === b) return "同支";
    if (CLASH.some(pair => pair.includes(a) && pair.includes(b))) return "六冲";
    if (COMBINE.some(pair => pair.includes(a) && pair.includes(b))) return "六合";
    return "无直接关系";
  }

  function movingEffects(mainYao, changedYao, movingPositions) {
    return movingPositions.map(position => {
      const original = mainYao[position - 1];
      const changed = changedYao[position - 1];
      const originalElement = ELEMENTS[original.branch];
      const changedElement = ELEMENTS[changed.branch];
      let effect = "比和";
      if (GENERATES[changedElement] === originalElement) effect = "回头生";
      else if (CONTROLS[changedElement] === originalElement) effect = "回头克";
      else if (GENERATES[originalElement] === changedElement) effect = "动化泄";
      else if (CONTROLS[originalElement] === changedElement) effect = "动化克";
      return {
        position,
        originalBranch: original.branch,
        changedBranch: changed.branch,
        originalRelative: original.relative,
        changedRelative: changed.relative,
        elementEffect: effect,
        branchEffect: branchEffect(original.branch, changed.branch)
      };
    });
  }


  const PROGRESS = [["亥","子"],["寅","卯"],["巳","午"],["申","酉"]];
  function specialEffects(mainYao, changedYao, movingPositions, monthBranch, dayBranch) {
    const moving = new Set(movingPositions);
    return mainYao.map((yao, index) => {
      const position = index + 1;
      const changed = changedYao[index];
      const monthBreak = CLASH.some(pair => pair.includes(yao.branch) && pair.includes(monthBranch));
      const dayClash = CLASH.some(pair => pair.includes(yao.branch) && pair.includes(dayBranch));
      let transformation = "无进退神";
      if (moving.has(position)) {
        if (PROGRESS.some(pair => pair[0] === yao.branch && pair[1] === changed.branch)) transformation = "化进神";
        else if (PROGRESS.some(pair => pair[1] === yao.branch && pair[0] === changed.branch)) transformation = "化退神";
      }
      let echo = "无伏吟反吟";
      if (moving.has(position) && yao.branch === changed.branch) echo = "此爻地支伏吟";
      else if (moving.has(position) && CLASH.some(pair => pair.includes(yao.branch) && pair.includes(changed.branch))) echo = "此爻地支反吟";
      return {
        position,
        branch: yao.branch,
        changedBranch: changed.branch,
        moving: moving.has(position),
        monthBreak,
        dayClash,
        hiddenMovementCandidate: !moving.has(position) && dayClash,
        transformation,
        echo
      };
    });
  }


  const BRANCHES = ["子","丑","寅","卯","辰","巳","午","未","申","酉","戌","亥"];
  function strengthEffects(mainYao, movingPositions, monthBranch, dayBranch, voidBranches, changedYao) {
    const moving = new Set(movingPositions || []);
    const voidSet = new Set(voidBranches || []);
    const seasonal = { "木": ["旺","相","休","囚","死"], "火": ["相","旺","休","囚","死"], "土": ["死","相","休","囚","旺"], "金": ["囚","死","相","旺","休"], "水": ["休","囚","死","相","旺"] };
    // 月令五行旺衰：同我旺、月生我相、我生月休、我克月囚、月克我死
    function season(branch) {
      const e=ELEMENTS[branch], m=ELEMENTS[monthBranch];
      if(e===m)return "旺";
      if(GENERATES[m]===e)return "相";
      if(GENERATES[e]===m)return "休";
      if(CONTROLS[e]===m)return "囚";
      return "死";
    }
    return mainYao.map((yao,i)=>{
      const b=yao.branch, isVoid=voidSet.has(b), isMoving=moving.has(i+1);
      const monthRel=elementEffect(b,monthBranch), dayRel=elementEffect(b,dayBranch);
      const dayBranchRel=branchEffect(b,dayBranch), monthBranchRel=branchEffect(b,monthBranch);
      const dayFills=isVoid && b===dayBranch, monthFills=isVoid && b===monthBranch;
      const voidClashed=isVoid && dayBranchRel==="六冲";
      const voidCombined=isVoid && (dayBranchRel==="六合" || monthBranchRel==="六合");
      const changed=changedYao?.[i];
      return {
        position:i+1, branch:b, element:ELEMENTS[b], seasonalStrength:season(b),
        monthElementEffect:monthRel, monthBranchEffect:monthBranchRel,
        dayElementEffect:dayRel, dayBranchEffect:dayBranchRel,
        isVoid, voidClashed, voidCombined, dayFills, monthFills,
        moving:isMoving, changedBranch:changed?.branch || null,
        movingTransformsToVoid:isMoving && !!changed && voidSet.has(changed.branch),
        note:"旺衰为月令五行季节关系的基础标签；空、冲、合、填实均为提示项，须结合具体卦理判断。"
      };
    });
  }

  function build(yaoList, monthBranch, dayBranch) {
    if (!Array.isArray(yaoList) || yaoList.length !== 6) throw new Error("需要六条爻数据");
    if (!ELEMENTS[monthBranch] || !ELEMENTS[dayBranch]) throw new Error("月建或日辰地支无效");
    return yaoList.map(yao => ({
      position: yao.position,
      branch: yao.branch,
      element: ELEMENTS[yao.branch],
      month: { element: elementEffect(yao.branch, monthBranch), branch: branchEffect(yao.branch, monthBranch) },
      day: { element: elementEffect(yao.branch, dayBranch), branch: branchEffect(yao.branch, dayBranch) }
    }));
  }
  return { build, elementEffect, branchEffect, movingEffects, specialEffects, strengthEffects };
})();
if (typeof module !== "undefined") module.exports = LIUYAO_RELATIONS;
if (typeof window !== "undefined") window.LIUYAO_RELATIONS = LIUYAO_RELATIONS;
