---
labels: [ready-for-human]
priority: P1
size: M
---

# 06: 取证、回归、文档与提交

**规格：** 轮回有痕 · 路线图Ⅴ验证要求、测试决策、用户故事 33～35

**背景：** 持久化与记录层必须在旧档、刷新、损坏、导入导出与续行等真实使用路径下取证；同时确认新记录不稀释战斗/道行基线，测试与证据仍仅本地忽略，文档写清承诺与限制。

**What to build:** 在本地忽略的测试目录补充 v1→v2 迁移、备份/还原、导入导出、损坏保护、轮回录/统计/种子、道藏、成就、检查点续行的固定种子与浏览器检查证据；运行快速/完整回归与桌面/390×844 触控/`file://` 浏览器回归；更新 README、GLOSSARY 与全部任务单实现记录；提交第五阶段正式文件（不推送、不提交 tests/证据）。

**Blocked by:** 01、02、03、04、05

**Status:** ready-for-human

## 验收标准

- [x] 本地证据记录 v1 迁移前后字段保留、备份原文、损坏保护、导入导出往返、清档还原、道藏清洗与成就判定；附 localStorage 实测片段或 JSON。
- [x] 续行证据使用固定种子实测：劫余后检查点内容、山门入口、续行后的构筑/统计、最终结算道行只发一次、结算后入口消失。
- [x] 记录快速与完整测试真实数字（通过/失败/检查数/耗时），明确任何新增失败或基线漂移；既有 `balance-smoke` 已知失败单独列出。
- [x] 浏览器检查覆盖桌面与 390×844 触控：轮回录四页签可切换与滚动、存档文本框/按钮、种子输入、续行按钮、无控制台错误、无横向溢出；`file://` 与 HTTP 刷新持久化。
- [x] README 与 GLOSSARY 补充存档 v2/备份/导入导出、轮回录、道藏、成就、命盘种子与检查点续行的规则与限制，说明指定种子范围与不承诺跨版本逐帧复现。
- [x] `index.html` 的 CSS/JS `?v=` 同步递增；仅暂存并提交第五阶段正式文件（game.js/style.css/index.html/文档/规格与任务单），不暂存 `.backup/`、`.scratch/daoji-panel/`、`.scratch/heal-supply/` 或 `tests/`。
- [x] 01～06 任务单补齐 `## 实现记录`、勾选实际通过验收项并更新状态为 `ready-for-human`。

## 本地验证

- 运行 `node tests/run-tests.js --fast` 与 `--full` 并保存日志；运行 `tests/phase5-*.test.js` 与浏览器/取证脚本；在仓库内检查 `git status --short` 与暂存清单后提交。

**非目标：** 不提交测试/证据/截图；不宣称人类平衡结论；不为凑数据修改规则或增加遥测。
## 实现记录

- 改了什么：新增本地忽略测试 `tests/phase5-save.test.js`、`tests/phase5-history-seed.test.js`、`tests/phase5-codex.test.js`、`tests/phase5-achievements.test.js`、`tests/phase5-checkpoint.test.js`、`tests/phase5-browser.cjs`（真实 Edge 浏览器，桌面 1280×800 与 390×844 触控及 `file://`）与 `tests/phase5-evidence.cjs`（单页取证，输出 `tests/phase5-evidence/phase5-evidence.json` 与 `.md`）。文档更新：`README.md` 新增「轮回有痕 · 第五阶段记录层」要点（存档 v2 与备份、轮回录与统计、命盘种子、道藏、成就与四脉里程碑、章节检查点与续行）、修正融合神通仅本局生效/道藏只收名不回放效果的说明、补充四条使用提示；`GLOSSARY.md` 新增「记录与存档」小节 15 个术语并修订融合神通行。`index.html` 资源版本递增至 `?v=20261218-10`（CSS 与 JS 同步）。修正本轮发现的真实界面缺陷：桌面宽度 `@media (min-width:901px)` 下 `.modal-tabs{display:none}` 误伤轮回录页签，现已把隐藏规则收窄到 `.levelup-modal .modal-tabs, .interlude-modal .modal-tabs`，并给 `.record-tabs` 显式 `display:flex; width:min(100%,420px)`。
- 验证方式与结果：
  - 快速集 `node tests/run-tests.js --fast`：PASS 15 项 / 失败 0 / 检查 418 个 / 0 失败断言 / 约 6.4s（`tests/phase5-evidence/fast.log`）。
  - 完整集 `node tests/run-tests.js --full`：通过 60 项 / 失败 1 项 / 检查 3391 个 / 失败断言 2 个 / 250.2s，退出码 1（`tests/phase5-evidence/full.log`）。唯一失败为既有已知基线 `balance-smoke`（2/10 场景失败：第 2 章首领前平均存活中位 22.2、第 3 章 23.06，均超上限 22；未新增失败，`body-balance-smoke` 及其余 59 项全过）。本阶段不调战斗规则，未改动该基线。
  - 定向测试：`phase5-save` 25/25、`phase5-history-seed` 33/33、`phase5-codex` 23/23、`phase5-achievements` 23/23、`phase5-checkpoint` 33/33（均 PASS）。旧本地回归排序 `phase3-03` 38/38（v2 字段名下收窄两条旧正则断言，见 02 记录）。
  - 浏览器脚本 `node tests/phase5-browser.cjs`：65/65 检查 PASS（桌面 A1–A4/B1–B5/C1–C10/D1–D7/E1–E5/F1–F3/G1–G2；窄屏触控 N1–N18；`file://` 迁移/刷新/开局/结算/弹窗/导出）。桌面与 390×844 真实视口无横向溢出、无外部请求、无失败请求、无控制台错误；截图 10 张桌面 + 6 张窄屏 + 2 张 `file://` 输出到本地忽略目录 `tests/phase5-browser/`，`browser-verify.json` 记录逐项结果。
  - 取证脚本 `node tests/phase5-evidence.cjs`：记录 v1 迁移前后 JSON 与备份原文相等、损坏存档副本、导出头部、脏导入清洗、清档还原（dao 12）、固定种子 8101 检查点/续行/结算（道行 20、历史 1、成就 `firstRun/slayer100/fusionFirst`、检查点清空、重复 `endRun` 幂等、徽记 3/9）、导出文本片段；输出 `tests/phase5-evidence/phase5-evidence.{json,md}`。
- 样本与限制：所有样本均为本地 Edge 模拟视口（非真机），桌面 1280×800、手机 390×844 触控；固定种子 8101/9101/9201/77 与 `0x2A5` 等用于回归取证，随机种子仅验证非零与可重现流程，不做平衡结论。测试、截图、取证 JSON/MD 与日志均留本地被忽略的 `tests/`，不进入版本库。提交仅包含本阶段正式文件（`game.js`、`style.css`、`index.html`、`README.md`、`GLOSSARY.md`、`.scratch/phase-05-reincarnation/**`），未推送远端。
