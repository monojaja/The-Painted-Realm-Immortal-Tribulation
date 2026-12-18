---
feature: phase-06-danqing
labels: [ready-for-agent]
---

# 墨境仙劫 · 第六阶段「丹青入境」规格

2026-12-18 · 基线：第五阶段提交 `c2112fc`（`feat/phase-01-foundation`）· 范围依据 Q67–Q90、Q98–Q100 与路线图Ⅵ。本期把「能玩、可恢复、可回看」推进为「看得清、调得动、玩得稳」：建立统一设置入口与独立显示偏好（画质 / 减少动态 / 震屏 / 闪光 / 顿帧），让画质只降低视觉负担而不改变任何战斗规则与随机流；补齐可回看的修行指南与可跳过、可按情境重现的新手提示；结算页增加下一步指引；收敛高频击杀音效；并留下桌面 / 手机横竖屏的同场景对照与降画质等价证据。本期**不**重绘全套水墨美术、不新增玩法或数值、不引入外部音频 / 图片素材或第三方库，沿用既有四脉笔触、五章环境与程序化 WebAudio。

## Problem Statement

第五阶段结束后，游戏已具备完整记录层与可读反馈，但「表现与可访问性」仍是零散拼接：

- 设置散落在暂停页的一排按钮、山门无入口；静音/音量只在暂停页出现，伤害数字开关也只有暂停页一处。玩家无法在开局前或结算后统一调整画质、动效与声音，也没有任何「记住的选择会在刷新后保留」的统一视图。
- 游戏没有任何画质档位。低配设备、远程桌面或需要减少视觉干扰的玩家只能忍受全量粒子、天气、墨渍、光晕、模糊与动画；而如果随意砍特效，又可能牵连随机数消耗或战斗节奏（Q100）。
- 「减少动态效果」只能依赖操作系统的 CSS 媒体查询：Canvas 内的震屏、闪光、顿帧与天气漂移完全不受影响；屏幕震动与命中顿帧不能单独关闭。
- 新手进入第一局只看到一行 toast「自动出招已开启」；悟道、劫余与续行点都没有就地说明，也没有可随时回看的操作/构筑/预警/记录指南，老玩家也无法重新打开教学（Q86）。
- 结算页展示了结果、死因、道行与命盘，但没有把「下一步能做什么」讲清楚（Q87）；击杀音效在密集清场时每个妖物都会触发一次短音，缺少高频限流（Q81）。
- 缺少同场景下标准 / 简约画质、桌面 1280×800、竖屏 390×844 与横屏 844×390 的对照检查，也没有「降画质不改变伤害、掉落与操作时机」的自动化证据，以及静音 + 减少动态效果下的可完整游玩验证（路线图Ⅵ交付证据）。

## Solution

在既有原生单页与 `window.__INK__` 探针上做**纯增量**的表现层收敛，不改变战斗公式、随机接缝、存档结构、既有控件语义与已通过的回归：

1. **统一设置入口 `#settings-screen`（Q70、Q75、Q85）**：山门与暂停页各新增一个「设置」原生按钮，打开同一个单页设置模态。默认只露出常用项：画质（标准 / 简约）、减少动态效果、震屏、闪光、音效与主音量、伤害数字；高级选项折叠在 `<details>` 中：命中顿帧、恢复默认画面设置。所有选择即时生效、即时写入独立键 `ink-rogue-display-v1`（音效继续用既有 `ink_rogue_audio_v1`，伤害数字继续用 `ink-rogue-ui-v1`），刷新与重启后保留。模态沿用 `screenStack`、焦点陷阱、Esc 与点击空白关闭，打开时不会误触暂停/山门快捷键；暂停页叠开设置再关闭会回到暂停而不恢复游戏。
2. **画质·简约只减视觉负担（Q98–Q100、VIS）**：`quality: 'standard' | 'lite'`。简约档只改变 Canvas 绘制与 CSS 外观：隔帧绘制粒子与天气、跳过墨渍与部分装饰性光效、关闭泛光叠加（`lighter`）与粒子发光、在 `<body>/<html>` 上挂 `quality-lite` 类以隐藏扫描线/噪点叠层并关闭 `backdrop-filter` 与重阴影。**不改变任何仿真逻辑、随机调用次数、伤害、掉落/修为球、敌人刷新、预警位置与输入时机**；只调整 `render()` 与 CSS，更新循环与随机流逐次一致，可用受控随机对照验证。
3. **动态效果与反馈开关（Q77、Q78、Q85）**：`reduceMotion`（减少动态效果）、`screenShake`（震屏）、`screenFlash`（闪光）、`hitstop`（命中顿帧）四项独立偏好。减少动态效果开启时：关闭 CSS 动画与过渡、隐藏天气漂移与标题场景旋转、将低血脉冲改为静态、并临时压过震屏/闪光/顿帧开关（无需取消原选项）；关闭震屏时 `update` 仍执行同样的 `rand()` 两次取值以保持随机流不变，只把可视偏移归零；关闭闪光时不绘制全屏闪光但照常衰减状态；关闭顿帧时命中瞬间不再冻结更新（仍记录命中与伤害）。默认全部开启，既有行为不变。
4. **修行指南与情境新手提示（Q86）**：新增 `#guide-screen` 指南模态，山门与暂停页各有「指南」按钮可随时打开；内含操作（键鼠 + 触控）、构筑（四脉 / 主副修 / 机缘遗物融合 / 道基）、预警读法（红伤害 / 金蓄力 / 紫场域 / 安全缺口）、成长与记录（道行、藏宝阁、轮回录、道藏、成就、续行、命盘种子）与设置说明。新手提示使用独立的面板 `#tip-banner`（不改 `#toast`），按情境仅出现一次：首次开局（移动与自动出招）、首次悟道选牌后（重掷与锁定）、首次劫余渡过后（续行点已留存）；`ink-rogue-tips-v1` 记录已读与是否全部跳过。提示自带「知道了」与「不再提示」；指南中提供「重看新手提示」与「跳过全部提示」。已有对局记录的存档（`meta.stats.runs > 0`）不会自动弹出新手提示，只有在指南中主动「重看」后才在当前会话生效。情境提示自动弹出时不立刻写 localStorage，仅在显式点击、页面隐藏/离开时落盘，以保持既有「对局中不额外写存储」的回归约束。
5. **结算下一步与音频收敛（Q81、Q87）**：结算页 `.end-report` 底部新增 `#end-next` 一行，按胜负与当前可负担解锁给出不同的一句下一步指引（回山门研习解锁 / 再入墨境 / 调整构筑或按 R 再战），不改写 `#end-copy`、`#end-recap` 与按钮布局。设置页统一提供音量滑杆与静音按钮，与暂停页/战斗 HUD 的既有控件双向同步、共用 `AudioFX` 与 `ink_rogue_audio_v1`。`AudioFX.kill()` 增加 45ms 节流，避免密集清场时每只妖物都叠一次高频短音；危险、受伤、突破、施法与首领等关键音保留；静音时所有预警与状态仍以图形/文字完整呈现。不新增任何外部音频文件，继续使用原创程序化 WebAudio。
6. **表现基线与证据**：不引入遥测或常驻性能面板；本地浏览器脚本负责在同一场景下采集桌面 1280×800、竖屏 390×844、横屏 844×390 的标准/简约对照截图、高密度战斗可读性截图、设置/指南模态布局、稳健的帧间隔样本，并断言无横向溢出、无外部请求、无控制台错误。静态资源配置版本递增至 `?v=20261218-11`，与存档结构版本（`saveVersion: 2`）及偏好键版本分离（Q105）。

## User Stories

1. 作为在山门准备开局的玩家，我希望在山门直接打开「设置」，不必先进一局再暂停才能调音量或画质，以便开局前就按设备与偏好配置好。
2. 作为战斗中需要调整的玩家，我希望暂停页也有「设置」入口，关闭设置后回到暂停页而不是直接恢复战斗，以便不打断当前局面。
3. 作为低配设备或远程桌面玩家，我希望把画质切到「简约」，立刻减少粒子、天气、墨渍、光晕、模糊与重阴影，以便保持响应。
4. 作为在意公平的玩家，我希望切换画质只影响画面，不改变敌人、伤害、掉落、预警位置或操作时机，以便不会因为降画质而改变结果。
5. 作为对动态敏感的玩家，我希望打开「减少动态效果」后不再看到震屏、全屏闪光、顿帧冻结与 CSS 入场动画，但仍能完整游玩五章，以便舒适地阅读预警与操作。
6. 作为不喜欢震屏的玩家，我希望能单独关闭震屏而不影响闪光、音效或战斗判定，以便保留其他反馈。
7. 作为不喜欢闪屏的玩家，我希望能单独关闭全屏闪光，同时仍能看清伤害与预警，以便避免强光刺激。
8. 作为偏好即时操作的玩家，我希望能关闭命中顿帧，让命中时画面不再短暂冻结，同时伤害与命中判定照常发生，以便节奏更顺。
9. 作为第一次进入游戏的玩家，我希望在首次开局、首次悟道后与首次渡过劫余时看到一条简短的情境提示，并能点「知道了」或「不再提示」，以便不被长教学打断。
10. 作为已经玩过多局的老玩家，我希望新版本不会再把新手提示自动弹到我脸上，除非我在指南里主动选择重看，以便尊重我的既有进度。
11. 作为想查操作或机制的玩家，我希望随时从山门或暂停页打开「指南」，看到键鼠/触控操作、构筑说明、预警颜色含义、记录层入口与设置选项，以便不用猜。
12. 作为被新手提示打扰过的玩家，我希望在指南里可以「跳过全部提示」或「重看新手提示」，以便随时恢复或关闭这些提示。
13. 作为想要明确下一步的玩家，我希望结算页在结果与所得之后告诉我现在能做什么（回山门解锁 / 再入墨境 / 调整构筑），且道成与道陨给出不同指引，以便不必自己琢磨。
14. 作为使用音频的玩家，我希望设置页、暂停页与 HUD 的音量/静音控件始终同步，并在刷新后记住我的选择，以便只在一个地方调一次。
15. 作为在高密度战斗中游玩的玩家，我希望大量妖物同时阵亡时音效不会叠成噪音，同时危险预警、受伤、突破等重要提示仍清晰可听、可见，以便长时间游玩不疲劳。
16. 作为关闭声音的玩家，我希望静音后所有关键预警与状态仍以图形、颜色与文字完整表达，以便静音不影响通关。
17. 作为使用手机横屏或竖屏的玩家，我希望设置页、指南页、提示条与结算下一步在 390×844 竖屏与 844×390 横屏下都可读、可点、不横向溢出、不遮住关键操作，以便触控也能调整。
18. 作为反复开局的玩家，我希望设置/指南关闭后立刻能开局或重开，不新增任何不可跳过的演出或等待，以便保持快速重开节奏。
19. 作为使用旧存档的玩家，我希望本阶段不改变 `ink-rogue-save-v1` 结构与既有偏好键语义，新增显示偏好与提示状态各有独立键且可清洗，以便升级不丢数据。
20. 作为使用键盘的玩家，我希望设置与指南模态有可见焦点、Tab 焦点陷阱、Esc 与点击空白关闭，方向键/数字键不会穿透到山门或战斗，以便无障碍操作。
21. 作为使用探针的维护者，我希望通过 `window.__INK__` 只读与显式设置接口读取显示偏好、生效动态状态、新手提示状态与设置/指南开关，以便自动化验证不深入内部变量。
22. 作为验收者，我希望看到桌面 1280×800、竖屏 390×844、横屏 844×390 的标准/简约对照与高密度战斗截图，以及标准与简约在同一受控随机流程下结果完全一致的数值证据，以便确认「降画质不改规则」。
23. 作为验收者，我希望看到静音 + 减少动态效果下的完整推进（击杀、升级、选牌、渡劫）结果与无控制台错误记录，以便确认可完整游玩。
24. 作为回归维护者，我希望新增测试与证据仍只放在本地被忽略的 `tests/` 中，快速集、完整集与真实浏览器回归除已知 `balance-smoke` 基线外不新增失败，以便持续集成可持续。
25. 作为阅读文档的玩家/维护者，我希望 README 与 GLOSSARY 说明画质档、动态开关、指南、提示、音频节流与结算下一步的规则与限制（例如简约档不改随机流、减少动态不保证移除全部脉冲光效、无外部音频素材），以便知道哪些是承诺。

## Implementation Decisions

### 显示偏好与设置模态（SET-01～SET-10）

**SET-01 键与结构。** 新键 `ink-rogue-display-v1` 存 `{ version: 1, quality: 'standard'|'lite', reduceMotion: boolean, screenShake: boolean, screenFlash: boolean, hitstop: boolean }`；默认 `{ version:1, quality:'standard', reduceMotion:false, screenShake:true, screenFlash:true, hitstop:true }`。`loadDisplayPrefs()` 对缺失/损坏/未知字段逐项回退默认（未知画质回 `standard`，非布尔回默认）；`saveDisplayPrefs()` 写入完整对象。读取路径不写存储。伤害数字继续单独存 `ink-rogue-ui-v1`（`uiPrefs()` 仍精确返回 `{ damageNumbers }`），音频继续用 `ink_rogue_audio_v1`（`volume/muted`）——三条偏好键互不混写，也不写存档/路径键。

**SET-02 生效规则。** 派生只读函数：
- `qualityLite()`：`quality === 'lite'`；
- `motionReduced()`：`reduceMotion` 或系统 `prefers-reduced-motion: reduce` 媒体查询命中（仅影响 JS 侧动态；CSS 媒体查询本来就生效）；
- `shakeActive()`：`screenShake && !motionReduced()`；
- `flashActive()`：`screenFlash && !motionReduced()`；
- `hitstopActive()`：`hitstop && !motionReduced()`。
`applyDisplayPrefsDom()` 把 `quality-lite`、`reduce-motion` 同时切到 `document.body` 与 `document.documentElement` 并刷新设置控件状态；启动时读取后立即调用。系统媒体查询变化时仅重算 DOM 类与控件（不写存储）。

**SET-03 设置模态。** `index.html` 新增 `#settings-screen`（`.settings-modal`），标题「设 置」，关闭按钮 `#settings-close-btn`；包含：
- 画质分段：「标准」`#settings-quality-standard`、「简约」`#settings-quality-lite`（原生 button、`aria-pressed`、当前态高亮）与说明行 `#settings-quality-note`；
- 动效开关：`#settings-motion-btn`（减少动态效果：开/关）、`#settings-shake-btn`（震屏：开/关）、`#settings-flash-btn`（闪光：开/关）；
- 音频区：`#settings-volume` range 0–100、`#settings-volume-value`、`#settings-mute-btn`（音效：开 / 已静音）；
- 画面区：`#settings-damage-btn`（伤害数字：开/关，与暂停页按钮同步）；
- `<details id="settings-advanced">` 高级选项（默认收起）：`#settings-hitstop-btn`（命中顿帧：开/关）、`#settings-reset-btn`（恢复默认画面设置，重置显示偏好并恢复伤害数字为开，不动音量/静音）。
按钮文案与 `aria-pressed` 由 `syncDisplayUI()` / `syncUiPrefsUI()` / `syncAudioUI()` 统一刷新。设置模态纳入 `MODAL_DEFS`（`settings`，默认聚焦关闭按钮），`openSettingsModal()` / `closeSettingsModal()` / `isSettingsOpen()`；不要求只在山门状态，暂停中亦可叠开。Esc 与点击空白关闭；模态栈打开时按键不穿透。

**SET-04 入口。** 山门 `.title-extras` 新增两枚原生按钮 `#open-guide-btn`（指南）与 `#open-settings-btn`（设置）；暂停页新增 `#pause-guide-btn` 与 `#pause-settings-btn`（复用既有 tiny 按钮触控高度风格），原有 `#resume-btn`、`#restart-pause-btn`、`#home-pause-btn`、`#volume-slider`、`#volume-value`、`#pause-mute-btn`、`#pause-damage-numbers-btn` 的 id、文案、行为与 `min-height: 36px` 等既有断言保持不变。暂停页叠开设置/指南后再关闭，焦点回到触发按钮，游戏仍保持 `paused`。

**SET-05 键盘与防误触。** 全局 keydown 在 confirm 之后优先处理 settings/guide：Esc 关闭；其余按键直接 return，不触发暂停恢复、山门数字选脉或 Enter 开局。打开入口沿用 `bindGuardedClick` 防连点；设置项即时生效无二次确认（低代价），恢复默认与重置提示仅作用于偏好/引导状态，不触碰存档。

**SET-06 同步音频。** `syncAudioUI()` 同时刷新 `#mute-btn`、`#pause-mute-btn`、`#volume-slider`/`#volume-value`、`#settings-mute-btn`、`#settings-volume`/`#settings-volume-value`；设置页滑杆 input/change 调用 `AudioFX.setVolume`，静音按钮复用 `toggleMute`，偏好仍只写 `ink_rogue_audio_v1`。

**SET-07 探针。** `I.displayPrefs()` 返回偏好副本（不含内部状态）；`I.effectiveMotion()` 返回 `{ qualityLite, motionReduced, shake, flash, hitstop }`；`I.setDisplayPref(key, value)` 按合法值写入、保存并同步；`I.resetDisplayPrefs()`；`I.openSettingsModal()` / `I.closeSettingsModal()` / `I.isSettingsOpen()`；`probe.displayState()` 汇总偏好、生效态与系统媒体查询，只读。

### 画质简约与动态门控（VIS-01～VIS-07）

**VIS-01 简约绘制减负。** 仅当 `qualityLite()` 为真时：
- `drawParticles()` 只绘制偶数下标粒子，且 `glow` 粒子不再切 `lighter` 混合；
- `drawEffects(false)` 跳过 `ring` / `nova` / `frostburst` 三类装饰性特效的绘制（`target` 预警与其它伤害/攻击类特效保持）；`drawEffects(true)` 的最高层预警绘制完全不变；
- `drawWeather()` 只绘制偶数下标天气点；`drawDecals()` 直接跳过绘制；
- CSS `body.quality-lite` / `html.quality-lite`：隐藏 `.fx-grain`、`.fx-scanlines`，覆盖 `backdrop-filter: none`，关闭模态/卡牌/按钮的重阴影（保留描边、底色与文字对比度）。
不修改任何 `update*`、生成、碰撞、伤害、掉落、输入、`spawnParticles`/`addEffect` 调用与对象数量；不使用 `rand()`/`Math.random()`。简约档的对象状态、随机流与标准档逐次相同。

**VIS-02 震屏门控。** `update()` 中 `game.shake > 0` 时仍先衰减并调用两次 `rand(-shake, shake)`，仅当 `shakeActive()` 为真时把结果写入 `game.shakeX/Y`，否则归零。`render()` 的平移与既有绘制顺序不变。这样关闭震屏/减少动态不改变随机流与任何判定。

**VIS-03 闪光门控。** `game.flash` 的赋值与衰减逻辑不变；`render()` 仅在 `flashActive()` 为真时绘制全屏闪光叠加层。减少动态或关闭闪光后仍保留受击、预警、伤害数字等非闪光反馈。

**VIS-04 顿帧门控。** `update()` 中 `game.hitstop > 0` 时始终衰减 `game.hitstop`；仅当 `hitstopActive()` 为真时提前 `return` 冻结本帧其余更新。关闭顿帧后同一帧继续推进仿真，命中/伤害判定不受影响。默认开启时行为与现状逐帧一致。

**VIS-05 减少动态。** `body.reduce-motion`（以及既有 `@media (prefers-reduced-motion: reduce)`）下 CSS 动画与过渡压到极短；`drawWeather()` 在 `motionReduced()` 时直接不绘制（`updateWeather` 照常运行以保持随机流）；`drawTitleScene()` 使用固定时间 0 而不旋转法阵；低血脉冲改为静态透明度。Canvas 内依赖 `visualTime` 的预警脉冲、场域呼吸等保留（它们是战斗可读性信息），在文档中如实说明。

**VIS-06 默认不变。** 默认显示偏好下（`standard`、四开关全开、`reduceMotion:false`），所有渲染路径、随机调用与更新行为与第五阶段完全一致，既有视觉回归断言继续成立。

**VIS-07 标题与外观小幅统一（克制）。** 不重做美术；仅新模态/指南/提示条沿用既有 `.modal`、`.ghost-button.tiny`、古风金色边框与 `max()` 字号体系；按钮触控高度不低于既有标准；标题页新增入口不破坏 1280×800 与 390×844 布局、不产生横向滚动。

### 指南与情境提示（GUD-01～GUD-08）

**GUD-01 指南模态。** `#guide-screen`（`.guide-modal`）含标题「指 引」、关闭按钮 `#guide-close-btn`、可滚动正文 `#guide-body`（分节：操作、构筑、预警、记录与成长、设置）与底部操作行：`#guide-reset-tips-btn`（重看新手提示）、`#guide-skip-tips-btn`（跳过全部提示）与状态行 `#guide-note`。纳入 `MODAL_DEFS`（`guide`），`openGuideModal()` / `closeGuideModal()` / `isGuideOpen()`；Esc、空白、关闭按钮均可关闭，焦点陷阱与防穿透同上。指南正文为静态可读文本，不写存储。

**GUD-02 提示状态与键。** 新键 `ink-rogue-tips-v1` 存 `{ version: 1, skipped: boolean, seen: { move?: true, levelup?: true, interlude?: true } }`；`loadTips()` 清洗未知键与非真值，损坏/缺失回落 `{ version:1, skipped:false, seen:{} }`。内部 `tipsDirty` 标记内存有未落盘更改。

**GUD-03 情境触发与文案。** 仅当 `game.state === 'playing'`、`!tipsState.skipped`、`!tipsState.seen[key]`、且（非老玩家或本会话已通过指南「重看」强制开启）时显示 `#tip-banner`（`role="note"`，位于 `#hud` 内，不替换/复用 `#toast`）：
- `move`：`beginRun` 成功进入首章且 HUD 激活后——「初入墨境：靠近妖物会自动出招；WASD／左侧摇杆移动，空格／闪避键踏风。」
- `levelup`：首次 `applyUpgrade` 选牌完成、关闭悟道回到战斗后——「悟道择一门机缘：点击卡牌或按 1/2/3；按 R 重掷，卡角可锁定灵光。」
- `interlude`：首次 `finishInterlude` 进入下一章并写入续行点后——「劫余已过：续行点已留存；结算、新局或清档会清除它。」
显示即把 `seen[key] = true` 置脏（内存），**不立即写 localStorage**；在 `pagehide` 与 `visibilitychange`（隐藏）时若 `tipsDirty` 则 `saveTips()`。弹窗打开/暂停/结算/回山门时隐藏提示条（不改已读状态）。

**GUD-04 提示操作。** `#tip-ok-btn`（知道了）：隐藏并立即 `saveTips()`；`#tip-skip-btn`（不再提示）：置 `skipped:true`、隐藏并立即 `saveTips()`。指南中的「重看新手提示」清空 `seen`、`skipped=false`，并允许本会话（含老玩家）重新触发情境提示，立即落盘；「跳过全部提示」置 `skipped=true` 并隐藏当前提示条，立即落盘；`#guide-note` 给出简短反馈。

**GUD-05 尊重老玩家。** `meta.stats.runs > 0` 视为老玩家：`maybeShowTip` 默认不自动显示任何新手提示，不修改既有 `ink-rogue-tips-v1`；仅当玩家在指南中主动重置（本会话 `tipsForce = true`）后才显示。老玩家存档不会因为本阶段被写入新的提示状态。

**GUD-06 不干扰与不改规则。** 提示条不抢焦点、不拦截战斗按键（仅按钮可点）、不消耗随机数、不改 `game` 状态/数值/计时；自动触发不写 localStorage，避免破坏既有「对局中不写存储」测试；其显示不触发现有 `#toast` 断言。

**GUD-07 探针。** `probe.tipsState()` 只读返回 `{ seen, skipped, active, force, veteran }`；`I.openGuideModal()` / `I.closeGuideModal()` / `I.isGuideOpen()` / `I.resetTips()` / `I.skipTips()`。

**GUD-08 复用既有可访问性。** 指南与提示使用原生 `button`、可见 `:focus-visible`、`aria-pressed` / `role="note"` / 状态文本；窄屏下指南内容可纵向滚动、不横向溢出。

### 结算下一步、音频与验收（FDB-01～FDB-06）

**FDB-01 结算下一步。** `#end-next` 位于 `.end-report` 内、`.end-seed-row` 之后，作为可滚动的结算内容一部分，不改变结算按钮位置与既有 `#end-copy`/`#end-recap`/`#end-dao` 断言。`endRun()` 在打开结算前按胜负与当前 `affordableUnlocks().length` 设置文案：
- 道成：强调成果已记入轮回录，提示可回山门研习可负担解锁（若有）或再入墨境换一脉、查看新劫数；
- 道陨：强调道行已入账，提示可回山门研习可负担解锁（若有）或调整脉/传承后再战，也可按 R 再入墨境。
文案只反映当前已结算状态，不新增按钮、不改 `endUnlock` 既有文案。

**FDB-02 音频节流与统一。** `AudioFX.kill()` 记录上次播放时间（`performance.now()` 回退 `Date.now()`），45ms 内重复调用直接返回；其余 `hurt` / `level` / `boss` / `cast` 不节流。音频偏好仍只写 `ink_rogue_audio_v1`；设置页、暂停页、HUD 三处控件经同一 `AudioFX.setVolume`/`setMuted` 与 `syncAudioUI()` 同步。静音或音量为 0 时不创建/播放音源，视觉反馈不受影响。继续只使用程序化 WebAudio，不加载任何外部音频文件。

**FDB-03 缓存版本。** 修改 `game.js` 与 `style.css` 后，`index.html` 中两个 `?v=` 同步递增至 `20261218-11`；存档结构版本仍为 `saveVersion: 2`，偏好键独立版本不变（Q105）。

**FDB-04 测试决策。** 新增本地 `tests/phase6-settings.test.js`、`tests/phase6-motion.test.js`、`tests/phase6-guide-tips.test.js`、`tests/phase6-end-audio.test.js`（只测外部行为：DOM 文案/aria/可见性、localStorage 键、探针、受控随机下的仿真结果一致性；不绑定内部函数名）。浏览器真实 Edge 回归 `tests/phase6-browser.cjs` 覆盖桌面 1280×800、竖屏 390×844、横屏 844×390 与 `file://`，断言设置/指南/提示/结算无横向溢出、可点、焦点可达、无外部请求、无控制台错误；保存标准/简约同场景截图到本地 `tests/phase6-browser/`。`tests/phase6-evidence.cjs` 输出 JSON/Markdown 取证（偏好默认与清洗、简约 vs 标准受控仿真对照、减少动态+静音完整推进摘要、提示状态流转、结算文案、帧间隔对比样本）。

**FDB-05 性能先测后改。** 不在主循环中新增常驻计时器或遥测；仅通过浏览器脚本在密集场景采样 `requestAnimationFrame` 间隔（记录样本数、P50/P95、对象量、视口与是否模拟视口），如实报告，不把模拟视口数据当成真机帧率、不据此删除任何功能。目标口径保留：桌面 60 FPS、移动 45–60、低端稳定 30（Q98），本期只报告实测。

**FDB-06 文档与限制。** `README.md` 增补第六阶段要点的使用说明（设置入口、三档偏好键、简约档做/不做、减少动态范围、指南与情境提示、结算下一步、音频节流）；`GLOSSARY.md` 新增「表现与设置」术语（画质、简约档、减少动态效果、震屏/闪光/顿帧、情境提示、指南、下一步指引等），明确不含外部音频/美术素材、不承诺移除所有 Canvas 脉冲光效、不承诺真机帧率结论。

## Out of Scope

- 不重绘全部角色/妖物/首领/场景美术，不替换水墨配色与四脉笔触体系，不新增原画/音频资源文件，不接入第三方库或字体 CDN。
- 不新增玩法、章节、敌人、机缘、遗物、融合、难度、道行公式或存档字段；不改 `saveVersion: 2` 与既有键语义。
- 不实现系统级 `prefers-contrast` / 字号缩放 / 键位重绑定 / 手柄映射；不新增色盲独立配色（预警维持红/金/紫并已有形状与文字辅助）。
- 不提供云同步、遥测、跨设备设置同步或性能自动调档；不承诺在真机达到固定帧率数字。
- 不改造单文件发布形态与测试入库方式；测试、截图与证据 JSON 仍只留本地被忽略的 `tests/`。

## Further Notes

- 版本分离（Q105）：存档 `saveVersion: 2`；显示偏好 `ink-rogue-display-v1`（version 1）；提示 `ink-rogue-tips-v1`（version 1）；音频 `ink_rogue_audio_v1`；伤害数字 `ink-rogue-ui-v1`；静态资源缓存 `?v=20261218-11`。
- 关键不变量：简约档只动渲染与 CSS；关闭震屏只动可视偏移但保留随机调用；关闭闪光只动叠加绘制；关闭顿帧才影响更新冻结；自动新手提示不即时写存储。
- 既有测试约束需保留：`phase4-boss-ui` 对 `#pause-damage-numbers-btn` 的 `min-height: 36px` 与 `uiPrefs()` 精确形状；`phase1-08` 对结算按钮位置/不遮挡的断言；`phase3-02/03` 对局中不写 localStorage；`phase5-browser` 对 390×844 山门入口在视口内的断言。
- 证明范围：本地无头测试 + 模拟视口的真实 Edge 浏览器；不宣称人类体感或真机性能结论。
