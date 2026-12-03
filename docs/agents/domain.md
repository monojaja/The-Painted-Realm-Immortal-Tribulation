# Domain docs

本仓库为**单上下文（single-context）**。

## 位置

- 术语表：`GLOSSARY.md`（仓库根目录）
- 架构决策记录：`docs/adr/NNNN-*.md`

## 消费规则

- 设计、命名或改动领域概念前，先读 `GLOSSARY.md`，并沿用其中的词汇。
- 改动涉及某区域时，先检查 `docs/adr/` 中是否有相关决策；不得静默违背已采纳的 ADR。
- 术语一旦澄清，立即更新 `GLOSSARY.md`；术语表只放定义，不放实现细节。
- 只有同时满足「难以回退」「缺少背景会令人意外」「存在真实取舍」三个条件时，才新增 ADR。

## 当前 ADR

- `0001-chapter-based-run.md`：章节式延长单局
