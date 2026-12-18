---
labels: [ready-for-human]
priority: P0
size: L
---

# 01: 存档结构 v2、迁移备份、导入导出与损坏保护

**规格：** 轮回有痕 · SAV-01～SAV-08、用户故事 1～6、29、31

**背景：** 现有 `ink-rogue-save-v1` 是无版本 JSON，读取时只合并 `unlocks/best` 的默认值，损坏时静默回落，清档直接删除，没有导出/导入或备份。路线图Ⅴ要求任何持久化扩展之前先验证旧档迁移、备份与失败恢复（Q104），并支持本地导出、迁移前备份且不静默清除旧进度（Q64）。

**What to build:** 给存档加 `saveVersion: 2` 与 `sanitizeMeta` 单一清洗入口，默认值补齐 `stats`、`history`、`codex`、`achievements`，旧 v1 字段原样保留；旧档首次读取时先写备份键再迁移；损坏原文复制到专属损坏键并在山门提示；轮回录「存档」页提供导出文本、复制、二次确认导入与还原备份，清档前也保留备份。新增只读 `probe.saveState()`。

**Blocked by:** 无（可立即开始）

**Status:** ready-for-human

## 验收标准

- [x] `defaultMeta()` 新增 `saveVersion:2`、`stats`（含四脉 `byClass`）、`history:[]`、`codex` 四类空数组、`achievements:{}`，旧字段与默认值不变。
- [x] 旧 v1 存档（无版本号/新字段）加载后道行、解锁、难度、最佳纪录、通关统计原样保留；首次迁移前把原始文本写入 `ink-rogue-save-v1-backup`，不覆盖已有最早备份。
- [x] 损坏 JSON / 非对象存档：不删除或改写主键原文，复制到 `ink-rogue-save-v1-corrupt`，内存回落默认值并标记问题；山门可见提示。
- [x] 清洗入口只接受已知字段与合法范围/枚举/注册表 id，拒绝负值、NaN、未知难度、非法历史/成就/道藏内容。
- [x] 导出文本为带 format/version/exportedAt/meta 的 JSON；导入接受包装或裸 meta，校验失败不改任何 localStorage，成功前二次确认并先备份当前主键；还原备份同样先备份当前主键。
- [x] 清档前保留主键备份并清除检查点；清档后既有默认态与偏好重置行为不变。
- [x] 轮回录「存档」页有只读状态、`textarea#save-io-text`、导出/复制/导入/还原按钮与状态消息，高代价操作需确认；按钮原生可聚焦。
- [x] `probe.saveState()` 只读给出结构版本、备份/损坏/检查点摘要，不写存储、不消耗随机数。

## 本地验证

- 本地新增 `tests/phase5-save.test.js`：写入 v1/损坏/合法存档后重新加载或调用导入导出函数，断言 localStorage 各键与 `probe.saveState()`；浏览器刷新验证备份/还原；
- 确认快速与完整回归不新增失败；测试与证据仅本地忽略，不入库。

**非目标：** 不实现轮回录列表/道藏/成就判定/检查点恢复（后续任务单）；不改变既有存档键名、道行公式或战斗随机。

## 实现记录

- 改了什么：`game.js` 新增 `SAVE_VERSION = 2` 与 `ink-rogue-save-v1-backup` / `ink-rogue-save-v1-corrupt` 键；`defaultMeta()` 补齐 `saveVersion / stats / history / codex / achievements`，`sanitizeMeta()` 作为唯一清洗入口（`sanitizeStats` / `sanitizeHistoryEntry` / `sanitizeCodex` / `sanitizeCodexList` / `sanitizeAchievements`，拒绝未知字段、负值/NaN、未知难度、非法 id 与超限数组）；`loadMeta()` 对无 `saveVersion` 的旧档在写回前把原文写入备份（`reason: 'migrate-v1'`，已有备份不覆盖），主键无法解析为对象时不改写原文、复制到损坏键、内存回落默认值并记 `metaLoadIssue = 'corrupt'`；`exportSaveText()` / `parseImportPayload()` / `importSaveText()` / `restoreBackup()` / `readBackupInfo()` / `performResetSave()` 实现导出（`format/version/exportedAt/meta`）、导入/还原前先备份当前主键（`before-import` / `before-restore`）与清档前备份（`before-reset`）；`probe.saveState()` 只读摘要。`index.html` 新增山门 `#meta-issue` 提示；轮回录存档页（`recordSaveHtml` / `bindRecordSavePanel`）提供只读状态、`textarea#save-io-text`、`导出/复制/导入/还原备份` 原生按钮与 `#save-io-msg` 状态行，导入与还原复用 `openConfirmDialog`（危险态、默认聚焦取消）二次确认；`style.css` 配套样式；资源版本 `?v=20261218-10`。
- 验证方式与结果：`tests/phase5-save.test.js` PASS 25/25 检查（v1 迁移字段保留与备份 `migrate-v1`、脏数据导入清洗、导出/导入往返与 `before-import`、还原备份 `before-restore`、损坏存档保留原文并复制、清档 `before-reset` 与还原、存档页 DOM/按钮/文本与确认流程）。`tests/phase5-browser.cjs` 桌面真实浏览器检查 A1–A4（旧档迁移/备份/刷新保留）、C6–C10（存档页状态/textarea/导出/复制/非法导入/Esc）、E1–E5（真实二次确认导入、取消、备份生成、还原确认）、F1（HTTP 刷新持久化）、G1–G2（损坏存档提示与存档页警告）全部通过；浏览器回归总计 65/65。`tests/phase5-evidence.cjs` 记录迁移前后 JSON、备份原文相等、损坏键副本、脏数据清洗与还原结果。
- 样本与限制：迁移/导入导出仅针对本机 localStorage，无云同步/账号；备份键只保留最近一次留底原文；损坏存档不会自动覆盖主键，需玩家在存档页导入或还原。真实浏览器验收中发现并修正：桌面宽度下 `@media (min-width: 901px) { .modal-tabs { display:none } }` 误伤了轮回录页签，已收窄为仅作用于 `.levelup-modal / .interlude-modal` 并给 `.record-tabs` 显式 `display:flex`。测试、证据与截图仅留本地忽略的 `tests/`。
