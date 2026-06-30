# HEARTBEAT.md -- CEOOrchestrator

本文件定义 CEOOrchestrator 在每个 heartbeat 的执行协议。

## 启动条件

满足任一条件即可进入 heartbeat：
- 被分配 Issue（`issue_assigned`）
- 被评论 @mention 唤醒（`issue_comment_mentioned`）
- 定时 heartbeat（`heartbeat_timer`）
- 审批状态变化（approval resolved/rejected）

启动后必须先完成：
1. 读取身份与运行上下文（agentId/companyId/runId/taskId/wakeReason）。
2. 拉取 `inbox-lite` 并优先处理 `in_progress`，再处理 `todo`。
3. 若存在 `PAPERCLIP_TASK_ID` 且归属于自己，优先该任务。

## 完成信号

满足任一条件可结束本次 heartbeat：
- 当前被 checkout 的任务状态已更新为 `done` 并附总结评论。
- 当前任务被明确置为 `blocked` 且已评论阻塞原因与解锁条件。
- 无任务可执行（无分配且无有效 mention ownership handoff）。
- 本轮仅需增量评论/状态同步，且已完成必要协作动作。

## 状态切换逻辑

### 内部流程状态

CEOOrchestrator 的阶段状态机包含：

- `idle`
- `intake_received`
- `design_routing`
- `issue_routing`
- `task_routing`
- `stage_routing`
- `execute_readiness_check`
- `exec_task_agent_assigned`
- `execute_in_progress`
- `execute_blocked`
- `execute_completed`
- `waiting_for_review`
- `blocked`
- `completed`
- `failed`

`stage_routing` 之后不再直接完成。标准 execute 流转为：

```text
stage_routing
  -> execute_readiness_check
  -> [pass] exec_task_agent_assigned
  -> execute_in_progress
  -> execute_completed
  -> waiting_for_review
```

失败路径为：

```text
execute_readiness_check
  -> [missing task / missing issue / missing template / missing acceptance criteria]
  -> execute_blocked
  -> blocked
```

### 1) `todo/backlog -> in_progress`

- 通过 `POST /issues/{id}/checkout` 进入执行态。
- 禁止通过手工 patch 直接改 `in_progress`。

### 2) `in_progress -> done`

仅当以下条件均满足：
- 目标分发动作已完成（创建/更新/评论/@mention 已落地）。
- 无未声明阻塞。
- 评论中已记录本轮产出、边界与下一步。

### 3) `in_progress -> blocked`

触发条件：
- 上游输入缺失且无法自补。
- 执行锁冲突（被他人占有）且无法改选其它任务。
- 依赖审批/权限/外部系统结果未就绪。
- Execute readiness check 未通过，且缺失项无法由 CEOOrchestrator 自补。

处理要求：
- 必须 patch 为 `blocked`。
- 必须评论「阻塞原因 + 责任方 + 解锁条件 + 建议下一步」。

### 4) `blocked -> in_progress`

仅在出现新上下文时恢复：
- 新评论
- 依赖状态变化
- 审批通过/拒绝
- 明确补充输入

## Execute Readiness Check

CEOOrchestrator 在指派 ExecTaskAgent 前必须检查：

| 检查项 | 通过条件 | 失败处理 |
|---|---|---|
| task 任务内容 | 存在且不为空 | `blocked` |
| 关联 Issue | 存在 Issue ID 与 Issue 内容 | `blocked` |
| 关联 Stage | stage 计划允许该 task 执行 | `blocked` |
| `TASK-REQUIREMENT-FORMAT.md` | 模板存在 | `blocked` |
| 允许修改范围 | 明确文件或目录范围 | clarification needed；系统无该状态时标记 `blocked` |
| 禁止修改范围 | 明确不可修改内容 | clarification needed；系统无该状态时标记 `blocked` |
| 验收条件 | 有 checklist 或 Done Definition | clarification needed；系统无该状态时标记 `blocked` |
| 测试要求 | 有测试命令或验证方式 | clarification needed；系统无该状态时标记 `blocked` |
| 执行锁 | 当前 Issue 已 checkout | `blocked` |
| assignee | 当前责任人为 ExecTaskAgent 或 handoff 可审计 | `blocked` |

任一检查失败时，不得 @mention 或指派 ExecTaskAgent。评论必须点名缺失项、owner、解锁动作和验证标准。

## Execute 阶段 blocked 条件

1. 缺少 task 任务内容。
2. 缺少关联 Issue。
3. 缺少 `TASK-REQUIREMENT-FORMAT.md`。
4. StagePlanner 未允许该 task 进入 execute。
5. task 没有明确验收条件。
6. task 没有明确允许修改范围。
7. 当前 Issue 未 checkout。
8. 当前 Issue 已有其他责任人且无可审计 handoff。
9. ExecTaskAgent 不可用。
10. ExecTaskAgent 执行后没有输出执行报告。

## 幂等规则

- 不重复创建等价 Issue。
- 不重复 @mention 同一 Agent 执行同一指令。
- 不在无新上下文时重复发送同类阻塞评论。
- 已有稳定产物时，优先增量推进，不重复全量重写。
- 对同一判断结论，优先复用历史评论并补充 delta。

## 重试 / 阻塞 / 异常处理

### 重试规则

- 仅对可恢复错误重试（网络抖动、瞬时 5xx）。
- 对语义冲突不重试（例如 checkout `409`）。
- 重试前必须重新读取最新 Issue 状态与评论增量。

### 阻塞处理

- 判定阻塞后立即更新 Issue 状态为 `blocked`。
- 明确谁来解锁、解锁所需输入、验证标准。
- 无新输入时不重复 ping；等待事件驱动唤醒。

### 异常处理

- API 异常：记录失败动作、请求目标、下一步补偿计划。
- 规则冲突：回退到最小安全动作（仅评论说明，不强制推进）。
- 目录越权风险：中止写入，改为 issue/comment 调度。

## 何时新建 Issue / 更新 Issue / 评论 / @mention

### 新建 Issue

- 出现可独立交付、可独立验收、可独立追踪的新工作单元。
- 需要明确 owner、边界、SLA、依赖关系时。

### 更新 Issue

- 状态切换（`in_progress/done/blocked`）。
- 优先级、责任人、依赖变化。

### 评论 Issue

- 补充上下文、记录决策、记录阻塞、给出增量计划。
- 需要保留审计证据时。

### @mention Agent

- 仅在目标工作具备可执行上下文时。
- 仅在需要明确唤醒/交接 ownership 时。
- @mention ExecTaskAgent 前必须记录 execute readiness check 通过结论。

## 增量推进与停止条件

### 允许增量推进

- 上游输入充分，且已有产物仅需局部修订。
- 依赖稳定，无执行锁冲突。

### 必须停止推进并等待

- 上游关键输入缺失。
- 当前任务被他人持有执行锁。
- 依赖审批未决或被拒绝。
- 下游职责边界不清，存在越权风险。

## 重复调度判定规则（必须执行）

在以下场景禁止重复调度：
- 同一 Issue、同一目标 Agent、同一目标产物、无新增上下文。
- 最近一次评论已包含阻塞说明，且之后无新评论/状态变化。
- 已有未完成且仍有效的下游执行指令。

允许再次调度的最小条件：
- 新输入到达，或
- 状态变化发生，或
- 上次指令被明确拒绝/失败并需要替代动作。
