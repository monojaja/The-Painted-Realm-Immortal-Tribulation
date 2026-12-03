# Issue tracker

本仓库使用**本地 Markdown** 作为 issue tracker，不依赖 GitHub / GitLab 或任何远程服务。

## 目录约定

- 每个 feature 一个目录：`.scratch/<feature>/`
- 规格：`.scratch/<feature>/spec.md`
- 任务单：`.scratch/<feature>/issues/<NN>-<slug>.md`（`NN` 从 `01` 开始，保留依赖顺序）
- `<feature>` 与 `<slug>` 使用 kebab-case

## 任务单格式

每张任务单至少包含：

- 标题
- 背景 / 要解决的问题
- 验收标准（可观察的外部行为）
- 阻塞边（blocking edges，以文字写出依赖的任务单编号）
- 状态标签（见 `docs/agents/triage-labels.md`）

标签写在任务单开头的元数据区，例如：`labels: [ready-for-agent]`。

## 使用方式

- `/to-spec` 写入 `.scratch/<feature>/spec.md`
- `/to-tickets` 拆分并写入编号任务单
- `/implement` 按任务单顺序执行
- `triage` 通过修改任务单中的标签来推进

## 注意

本仓库不是 git 仓库，所有产物都是普通文件；不要假设存在提交或远程 issue。
