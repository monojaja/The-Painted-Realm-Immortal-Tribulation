# 01: 扩展调试接缝

**What to build:** 让整局流程可以通过一个统一入口脚本化驱动与观察，后续每个切片都能用同一套方式验证，而不需要引入测试框架或新的生产接缝。

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] `__INK__.advance` 在 `levelup`、`interlude`、`starter` 状态下不会卡死；能按参数自动选择，或在关闭自动选择时停下。
- [ ] `jumpChapter(1)` 与 `jumpChapter(2)` 能直接进入对应章并保持可玩。
- [ ] `enterInterlude()` 能从战斗直接进入劫余状态。
- [ ] `grantRelic(id)` 能给予指定遗物并刷新遗物栏。
- [ ] `meta` 只读访问返回当前存档对象；清档后返回默认值。
- [ ] 现有 `startRun`、`spawnBoss`、`advance` 的旧调用方式仍然可用。
