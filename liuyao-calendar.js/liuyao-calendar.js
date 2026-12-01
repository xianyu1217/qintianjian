/**
 * 钦天鉴 QINTIANJIAN 六爻历法引擎 v1.1
 * 支持本地起卦日期/时间、时区识别、子初/子正换日设置。
 * 节月采用太阳视黄经近似算法；交节临界时刻仍需专业历书复核。
 */
const LIUYAO_CALENDAR = (() => {
  const STEMS=["甲","乙","丙","丁","戊","己","庚","辛","壬","癸"];
  const BRANCHES=["子","丑","寅","卯","辰","巳","午","未","申","酉","戌","亥"];
  const GANZHI=Array.from({length:60},(_,i)=>STEMS[i%10]+BRANCHES[i%12]);
  const LIU_SHEN=["青龙","朱雀","勾陈","螣蛇","白虎","玄武"];

  function parseInput(input){
    let date,time="12:00",dayBoundary="ziChu",timezone=null;
    if(input instanceof Date){
      if(Number.isNaN(input.getTime()))throw new Error("日期无效");
      date=new Date(input.getTime());
    }else if(typeof input==="string"){
      const m=input.match(/^(\d{4})-(\d{2})-(\d{2})$/);
      if(!m)throw new Error("日期格式必须为 YYYY-MM-DD");
      date=new Date(Number(m[1]),Number(m[2])-1,Number(m[3]),12,0,0,0);
      if(date.getFullYear()!==Number(m[1])||date.getMonth()!==Number(m[2])-1||date.getDate()!==Number(m[3]))throw new Error("日期无效");
    }else if(input&&typeof input==="object"){
      const m=String(input.date||"").match(/^(\d{4})-(\d{2})-(\d{2})$/);
      if(!m)throw new Error("日期格式必须为 YYYY-MM-DD");
      time=String(input.time||"12:00");
      const tm=time.match(/^(\d{2}):(\d{2})$/);
      if(!tm||Number(tm[1])>23||Number(tm[2])>59)throw new Error("时间格式必须为 HH:mm");
      date=new Date(Number(m[1]),Number(m[2])-1,Number(m[3]),Number(tm[1]),Number(tm[2]),0,0);
      if(date.getFullYear()!==Number(m[1])||date.getMonth()!==Number(m[2])-1||date.getDate()!==Number(m[3]))throw new Error("日期无效");
      dayBoundary=input.dayBoundary==="ziZheng"?"ziZheng":"ziChu";
      timezone=input.timezone||null;
    }else throw new Error("起卦日期格式无效");
    if(date instanceof Date && !time)time=String(date.getHours()).padStart(2,"0")+":"+String(date.getMinutes()).padStart(2,"0");
    if(input instanceof Date)time=String(date.getHours()).padStart(2,"0")+":"+String(date.getMinutes()).padStart(2,"0");
    if(!timezone){try{timezone=Intl.DateTimeFormat().resolvedOptions().timeZone||"浏览器本地时区";}catch(e){timezone="浏览器本地时区";}}
    return {date,time,dayBoundary,timezone};
  }
  function julianDay(y,m,d){
    if(m<=2){y--;m+=12;}
    const a=Math.floor(y/100),b=2-a+Math.floor(a/4);
    return Math.floor(365.25*(y+4716))+Math.floor(30.6001*(m+1))+d+b-1524;
  }
  function getDayGanzhi(input){
    const parsed=parseInput(input),date=parsed.date;
    let y=date.getFullYear(),m=date.getMonth()+1,d=date.getDate();
    // 子初换日：当地时间23:00起按次日干支；子正换日则00:00换日。
    if(parsed.dayBoundary==="ziChu"&&date.getHours()>=23){
      const next=new Date(y,m-1,d+1);y=next.getFullYear();m=next.getMonth()+1;d=next.getDate();
    }
    const jd=julianDay(y,m,d),index=((jd-2451551)%60+60)%60;
    return {index,ganzhi:GANZHI[index],stem:STEMS[index%10],branch:BRANCHES[index%12],civilDate:[y,String(m).padStart(2,"0"),String(d).padStart(2,"0")].join("-"),dayBoundary:parsed.dayBoundary};
  }
  function solarLongitude(date){
    const jd=date.getTime()/86400000+2440587.5,t=(jd-2451545)/36525;
    const L0=(280.46646+t*(36000.76983+0.0003032*t))%360;
    const M=(357.52911+t*(35999.05029-0.0001537*t))*Math.PI/180;
    const C=(1.914602-t*(0.004817+0.000014*t))*Math.sin(M)+0.019993*Math.sin(2*M)+0.000289*Math.sin(3*M);
    const omega=(125.04-1934.136*t)*Math.PI/180;
    return ((L0+C-0.00569-0.00478*Math.sin(omega))%360+360)%360;
  }
  function getMonthJian(input){
    const parsed=parseInput(input);let longitude=solarLongitude(parsed.date);
    if(longitude<285)longitude+=360;
    const months=[[285,"丑","小寒"],[315,"寅","立春"],[345,"卯","惊蛰"],[375,"辰","清明"],[405,"巳","立夏"],[435,"午","芒种"],[465,"未","小暑"],[495,"申","立秋"],[525,"酉","白露"],[555,"戌","寒露"],[585,"亥","立冬"],[615,"子","大雪"]];
    let result=months[0];for(const month of months)if(longitude>=month[0])result=month;
    return {branch:result[1],name:result[1]+"月",jieqi:result[2],solarLongitude:Number(longitude%360).toFixed(4),approximate:true};
  }
  function getXunKong(dayGanzhi){
    const index=typeof dayGanzhi==="number"?dayGanzhi:GANZHI.indexOf(dayGanzhi);
    if(!Number.isInteger(index)||index<0||index>=60)throw new Error("日干支无效");
    const start=Math.floor(index/10)*10,first=BRANCHES[(start+10)%12],second=BRANCHES[(start+11)%12];
    return {xun:GANZHI[start]+"旬",branches:[first,second],text:first+second};
  }
  function getLiuShen(dayStem){
    const index=STEMS.indexOf(dayStem);if(index<0)throw new Error("日干无效");
    const starts=[0,0,1,1,2,3,4,4,5,5],start=starts[index];
    return Array.from({length:6},(_,i)=>({position:i+1,name:LIU_SHEN[(start+i)%6]}));
  }
  function getHourGanzhi(input,dayStem){
    const parsed=parseInput(input),hour=parsed.date.getHours();
    const branchIndex=Math.floor(((hour+1)%24)/2),branch=BRANCHES[branchIndex];
    const stemIndex=STEMS.indexOf(dayStem);
    if(stemIndex<0)throw new Error("日干无效，无法推算时干");
    // 五鼠遁：甲己日起甲子，乙庚日起丙子，丙辛日起戊子，丁壬日起庚子，戊癸日起壬子。
    const start=[0,2,4,6,8,0,2,4,6,8][stemIndex];
    const stem=STEMS[(start+branchIndex)%10];
    return {ganzhi:stem+branch,stem,branch,branchIndex};
  }
  function build(input){
    const parsed=parseInput(input),date=parsed.date,day=getDayGanzhi({...parsed,date:[date.getFullYear(),String(date.getMonth()+1).padStart(2,"0"),String(date.getDate()).padStart(2,"0")].join("-"),time:parsed.time}),month=getMonthJian(date),xunKong=getXunKong(day.index),liuShen=getLiuShen(day.stem),hourChen=getHourGanzhi(date,day.stem);
    return {
      engine:"QINTIANJIAN-LIUYAO-CALENDAR",version:"1.1",
      date:[date.getFullYear(),String(date.getMonth()+1).padStart(2,"0"),String(date.getDate()).padStart(2,"0")].join("-"),
      time:parsed.time,timezone:parsed.timezone,dayBoundary:parsed.dayBoundary,
      monthJian:month,dayChen:{ganzhi:day.ganzhi,stem:day.stem,branch:day.branch},hourChen,
      xunKong,liuShen,
      audit:{dayGanzhiAnchor:"2000-01-07 甲子日",monthRule:"太阳视黄经近似节月法（使用当地日期与时间对应的真实时刻）",dayRule:parsed.dayBoundary==="ziChu"?"子初换日（23:00）":"子正换日（00:00）",timezone:parsed.timezone,precisionWarning:"节气交界附近须核对专业历书；未做真太阳时经度校正。"}
    };
  }
  return {build,getDayGanzhi,getMonthJian,getXunKong,getLiuShen,getHourGanzhi,solarLongitude,parseInput};
})();
if(typeof module!=="undefined")module.exports=LIUYAO_CALENDAR;
if(typeof window!=="undefined")window.LIUYAO_CALENDAR=LIUYAO_CALENDAR;
