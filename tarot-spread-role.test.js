const assert = require("node:assert/strict");
const tarot = require("./tarot-engine.js");
const spreads = tarot.getSpreads();
const deck = tarot.getDeck();

function rolesFor(spreadId, question = "这件事能成功吗？") {
  const spread = spreads[spreadId];
  assert.ok(spread, "spread exists: " + spreadId);
  const selected = spread.positions.map((_, i) => ({ cardId: deck[i].id, reversed: false }));
  return tarot.draw(question, spreadId, selected).cards.map(card => ({ position: card.position, role: card.positionRole }));
}

const expectations = {
  one: [["核心提示", "主题"]],
  yesno: [["整体倾向", "结果"], ["支持条件", "支持"], ["风险与建议", "阻碍"]],
  daily: [["今日主题", "主题"], ["今日挑战", "阻碍"], ["今日行动", "行动"]],
  week: [["本周主题", "阶段"], ["周一", "阶段"], ["周末", "阶段"]],
  month: [["本月主题", "阶段"]],
  year: [["一月", "阶段"], ["十二月", "阶段"]],
  travel: [["潜在变数", "阻碍"], ["备用方案与建议", "行动"]],
  safe: [["需要核实的风险", "阻碍"], ["备选计划", "行动"]],
  nextPartner: [["性格与价值观", "内在"], ["工作与生活状态", "现状"], ["相遇渠道与场景", "支持"], ["对方的恋爱表达", "他人"], ["关系中的挑战", "阻碍"], ["关系发展潜力", "结果"]],
  quarter: [["本季度主题", "阶段"], ["季度行动目标", "行动"]],
  decision7: [["选择A的短期影响", "选项"], ["选择B的隐性代价", "选项"], ["最重要的决策原则", "行动"]],
  proscons: [["选择带来的主要收益", "支持"], ["需要承担的成本", "阻碍"], ["短期影响", "阶段"], ["长期影响", "结果"], ["最重要的判断标准", "行动"]],
  goal: [["阶段行动", "行动"], ["检验进度的标准", "结果"]]
};

for (const [spreadId, pairs] of Object.entries(expectations)) {
  const actual = rolesFor(spreadId);
  for (const [position, expectedRole] of pairs) {
    const found = actual.find(x => x.position === position);
    assert.ok(found, spreadId + " contains position " + position);
    assert.equal(found.role, expectedRole, spreadId + " / " + position + " must have the correct responsibility");
  }
}

// Position responsibilities must be independent of the question wording.
const first = rolesFor("yesno", "这件事能成功吗？");
const second = rolesFor("yesno", "这件事适合我吗？");
assert.deepEqual(first, second);

// A time question must read the actual time-stage positions, not treat them as a generic outcome.
const timeReport = tarot.draw(
  "我什么时候能买到车？",
  "week",
  spreads.week.positions.map((_, i) => ({ cardId: deck[i].id, reversed: false }))
);
assert.match(timeReport.conclusion, /周|阶段|时间/);
assert.ok(timeReport.cards.every(x => x.positionRole === "阶段"));

console.log("Tarot spread position responsibility tests passed.");
