/**
 * 钦天鉴 QINTIANJIAN
 * 六爻纳甲排盘引擎 v1.0
 *
 * 爻序：初爻 → 上爻
 * 阳爻：1
 * 阴爻：0
 */

const LIUYAO_PAIPAN = (() => {

  // 八卦：由下往上排列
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

  // 京房纳甲表
  const NAJIA = {
    "乾": {
      gan: ["甲", "壬"],
      branches: [
        ["子", "寅", "辰"],
        ["午", "申", "戌"]
      ]
    },
    "坤": {
      gan: ["乙", "癸"],
      branches: [
        ["未", "巳", "卯"],
        ["丑", "亥", "酉"]
      ]
    },
    "震": {
      gan: ["庚", "庚"],
      branches: [
        ["子", "寅", "辰"],
        ["午", "申", "戌"]
      ]
    },
    "巽": {
      gan: ["辛", "辛"],
      branches: [
        ["丑", "亥", "酉"],
        ["未", "巳", "卯"]
      ]
    },
    "坎": {
      gan: ["戊", "戊"],
      branches: [
        ["寅", "辰", "午"],
        ["申", "戌", "子"]
      ]
    },
    "离": {
      gan: ["己", "己"],
      branches: [
        ["卯", "丑", "亥"],
        ["酉", "未", "巳"]
      ]
    },
    "艮": {
      gan: ["丙", "丙"],
      branches: [
        ["辰", "午", "申"],
        ["戌", "子", "寅"]
      ]
    },
    "兑": {
      gan: ["丁", "丁"],
      branches: [
        ["巳", "卯", "丑"],
        ["亥", "酉", "未"]
      ]
    }
  };

  function getTrigram(bits) {
    const key = bits.join("");
    return TRIGRAMS[key] || null;
  }

  function getHexagram(lines) {
    if (!Array.isArray(lines) || lines.length !== 6) {
      throw new Error("必须提供六条爻");
    }

    const lowerBits = lines.slice(0, 3);
    const upperBits = lines.slice(3, 6);

    const lower = getTrigram(lowerBits);
    const upper = getTrigram(upperBits);

    return {
      lower,
      upper,
      lowerBits,
      upperBits
    };
  }

  const BRANCH_ELEMENTS = {
    "子": "水", "丑": "土", "寅": "木", "卯": "木", "辰": "土", "巳": "火",
    "午": "火", "未": "土", "申": "金", "酉": "金", "戌": "土", "亥": "水"
  };

  function getNaJia(lines) {
    const result = [];

    for (let i = 0; i < 6; i++) {
      const group = i < 3 ? 0 : 1;
      const index = i % 3;

      const bits = group === 0
        ? lines.slice(0, 3)
        : lines.slice(3, 6);

      const trigram = getTrigram(bits);
      const table = NAJIA[trigram.name];
      const branch = table.branches[group][index];

      result.push({
        position: i + 1,
        trigram: trigram.name,
        gan: table.gan[group],
        branch,
        element: BRANCH_ELEMENTS[branch],
        yinYang: lines[i] === 1 ? "阳" : "阴"
      });
    }

    return result;
  }

  function getMutual(lines) {
    // 互卦下卦：二、三、四爻
    // 互卦上卦：三、四、五爻
    const mutualLines = [
      lines[1],
      lines[2],
      lines[3],
      lines[2],
      lines[3],
      lines[4]
    ];

    return {
      lines: mutualLines,
      ...getHexagram(mutualLines)
    };
  }

  function build(lines) {
    if (!Array.isArray(lines) || lines.length !== 6) {
      throw new Error("六爻数据格式错误");
    }

    const mainLines = lines.map(line => {
      if (typeof line === "number") {
        if (![0, 1].includes(line)) {
          throw new Error("爻值只能是0或1");
        }
        return line;
      }

      if (![6, 7, 8, 9].includes(line.value)) {
        throw new Error("无效的六爻数值");
      }

      return line.value % 2 === 1 ? 1 : 0;
    });

    const changedLines = lines.map((line, i) => {
      const value = typeof line === "number"
        ? line
        : line.value;

      if (value === 6) return 1;
      if (value === 9) return 0;

      return mainLines[i];
    });

    const main = getHexagram(mainLines);
    const changed = getHexagram(changedLines);

    return {
      engine: "QINTIANJIAN-LIUYAO-PAIPAN",
      version: "1.0",

      main: {
        name: "主卦",
        lines: mainLines,
        ...main,
        najia: getNaJia(mainLines)
      },

      changed: {
        name: "变卦",
        lines: changedLines,
        ...changed,
        najia: getNaJia(changedLines)
      },

      mutual: {
        name: "互卦",
        ...getMutual(mainLines)
      },

      movingLines: lines
        .map((line, i) => ({
          value: typeof line === "number"
            ? line
            : line.value,
          position: i + 1
        }))
        .filter(x => x.value === 6 || x.value === 9)
        .map(x => x.position)
    };
  }

  return {
    build,
    getTrigram,
    getHexagram,
    getNaJia,
    getMutual
  };

})();

if (typeof module !== "undefined") {
  module.exports = LIUYAO_PAIPAN;
}

if (typeof window !== "undefined") {
  window.LIUYAO_PAIPAN = LIUYAO_PAIPAN;
}
