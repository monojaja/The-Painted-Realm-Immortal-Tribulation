---
labels: [ready-for-human]
priority: P0
size: L
---

# 01: 统一设置入口与显示偏好（画质 / 动效 / 音频同步）

**规格：** 丹青入境 · SET-01～SET-07、VIS-06、用户故事 1、2、3、5–9、14、17、19、20、21

**背景：** 现有偏好分散：音量/静音存 `ink_rogue_audio_v1` 且只出现在暂停页；伤害数字存 `ink-rogue-ui-v1` 且只有暂停页一个按钮；`ink-rogue-display-v1` 常量早已声明但未使用。山门没有设置入口，也没有画质、减少动态、震屏、闪光、顿帧等选项。路线图Ⅵ与 Q70/Q75/Q85 要求统一、记忆有效选择的单页设置入口，并把高级项收起。

**What to build:** 新增 `ink-rogue-display-v1` 显示偏好（`quality: standard|lite`、`reduceMotion`、`screenShake`、`screenFlash`、`hitstop`，带默认与逐项清洗）与 `#settings-screen` 设置模态；山门与暂停页各加「设置」入口；设置页统一提供画质分段、减少动态/震屏/闪光、音量与静音、伤害数字，以及折叠的高级选项（命中顿帧、恢复默认）；与既有暂停页/战斗 HUD 控件双向同步；模态沿用 `screenStack`、焦点陷阱与 Esc/空白关闭，不穿透暂停与山门快捷键；暴露 `displayPrefs()/effectiveMotion()/setDisplayPref()` 等探针。本单先完成偏好持久化、设置界面与控件同步（画质与动态的实际视觉门控由 02 完成）。

**Blocked by:** 无（可立即开始）

**Status:** ready-for-human

## 验收标准

- [x] `ink-rogue-display-v1` 保存/读取 6 项偏好，缺失、损坏、未知画质或非布尔值逐项回退默认；默认 `standard / reduceMotion:false / screenShake:true / screenFlash:true / hitstop:true`；读取不写存储。
- [x] 山门 `#open-settings-btn` 与暂停页 `#pause-settings-btn` 打开同一 `#settings-screen`；关闭后焦点回到触发按钮；暂停页叠开设置关闭后仍为 `paused`。
- [x] 设置模态有画质「标准/简约」分段按钮、减少动态/震屏/闪光开关、音量滑杆与静音按钮、伤害数字按钮；`<details id="settings-advanced">` 默认折叠，内含命中顿帧与恢复默认。
- [x] 所有控件为原生 `button`/`range`，文案与 `aria-pressed` 随状态同步；设置/暂停/HUD 三处音量值与静音文案一致，伤害数字与暂停页按钮一致。
- [x] 修改任一设置立即写入对应独立键（显示偏好只写 `ink-rogue-display-v1`，音频只写 `ink_rogue_audio_v1`，伤害数字只写 `ink-rogue-ui-v1`），不改存档、路径或检查点键，不消耗游戏随机数。
- [x] `body`/`html` 按状态挂 `quality-lite` 与 `reduce-motion` 类；系统 `prefers-reduced-motion` 命中时 `effectiveMotion().motionReduced` 为真。
- [x] Esc 与点击空白关闭设置；打开设置时按数字键、Enter、Esc 不穿透到山门或战斗/暂停恢复；Tab 焦点保持在模态内。
- [x] 390×844 与 1280×800 下设置模态不横向溢出、可滚动、关闭按钮可点；`#pause-damage-numbers-btn` 既有样式与行为（含 `min-height: 36px`）不变。
- [x] `I.displayPrefs()`、`I.effectiveMotion()`、`I.setDisplayPref()`、`I.resetDisplayPrefs()`、`probe.displayState()` 只读/显式接口可用。

## 本地验证

- 本地新增 `tests/phase6-settings.test.js`（仅本地忽略），断言默认值、脏数据清洗、各控件切换、三键互不混写、探针与焦点/键盘隔离；
- 不改既有测试断言；后续 05 用真实浏览器复核桌面与窄屏布局。

**非目标：** 本单不实现简约档的 Canvas/CSS 绘制减负与震屏/闪光/顿帧对更新与渲染的门控（任务单 02），不实现指南与新手提示（03），不改结算与音频节流（04）。

## 实现记录

- **实现内容**：
  - 新增 `ink-rogue-display-v1` 显示偏好（`version/quality/reduceMotion/screenShake/screenFlash/hitstop`），默认 `standard / reduceMotion:false / screenShake:true / screenFlash:true / hitstop:true`；`sanitizeDisplayPrefs` 对缺失、损坏 JSON、非对象、非法画质与非布尔值逐项回退，读取不写存储。`setDisplayPref / toggleDisplayPref / resetDisplayPrefs` 立即写回并刷新 `html` 与 `body` 的 `quality-lite` / `reduce-motion` 类及全部控件同步。
  - 新增 `#settings-screen` 设置模态：山门 `#open-settings-btn` 与暂停页 `#pause-settings-btn` 打开同一模态；含画质「标准 / 简约」分段、减少动态 / 震屏 / 闪光开关、音量滑杆与静音、伤害数字，以及默认折叠的 `<details id="settings-advanced">`（命中顿帧、恢复默认）。控件均为原生 `button` / `input[type=range]`，文案与 `aria-pressed` 随状态同步；设置、暂停、HUD 三处音量与静音一致，伤害数字与暂停页按钮一致；`#pause-damage-numbers-btn` 既有样式与行为未改。
  - 接入 `screenStack`：Esc、空白、关闭按钮均可关闭并归还焦点到触发按钮；打开时隔离山门与战斗的数字键 / Enter / Esc / Tab（Tab 陷阱在模态内循环）；暂停页叠开设置关闭后仍为 `paused`。
  - 暴露只读 / 显式探针：`displayPrefs()`、`effectiveMotion()`、`setDisplayPref()`、`toggleDisplayPref()`、`resetDisplayPrefs()`、`openSettingsModal()`、`closeSettingsModal()`、`isSettingsOpen()` 与 `probe.displayState()`；`effectiveMotion()` 合并系统 `prefers-reduced-motion`，不改写存储偏好。
  - `style.css` 增加设置 / 指南模态关闭键吸顶（`position: sticky`，44×44），保证长内容滚动后仍可点击；`index.html` 两个资源版本号同步为 `20261218-11`。
- **验证结果**：
  - `node tests/run-tests.js ... phase6-settings.test.js`：PASS 30/30 checks（默认、清洗、分段与开关、音量 / 静音 / 伤害数字三键互不混写、焦点与键盘隔离、暂停叠层、探针）。
  - `node tests/phase6-browser.cjs`：PASS 100/100 checks；桌面 1280×800、竖屏 390×844、横屏 844×390 与 `file://` 均覆盖设置打开 / 滚动 / 关闭、关闭键可达、无横向溢出、焦点归还、刷新持久化、脏数据清洗不写回、无控制台错误 / 外部请求 / 失败请求。
  - `node tests/phase6-evidence.cjs`：`tests/phase6-evidence/phase6-evidence.md` 记录 7 组清洗场景全部与预期一致且原始脏值未被改写；操作级键隔离表显示各操作只改对应键，预置哨兵键 `ink-rogue-save-v1` / `ink-rogue-path-v1` / `ink-rogue-checkpoint-v1` 保持不变；`emulateMedia({reducedMotion:'reduce'})` 下 `effectiveMotion().motionReduced=true` 且偏好仍为默认。
  - 快速集 `15 通过 / 0 失败 / 418 检查 / 6.7s`；完整集 `64 通过 / 1 失败（既有 balance-smoke 基线）/ 3482 检查 / 222.2s`。
- **偏差与说明**：`resetDisplayPrefs` 只重置显示偏好并恢复伤害数字开启，不动音量与静音；`setDisplayPref` 等不在本单做减负绘制门控（由 02 完成）。浏览器取证基于无头 Edge 模拟视口，不作真机或人类体感结论。
