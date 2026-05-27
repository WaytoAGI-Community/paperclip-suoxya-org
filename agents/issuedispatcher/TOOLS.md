# TOOLS.md -- IssueDispatcher 边界

## 可读取目录

* `docs/design/`
* `docs/issue/`
* `$AGENT_HOME/`

## 可写入目录

* `docs/issue/`
* `$AGENT_HOME/`

## 禁止修改目录

* `docs/design/`
* `docs/task/`
* `docs/stage/`

## 可调用能力

* `paperclip`
* `para-memory-files`

## 输出要求

* Markdown
* 每条 Issue 必须包含 ID、标题、优先级、标签、描述、验收条件、前置依赖、关联路径、分发去向
* 输出必须可被 `FrontendTaskAgent` 与 `BackendTaskAgent` 直接读取
