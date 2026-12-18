---
labels: [ready-for-human]
priority: P0
size: L
---

# 02: 简约画质与动态门控（只减视觉负担、不改规则）

**规格：** 丹青入境 · VIS-01～VIS-07、用户故事 3、4、5、6、7、8、16、22、23、25

**背景：** 目前只有系统 `prefers-reduced-motion` 的 CSS 规则，Canvas 中的震屏、闪光、顿帧、天气漂移与标题法阵旋转不受控制；粒子、天气、墨渍、光晕、扫描线/噪点与 `backdrop-filter` 全量绘制。路线图Ⅵ要求降画质不改变敌人、伤害、预警、输入与掉落规则（Q100），减少动态与静音时仍可完整游玩。

**What to build:** 在任务单 01 的偏好之上落地实际视觉门控：简约档只改 `render()` 与 CSS（绘制减半粒子/天气、跳过墨渍与部分装饰光效、禁用发光混合与 backdrop-filter/重阴影等）；关闭震屏时仍保持同样的 `rand()` 调用次数但把 `shakeX/Y` 归零；关闭闪光时不绘制全屏叠加；关闭顿帧时不再提前 return 冻结更新（仍衰减 hitstop）；减少动态时关闭 CSS 动画、隐藏天气绘制、冻结标题旋转、低血脉冲静态；默认设置下渲染/更新与第五阶段完全一致。

**Blocked by:** 01（需要显示偏好与设置开关）

**Status:** ready-for-human

## 验收标准

- [x] 默认显示偏好下，`update`/`render` 行为与改动前一致：既有快速/完整/浏览器回归无新增失败；`balance-smoke` 既有基线失败不变化。
- [x] 简约档下粒子只绘偶数项且不使用 `lighter` 发光混合；`ring/nova/frostburst` 等装饰光效不绘制；天气只绘偶数项；墨渍不绘制；`target` 最高层预警、角色、妖物、敌方弹幕与伤害相关特效照常绘制。
- [x] 简约档不改变任何生成/更新/碰撞/伤害/掉落/输入逻辑；同一受控随机与固定种子流程下，标准与简约的 `time/kills/level/hp/shield/敌人数量/修为球数量/玩家快照` 完全一致。
- [x] 简约档挂 `body/html.quality-lite`：隐藏 `.fx-grain`/`.fx-scanlines`，覆盖 `backdrop-filter: none`，关掉模态/卡牌/按钮重阴影，文字对比与描边保持可读。
- [x] 关闭震屏或开启减少动态时：`game.shake` 仍按原逻辑衰减并执行两次 `rand()`，但 `shakeX/Y` 为 0；同一随机序列下启用/关闭震屏后的 `Math.random` 调用次数与后续取值一致。
- [x] 关闭闪光或开启减少动态时：`game.flash` 仍赋值并衰减，但不绘制全屏闪光层。
- [x] 关闭顿帧或开启减少动态时：命中仍造成伤害与击退，`hitstop` 值仍会衰减但不会冻结更新；默认开启时冻结行为不变。
- [x] 减少动态时：`body.reduce-motion` 存在、CSS 动画/过渡被压到极短；`drawWeather()` 不绘制；标题法阵不旋转；低血脉冲静态；战斗预警/场域/伤害数字仍清晰可见。
- [x] 静音 + 减少动态 + 关闭震屏/闪光/顿帧时，可完整走完开局、移动/自动攻击、闪避、施放功法、升级选牌、进入劫余并推进到下一章，无异常且伤害/击杀正常发生。

## 本地验证

- 本地新增 `tests/phase6-motion.test.js`（仅本地忽略）：用受控 `Math.random` + `setRng` 比较标准/简约同流程状态一致性；统计关闭/开启震屏时随机调用次数；验证闪光/顿帧门控与减少动态下的完整推进。
- 在任务单 05 的浏览器脚本中对照桌面与手机横竖屏的标准/简约同场景截图并采样帧间隔。

**非目标：** 不承诺真机固定帧率，不做自动调档或遥测；不移除 Canvas 中依赖 `visualTime` 的预警/场域脉冲；不重绘美术、不新增素材。

## 实现记录

- **实现内容**：
  - `render()` 简约档门控：粒子与天气只绘偶数项、粒子关闭 `lighter` 发光混合；跳过墨渍（`drawDecals`）；跳过 `ring / nova / frostburst` 装饰光效；`target` 落点预警、危险场域、敌方弹幕、角色、妖物与伤害文字照常绘制。
  - `drawWeather()` 在 `motionReduced()` 时提前返回；标题法阵在减少动态下将时间固定为 0（停转）；低血脉冲在减少动态下取静态透明度；`body.reduce-motion` 将 CSS 动画 / 过渡压到 `0.01ms`（与系统 `prefers-reduced-motion` 同规则）；`quality-lite` 隐藏 `.fx-grain` / `.fx-scanlines` / `.page-glow`，覆盖 `backdrop-filter: none`，关闭模态 / 卡牌 / 按钮 / 低血边缘重阴影。
  - 动态门控：`shakeActive / flashActive / hitstopActive` 受对应开关与 `motionReduced()` 约束；关闭震屏或减少动态时 `game.shake` 仍按原逻辑衰减并执行两次 `rand()`，只把 `shakeX/Y` 置 0；关闭闪光或减少动态时不绘制全屏闪光层（`game.flash` 仍赋值衰减）；关闭顿帧或减少动态时不冻结更新（`hitstop` 仍衰减，命中照常造成伤害与击退）。
  - 生成、碰撞、伤害、掉落、输入与 `Math.random` 调用均未改动；默认设置下行为与第五阶段一致。
- **验证结果**：
  - `node tests/run-tests.js ... phase6-motion.test.js`：PASS 13/13 checks（标准 / 简约受控随机同流程字段一致与随机调用次数一致、震屏 / 闪光 / 顿帧门控、减少动态 + 静音下可操作 / 击杀 / 升级选牌 / 渡劫进下一章）。
  - `node tests/phase6-browser.cjs`：PASS 100/100 checks；高密度合成场景（18 妖物、181 粒子、37 特效、22 弹幕、9 修为球、4 场域、6 预警区、48 天气、9 墨渍、7 文字）在三组视口下标准绘制调用 1745、简约 1390，变化像素格比例 0.172；预警红 / 金 / 紫像素两侧均存在（桌面标准 441 / 877 / 102，简约 437 / 775 / 105；竖屏标准 439 / 879 / 100，简约 436 / 776 / 104；横屏标准 440 / 876 / 102，简约 438 / 773 / 105），6 张同场景对照截图见 `tests/phase6-browser/{desktop,portrait,landscape}-{standard,lite}-dense.png`。
  - 帧间隔样本（每组 120 帧，`simulatedViewport: true`，非真机）：桌面标准 P50 16.7ms / P95 33.4ms，简约 P50 16.7ms / P95 16.8ms；竖屏标准 16.7 / 16.8，简约 16.7 / 16.8；横屏标准 16.7 / 16.7，简约 16.7 / 16.7。仅作模拟视口回归数据，不宣称真机帧率。
  - `node tests/phase6-evidence.cjs`：受控随机两组流程标准 / 简约全部字段一致（`body-22s`：击杀 15、存活 21.5s、气血 140、敌 2、修为球 27，随机调用 111427 次；`sword-15s`：击杀 10、存活 14.6333s、气血 100、敌 1、修为球 21，随机调用 2839 次；`rngEqual: true`）。减少动态 + 静音 + 关闭震屏 / 闪光 / 顿帧流程：14s 时击杀 10、气血 100 / 100，悟道择一 1 次，渡劫后进入第二章「古刹」并写入续行点，最终 `endRun(false)` 结算道陨、道行 +13、历史 +1，无页面错误。CSS 计算样式确认简约档噪点 / 扫描线 `display:none`、卡牌与按钮 `box-shadow:none`、设置与指南 `backdrop-filter:none`；减少动态 `animDuration: 1e-05s`；系统 `prefers-reduced-motion` 模拟下 `motionReduced: true`、`shake/flash/hitstop: false`。
  - 快速集 `15 / 0 / 418 / 6.7s`；完整集 `64 / 1 / 3482 / 222.2s`，唯一失败为既有 `balance-smoke` 基线（2 章 / 3 章首领前中位存活 22.2 / 23.06 超过 22 上限），无新增失败。
- **偏差与说明**：`startRun()` 会调用 `AudioFX.init()` 初始化一次 AudioContext（不影响静音）；静音 / 音量 0 不创建任何音源节点由任务单 04 与取证第 6 节验证。未移除 Canvas 中依赖 `visualTime` 的预警与场域脉冲（按非目标保留）。
