const assert=require("node:assert/strict");
const E=require("./astro-dice-engine.js");
require("./astro-dice-enhancements.js");
require("./astro-dice-quality.js");
require("./astro-dice-narrative.js");

const tests=[
  ["我什么时候能拿到签证？","证件与手续","timing"],
  ["我的猫咪这次能顺利找回来吗？","宠物与动物","success"],
  ["我和家里人的矛盾怎么解决？","家庭事务","howto"],
  ["这个网站项目什么时候能正式上线？","技术与项目","timing"],
  ["这次官司能得到合理结果吗？","法律与纠纷","success"],
  ["我发布的作品后续会有发展吗？","创作与内容","development"],
  ["我应该在哪里找回遗失的物品？","寻找失物","where"],
  ["这件事到底是什么情况？","自定义事项","identification"]
];
for(const [question,domain,intent] of tests){
 const r=E.interpret({question,planet:"mercury",sign:"virgo",house:"3"});
 assert.equal(r.domain,domain,question+" domain");
 assert.equal(r.intent,intent,question+" intent");
 assert.ok(r.sections.find(x=>x.title==="综合解读").text.length>250);
 assert.ok(r.sections.find(x=>x.title==="现实情景推演").text.length>100);
 assert.ok(r.sections.find(x=>x.title==="师傅给你的建议").text.length>250);
 assert.deepEqual(r.sections.map(x=>x.title),["先说结论","综合解读","现实情景推演","师傅给你的建议"],"Astrology Dice must render only four question-led sections, without duplicate technical blocks");
 assert.equal(new Set(r.sections.map(x=>x.title)).size,4,"Astrology Dice report titles must not repeat");
 assert.ok(r.raw.questionDomain===domain);
}
const unknownA=E.interpret({question:"我这次能顺利完成个人收藏整理吗？",planet:"saturn",sign:"capricorn",house:"6"});
const unknownB=E.interpret({question:"我这次能顺利完成家庭装修吗？",planet:"saturn",sign:"capricorn",house:"6"});
assert.equal(unknownA.domain,"自定义事项");
assert.equal(unknownB.domain,"自定义事项");
assert.notEqual(unknownA.sections.find(x=>x.title==="综合解读").text,unknownB.sections.find(x=>x.title==="综合解读").text);
assert.match(unknownA.sections.find(x=>x.title==="综合解读").text,/个人收藏整理/);
assert.match(unknownA.sections.find(x=>x.title==="师傅给你的建议").text,/个人收藏整理/);
assert.match(unknownB.sections.find(x=>x.title==="师傅给你的建议").text,/家庭装修/);

const qTypes=[
 ["这件事应该怎么处理？","howto"],
 ["A方案和B方案哪个更好？","comparison"],
 ["目前事情进展怎么样？","status"],
 ["相关的人会是谁？","who"],
 ["主要问题出在哪里？","why"]
];
for(const [question,intent] of qTypes){
 const r=E.interpret({question,planet:"moon",sign:"cancer",house:"4"});
 assert.equal(r.intent,intent);
 if(intent==="why") assert.ok(r.sections[0].text.includes("牌面更偏向")&&!r.sections[0].text.includes("主要问题出在哪里"),"why summary must state likely causal factors rather than a generic investigation prompt");
 assert.ok(r.sections.find(x=>x.title==="综合解读").text.length>200);
}
const friendWhy=E.interpret({question:"她为什么突然不联系我？",topic:"人际合作",planet:"mercury",sign:"virgo",house:"3"});
assert.match(friendWhy.summary,/关于她突然不联系我/);
assert.match(friendWhy.summary,/信息不全|口头多于行动|顾虑过多/);
const report=E.interpret({question:"我这次能顺利拿到签证吗？",planet:"jupiter",sign:"sagittarius",house:"9"});
assert.ok(report.sections.findIndex(x=>x.title==="综合解读")<report.sections.findIndex(x=>x.title==="师傅给你的建议"));
assert.equal(report.sections.filter(x=>x.title==="师傅给你的建议").length,1);

const subjectCases=[
 ["我什么时候能拿到签证？","签证"],
 ["请问我这次能顺利完成个人收藏整理吗？","个人收藏整理"],
 ["我和家里人的矛盾怎么解决？","家里人的矛盾"],
 ["这个网站项目什么时候能正式上线？","网站项目"]
];
for(const [question,subject] of subjectCases){
 const r=E.interpret({question,planet:"mercury",sign:"virgo",house:"3"});
 assert.equal(r.raw.customSubject,subject,question+" subject extraction");
}
const visaCore=E.interpret({question:"我什么时候能拿到签证？",planet:"jupiter",sign:"sagittarius",house:"9"});
const visaPeripheral=E.interpret({question:"我什么时候能拿到签证？",planet:"jupiter",sign:"sagittarius",house:"12"});
assert.equal(visaCore.domain,"证件与手续");
assert.equal(visaCore.raw.customDomainAssessment.rank,1);
assert.notEqual(visaCore.raw.score,visaPeripheral.raw.score,"自定义领域的宫位权重必须参与判断");
assert.match(visaCore.sections.find(x=>x.title==="综合解读").text,/证件与手续|核心环节/);
assert.match(visaCore.sections.find(x=>x.title==="师傅给你的建议").text,/申请资格|政策规则/);
assert.match(visaCore.sections.find(x=>x.title==="现实情景推演").text,/申请资格|政策规则/);
assert.match(visaPeripheral.sections.find(x=>x.title==="综合解读").text,/未公开审核|后台等待/);
const customSuccess=E.interpret({question:"这次我的宠物能顺利找回来吗？",planet:"moon",sign:"cancer",house:"4"});
assert.equal(customSuccess.domain,"宠物与动物");
assert.equal(customSuccess.intent,"success");
assert.match(customSuccess.verdict,/宠物|找回来/);
const customWhy=E.interpret({question:"我和家里人的矛盾为什么一直拖延？",planet:"saturn",sign:"capricorn",house:"6"});
assert.equal(customWhy.domain,"家庭事务");
assert.equal(customWhy.intent,"why");
assert.match(customWhy.verdict,/排查|卡在/);
console.log("Astrology dice narrative and open-question tests passed:",tests.length+qTypes.length+subjectCases.length+4);
