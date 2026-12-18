/**
 * 钦天鉴 QINTIANJIAN
 * 六爻铜钱起卦基础引擎 v1.0
 *
 * 说明：
 * 6、7、8、9 分别代表老阴、少阳、少阴、老阳。
 * 从初爻到上爻依次记录。
 */

const LIUYAO = {
  YAO: {
    OLD_YIN: 6,
    YOUNG_YANG: 7,
    YOUNG_YIN: 8,
    OLD_YANG: 9
  },

  // 三枚铜钱：正面记3，反面记2；使用浏览器/运行时密码学随机源。
  tossCoins() {
    const coins = Array.from(
      { length: 3 },
      () => { if (!globalThis.crypto || typeof globalThis.crypto.getRandomValues !== "function") throw new Error("当前环境不支持安全随机数，已停止摇卦；请使用支持 Web Crypto 的浏览器。"); const bit = new Uint8Array(1); do { globalThis.crypto.getRandomValues(bit); } while (bit[0] >= 254); return (bit[0] % 2) === 0 ? 2 : 3; }
    );

    return {
      coins,
      value: coins.reduce((sum, n) => sum + n, 0)
    };
  },

  // 连续摇六次，第一次为初爻
  cast() {
    const lines = [];

    for (let i = 0; i < 6; i++) {
      const toss = this.tossCoins();

      lines.push({
        position: i + 1,
        value: toss.value,
        coins: toss.coins,
        name: this.lineName(toss.value),
        yinYang: toss.value % 2 === 1 ? '阳' : '阴',
        moving: toss.value === 6 || toss.value === 9
      });
    }

    return this.analyze(lines);
  },

  lineName(value) {
    return {
      6: '老阴',
      7: '少阳',
      8: '少阴',
      9: '老阳'
    }[value] || '未知';
  },

  analyze(lines) {
    const main = lines.map(line =>
      line.yinYang === '阳' ? 1 : 0
    );

    const changed = lines.map(line => {
      if (line.value === 6) return 1;
      if (line.value === 9) return 0;
      return line.yinYang === '阳' ? 1 : 0;
    });

    const movingLines = lines
      .filter(line => line.moving)
      .map(line => line.position);

    return {
      engine: 'QINTIANJIAN-LIUYAO',
      version: '1.0',
      lines,
      main,
      changed,
      movingLines,
      createdAt: new Date().toISOString()
    };
  }
};

if (typeof module !== 'undefined') {
  module.exports = LIUYAO;
}

if (typeof window !== "undefined") {
  window.LIUYAO = LIUYAO;
}
