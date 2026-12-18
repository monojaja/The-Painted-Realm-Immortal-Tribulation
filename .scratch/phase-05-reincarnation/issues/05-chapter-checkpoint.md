---
labels: [ready-for-human]
priority: P0
size: L
---

# 05: 章节检查点与续行（结算失效、不重复发奖）

**规格：** 轮回有痕 · CHK-01～CHK-06、用户故事 19～23、32

**背景：** 打到第二章后退出只能重来；若直接做续行，又必须避免重复结算道行或恢复过期状态（Q65）。检查点只需在新章起点保存构筑与统计，不要求实时战场复原。

**What to build:** 完成劫余进入下一章起点时，把本局配置、传承/遗物/机缘层数/融合、气血护盾、等级修为、累计斩妖/存活时间与已清章数写入独立键 `ink-rogue-checkpoint-v1`。山门出现「续行 · 第X章 · 脉」入口，点击恢复构筑并进入该章起点；续行不发道行，最终结算仍按整局累计只发一次。结算、开始新局、清档、导入/还原后清除检查点；返回山门保留。旧档无检查点键时不受影响。

**Blocked by:** 01、02（存档清洗与轮回录/山门结构）

**Status:** ready-for-human

## 验收标准

- [x] 真实流程前四章劫余完成进入新章时保存检查点（不重复覆盖最早/或每次换章更新为最新章）；`jumpChapter` 等调试入口不写检查点。
- [x] 山门在存在合法检查点时显示续行入口（含目标章与脉），无检查点或结构非法时隐藏；不自动续行、不覆盖种子输入。
- [x] 点击续行恢复脉、道途（主修/兼修）、传承、遗物、已悟机缘层数、融合、等级/修为/下一重、累计斩妖/存活时间、气血与护盾，并进入检查点章节起点；非法 id 被跳过、上限被裁剪。
- [x] 续行本身不发道行、不新增历史/成就；后续结算只发一次，所得与原一整局累计数据在同一公式下相同；重复打开结算不重复发。
- [x] 道成/道陨、开始新局/重开、清档、成功导入或还原备份后检查点失效；返回山门保留检查点；损坏检查点被忽略并被后续合法写入替换。
- [x] 旧存档（无检查点键）加载与启动行为不变；检查点写入不改变主存档键的既有语义。
- [x] 模态/焦点/快捷键在续行后处于正常战斗 HUD；`probe.saveState().checkpoint` 只读摘要。

## 本地验证

- 本地新增 `tests/phase5-checkpoint.test.js`：固定种子走到第二章起点保存→回山门→续行检查构筑/统计→结算核对道行与历史只加一次；结算/重开/清档/导入后失效；损坏/非法检查点忽略；无检查点旧档隐藏入口。
- 回归快速/完整测试不新增失败；测试仅本地忽略。

**非目标：** 不保存实时战场/敌人/弹幕；不做多检查点或跨版本保证；不做云存档。

## 实现记录

- 改了什么：`game.js` 新增独立键 `ink-rogue-checkpoint-v1` 与 `sanitizeCheckpoint` / `loadCheckpoint` / `clearCheckpoint` / `saveCheckpointAtChapterStart` / `resumeCheckpoint`：仅在真实流程 `finishInterlude()` 调用的 `startChapter(chapterIndex + 1)` 成功后写检查点（`version:1, savedAt, setup, starter, chapterIndex（新章）, chapterCleared, time, kills, level, xp, xpNext, hp, maxHp, shield, taken, relicIds, fusions, rerolls, runSeed, seedFixed`），`jumpChapter` 等调试入口不写；`beginRun`、`endRun`、`performResetSave`、成功 `importSaveText` / `restoreBackup` 清除检查点，`goHome` 保留；`sanitizeCheckpoint` 校验结构/版本/章节范围 1..4/`cls` 合法/配置可清洗，非法返回 `null` 被忽略并在下次合法写入时覆盖。`resumeCheckpoint` 仅在山门生效：关闭模态后按检查点 `resetRun`，应用传承 `acquireRelic`、遗物、`applyBoonStacks(u, count, { quiet: true })`（不写新道藏收录）、融合、`rerolls` 钳制到上限，恢复等级/修为/下一重/累计斩妖/存活时间/已清章数/气血与护盾（夹到 `[1,maxHp]` / `[0,shieldMax]`），`startChapter(cp.chapterIndex)` 进入章起点；不调用 `awardDao`、不发历史/成就；之后结算仍由 `endRun` 只发一次并按整局累计公式。`index.html` 新增山门 `#checkpoint-row`、`#resume-checkpoint-btn`（文案 `续行 · 第X章`）、`#checkpoint-text`（`章名 · 脉 · 斩妖 N · 命盘 X`），`renderTitleSetup → renderCheckpointRow` 渲染/隐藏，不覆盖种子输入；`probe.saveState().checkpoint` 只读摘要（不含完整 `taken`）。
- 验证方式与结果：`tests/phase5-checkpoint.test.js` PASS 33/33 检查（无检查点旧档隐藏入口、损坏/非法结构检查点忽略、真实劫余保存第二章检查点与字段、山门入口、点击续行恢复构筑/进度/气血护盾且不发道行、Esc 暂停恢复、结算只发一次与重复 `endRun` 幂等、结算后清除、续行后再换章覆盖为第三章、新局/清档/导入/还原后失效、`jumpChapter` 不写、损坏检查点被后续合法写入替换、注入非法字段清洗与 quiet 恢复不写道藏）。`tests/phase5-browser.cjs` D1–D7（固定种子 8101 真实点击续行与结算，道行 +20、历史一条、徽记 3/9、入口隐藏）、N11–N16（390×844 触控续行/暂停/结算入口）通过；`tests/phase5-evidence.cjs` 记录检查点原文、山门入口、续行恢复状态、结算前后道行差与清除结果。
- 样本与限制：不保存实时战场/敌人/弹幕，只从章起点恢复；跨版本恢复仅尽力而为，不保证逐帧一致；单一检查点，无多槽。**与规格文字的偏差**：山门按钮与摘要采用 `#resume-checkpoint-btn`（`续行 · 第X章`）+ `#checkpoint-text`（`古刹 · 磐岳宗 · 斩妖 77 · 命盘 8101`）两段式展示，而非规格草拟的 `#resume-btn` 单行合并文案；票面验收要求（含目标章与脉、损坏忽略、续行不重复发奖）均满足。
