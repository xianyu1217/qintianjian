/**
 * 钦天鉴 QINTIANJIAN
 * 六爻八宫、六亲、世应、伏神引擎
 * Version 1.0
 *
 * 依照京房八宫通行规则
 * 爻序：初爻 → 上爻
 */

const LIUYAO_BAGONG = (() => {

  // 八卦二进制，均按初爻至三爻排列
  const TRIGRAMS = {
    "111": { name: "乾", element: "金" },
    "110": { name: "兑", element: "金" },
    "101": { name: "离", element: "火" },
    "100": { name: "震", element: "木" },
    "011": { name: "巽", element: "木" },
    "010": { name: "坎", element: "水" },
    "001": { name: "艮", element: "土" },
    "000": { name: "坤", element: "土" }
  };

  // 六十四卦名称表
  // 行为上卦，列为下卦
  const TRIGRAM_ORDER = [
    "乾", "兑", "离", "震",
    "巽", "坎", "艮", "坤"
  ];

  const HEXAGRAM_NAMES = [
    ["乾为天", "天泽履", "天火同人", "天雷无妄", "天风姤", "天水讼", "天山遁", "天地否"],
    ["泽天夬", "兑为泽", "泽火革", "泽雷随", "泽风大过", "泽水困", "泽山咸", "泽地萃"],
    ["火天大有", "火泽睽", "离为火", "火雷噬嗑", "火风鼎", "火水未济", "火山旅", "火地晋"],
    ["雷天大壮", "雷泽归妹", "雷火丰", "震为雷", "雷风恒", "雷水解", "雷山小过", "雷地豫"],
    ["风天小畜", "风泽中孚", "风火家人", "风雷益", "巽为风", "风水涣", "风山渐", "风地观"],
    ["水天需", "水泽节", "水火既济", "水雷屯", "水风井", "坎为水", "水山蹇", "水地比"],
    ["山天大畜", "山泽损", "山火贲", "山雷颐", "山风蛊", "山水蒙", "艮为山", "山地剥"],
    ["地天泰", "地泽临", "地火明夷", "地雷复", "地风升", "地水师", "地山谦", "坤为地"]
  ];

  // 五行生克关系
  const ELEMENTS = {
    "金": {
      generates: "水",
      generatedBy: "土",
      controls: "木",
      controlledBy: "火"
    },
    "木": {
      generates: "火",
      generatedBy: "水",
      controls: "土",
      controlledBy: "金"
    },
    "水": {
      generates: "木",
      generatedBy: "金",
      controls: "火",
      controlledBy: "土"
    },
    "火": {
      generates: "土",
      generatedBy: "木",
      controls: "金",
      controlledBy: "水"
    },
    "土": {
      generates: "金",
      generatedBy: "火",
      controls: "水",
      controlledBy: "木"
    }
  };

  const BRANCH_ELEMENTS = {
    "子": "水",
    "丑": "土",
    "寅": "木",
    "卯": "木",
    "辰": "土",
    "巳": "火",
    "午": "火",
    "未": "土",
    "申": "金",
    "酉": "金",
    "戌": "土",
    "亥": "水"
  };

  // 京房八宫顺序
  const PALACES = [
    { name: "乾宫", trigram: "乾", element: "金" },
    { name: "兑宫", trigram: "兑", element: "金" },
    { name: "离宫", trigram: "离", element: "火" },
    { name: "震宫", trigram: "震", element: "木" },
    { name: "巽宫", trigram: "巽", element: "木" },
    { name: "坎宫", trigram: "坎", element: "水" },
    { name: "艮宫", trigram: "艮", element: "土" },
    { name: "坤宫", trigram: "坤", element: "土" }
  ];

  const PALACE_TYPES = [
    "本宫",
    "一世",
    "二世",
    "三世",
    "四世",
    "五世",
    "游魂",
    "归魂"
  ];

  const SHI_POSITIONS = [6, 1, 2, 3, 4, 5, 4, 3];

  // 获取八卦
  function getTrigram(bits) {
    return TRIGRAMS[bits.join("")] || null;
  }

  // 获取六十四卦名称
  function getHexagramName(lines) {
    const lower = getTrigram(lines.slice(0, 3));
    const upper = getTrigram(lines.slice(3, 6));

    if (!lower || !upper) {
      throw new Error("无法识别上下卦");
    }

    const upperIndex = TRIGRAM_ORDER.indexOf(upper.name);
    const lowerIndex = TRIGRAM_ORDER.indexOf(lower.name);

    return HEXAGRAM_NAMES[upperIndex][lowerIndex];
  }

  // 生成某个八宫的八个卦
  function generatePalace(baseBits) {
    const sequence = [];

    let current = [...baseBits, ...baseBits];

    // 本宫
    sequence.push([...current]);

    // 一世至五世：从初爻依次翻变
    for (let i = 0; i < 5; i++) {
      current = [...current];
      current[i] = current[i] === 1 ? 0 : 1;
      sequence.push([...current]);
    }

    // 游魂：从五世退回第四爻
    current = [...current];
    current[3] = current[3] === 1 ? 0 : 1;
    sequence.push([...current]);

    // 归魂：下卦恢复本宫
    current = [...current];

    for (let i = 0; i < 3; i++) {
      current[i] = baseBits[i];
    }

    sequence.push([...current]);

    return sequence;
  }

  // 建立六十四卦归宫索引
  function buildPalaceIndex() {
    const index = {};

    for (const palace of PALACES) {
      const baseBits = Object.keys(TRIGRAMS)
        .find(key => TRIGRAMS[key].name === palace.trigram)
        .split("")
        .map(Number);

      const sequence = generatePalace(baseBits);

      sequence.forEach((bits, i) => {
        const key = bits.join("");

        index[key] = {
          palace: palace.name,
          palaceTrigram: palace.trigram,
          palaceElement: palace.element,
          type: PALACE_TYPES[i],
          palaceIndex: i + 1,
          shi: SHI_POSITIONS[i],
          ying: ((SHI_POSITIONS[i] + 2) % 6) + 1
        };
      });
    }

    return index;
  }

  const PALACE_INDEX = buildPalaceIndex();

  // 根据卦宫五行确定六亲
  function getRelative(palaceElement, branch) {
    const branchElement = BRANCH_ELEMENTS[branch];

    if (!branchElement) {
      throw new Error("未知地支：" + branch);
    }

    const relation = ELEMENTS[palaceElement];

    if (branchElement === palaceElement) {
      return "兄弟";
    }

    if (branchElement === relation.generatedBy) {
      return "父母";
    }

    if (branchElement === relation.generates) {
      return "子孙";
    }

    if (branchElement === relation.controls) {
      return "妻财";
    }

    if (branchElement === relation.controlledBy) {
      return "官鬼";
    }

    throw new Error("六亲关系计算失败");
  }

  // 获取八宫信息
  function getPalace(lines) {
    const key = lines.join("");
    const result = PALACE_INDEX[key];

    if (!result) {
      throw new Error("无法识别该卦的八宫归属");
    }

    return { ...result };
  }

  // 给每一爻添加六亲
  function attachRelatives(lines, najia, palaceElement) {
    return lines.map((line, index) => ({
      position: index + 1,
      yinYang: line === 1 ? "阳" : "阴",
      gan: najia[index].gan,
      branch: najia[index].branch,
      element: BRANCH_ELEMENTS[najia[index].branch],
      relative: getRelative(
        palaceElement,
        najia[index].branch
      )
    }));
  }

  // 计算伏神与飞神
  function getFuShen(mainLines, mainNajia, palaceElement, palaceTrigram) {

    const baseBits = Object.keys(TRIGRAMS)
      .find(key => TRIGRAMS[key].name === palaceTrigram)
      .split("")
      .map(Number);

    const pureLines = [...baseBits, ...baseBits];

    const najiaModule = require("./liuyao-paipan.js");

    const pureNajia = najiaModule.getNaJia(pureLines);

    const mainRelatives = mainNajia.map(item =>
      getRelative(palaceElement, item.branch)
    );

    const pureRelatives = pureNajia.map(item =>
      getRelative(palaceElement, item.branch)
    );

    const allRelatives = [
      "父母",
      "兄弟",
      "子孙",
      "妻财",
      "官鬼"
    ];

    const missing = allRelatives.filter(
      relative => !mainRelatives.includes(relative)
    );

    return missing.map(relative => {
      const index = pureRelatives.indexOf(relative);

      if (index < 0) return null;

      return {
        relative,
        position: index + 1,
        gan: pureNajia[index].gan,
        branch: pureNajia[index].branch,
        element: BRANCH_ELEMENTS[pureNajia[index].branch],
        flyingLine: mainNajia[index].branch,
        flyingRelative: mainRelatives[index]
      };
    }).filter(Boolean);
  }

  // 完整八宫排盘
  function build(lines) {

    const paipanModule = require("./liuyao-paipan.js");

    const base = paipanModule.build(lines);

    const mainLines = base.main.lines;
    const changedLines = base.changed.lines;

    const palace = getPalace(mainLines);

    const mainName = getHexagramName(mainLines);
    const changedName = getHexagramName(changedLines);

    const mainYao = attachRelatives(
      mainLines,
      base.main.najia,
      palace.palaceElement
    );

    const changedYao = attachRelatives(
      changedLines,
      base.changed.najia,
      palace.palaceElement
    );

    // 标记世爻、应爻
    mainYao.forEach(yao => {
      yao.isShi = yao.position === palace.shi;
      yao.isYing = yao.position === palace.ying;
    });

    // 计算伏神
    const fuShen = getFuShen(
      mainLines,
      base.main.najia,
      palace.palaceElement,
      palace.palaceTrigram
    );

    return {
      engine: "QINTIANJIAN-LIUYAO-BAGONG",
      version: "1.0",

      hexagram: {
        name: mainName,
        lines: mainLines
      },

      changedHexagram: {
        name: changedName,
        lines: changedLines
      },

      palace,

      shiYing: {
        shi: palace.shi,
        ying: palace.ying
      },

      mainYao,
      changedYao,
      fuShen,

      movingLines: base.movingLines,

      audit: {
        palaceRule: "京房八宫",
        relativeRule: "卦宫五行定六亲",
        shiYingRule: "世应相隔三位",
        fuShenRule: "本宫纯卦同位取伏神",
        source: "QINTIANJIAN internal calculation"
      }
    };
  }

  return {
    build,
    getHexagramName,
    getPalace,
    getRelative,
    generatePalace
  };

})();

if (typeof module !== "undefined") {
  module.exports = LIUYAO_BAGONG;
}
