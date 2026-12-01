const assert=require("node:assert/strict");
const Z=require("./liuyao-zengshan-buyi.js");
const result=Z.analyze({
  useGod:{role:"用神",branch:"午",element:"火",seasonalStrength:"旺",isVoid:true,dayClash:true},
  yuanShen:[{branch:"寅",element:"木",seasonalStrength:"相",monthElementEffect:"得生",moving:true}],
  jiShen:[{branch:"子",element:"水",seasonalStrength:"囚",monthBreak:true}],
  chouShen:[{branch:"酉",element:"金",seasonalStrength:"休"}],
  xunKong:{branches:["午","未"]},
  hidden:[{branch:"午",element:"火",flyingBranch:"子",flyingElement:"水"}]
});
assert.equal(result.school,"zengshan-buyi");
assert.equal(result.status,"provisional");
assert.equal(result.relationships.yuanShen[0].relation,"generates");
assert.equal(result.relationships.jiShen[0].relation,"controls");
assert.ok(result.voidReview.some(x=>x.branch==="午"));
assert.ok(result.monthBreakReview.some(x=>x.branch==="子"));
assert.equal(result.flyingHidden.length,1);
assert.ok(result.limitations.length>=3);
console.log("Zengshan Buyi rule tests passed");
