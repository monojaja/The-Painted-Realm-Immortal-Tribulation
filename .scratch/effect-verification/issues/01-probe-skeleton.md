---
labels: [ready-for-agent]
---

# 01: 端到端探针骨架

**What to build:** 一条本地命令即可在无头浏览器里构造一个干净角色、应用一条真实机缘、读取角色属性，并输出「期望 / 实际 / 差值」的通过或失败结果。用一条真实机缘打通「调试面 → 效果应用 → 属性快照 → 测试宿主 → 本地驱动」的完整链路，证明后续所有验证都可以复用同一条路径。

**Blocked by:** 无（可立即开始）。

**Status:** done

- [x] 现有调试面新增 `probe` 命名空间，至少提供 `newPlayer(classId)`、`applySource(sourceId, times)`、`snapshot()`；旧调试方法行为不变。
- [x] `probe.newPlayer` 构造出的角色与正常开局同职业初始值一致，不启动对局、不触发 UI。
- [x] `probe.applySource` 应用一条真实机缘的一层后，`probe.snapshot()` 中对应字段的变化与卡面文案一致。
- [x] 本地无头驱动能加载现有测试宿主页、执行至少一个断言文件，并以非零退出码表示失败。
- [x] 失败输出包含机缘 id、层号、字段、期望值、实际值、差值。
- [x] 驱动与依赖只在本地存在，不进入游戏运行时，不改变「双击即玩」。
- [x] 测试文件只保留本地并由 `.gitignore` 忽略。
- [x] 现有 9 个可执行测试全部通过（含 balance-smoke；`balance-diag.js` 为诊断脚本，不产出 pass/fail）。
