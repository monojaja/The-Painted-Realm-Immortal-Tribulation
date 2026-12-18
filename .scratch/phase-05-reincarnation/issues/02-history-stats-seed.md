---
labels: [ready-for-human]
priority: P0
size: L
---

# 02: 轮回录、四脉统计与命盘种子

**规格：** 轮回有痕 · REC-01～REC-06、用户故事 7～12、27～29、32

**背景：** 结算后没有对局摘要，四脉没有各自里程碑；种子只存在于测试用 `setRng`，玩家看不到、复制不了也指定不了（Q61/Q62）。需要在不改变道行公式与测试随机注入的前提下，让每局留下可回看、可复现的痕迹。

**What to build:** 结算时写入一条最多 40 条的轮回录摘要并累加全局/四脉统计；山门新增「轮回录」模态（含轮回录页签与种子展示）及已得荣誉计数入口；每局确定并展示 32 位命盘种子（山门可输入指定、结算可复制），随机种子在开局驱动既有 `rng()` 接缝，测试 `setRng(seed)` 注入的序列保持完全不变。

**Blocked by:** 01

**Status:** ready-for-human

## 验收标准

- [x] 每局结算（道成/道陨）只追加一条历史摘要：脉、难度、止步/到达章节、胜负、斩妖、存活、重境、道行、种子、指定标记、遗物数、融合数、时间；超过 40 条丢最旧；重复打开结算、重开、刷新不重复记录。
- [x] 累计统计与四脉 `byClass` 里程碑（局数、通关、最高章、单局最高斩妖、最快通关）正确累加，不改变道行发放公式与数值。
- [x] 山门「轮回录」按钮打开模态，含 轮回录/道藏/成就/存档 四个页签；页签可点击切换并维护 `aria-selected`，ESC/空白关闭、焦点进入模态，打开期间山门数字/Enter 开局快捷键不误触。
- [x] 轮回录页展示累计统计、四脉里程碑、最近对局列表（最近在前、空态文案）；窄屏可读可滚动。
- [x] 山门种子输入为空时每局随机生成 32 位种子并以 `mulberry32` 驱动 `rng()`；输入合法数字/`0x` 十六进制时按指定种子重开随机流并标记 `fixedSeed`；非法输入提示且不开局。
- [x] `I.setRng(seed)` 后调用开局/重开不重置、不覆盖已有随机流，历史种子记为注入值；未调用时不影响既有随机分布。
- [x] 结算页显示本局命盘种子（含指定标记），复制按钮成功/失败有状态提示且不消耗随机数、不改游戏状态。
- [x] 刷新后历史、统计与最近种子保留；`probe` 可只读查询历史/统计/当前种子。

## 本地验证

- 本地新增 `tests/phase5-history-seed.test.js`：多局结束（胜/负、四脉）断言历史条数、截断、统计、道行不变；遍历种子输入合法/非法；`setRng` 与随机种子对比；模态焦点/ESC/快捷键隔离；窄屏布局由浏览器检查。
- 既有快速/完整回归不新增失败；测试仅本地忽略。

**非目标：** 不承诺跨版本全随机/逐帧复现，不改变战斗 `Math.random` 调用；不实现分享链接、云存档或无尽模式。

## 实现记录

- 改了什么：`game.js` 在 `awardDao` 内通过 `recordRunStats(victory, daoGain)` 与 `evaluateAchievements()` 追加 `meta.history`（字段 `at/cls/difficulty/chapter/chapterName/victory/kills/time/level/dao/seed/fixedSeed/relics/fusions`，最多 `HISTORY_LIMIT = 40` 条）并累加 `meta.stats` 全局与 `stats.byClass` 四脉里程碑；`sanitizeHistoryEntry` / `sanitizeStats` 只接受合法字段并钳制章节与数值。新增 `parseSeedText`（十进制 `0..4294967295` 或 `0x` + 1–8 位十六进制）、`fmtSeed`、`resolveRunSeed`：`beginRun` 优先使用山门 `#seed-input` 的合法指定值并 `mulberry32(seed)` 重置 `rng`，非法输入在山门 `#seed-msg` 提示且不开局；无输入时沿用 `setRng` 注入的既有序列并标记指定，否则生成非零 32 位随机种子并重置 `rng`；`resetRun` 不覆盖种子状态。`endRun` 显示 `#end-seed` 并在 `#end-seed-copy` 提供 `navigator.clipboard` + 临时 textarea 回退复制与 `#end-seed-note` 状态提示；修复种子 `0` 被当成缺省的判定（改用 `game.runSeed || game.seedFixed`）。`index.html` 新增山门「轮回录」按钮 `#open-record-btn`、徽记 `#record-badge`、`#record-screen` 四页签模态（轮回录 / 道藏 / 成就 / 存档）；`renderRecordModal` / `recordHistoryHtml` 渲染累计统计、四脉里程碑卡（局数/通关/最高章/单局斩妖/最快通关）与最近对局列表；`openRecordModal` / `closeRecordModal` / `isRecordOpen` 接入 `screenStack`，打开期间 keydown 提前返回（Esc 关闭、数字与 Enter 不误触山门），焦点进入模态；`probe.historyState()` / `probe.saveState()` 只读查询。
- 验证方式与结果：`tests/phase5-history-seed.test.js` PASS 33/33 检查（种子输入属性与 7 类非法输入、十进制/十六进制/0 种子、随机种子、`setRng` 注入与固定序列、死亡/道成结算历史与统计、重复 `endRun` 幂等、41 局截断为 40 条、刷新持久化、模态页签/焦点/键盘隔离/Esc 与关闭按钮；探针只读与随机数不消耗）。`tests/phase5-browser.cjs` B1–B5（种子输入/非法/`0x2A5`=677/随机/暂停返乡确认）、C1–C2（模态与快捷键隔离）、D5–D6（结算种子显示与复制）、F2、N1–N3、N17–N18 与 `file://` 指定种子 77 结算刷新全部通过（浏览器 65/65）。`tests/phase5-evidence.cjs` 记录固定种子 8101 的对局摘要、统计与结算种子文本。
- 样本与限制：命盘种子只接管既有 `rng()` 接缝（支脉开放、悟道候选、重掷等），不接管全部 `Math.random` 表现与战斗判定，**不承诺跨版本逐帧或全随机复现**；`setRng` 注入序列保持原样。旧本地测试 `tests/phase3-03.test.js`（仅本地忽略）原有两处 `/fusion|gangzhen/i` 全量扫描在 v2 存档下会匹配新字段名 `stats.fusions` / `codex.fusions`，已如实收窄为「不持久化 `gangzhen` 融合状态 + 不存顶层 `fusions`/`fusionCd` + `codex.fusions` 为空」，未删减对抗断言。测试与证据仅留本地。
