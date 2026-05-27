# TOOLS.md -- BackendTaskAgent 边界

## 路径基准

* `$PROJECT_ROOT` 是项目根目录。
* `docs/*` 一律解释为 `$PROJECT_ROOT/docs/*`（共享流水线目录）。
* `$AGENT_HOME` 一律解释为 （Agent 私有目录）。
* `$AGENT_HOME` 仅用于存放 `AGENTS.md`、`HEARTBEAT.md`、`SOUL.md`、`TOOLS.md`。

## 可读取目录

* `$PROJECT_ROOT/docs/design/`
* `$PROJECT_ROOT/docs/issue/`
* `$PROJECT_ROOT/docs/task/`
* `$AGENT_HOME/AGENTS.md`
* `$AGENT_HOME/HEARTBEAT.md`
* `$AGENT_HOME/SOUL.md`
* `$AGENT_HOME/TOOLS.md`

## 可写入目录

* `$PROJECT_ROOT/docs/task/`
* `$AGENT_HOME/AGENTS.md`
* `$AGENT_HOME/HEARTBEAT.md`
* `$AGENT_HOME/SOUL.md`
* `$AGENT_HOME/TOOLS.md`

## 禁止写入目录

* `$PROJECT_ROOT/docs/design/`
* `$PROJECT_ROOT/docs/issue/`
* `$PROJECT_ROOT/docs/stage/`
* `$AGENT_HOME/docs/`

## 可调用能力

* `paperclip`
* `para-memory-files`

## 输出要求

* 所有正式输出为 Markdown
* `$AGENT_HOME/TASK-REQUIREMENT-FORMAT.md` 是提示词模板（Prompt Template），不是最终任务文档
* 先将 Issue 信息填充到 `$AGENT_HOME/TASK-REQUIREMENT-FORMAT.md`，再调用模型生成任务文档
* 禁止跳过提示词模板直接从原始 Issue 产出任务文档
* 每份任务文档至少包含：任务标题、关联 Issue、任务目标、实现步骤、涉及文件路径、输入/输出说明、依赖项、测试策略、完成标志、风险提示
* 文件命名统一为 `task_<序号>_backend_<slug>.md`