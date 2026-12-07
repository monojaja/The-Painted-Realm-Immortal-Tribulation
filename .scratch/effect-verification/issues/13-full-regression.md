---
labels: [ready-for-agent]
---

# 13: 全量端到端与回归收尾

**What to build:** 三脉固定种子的完整对局验证在 5 分钟内跑通，七条修复都有防复发测试，现有测试与卡面快照全部通过，声明式效果注册表的架构决策有 ADR 记录。整套验证机制可以稳定地每次改完代码后运行。

**Blocked by:** 05（文案模板化 · 全量迁移与快照）、06（流派元数据与池过滤一致性）、07（归因记录与伤害类型贯通）、08（快集门禁与可读报告）、09（修复 · 雷骨圆满护盾）、10（修复 · 只写不读字段接入）、11（修复 · 命中计数语义）、12（修复 · 倍率口径）

**Status:** done

- [x] 全量验证（A+B+C+D）在 5 分钟内完成，超时视为失败。
- [x] 三脉 × 固定种子的端到端指标与基线比较，容差在任务单中写明；无意外回归。
- [x] 七条缺陷各自有独立防复发测试，逐条可验证。
- [x] 现有 9 个可执行测试全部通过（含 balance-smoke；`balance-diag.js` 为诊断脚本，不产出 pass/fail）。
- [x] 201 条机缘卡面文本快照通过（缺陷修复导致的文案变化除外）。
- [x] 道基面板读数与 `probe.snapshot()` 对应字段一致。
- [x] `unknown` 归因比例不超过约定阈值，并在报告中可见。
- [x] 声明式效果注册表、单一调试面接缝、归因默认关闭三项决策写入 ADR。
- [x] 关闭诊断开关时，完整对局行为与基线一致，无性能可观测差异。
- [x] 快集与全量集共用同一套断言，仅覆盖范围不同。

## 验收记录

- 全量：`node tests/run-tests.js --full --markdown`，23 个测试文件、1625 个断言，123.8 秒。
- 快集：`node tests/run-tests.js --fast`，14 个测试文件、402 个断言，4.9 秒。
- 七条缺陷与防复发测试：
  1. 雷骨圆满护盾 → `thunder-shield.test.js`
  2. 闪避无敌只写 → `write-only-fields.test.js`
  3. 霜寒强度只写 → `write-only-fields.test.js`
  4. 每第 5 次命中 → `hit-counting.test.js`
  5. 三罡共用标记 → `multiplier-semantics.test.js`
  6. 秘品权重翻倍口径 → `multiplier-semantics.test.js`
  7. 每第 4 次命中双倍 → `hit-counting.test.js`
- 未知伤害类型：静态审计 0 / 19（阈值 5%），快集与全量报告均打印。
- ADR：`docs/adr/0005-effect-verification-seam.md` 同时记录单一接缝、声明式注册表、归因默认关闭与文案模板化四项决策。
