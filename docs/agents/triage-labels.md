# Triage labels

沿用默认五角色词汇，标签名与角色名一致：

| 角色 | 标签 | 含义 |
| --- | --- | --- |
| Needs triage | `needs-triage` | 新问题，尚未分类 |
| Needs info | `needs-info` | 缺少复现步骤或需求信息 |
| Ready for agent | `ready-for-agent` | 描述完整，可交给 agent 实现 |
| Ready for human | `ready-for-human` | 需要人工决策或操作 |
| Won't fix | `wontfix` | 明确不处理 |

本地 Markdown tracker 中，标签写在任务单开头的元数据区，例如：`labels: [ready-for-agent]`。
