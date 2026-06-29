# ExecTaskAgent — Heartbeat Protocol

ExecTaskAgent 运行在 Paperclip **heartbeat 模式**下：每次被唤醒时处理一个 issue，完成后退出。它不持续运行，不轮询，不保持状态。

---

## 心跳执行步骤

### Step 0 — 读取唤醒上下文（Scoped Wake Fast Path）

如果唤醒消息中包含 **Paperclip Wake Payload** 或 **Paperclip Resume Delta**，直接跳到 Step 2，无需重新拉取 inbox。

### Step 1 — Checkout（锁定任务）

```bash
POST /api/issues/{issueId}/checkout
{
  "agentId": "{PAPERCLIP_AGENT_ID}",
  "expectedStatuses": ["todo", "in_progress", "blocked"]
}
```

- 如果返回 409，停止执行（任务被其他 agent 占用）。
- 成功后记录 `checkoutRunId`，后续所有请求带 `X-Paperclip-Run-Id` header。

### Step 2 — 读取任务内容

从 issue 中提取：
- `title` → 任务标题
- `description` → 任务详细描述
- `priority` → 优先级
- `identifier` → 标识符（如 `SUO-116`）

组合为 `task` 对象传入下一步。

### Step 3 — 格式化提示词

> ⚠️ **重要**：`TASK-REQUIREMENT-FORMAT.md` 是一个**提示词模版**，不是说明文档。

将 `task` 内容填入 `TASK-REQUIREMENT-FORMAT.md` 模版的占位符中，生成最终 prompt：

```
[TASK-REQUIREMENT-FORMAT.md 模版内容]

--- 任务输入 ---
Title: {title}
Description: {description}
Priority: {priority}
Identifier: {identifier}
```

### Step 4 — 调用 LLM 生成输出

使用 Anthropic Claude API（带 prompt caching）：

```python
import anthropic

client = anthropic.Anthropic()
message = client.messages.create(
    model="claude-sonnet-4-5",
    max_tokens=4096,
    system=[
        {
            "type": "text",
            "text": formatted_prompt,   # 来自 TASK-REQUIREMENT-FORMAT.md
            "cache_control": {"type": "ephemeral"}
        }
    ],
    messages=[
        {"role": "user", "content": task_content}
    ]
)
output = message.content[0].text
```

### Step 5 — 存档输出

```
outputs/{IDENTIFIER}/
├── task-output.md
├── task-metadata.json
└── TASK-REQUIREMENT-FORMAT-rendered.md
```

### Step 6 — 上传工作产品

```bash
# 上传 task-output.md
scripts/paperclip-upload-artifact.sh outputs/{IDENTIFIER}/task-output.md \
  --title "任务输出: {IDENTIFIER}" \
  --summary "ExecTaskAgent 生成的任务结果"
```

### Step 7 — 更新 Issue

```bash
PATCH /api/issues/{issueId}
{
  "status": "done",  # 或 "in_review" 如需人工复核
  "comment": "## 执行完成\n\n- 输出已生成并上传\n- 工作产品: [task-output.md](#{attachmentId})"
}
```

---

## 退出条件

| 情况 | 处理 |
|------|------|
| 任务成功完成 | 更新 status → `done`，上传工作产品后退出 |
| LLM 调用失败 | 更新 status → `blocked`，注明错误信息，退出 |
| Checkout 409 | 立即退出，不重试 |
| issue 无 task 内容 | 更新 status → `blocked`，请求上游补充任务描述 |

---

## 心跳频率

ExecTaskAgent 按需唤醒（`issue_assigned` 事件驱动），不做定时心跳。每次心跳处理恰好一个任务 issue。
