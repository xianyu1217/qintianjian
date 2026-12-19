const assert=require("node:assert/strict");
const fs=require("node:fs");
const pages=["tarot/index.html","lenormand/index.html","astro-dice/index.html","liuyao/index.html"];
for(const path of pages){
 const html=fs.readFileSync(path,"utf8");
 assert.match(html,/function friendlyConsultationText\(value\)/,path+" has a conversational formatter");
 assert.match(html,/你这次真正想问的事|这次抽到的牌给我的感觉是|这三颗骰子放在一起看|这卦给我的感觉是/,path+" has plain conversational wording");
 assert.match(html,/师傅想对你说/,path+" labels advice in a warm conversational way");
 assert.doesNotMatch(html,/师傅给你的建议/,path+" avoids stiff legacy advice title");
}
const tarot=fs.readFileSync("tarot/index.html","utf8");
assert.match(tarot,/block\("一、先跟你说结果",r\.conclusion\)/,"tarot summary uses conversational formatter");
assert.match(tarot,/block\("四、师傅想对你说",r\.advice\)/,"tarot advice uses conversational formatter");
const lenormand=fs.readFileSync("lenormand/index.html","utf8");
assert.match(lenormand,/block\("一、先跟你说结果"/,"Lenormand summary has conversational title");
assert.match(lenormand,/block\("五、师傅想对你说"/,"Lenormand advice has conversational title");
const astro=fs.readFileSync("astro-dice/index.html","utf8");
assert.match(astro,/friendlyConsultationText\(s\.text\)/,"Astro Dice applies conversational formatter to report answers");
const liuyao=fs.readFileSync("liuyao/index.html","utf8");
assert.match(liuyao,/report\.directAnswer\|\|result\.verdict/,"Liuyao direct answer remains rendered");
assert.match(liuyao,/d\.recommendations\|\|/,"Liuyao advice remains rendered");
console.log("Conversational consultation tone checks passed.");
