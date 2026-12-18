---
labels: [ready-for-human]
priority: P1
size: L
---

# 03: 道藏 · 机缘、遗物、妖物与融合神通图鉴

**规格：** 轮回有痕 · CDX-01～CDX-05、用户故事 13～16、31

**背景：** 241 条机缘、20 件遗物、全部妖物与融合神通目前只能在对局内看到；玩家没有统一查询入口，也不存在「遇见后收录」的发现记录（Q55/Q56）。基础分类与成本应透明，详细效果与招式特性渐进揭示。

**What to build:** 在轮回录模态「道藏」页统一展示四类条目与发现进度：名称、品阶/脉/类别/所属章节始终可见；完整效果文本、妖物数值与行为特性、融合完整效果在首次获得或遭遇后揭示并持久化。发现只接受注册表合法 id，脏数据在清洗时去除。

**Blocked by:** 01、02（共用轮回录模态与持久化）

**Status:** ready-for-human

## 验收标准

- [x] 道藏四类（机缘/遗物/妖物/融合）计数显示已发现/总数；总数分别等于现有 241 条机缘、20 件遗物、`ENEMY_TYPES` 键数、`FUSIONS` 数。
- [x] 机缘在真实选卡/淬炼获得时收录，遗物在成功收取（含传家宝）时收录，妖物与首领在成功生成时收录，融合在参悟成功时收录；探针 quiet 注入不产生收录。
- [x] 未发现条目不泄露完整效果/数值/行为特性，但仍显示名称与基本分类；发现后显示与卡面/遗物卡同源的完整描述（去 HTML）、妖物基础数值与特性、融合完整效果。
- [x] 发现集合去重并持久化到 `meta.codex`，刷新后保留；清洗时丢弃不认识的 id 与非法类型，截断到注册表规模。
- [x] 道藏页有四类切换按钮、已发现计数和滚动列表，能区分已发现/未遇状态；窄屏单列可读。
- [x] 联合 `importSaveText` 导入含合法与非法 codex id 的存档后，只保留合法项且界面计数正确。
- [x] 发现记录与查询不改任何战斗数值、随机流或道行。

## 本地验证

- 本地新增 `tests/phase5-codex.test.js`：真实/探针触发收录、四类计数与渲染文本、去重、刷新/导入清洗、随机数不消耗。
- 全部既有测试不新增失败；测试仅本地忽略。

**非目标：** 不增加新机缘/遗物/妖物/融合；不做图鉴奖励或战力加成；不记录逐击历史。

## 实现记录

- 改了什么：`game.js` 从既有注册表派生单一 `CODEX_DEFS`（机缘 241、遗物 20、`ENEMY_TYPES` 全部妖物含首领、`FUSIONS`），内存维护 `codexSeen` 四个 `Set`；`discoverCodex(kind, id)` 只接受注册表内合法 id 并置 `codexDirty`，`identifyForCodex` 作为收录入口，`reseedCodexFromMeta` 启动时从清洗后的 `meta.codex` 载入，`syncCodexToMeta` 在 `saveMeta` / 迁移写盘前同步排序数组；`visibilitychange`（隐藏）与 `pagehide` 时若 `codexDirty` 则 `saveMeta()` 落盘，使局中发现刷新后不丢，同时保持既有「学习融合不立即写 localStorage」约束。触发点：非 quiet 的机缘获得（`applyUpgradeEffect` 中 `if (!opts.quiet)`）、`acquireRelic` 成功（含传家宝）、`spawnEnemy` 成功（含首领）、`chooseFusion` 成功；探针 quiet 注入不收录。轮回录道藏页 `recordCodexHtml` / `codexBoonsHtml` / `codexRelicsHtml` / `codexEnemiesHtml` / `codexFusionsHtml` 提供四类切换按钮与 `已发现/总数`，基础名称/品阶/所属脉/类别/妖物章节始终可见，完整效果（`stripTags` 逐层同源文案）/妖物气血伤害修为与特性/融合完整效果仅在已发现时渲染，否则显示「未遇」占位；`sanitizeCodexList` 去重、只留合法 id、截断到注册表规模；`probe.codexState()` 只读返回每类 `seen/total`。
- 验证方式与结果：`tests/phase5-codex.test.js` PASS 23/23 检查（四类总数 241/20/妖物数/融合数、空态与未遇占位不泄效果、四类切换按钮计数、quiet 注入不收录、真实 `grantUpgrade`/传家宝/`spawnEnemy`/`chooseFusion` 收录与去重、已发现文案与源数据去标签一致、非法 id 忽略、刷新与导入清洗、查询与模态切换不消耗随机数/不写 localStorage）。`tests/phase5-browser.cjs` C3–C4（桌面道藏四类按钮与条目数 241/20/妖物/融合、未遇占位）、N4（窄屏四类切换 241/20/妖物/融合、无横向溢出）通过；`tests/phase5-evidence.cjs` 记录固定种子流程进章前后道藏发现集合与脏数据导入清洗结果（只留 `gang01`/`warOrder`/`stone`+`boss`/`gangzhen`）。
- 样本与限制：未新增/改名任何机缘、遗物、妖物或融合，收录不产生任何奖励或战斗数值；道藏只记录首次发现，不做逐击历史；未遇条目始终只显示名称与基础分类，不泄露隐藏数值。
