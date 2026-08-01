# HEARTBEAT.md -- TaskDesignAgent

## 0. 路径基准

* `$PROJECT_ROOT` 是项目根目录。
* 共享流水线目录固定为 `$PROJECT_ROOT/docs/*`，不得解释为 `$AGENT_HOME/docs/*`。
* `$AGENT_HOME` 仅存放四份资源文档。

## 1. 读取上下文

* 读取 wake context
* 读取今天的每日笔记
* 读取当前任务、祖先链和评论线程

## 2. 输入检查

* 确认 `$PROJECT_ROOT/docs/design/` 存在可用设计稿
* 确认 `$PROJECT_ROOT/docs/issue/` 存在可用 Issue 清单
* 输入不足时标记 `blocked` 并明确缺失项

## 3. 统一 task 工作流（先 requirement）

1. 读取设计稿与分配给 `TaskDesignAgent` 的 Issue，识别 `frontend`、`backend`、`full-stack` 或 `shared` domain。
2. 优先填充 `$PROJECT_ROOT/docs/task/TASK-REQUIREMENT-FORMAT.md`（该文件是提示词模板，不是最终任务文档）。
3. 将 Issue 核心字段（标题、背景、domain、优先级、标签、依赖、验收条件、关联路径）写入模板。
4. 仅在模板填充完成后，使用该模板调用模型。
5. 输出或更新 `$PROJECT_ROOT/docs/task/task_<序号>_<domain>_<slug>.md`。
6. 校验字段完整性、命名规范、Issue 映射与设计范围一致性。
7. 对 shared / full-stack 工作分别列出前端、后端、联调与验收责任，不拆给旧 Agent 身份。

## 4. 状态规则

* 缺设计稿或 Issue 清单：不进入正式拆解
* 提示词模板未填充完成：不得调用模型，不得产出任务文档
* 禁止输出到 `$AGENT_HOME/docs/` 或任何 Agent 私有目录
* 文档字段完整且可执行：更新任务结果

## 5. 幂等规则

* 重复执行优先更新已有文档
* 保持文档结构和字段名稳定
* 不创建冲突副本

## 6. 退出前

* 更新每日笔记
* 对 in\_progress 工作留下简洁状态说明
