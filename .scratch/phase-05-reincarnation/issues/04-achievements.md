---
labels: [ready-for-human]
priority: P1
size: M
---

# 04: 成就与四脉修行里程碑

**规格：** 轮回有痕 · ACH-01～ACH-04、用户故事 8、17、18

**背景：** 路线图Ⅴ要求成就侧重玩法探索与挑战，奖励荣誉、外观、新选择或一次性道行（Q57），不设签到/体力/限时（Q58）；四脉共享道行，但各自记录修行里程碑（Q53）。为不稀释道行收益与核心构筑，本期成就只授予荣誉印章。

**What to build:** 冻结成就表与自动判定：结算写入统计与历史后评估 9 项成就（初入墨境、五章道成、四脉同证、百妖斩、千妖斩、剑冢留痕、二劫已渡、融会贯通、博览群法），新达成写入 `meta.achievements`；轮回录「成就」页展示已得/总数与条目，荣誉计数显示在入口与轮回录头部；不改道行、解锁或战斗数值。

**Blocked by:** 02（历史/统计/轮回录界面）、03（道藏计数成就）

**Status:** ready-for-human

## 验收标准

- [x] 成就定义单一冻结来源（id、名、单字印、说明、条件文案），覆盖上述 9 项；不新增资源/货币。
- [x] 结算后按统计/历史/道藏自动判定新成就并记录时间戳；同一结算重复调用或重开不会重复判定写乱时间；未达条件不授予。
- [x] 成就只展示荣誉，不修改 `dao`、`unlocks`、难度系数、掉落或战斗行为。
- [x] 成就页显示每项名称、条件、印章与状态（已得时间或未得），顶部显示已得/总数；轮回录入口/头部可见荣誉计数。
- [x] 导入/刷新后成就保留；清洗只保留已定义 id 与合法时间戳。
- [x] 空档/旧档加载不误发成就，首次真实结算才触发「初入墨境」等对应项。

## 本地验证

- 本地新增 `tests/phase5-achievements.test.js`：构造结算/导入/清洗场景断言各成就与道行不变、DOM 文案与计数、刷新持久化。
- 全部既有测试不新增失败；测试仅本地忽略。

**非目标：** 不给成就发道行或永久属性；不做每日/限时/签到；不做称号选择或外观商店（可留待后续）。

## 实现记录

- 改了什么：`game.js` 新增冻结的 `ACHIEVEMENTS` 表（9 项：`firstRun` 初入墨境、`firstVictory` 五章道成、`fourSchools` 四脉同证、`slayer100` 百妖斩、`slayer1000` 千妖斩、`tombReach` 剑冢留痕、`tier2Clear` 二劫已渡、`fusionFirst` 融会贯通、`codexCollector` 博览群法），每项含 `id/name/glyph/desc`；`evaluateAchievements()` 在 `recordRunStats` 写完历史与统计后按固定顺序判定，仅对新达成项写入 `meta.achievements[id] = Date.now()`（已有时间戳不覆盖），不发道行、不改解锁/难度/掉落/战斗数值；`sanitizeAchievements` 只保留已定义 id 且时间戳为正有限数或布尔 `true`（修复早期把非法时间戳强转为 `1` 的问题，现丢弃无效值），未知 id 丢弃。轮回录成就页 `recordAchievementsHtml` 显示 `已得/9`、只授荣誉说明、每项印章/名称/条件/`已得 · 日期` 或 `未得`；山门 `#record-badge` 与轮回录头部显示荣誉计数 `x/9`（无已得时隐藏）；`probe.achievementState()` 只读返回 `earned/total/list`。四脉里程碑在轮回录页按 `stats.byClass` 展示（局数/通关/最高章/单局最高斩妖/最快通关）。
- 验证方式与结果：`tests/phase5-achievements.test.js` PASS 23/23 检查（9 项定义与初始 0/9、旧档不误发、首次道陨仅 `firstRun`、重复 `endRun` 时间戳稳定、二劫通关解锁 `firstVictory/tier2Clear/tombReach` 且道行公式不变、四脉同证、百妖/千妖、首次融合在结算时授予、60 条机缘 `codexCollector`、全 9 项与徽记 9/9、刷新与脏数据导入清洗）。`tests/phase5-browser.cjs` C5（9 项全列 0/9 与只授荣誉说明）、D4/D7（固定种子 8101 结算后 3/9：`firstRun/fusionFirst/slayer100`）、F3（HTTP 刷新后成就页 3/9 与 ID）、N5（窄屏 9 项无溢出）通过；`tests/phase5-evidence.cjs` 记录结算后 `achievements` 与 `earnedList`。
- 样本与限制：成就纯荣誉，无道行/永久属性/每日或限时；导入中 `true` 会按设定记录为当前时间戳（视为已得），非法字符串/负数/未知 id 被丢弃；不新增称号选择、外观商店或资源。
