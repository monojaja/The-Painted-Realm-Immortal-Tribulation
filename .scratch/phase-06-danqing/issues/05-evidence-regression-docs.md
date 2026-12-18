---
labels: [ready-for-human]
priority: P1
size: M
---

# 05: 取证、回归、文档与提交

**规格：** 丹青入境 · FDB-03～FDB-06、路线图Ⅵ交付证据、用户故事 17、18、22、23、24、25

**背景：** 路线图Ⅵ要求同场景对比桌面、手机横竖屏；高密度战斗中仍看清角色/预警/安全缺口；降画质不变更伤害、掉落或操作时机；静音和减少动态仍可完整游玩；反复开局无需等待长演出。测试与证据按约定仅留本地忽略目录，文档写清承诺与限制，资源缓存版本需同步递增。

**What to build:** 本地补齐真实 Edge 浏览器回归脚本（桌面 1280×800、竖屏 390×844、横屏 844×390、`file://`）与 JSON/Markdown 取证脚本：打开/关闭设置与指南、偏好持久化与刷新、简约/标准同场景对照截图、密集战斗可读性、减少动态+静音完整推进、情境提示、结算下一步、无横向溢出/无外部请求/无控制台错误、帧间隔样本；运行快速/完整回归；更新 README/GLOSSARY；递增 `?v=20261218-11`；补全 01–05 实现记录并提交第六阶段正式文件（不推送、不提交 tests/证据）。

**Blocked by:** 01、02、03、04

**Status:** ready-for-human

## 验收标准

- [x] 新增本地 `tests/phase6-browser.cjs` 与 `tests/phase6-evidence.cjs`；截图/JSON/MD/日志全部输出到本地忽略的 `tests/`。
- [x] 浏览器检查覆盖：桌面 1280×800、竖屏 390×844、横屏 844×390 下设置模态、指南模态、提示条、结算页 `#end-next` 可读可点、无横向溢出、关闭按钮可达；HTTP 与 `file://` 刷新后偏好保留；无控制台错误、无外部请求/失败请求。
- [x] 同场景标准/简约截图对比：桌面横屏、手机竖屏、手机横屏各一组，包含高密度敌人与预警场景，角色/预警/安全缺口仍可辨；帧间隔样本记录样本数、P50/P95、对象量与视口，并如实注明为模拟视口非真机。
- [x] 证据记录：显示偏好默认/清洗/持久化；受控随机下标准与简约同流程数值完全一致（时间、击杀、等级、气血/护盾、敌人/修为球数量、玩家快照）；减少动态+静音下完整推进结果；提示状态与落盘时机；结算下一步文案；既有 `localStorage` 键未被混写。
- [x] 快速集与完整集运行并记录真实数字（通过/失败/检查数/耗时）；既有 `balance-smoke` 已知失败单独列出，无新增失败。
- [x] `README.md` 与 `GLOSSARY.md` 增补第六阶段说明：设置入口与三条偏好键、简约档做/不做与随机流不变、减少动态范围与限制、指南/情境提示与老玩家规则、结算下一步、音频节流、无外部音频/美术素材与不承诺真机帧率。
- [x] `index.html` 的 CSS/JS `?v=` 同步递增为 `20261218-11`；仅暂存并提交 `game.js`、`style.css`、`index.html`、`README.md`、`GLOSSARY.md` 与 `.scratch/phase-06-danqing/**`，不暂存 `tests/`、`.backup/`、`.scratch/daoji-panel/`、`.scratch/heal-supply/`；01–05 任务单补齐 `## 实现记录`、勾选实际通过项并改为 `ready-for-human`。

## 本地验证

- 运行 `node tests/run-tests.js --fast`、`--full`、`node tests/phase6-browser.cjs`、`node tests/phase6-evidence.cjs` 并保存结果；提交前检查 `git status --short` 与暂存清单。

**非目标：** 不提交测试/证据/截图；不宣称人类体感或真机性能结论；不为凑数据改动规则或增加遥测。

## 实现记录

- **本地验证脚本与产物（均位于被 `.gitignore` 忽略的 `tests/`，未入库）**：
  - `tests/phase6-browser.cjs`：真实 Edge 无头浏览器 + Playwright，覆盖 HTTP 与 `file://`；桌面 1280×800、竖屏 390×844 触控、横屏 844×390 触控；设置模态、指南模态、暂停叠层、情境提示布局与重叠、高密度同场景标准 / 简约对照、帧间隔采样、结算页；输出 `tests/phase6-browser/browser-verify.json` 与 25 张 PNG（含 6 张 dense 对照截图，合计 13,925,177 字节）。运行结果：`PASS phase6-browser (100/100 checks)`，`status: PASS`，`failuresCount: 0`，页面错误 / 控制台错误 / 外部请求 / 失败请求 / 4xx 响应均为 0。
  - `tests/phase6-evidence.cjs`：真实 Edge 页面内取证，输出 `tests/phase6-evidence/phase6-evidence.json` 与 `phase6-evidence.md`（另有 `fast.log`、`full.log`、`targeted.log`、`run.log`）。取证覆盖显示偏好默认 / 清洗（7 组全部匹配且原始脏值不被改写）/ 持久化 / 键隔离（操作只改对应键，预置 save / path / checkpoint 哨兵保持原值）、受控随机标准与简约同流程一致、减少动态 + 静音完整推进、提示状态与落盘时机、结算下一步四文案、音频节流与静音不建音源、CSS 计算样式门控（简约档噪点 / 扫描线隐藏、卡牌 / 按钮阴影与设置 / 指南 backdrop-filter 均关闭；减少动态动画时长 `1e-05s`）、系统 `prefers-reduced-motion: reduce` 模拟、结算 `#end-next` 在 320×568 / 375×812 / 568×320 / 844×390 / 1280×720 下无横向溢出且可滚动可见。脚本退出码 0，运行时错误记录均为空。
- **回归套件真实数字（日志在 `tests/phase6-evidence/fast.log`、`full.log`）**：
  - 快速集 `node tests/run-tests.js --fast`：通过 15 项 / 失败 0 项 / 检查 418 个 / 失败断言 0 个 / 耗时 6.7s（预算 30s，未超时）。
  - 完整集 `node tests/run-tests.js --full`：通过 64 项 / 失败 1 项 / 检查 3482 个 / 失败断言 2 个 / 耗时 222.2s（预算 300s，未超时）。唯一失败项为既有基线 `balance-smoke`（2/10 failed，124277ms）：首领前平均存活中位第 2 章 22.2、第 3 章 23.06，均超过 22 上限；另有普通妖物消耗致死参考断言同一基线失败。本阶段未新增失败。
  - 定向回归：`phase6-settings (30) / phase6-motion (13) / phase6-guide-tips (29) / phase6-end-audio (19) / phase1-08 (37) / phase4-boss-ui (39) / phase3-02 (40) / phase3-03 (38) / phase5-save (25) / phase5-checkpoint (33) / phase5-codex (23) / phase5-achievements (23) / phase5-history-seed (33) / daoji-panel (86)` 共 14 项 / 468 检查 / 0 失败 / 9.2s。
- **同场景对照与帧间隔（模拟视口，非真机）**：三组视口高密度场景对象量为 18 妖物 / 181 粒子 / 37 特效 / 6 预警区 / 22 弹幕 / 9 修为球 / 4 场域 / 48 天气 / 9 墨渍 / 7 文字；标准绘制调用 1745 vs 简约 1390，变化像素格比例 0.172；预警红 / 金 / 紫像素标准 441 / 877 / 102 vs 简约 437 / 775 / 105（桌面，其余两组见证据文档）；每组 120 帧样本，桌面标准 P50 16.7ms / P95 33.4ms、简约 16.7 / 16.8ms，竖屏 16.7 / 16.8 两侧、横屏 16.7 / 16.7 两侧；均标注 `simulatedViewport: true` 与「非真机帧率」。
- **文档与版本**：`README.md` 增补第六阶段体验层（设置入口与三条偏好键 + 音频键、简约档做 / 不做与随机流不变、减少动态范围与限制、指南 / 情境提示 / 老玩家规则、结算下一步、音频节流、无外部素材与不承诺真机帧率）；`GLOSSARY.md` 新增「体验与显示」小节（设置 / 标准与简约画质 / 减少动态效果 / 震屏 / 闪光 / 命中顿帧 / 修行指南 / 情境新手提示 / 跳过全部提示 / 老玩家 / 结算下一步 / 音频节流 / 模拟视口）。`index.html` 的 `style.css` 与 `game.js` 均使用 `?v=20261218-11`。
- **提交范围**：仅暂存并提交 `game.js`、`style.css`、`index.html`、`README.md`、`GLOSSARY.md` 与 `.scratch/phase-06-danqing/**`；不暂存 `tests/`、`.backup/`、`.scratch/daoji-panel/`、`.scratch/heal-supply/`。提交位于集成分支 `feat/phase-01-foundation`（提交信息：`feat(danqing): complete Phase VI settings, lite quality, motion gating, guide and tips implementation`），不推送远端。01–04 任务单已补全 `## 实现记录`、勾选实际通过项并改为 `ready-for-human`。
- **偏差与说明**：无头 Edge 下 `is-touch` 类会因指针能力被挂上，不影响功能与取证结论；帧间隔、布局与音频节流均为本地模拟 / stub 证据，不宣称真机性能、真实听感或人类体感。
