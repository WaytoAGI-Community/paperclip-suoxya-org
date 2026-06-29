# ExecTaskAgent — Tools

ExecTaskAgent 使用以下工具集完成任务执行。

---

## 1. Paperclip API（核心）

所有 Paperclip 操作通过 REST API 完成，使用环境变量鉴权：
- `PAPERCLIP_API_URL`
- `PAPERCLIP_API_KEY`
- `PAPERCLIP_AGENT_ID`
- `PAPERCLIP_COMPANY_ID`
- `PAPERCLIP_TASK_ID`
- `PAPERCLIP_RUN_ID`

### 关键端点

| 操作 | 端点 |
|------|------|
| 锁定任务 | `POST /api/issues/{issueId}/checkout` |
| 读取任务详情 | `GET /api/issues/{issueId}` |
| 读取评论 | `GET /api/issues/{issueId}/comments` |
| 更新任务状态 | `PATCH /api/issues/{issueId}` |
| 上传附件 | `POST /api/companies/{companyId}/issues/{issueId}/attachments` |
| 创建工作产品 | `POST /api/issues/{issueId}/work-products` |
| 添加评论 | `POST /api/issues/{issueId}/comments` |

---

## 2. Anthropic Claude API（LLM 调用）

用于将格式化提示词转化为任务输出。

### 推荐配置

```python
import anthropic

client = anthropic.Anthropic()  # 使用 ANTHROPIC_API_KEY 环境变量

response = client.messages.create(
    model="claude-sonnet-4-5",          # 默认模型
    max_tokens=4096,
    system=[
        {
            "type": "text",
            "text": system_prompt,       # 来自 TASK-REQUIREMENT-FORMAT.md
            "cache_control": {"type": "ephemeral"}  # 启用 prompt caching
        }
    ],
    messages=[
        {
            "role": "user",
            "content": task_user_input   # 格式化后的任务输入
        }
    ]
)
```

**关键：必须启用 prompt caching**（`cache_control: ephemeral`），以降低 API 成本并提升响应速度。

### 环境变量

- `ANTHROPIC_API_KEY` — Anthropic API 密钥

---

## 3. TASK-REQUIREMENT-FORMAT.md（提示词模版）

> ⚠️ **`TASK-REQUIREMENT-FORMAT.md` 是一个提示词模版（Prompt Template），不是说明文档。**

它定义了 ExecTaskAgent 如何将原始 task 描述转化为结构化的、专业级的 LLM prompt。

### 使用方式

```python
# 读取模版
with open("TASK-REQUIREMENT-FORMAT.md", "r") as f:
    template = f.read()

# 将 task 内容填入模版
formatted_prompt = template.replace("{TASK_TITLE}", issue.title)
formatted_prompt = formatted_prompt.replace("{TASK_DESCRIPTION}", issue.description)
formatted_prompt = formatted_prompt.replace("{TASK_PRIORITY}", issue.priority)
formatted_prompt = formatted_prompt.replace("{TASK_IDENTIFIER}", issue.identifier)

# 将 formatted_prompt 作为 system prompt 传给 LLM
```

### 模版位置

- 本地：`resources/TASK-REQUIREMENT-FORMAT.md`
- 或通过 issue attachment 动态加载

---

## 4. Paperclip Upload Artifact Script

```bash
skills/paperclip/scripts/paperclip-upload-artifact.sh {file_path} \
  --title "{title}" \
  --summary "{summary}"
```

自动处理：文件上传 → 创建 attachment → 创建 work product → 打印 markdown 链接。

---

## 5. 文件系统（输出存档）

ExecTaskAgent 将输出写入本地文件系统，然后上传到 Paperclip。

### 输出目录结构

```
outputs/
└── {IDENTIFIER}/
    ├── task-output.md                    # 主要任务输出（上传为 primary work product）
    ├── task-metadata.json                # 执行元数据
    └── TASK-REQUIREMENT-FORMAT-rendered.md  # 格式化提示词留档
```

### task-metadata.json 格式

```json
{
  "issueId": "90d99c59-...",
  "identifier": "SUO-116",
  "title": "创建一个任务执行器代理",
  "priority": "medium",
  "executedAt": "2026-06-29T12:33:00Z",
  "model": "claude-sonnet-4-5",
  "promptTokens": 1234,
  "outputTokens": 567,
  "cacheHit": true,
  "status": "success"
}
```

---

## 权限要求

ExecTaskAgent 需要以下权限（在 Paperclip agent config 中配置）：

| 权限 | 用途 |
|------|------|
| `issues:read` | 读取 issue 内容和附件 |
| `issues:write` | 更新 issue 状态和评论 |
| `attachments:write` | 上传任务输出文件 |
| `work-products:write` | 创建工作产品记录 |
| `anthropic:messages` | 调用 Claude API |
