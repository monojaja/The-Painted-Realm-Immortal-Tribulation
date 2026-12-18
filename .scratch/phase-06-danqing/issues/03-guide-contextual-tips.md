---
labels: [ready-for-human]
priority: P0
size: M
---

# 03: 修行指南与情境新手提示

**规格：** 丹青入境 · GUD-01～GUD-08、用户故事 9、10、11、12、20、21、23、25

**背景：** 当前新手引导只有开局一条 toast；悟道、劫余、续行点没有就地说明；没有可回看的操作/构筑/预警/记录指南；老玩家无法主动重看或彻底跳过。Q86 要求教学按情境出现、可跳过、可回看并尊重老玩家进度。`ink-rogue-tips-v1` 常量已声明未使用。

**What to build:** 新增 `#guide-screen` 指南模态（山门 `#open-guide-btn` 与暂停页 `#pause-guide-btn` 可随时打开），分节说明操作（键鼠+触控）、构筑、预警颜色与形状、记录与成长、设置；内含「重看新手提示」与「跳过全部提示」。新增 `ink-rogue-tips-v1` 状态与 `#tip-banner` 情境提示条（位于 `#hud`，不改 `#toast`）：首次开局、首次选牌后、首次渡过劫余并写入续行点后分别显示一条提示，带「知道了」「不再提示」。自动弹出仅置脏内存，不立即写 localStorage；点击或页面隐藏/离开时落盘。已有对局记录的老玩家不自动弹出，仅指南主动重看后在本会话生效。

**Blocked by:** 无（可立即开始；与 01 共用模态栈约定）

**Status:** ready-for-human

## 验收标准

- [x] `ink-rogue-tips-v1` 结构 `{version:1, skipped, seen:{move,levelup,interlude}}`；损坏/未知键/非真值被清洗回默认；缺少键时无提示。
- [x] 山门与暂停页按钮打开 `#guide-screen`；正文包含操作、构筑、预警、记录成长、设置五节的可检索文案（WASD/摇杆、自动出招、空格闪避、Q 功法、ESC 暂停、1–4、R 重掷、锁定灵光、红/金/紫预警、藏宝阁/轮回录/道藏/成就/续行/命盘、画质/动态/音量）；Esc、空白与关闭按钮可关，焦点陷阱与按键隔离生效。
- [x] 全新存档首次开局后显示 `move` 提示条（`role="note"`），不出现第二条 toast；点击「知道了」后隐藏并立即写入 `ink-rogue-tips-v1`；再次开局不重复显示。
- [x] 首次选牌完成后显示 `levelup` 提示；首次渡过劫余（`finishInterlude` 写入续行点后）显示 `interlude` 提示；自动显示后、未点击前 `localStorage` 尚未写入提示键，页面隐藏/离开后才落盘。
- [x] 点击「不再提示」立即隐藏并持久化 `skipped:true`，后续三类情境均不再自动弹出；指南中「跳过全部提示」同效并给出状态反馈。
- [x] 指南「重看新手提示」清空已读与跳过状态并持久化，下一情境重新显示；`meta.stats.runs > 0` 的老玩家默认不自动弹出且不写提示键，只有在本会话点击「重看」后才显示。
- [x] 提示条不抢焦点、不拦截战斗移动/闪避/功法按键、不消耗随机数、不改变游戏状态/数值/计时；打开暂停/悟道/劫余/结算/回山门时自动隐藏。
- [x] 390×844 与 1280×800 下指南可纵向滚动、不横向溢出；提示条不遮挡气血/修为/闪避/功法与主要战斗区域。
- [x] `probe.tipsState()` 与 `I.openGuideModal()/closeGuideModal()/isGuideOpen()/resetTips()/skipTips()` 可用且只读/显式。

## 本地验证

- 本地新增 `tests/phase6-guide-tips.test.js`（仅本地忽略）：覆盖清洗、显式/自动落盘时机、三类情境触发、跳过与重看、老玩家尊重、随机数/状态不变、焦点与按键隔离。
- 既有「对局中不写 localStorage」的 `phase3-02/03` 等本地测试继续通过。

**非目标：** 不做分步强制教程、遮罩高亮、语音或动画演出；不改 `#toast` 文案与既有提示；不写存档结构。

## 实现记录

- **实现内容**：
  - 新增 `#guide-screen` 指南模态：山门 `#open-guide-btn`（「指南」）与暂停页 `#pause-guide-btn` 打开同一模态；正文分「操作 / 构筑 / 预警 / 记录与成长 / 设置」五节，覆盖 WASD / 摇杆、自动出招、空格闪避、Q 功法、ESC 暂停、1–4、R 重掷、锁定灵光、红 / 金 / 紫预警、藏宝阁 / 轮回录 / 道藏 / 成就 / 续行 / 命盘、画质 / 减少动态 / 音量；提供「重看新手提示」与「跳过全部提示」并给出状态反馈。沿用 `screenStack` 焦点陷阱、Esc / 空白 / 关闭按钮关闭与焦点归还。
  - 新增 `ink-rogue-tips-v1` 状态（`{version:1, skipped, seen:{move, levelup, interlude}}`）与清洗；新增 `#tip-banner`（位于 `#hud`，`role="note"`，含「知道了」「不再提示」）。`startRun` 触发 `move`、`chooseUpgrade` 完成后触发 `levelup`、`finishInterlude` 写入续行点后触发 `interlude`；自动弹出只改内存 `seen` 并置脏，不立即写 `localStorage`；点击按钮或 `visibilitychange(hidden)` / `pagehide` 时才落盘。「不再提示」与指南「跳过全部提示」持久化 `skipped:true`；指南「重看新手提示」清空已读 / 跳过并写盘，且仅在本会话对老玩家置 `force`。
  - 老玩家（`meta.stats.runs > 0`）默认不自动弹出、不写提示键，仅在本会话点击「重看新手提示」后按情境重新显示；提示条不抢焦点、不拦截移动 / 闪避 / 功法按键、不消耗随机数、不改变状态 / 数值 / 计时；打开暂停 / 悟道 / 劫余 / 结算 / 回山门时自动隐藏。
  - 暴露 `openGuideModal()/closeGuideModal()/isGuideOpen()/resetTips()/skipTips()/skipAllTips()/tipsState()`（`skipTips` 为 `skipAllTips` 的别名）与 `probe.tipsState()`。
  - 样式：`.tip-banner` 基础 `top: max(68px, 10%)`、`max-height: 540px` 下 `max(62px, 9%)`，避让桌面与横屏 `.hud-top`；小屏 / 触控 `.tip-btn { min-height: 36px; }`；指南与设置关闭键吸顶。
- **验证结果**：
  - `node tests/run-tests.js ... phase6-guide-tips.test.js`：PASS 29/29 checks（清洗、指南五节与焦点 / 键盘隔离、三类情境、自动弹出落盘时机、跳过与重看、老玩家、随机数 / 状态不变、暂停叠开自动隐藏）。
  - `node tests/phase6-browser.cjs`：PASS 100/100 checks；桌面 1280×800、竖屏 390×844、横屏 844×390 下指南可滚动、无横向溢出、关闭键可达；提示条不遮挡 `.hud-top` / 气血 / 摇杆 / 闪避 / 功法按钮，且与 `.hud-top`、`.pause-actions` 无重叠；`file://` 下脏提示数据清洗不写回。
  - `node tests/phase6-evidence.cjs` 记录的提示状态与落盘时机：初始 `rawTips:null, seen:{}`；`move` 自动显示 `shown:true, rawTips:null`，点击「知道了」后 `rawTips` 为 `{"version":1,"skipped":false,"seen":{"move":true}}`；再次开局不重复；`levelup` 自动显示时 `rawTips` 仍只含 move，点击后写入 levelup；`interlude` 自动显示时 `rawTips` 仍只含 move / levelup，`pagehide` 后才写入三项；「不再提示」后 `rawTips` 含 `skipped:true, seen:{move:true}`，后续悟道 / 劫余 / 新开局均 `shown:false`；指南跳过与重置文案分别为「已跳过全部新手提示，可随时在此重新开启。」「已重置新手提示，将在下一次情境出现。」；老玩家三情境与 `pagehide` 后 `rawTips` 均为 `null`，仅在会话内 `resetTips` 后显示 `move`，点击后落盘 `{"version":1,"skipped":false,"seen":{"move":true}}`。
  - 快速集 `15 / 0 / 418 / 6.7s`；完整集 `64 / 1 / 3482 / 222.2s`（唯一失败为既有 `balance-smoke` 基线）。
- **偏差与说明**：`skipTips` 是 `skipAllTips` 的额外别名（测试与接口方便，不改变语义）；未改 `#toast` 文案与既有提示。`visibilitychange` / `pagehide` 落盘在自动化中以派发事件与真实页面隐藏模拟验证，未宣称真实移动设备后台行为结论。
