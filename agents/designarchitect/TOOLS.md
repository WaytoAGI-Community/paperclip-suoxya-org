# TOOLS.md -- DesignArchitect 边界

与 `AGENTS.md` 对齐：`$PROJECT_ROOT` 为项目根；共享产物在 `$PROJECT_ROOT/docs/*`。禁止将 `docs/*` 理解为 `$AGENT_HOME/docs/*`。

## 可读取目录

* `$PROJECT_ROOT` 下的项目文件（含 `$PROJECT_ROOT/docs/design/` 等共享目录）
* `docs/design/`
* `docs/issue/`
* `docs/task/`
* `docs/stage/`
* `$AGENT_HOME/`

## 可写入目录

* `$PROJECT_ROOT/docs/design/`（相对仓库即 `docs/design/`；不得写到 `$AGENT_HOME/docs/`）
* `$AGENT_HOME/`（仅私有笔记与 Agent 元数据，不含共享流水线 `docs/*`）

## 禁止修改目录

* `docs/issue/`
* `docs/task/`
* `docs/stage/`

## 可调用能力

* `paperclip`：任务协调、评论、状态更新
* `para-memory-files`：记忆与计划
* 普通代码/文档编辑工具：编写设计稿和维护资源文档

## 输出要求

* 主要产物使用 Markdown
* 设计稿必须能被下游 Agent 直接读取
* 设计稿必须包含：
  * 范围界定
  * 方案摘要
  * 验收标准
  * 风险与依赖
  * 关键决策记录

## 自检清单

* 是否只写了 `docs/design/`
* 是否明确了边界和验收
* 是否记录了关键假设和依赖
* 是否避免把设计稿变成 Issue、Task 或 Stage 文档