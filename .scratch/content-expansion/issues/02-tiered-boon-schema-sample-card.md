# 02: 机缘三层 schema + 卡面 + 圆满（样本卡）

**What to build:** 一条样本机缘具备三层效果与第三层圆满；升重三选一能看到脉标签、层数圆点与下一层预览；圆满后卡名加「·圆满」并有金边；自动化测试能验证三层与圆满。这张票是新机缘系统的 tracer bullet，只做一条样本卡，不改旧 19 条。

**Blocked by:** 无（可立即开始）。

**Status:** ready-for-human

- [x] 样本机缘第一次、第二次、第三次选择分别应用对应层效果；第三次触发圆满。
- [x] 卡面显示脉标签、品阶、层数圆点、当前效果与下一层预览。
- [x] 圆满后卡名显示「·圆满」、金色边框，描述切换为圆满效果。
- [x] 抽卡与层数推进可通过调试接缝复现。
- [x] 旧机缘的现有选择流程不回归。
- [x] 测试覆盖三层效果与圆满触发。

## 实现记录

- 样本卡：`sampleTiered`（试锋，剑修，凡品，3 层；第三层只做质变，不叠数值）。
- 卡面：`攻伐 · 剑修 · 凡品`、三层圆点、当前效果、下一层预览；圆满时卡名加「·圆满」并带 `data-capstone` 金边。
- 调试接缝：`upgrades`、`makeUpgradeChoices`、`grantUpgrade`、`previewUpgrade`。
- 测试：`tests/tiered-boon.test.js` 通过；`tests/levelup-exhaustion.test.js` 回归通过。
