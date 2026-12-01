/**
 * 钦天鉴 QINTIANJIAN 多流派六爻规则引擎架构 v0.1
 * 本阶段只建立可审计的规则注册、来源状态和并列运行接口。
 * 不把共同基础分析冒充任何单一古籍流派的完整断法。
 */
(function(root){
  "use strict";
  const VERSION="0.1.0";
  const STATUS={VERIFIED:"verified",PROVISIONAL:"provisional",TODO:"not_implemented"};
  const SOURCES=[
    {id:"jingfang-najia",title:"京房纳甲体系",scope:"纳甲、八宫、世应、六亲等基础结构",status:STATUS.PROVISIONAL,note:"基础排盘模块已有实现；仍需逐项校勘历法与装卦细节。"},
    {id:"huozhulin",title:"《火珠林》",scope:"以纳甲、六亲及生克制化为核心的卜筮传统",status:STATUS.TODO,note:"尚未建立独立规则包，不宣称已实现。"},
    {id:"zengshan-buyi",title:"《增删卜易》",scope:"用神、原神忌神、月日旺衰、动变及应期等",status:STATUS.TODO,note:"尚待按可靠版本逐条校勘并实现。"},
    {id:"bushi-zhengzong",title:"《卜筮正宗》",scope:"传统六爻取用、断卦与应期规则",status:STATUS.TODO,note:"尚待独立规则包与测试。"},
    {id:"huangjin-ce",title:"《黄金策》",scope:"六爻断卦歌诀及事项取象传统",status:STATUS.TODO,note:"尚待原文核对、语义拆解与边界测试。"}
  ];
  const ZENGSHAN_PACKAGE={id:"zengshan-buyi",title:"《增删卜易》独立规则包",status:STATUS.PROVISIONAL,module:"./liuyao-zengshan-buyi.js",coverage:["元神、忌神、仇神的生克关系与有力/无力因素","旬空：旺空、动空、日月动爻生扶、冲空与出空线索","月破：月令相冲、动爻月破及出月/填实/逢合观察","伏神：用神不现时的飞伏审查入口"],notCovered:["各类占事完整专章断法","所有进退神、反吟伏吟、三刑合局的完整校勘","具体应期的自动定日"],sourceNotes:["《增删卜易》用神、元神、忌神相关章节","《增删卜易》旬空章","《增删卜易》月破、伏神章","《增删卜易》应期总注"],note:"首批规则以可核查的条件提示为主；不把单项条件折算成吉凶分数，需逐条校勘后才能升为 verified。"};\n  const COMMON_RULES=[
    {id:"core.hexagram",name:"卦体与动变结构",source:"共同排盘基础",status:STATUS.PROVISIONAL},
    {id:"core.najia",name:"纳甲与六亲",source:"京房纳甲传统",status:STATUS.PROVISIONAL},
    {id:"core.shi-ying",name:"世应定位",source:"八宫卦体系",status:STATUS.PROVISIONAL},
    {id:"core.calendar",name:"月建、日辰、旬空",source:"历法与纳甲基础",status:STATUS.PROVISIONAL},
    {id:"core.hidden-lines",name:"伏神飞神",source:"纳甲卜筮传统",status:STATUS.PROVISIONAL},
    {id:"core.moving-lines",name:"动爻与变爻",source:"纳甲卜筮传统",status:STATUS.PROVISIONAL}
  ];
  function clone(x){return JSON.parse(JSON.stringify(x));}
  function listSchools(){return SOURCES.map(clone);}
  function listCommonRules(){return COMMON_RULES.map(clone);}
  function audit(report){
    const implemented=COMMON_RULES.filter(x=>x.status!==STATUS.TODO).length;
    return {
      engineVersion:VERSION,
      mode:"auditable-multi-school-foundation",
      currentReportAvailable:!!report,
      commonFoundation:{implementedOrProvisional:implemented,total:COMMON_RULES.length,rules:listCommonRules()},
      schoolPackages:listSchools().map(x=>x.id==="zengshan-buyi"?{...x,implementedPackage:clone(ZENGSHAN_PACKAGE)}:x),\n      rulePackages:[clone(ZENGSHAN_PACKAGE)],
      conclusions:[],
      conflicts:[],
      limitations:[
        "当前旧版报告是共同证据辅助分析，不代表《增删卜易》《卜筮正宗》等任何一派的完整独立断卦。",
        "尚未完成的流派不生成伪造结论；不同流派规则完成后分别运行，不做简单平均。",
        "历法精确交节、时区、子初换日及真太阳时仍需单独校准。"
      ]
    };
  }
  function compare(report){
    const result=audit(report);
    result.currentReportSummary=report?{
      useGod:report.useGod||"待明确",
      directAnswer:report.directAnswer||"",
      likelihood:report.likelihood||"",
      note:"此为现有共同报告引擎输出，不归属于某一已完成流派。"
    }:null;
    return result;
  }
  root.LIUYAO_SCHOOLS={version:VERSION,status:STATUS,listSchools,listCommonRules,audit,compare,rulePackages:()=>[clone(ZENGSHAN_PACKAGE)]};
  if(typeof module!=="undefined"&&module.exports)module.exports=root.LIUYAO_SCHOOLS;
})(typeof window!=="undefined"?window:globalThis);
