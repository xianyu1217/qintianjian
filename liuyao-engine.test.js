const assert=require("node:assert/strict");
const PAIPAN=require("./liuyao-paipan.js");
const BAGONG=require("./liuyao-bagong.js");
const CAL=require("./liuyao-calendar.js/liuyao-calendar.js");
const REL=require("./liuyao-relations.js");
const CAST=require("./liuyao.js");

// Every one of the 64 hexagrams must resolve to a unique name and one palace.
const names=new Set();
for(let mask=0;mask<64;mask++){
 const bits=Array.from({length:6},(_,i)=>(mask>>i)&1);
 const p=PAIPAN.build(bits);
 const b=BAGONG.build(bits);
 assert.equal(p.main.lines.length,6);
 assert.equal(p.changed.lines.length,6);
 assert.equal(p.mutual.lines.length,6);
 assert.equal(b.mainYao.length,6);
 assert.equal(b.changedYao.length,6);
 assert.deepEqual(p.main.najia.map(x=>x.element),b.mainYao.map(x=>x.element),"NaJia line elements must come from each earthly branch, not the trigram");
 assert.deepEqual(p.changed.najia.map(x=>x.element),b.changedYao.map(x=>x.element),"changed NaJia line elements must also match branch elements");
 assert.equal(b.shiYing.shi>=1&&b.shiYing.shi<=6,true);
 assert.equal(b.shiYing.ying>=1&&b.shiYing.ying<=6,true);
 assert.equal(b.shiYing.ying,b.shiYing.shi===6?3:b.shiYing.shi+3>6?b.shiYing.shi-3:b.shiYing.shi+3);
 assert.ok(Array.isArray(b.fuShen));
 names.add(b.hexagram.name);
}
assert.equal(names.size,64,"64 distinct hexagram names");
const qian=BAGONG.build([1,1,1,1,1,1]);
assert.equal(qian.hexagram.name,"乾为天");
assert.equal(qian.palace.palace,"乾宫");
assert.equal(qian.palace.type,"本宫");
assert.equal(qian.shiYing.shi,6);
assert.equal(qian.shiYing.ying,3);
assert.deepEqual(qian.mainYao.map(x=>x.branch),["子","寅","辰","午","申","戌"]);
assert.deepEqual(qian.mainYao.map(x=>x.relative),["子孙","妻财","父母","官鬼","兄弟","父母"]);

// Civil date / day-pillar anchors and configurable midnight convention.
assert.equal(CAL.getDayGanzhi("2000-01-07").ganzhi,"甲子");
assert.equal(CAL.getDayGanzhi("2026-11-30").ganzhi,"戊申");
assert.equal(CAL.getDayGanzhi("2026-12-01").ganzhi,"己酉");
const ziChu=CAL.build({date:"2026-12-01",time:"23:00",dayBoundary:"ziChu"});
const ziZheng=CAL.build({date:"2026-12-01",time:"23:00",dayBoundary:"ziZheng"});
assert.equal(ziChu.dayChen.ganzhi,"庚戌");
assert.equal(ziZheng.dayChen.ganzhi,"己酉");
assert.equal(CAL.build({date:"2026-12-01",time:"20:43",dayBoundary:"ziChu"}).hourChen.ganzhi,"甲戌");
assert.equal(ziChu.hourChen.ganzhi,"丙子");
assert.equal(CAL.getXunKong("甲子").text,"戌亥");
assert.equal(CAL.getXunKong("甲戌").text,"申酉");
assert.equal(CAL.getXunKong("甲申").text,"午未");
assert.equal(CAL.getXunKong("甲午").text,"辰巳");
assert.equal(CAL.getXunKong("甲辰").text,"寅卯");
assert.equal(CAL.getXunKong("甲寅").text,"子丑");
for(const stem of ["甲","乙","丙","丁","戊","己","庚","辛","壬","癸"]){
 const shen=CAL.getLiuShen(stem);
 assert.equal(shen.length,6);
 assert.deepEqual(shen.map(x=>x.position),[1,2,3,4,5,6]);
}
assert.equal(CAL.getLiuShen("甲")[0].name,"青龙");
assert.equal(CAL.getLiuShen("丙")[0].name,"朱雀");
assert.equal(CAL.getLiuShen("戊")[0].name,"勾陈");
assert.equal(CAL.getLiuShen("己")[0].name,"螣蛇");
assert.equal(CAL.getLiuShen("庚")[0].name,"白虎");
assert.equal(CAL.getLiuShen("壬")[0].name,"玄武");
assert.throws(()=>CAL.build({date:"2026-02-30",time:"12:00"}));
assert.throws(()=>CAL.build({date:"2026-12-01",time:"25:00"}));

// Month season and day/month influence checks.
assert.equal(CAL.getMonthJian({date:"2026-12-01",time:"12:00"}).branch,"亥");
assert.equal(CAL.getMonthJian({date:"2026-12-10",time:"12:00"}).branch,"子");
assert.equal(REL.elementEffect("寅","亥"),"得生");
assert.equal(REL.branchEffect("子","午"),"六冲");
assert.equal(REL.branchEffect("子","丑"),"六合");
const cast=CAST.analyze([6,7,8,9,7,8].map((value,i)=>({position:i+1,value,yinYang:value%2?"阳":"阴",moving:value===6||value===9})));
assert.deepEqual(cast.movingLines,[1,4]);
const chart=BAGONG.build([6,7,8,9,7,8].map((value,i)=>({position:i+1,value})));
const cal=CAL.build({date:"2026-12-01",time:"20:43",dayBoundary:"ziChu"});
const strengths=REL.strengthEffects(chart.mainYao,chart.movingLines,cal.monthJian.branch,cal.dayChen.branch,cal.xunKong.branches,chart.changedYao);
assert.equal(strengths.length,6);
assert.ok(strengths.every(x=>["旺","相","休","囚","死"].includes(x.seasonalStrength)));
console.log("Liuyao core tests passed: 64 hexagrams, palace/shi-ying/NaJia, 60-cycle anchors, six spirits, time-boundary, month branch and relations.");
