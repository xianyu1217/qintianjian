const assert=require("node:assert/strict");
const fs=require("node:fs");
const html=fs.readFileSync("liuyao/index.html","utf8");
const scripts=html.split("<script>").slice(1).map(x=>x.split("</script>")[0]);
assert.ok(scripts.length>=1,"page has inline application script");
for(const [i,source] of scripts.entries())assert.doesNotThrow(()=>new Function(source),"inline script "+i+" parses");
for(const id of ["castDate","castTime","dayBoundary","timezoneInfo","question","gender","useGodChoice","yaoInputs","interpretationReport"])assert.ok(html.includes('id="'+id+'"'),"page control exists: "+id);
assert.ok(html.includes('LIUYAO_CALENDAR.build({date:el("castDate").value,time:el("castTime").value||"12:00",dayBoundary:el("dayBoundary").value})'));
assert.ok(html.includes('el("castTime").value=r.time||"12:00"'),"history restores cast time");
assert.ok(html.includes("section('六、完整白话分析'"),"full narrative is rendered");

const publicPaipan = fs.readFileSync("paipan.html","utf8");
assert.ok(publicPaipan.includes('src="./liuyao-report.js"'),"public /paipan page loads the full report engine");
assert.ok(publicPaipan.includes("LIUYAO_REPORT.analyze("),"public /paipan page invokes the evidence-based report engine");
assert.ok(publicPaipan.includes('id="interpretationReport"'),"public /paipan page renders the report output");
for(const path of ["./liuyao-calendar.js/liuyao-calendar.js","./liuyao-relations.js","./liuyao.js","./liuyao-paipan.js","./liuyao-bagong.js","./liuyao-report.js","./liuyao-school-engine.js"])assert.ok(publicPaipan.includes('src="'+path+'"'),"public /paipan dependency path exists: "+path);

console.log("Liuyao page checks passed: inline syntax, required inputs, calendar wiring, history and report sections.");
