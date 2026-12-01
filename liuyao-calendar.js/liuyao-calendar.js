/**
 * 钦天鉴 QINTIANJIAN
 * 六爻历法辅助引擎 v1.0
 * 月建、日辰、旬空、六神
 */

const LIUYAO_CALENDAR = (() => {

  const STEMS = ["甲","乙","丙","丁","戊","己","庚","辛","壬","癸"];
  const BRANCHES = ["子","丑","寅","卯","辰","巳","午","未","申","酉","戌","亥"];

  const GANZHI = Array.from(
    {length:60},
    (_,i) => STEMS[i%10] + BRANCHES[i%12]
  );

  const LIU_SHEN = [
    "青龙","朱雀","勾陈","螣蛇","白虎","玄武"
  ];

  function normalizeDate(input) {

    if (input instanceof Date) {
      if (Number.isNaN(input.getTime())) {
        throw new Error("日期无效");
      }
      return input;
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(input)) {
      throw new Error("日期格式必须为 YYYY-MM-DD");
    }

    const [y,m,d] = input.split("-").map(Number);

    const date = new Date(Date.UTC(y,m-1,d,12));

    if (
      date.getUTCFullYear() !== y ||
      date.getUTCMonth() !== m-1 ||
      date.getUTCDate() !== d
    ) {
      throw new Error("日期无效");
    }

    return date;
  }

  function julianDay(y,m,d) {

    if (m <= 2) {
      y--;
      m += 12;
    }

    const a = Math.floor(y/100);
    const b = 2-a+Math.floor(a/4);

    return Math.floor(365.25*(y+4716))
      + Math.floor(30.6001*(m+1))
      + d+b-1524;
  }

  // 日干支
  function getDayGanzhi(input) {

    const date = normalizeDate(input);

    const jd = julianDay(
      date.getUTCFullYear(),
      date.getUTCMonth()+1,
      date.getUTCDate()
    );

    const index = ((jd-2451551)%60+60)%60;

    return {
      index,
      ganzhi:GANZHI[index],
      stem:STEMS[index%10],
      branch:BRANCHES[index%12]
    };
  }

  // 太阳视黄经
  function solarLongitude(date) {

    const jd = date.getTime()/86400000+2440587.5;
    const t = (jd-2451545)/36525;

    const L0 = (
      280.46646+
      t*(36000.76983+0.0003032*t)
    )%360;

    const M = (
      357.52911+
      t*(35999.05029-0.0001537*t)
    )*Math.PI/180;

    const C =
      (1.914602-t*(0.004817+0.000014*t))*Math.sin(M)
      +0.019993*Math.sin(2*M)
      +0.000289*Math.sin(3*M);

    const omega = (125.04-1934.136*t)*Math.PI/180;

    return (
      (L0+C-0.00569-0.00478*Math.sin(omega))%360+360
    )%360;
  }

  // 月建
  function getMonthJian(input) {

    const date = normalizeDate(input);
    let longitude = solarLongitude(date);

    if (longitude < 285) longitude += 360;

    const months = [
      [285,"丑","小寒"],
      [315,"寅","立春"],
      [345,"卯","惊蛰"],
      [375,"辰","清明"],
      [405,"巳","立夏"],
      [435,"午","芒种"],
      [465,"未","小暑"],
      [495,"申","立秋"],
      [525,"酉","白露"],
      [555,"戌","寒露"],
      [585,"亥","立冬"],
      [615,"子","大雪"]
    ];

    let result = months[0];

    for (const month of months) {
      if (longitude >= month[0]) result = month;
    }

    return {
      branch:result[1],
      name:result[1]+"月",
      jieqi:result[2],
      solarLongitude:Number(longitude%360).toFixed(4)
    };
  }

  // 旬空
  function getXunKong(dayGanzhi) {

    const index = typeof dayGanzhi === "number"
      ? dayGanzhi
      : GANZHI.indexOf(dayGanzhi);

    if (index < 0 || index >= 60) {
      throw new Error("日干支无效");
    }

    const start = Math.floor(index/10)*10;

    const first = BRANCHES[(start%12+10)%12];
    const second = BRANCHES[(start%12+11)%12];

    return {
      xun:GANZHI[start]+"旬",
      branches:[first,second],
      text:first+second
    };
  }

  // 六神
  function getLiuShen(dayStem) {

    const index = STEMS.indexOf(dayStem);

    if (index < 0) {
      throw new Error("日干无效");
    }

    const starts = [
      0,0,1,1,2,3,4,4,5,5
    ];

    const start = starts[index];

    return Array.from({length:6},(_,i)=>({
      position:i+1,
      name:LIU_SHEN[(start+i)%6]
    }));
  }

  // 完整历法信息
  function build(input) {

    const date = normalizeDate(input);

    const day = getDayGanzhi(date);
    const month = getMonthJian(date);
    const xunKong = getXunKong(day.index);
    const liuShen = getLiuShen(day.stem);

    return {

      engine:"QINTIANJIAN-LIUYAO-CALENDAR",
      version:"1.0",

      date:date.toISOString(),

      monthJian:month,

      dayChen:{
        ganzhi:day.ganzhi,
        stem:day.stem,
        branch:day.branch
      },

      xunKong,

      liuShen,

      audit:{
        dayGanzhiAnchor:"2000-01-07 甲子日",
        monthRule:"太阳视黄经节月法",
        liuShenRule:"日干定六神"
      }

    };
  }

  return {
    build,
    getDayGanzhi,
    getMonthJian,
    getXunKong,
    getLiuShen,
    solarLongitude
  };

})();

if (typeof module !== "undefined") {
  module.exports = LIUYAO_CALENDAR;
}

if (typeof window !== "undefined") {
  window.LIUYAO_CALENDAR = LIUYAO_CALENDAR;
}
