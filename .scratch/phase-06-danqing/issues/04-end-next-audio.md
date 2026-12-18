---
labels: [ready-for-human]
priority: P1
size: S
---

# 04: 结算下一步指引与音频节流

**规格：** 丹青入境 · FDB-01、FDB-02、VIS-06、用户故事 13、15、16、17、25

**背景：** 结算页已有结果、死因、道行、解锁提示与命盘，但缺少下一步行动指引（Q87）；`AudioFX.kill()` 在密集清场时每个妖物都会触发，缺少高频限流（Q81）。既有 `phase1-08` 对结算布局有严格断言，`#end-copy` 被多项死因测试引用，不能改动。

**What to build:** 在 `.end-report` 内 `.end-seed-row` 之后增加 `#end-next`，由 `endRun()` 按胜负与当前 `affordableUnlocks()` 数量写入下一步提示（道成与道陨文案不同）；不改 `#end-copy`、`#end-recap`、按钮位置与既有元素。`AudioFX.kill()` 增加 45ms 节流（仅 kill，其余关键音不变）。核对静音与减少动态下预警/状态仍完整可见。

**Blocked by:** 无（音频控件同步与设置见 01；本单只动 `endRun`/`AudioFX.kill` 与 `#end-next`）

**Status:** ready-for-human

## 验收标准

- [x] 结算页 `.end-report` 内新增 `#end-next`（`role="note"`）；道成与道陨文案不同，且在有/无可负担解锁时分别提示对应下一步；既有 `#end-copy`、`#end-dao`、`#end-seed-row`、`#again-btn`/`#home-btn`/`#end-daoji-btn` 文案与位置不被破坏。
- [x] `phase1-08` 的多尺寸结算按钮不遮挡/可滚动断言保持通过；320×568、375×812、568×320、844×390、1280×720 下新增文本可读且不造成横向溢出。
- [x] `#end-next` 只依赖已结算的 meta 与胜负，不写额外存储、不消耗随机数、不改道行/历史/成就。
- [x] `AudioFX.kill()` 在 45ms 窗口内连续多次调用只实际播放一次；超过窗口后恢复；`cast/hurt/level/boss` 不受节流影响；节流不调用或影响游戏随机数。
- [x] 静音（`muted:true` 或 volume 0）时不创建/播放音源，同时游戏预警、受击、伤害数字、敌人与结算信息照常可见可用。
- [x] `AudioFX` 仍只读/写 `ink_rogue_audio_v1`，不新增外部音频依赖。

## 本地验证

- 本地新增 `tests/phase6-end-audio.test.js`（仅本地忽略），通过 DOM 文案、localStorage 与 stub `AudioFX.tone` 计数断言节流与结算文案；
- 运行 `tests/phase1-08.test.js` 等既有结算布局测试确认无回归。

**非目标：** 不新增结算按钮、不改 `#end-copy` 死因概览、不引入外部音乐/音效文件或音频引擎。

## 实现记录

- **实现内容**：
  - 在 `.end-report` 内 `.end-seed-row` 之后新增 `#end-next`（`role="note"`，样式 `.end-next`，空内容隐藏）；`endRun(victory)` 通过 `endNextHint(victory)` 结合 `affordableUnlocks()` 数量写入四种文案：
    - 道陨·无可负担解锁：`下一步：道行已入账；回山门可调整脉与传承，或按 R 再入墨境再战。`
    - 道陨·可负担解锁：`下一步：道行已入账；回山门可在藏宝解锁研习 N 项新传承，或按 R 再入墨境。`
    - 道成·无可负担解锁：`下一步：道成已记入轮回录；可再入墨境换一脉，或回山门查看本局复盘与新劫数。`
    - 道成·可负担解锁：`下一步：道成已记入轮回录；回山门可在藏宝解锁研习 N 项新传承，或再入墨境换一脉。`
    仅读取已结算 meta 与胜负，不新增存储键、不消耗随机数、不改道行 / 历史 / 成就；`#end-copy`、`#end-dao`、`#end-seed-row`、`#again-btn`、`#home-btn`、`#end-daoji-btn` 文案与位置保持不变。
  - `AudioFX.kill()` 增加 45ms 节流（`_lastKillAt` 与 `performance.now()` 差值 `< 45` 时直接返回）；`cast / hurt / level / boss` 不经过该节流；静音或音量 ≤ 0 时 `tone / noise` 直接返回，不创建音源节点；`AudioFX` 只读写 `ink_rogue_audio_v1`，无外部音频 / 视频 / 外链资源。
- **验证结果**：
  - `node tests/run-tests.js ... phase6-end-audio.test.js phase1-08.test.js`：PASS 19/19 与 37/37 checks；`phase1-08` 多尺寸结算按钮不遮挡 / 可滚动断言保持通过。
  - `node tests/phase6-browser.cjs`：PASS 100/100 checks；桌面、竖屏、横屏结算页 `#end-next` 位于 `.end-report` 内命盘行后、文案以「下一步：」开头且 `#end-copy` 不受影响，无横向溢出，操作按钮均在视口内可点。
  - `node tests/phase6-evidence.cjs`：四种文案与可负担计数（道陨无可负担 ready 0、可负担 ready 1；道成无可负担 ready 0、可负担 ready 1）均符合，`rngCalls: 0`，无新增禁用键、不写提示 / 显示 / 音频 / 界面偏好键，重复 `endRun` 幂等；`#end-next` 在 320×568、375×812、568×320、844×390、1280×720 下横向溢出均为 0、滚动后可见、横向不裁切、位于命盘行后且操作区在视口内。音频：连续 5 次 `kill` 仅 1 次发声（220Hz），距上次 10ms 抑制、1000ms 恢复；真实等待 60ms 后第二次恢复；`cast`（2 音 + 1 噪）、`hurt`（1 音 + 1 噪）、`level`（4 音）、`boss`（1 音 + 1 噪）不受影响，窗口内 `kill` 为 0；`kill` 不消耗 `Math.random`；静音与音量 0 时振荡器 / 增益 / 噪声缓冲 / 源 / 滤波创建数均为 0；可听时单 `tone` 创建 1 个振荡器、连续 3 次 `kill` 仅 1 个振荡器。
  - 快速集 `15 / 0 / 418 / 6.7s`；完整集 `64 / 1 / 3482 / 222.2s`（唯一失败为既有 `balance-smoke` 基线）。
- **偏差与说明**：未新增任何结算按钮或外部音频资源；`endRun` 在非 `playing` 状态下也可结算（如测试直接调用），与既有行为一致；音频取证使用 stub 统计节点创建与真实 `performance.now()` 等待验证节流，不代表真机音频延迟或听感结论。
