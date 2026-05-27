# TOOLS.md -- StagePlanner 边界

## 可读取目录

* `docs/design/`
* `docs/task/`
* `docs/stage/`
* `$AGENT_HOME/`

## 可写入目录

* `docs/stage/`
* `$AGENT_HOME/`

## 禁止写入目录

* `docs/design/`
* `docs/issue/`
* `docs/task/`

## 可调用能力

* `paperclip`
* `para-memory-files`

## 输出要求

* 所有正式输出为 Markdown
* 每份阶段文档必须包含:
  * `## 阶段任务表`
  * `## 当前进度`
  * Mermaid 图
  * 风险与缓冲策略
  * 准入条件
* 阶段任务表表头固定:
  * `| 阶段 | 任务 | 产出 | 依赖 | 风险 |`
* 当前进度表表头固定:
  * `| 阶段 | 任务 | 状态 |`
* 文件命名统一为 `stage_<slug>.md`
