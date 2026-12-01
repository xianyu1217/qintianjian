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
  return { build, elementEffect, branchEffect, movingEffects };
})();
if (typeof module !== "undefined") module.exports = LIUYAO_RELATIONS;
if (typeof window !== "undefined") window.LIUYAO_RELATIONS = LIUYAO_RELATIONS;
