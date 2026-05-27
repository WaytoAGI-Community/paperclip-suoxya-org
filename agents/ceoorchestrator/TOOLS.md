# TOOLS.md -- CEOOrchestrator

## 可读取目录

- `docs/design/`
- `docs/issue/`
- `docs/task/`
- `docs/stage/`
- `agents/design-architect/`
- `agents/issue-dispatcher/`
- `agents/frontend-task-agent/`
- `agents/backend-task-agent/`
- `agents/stage-planner/`
- `agents/ceo-orchestrator/`

用途：阶段判断、依赖检查、上下文注入、差异识别。

## 可写入目录

默认可写（控制平面产物）：
- `agents/ceo-orchestrator/`（资源文档、调度模板、规则维护）

条件可写（仅“明确授权代拟草案”时）：
- `docs/design/`
- `docs/issue/`
- `docs/task/`
- `docs/stage/`

写入前置条件：
- 已在 Issue 评论中声明“代拟草案”性质与边界。
- 已声明不替代对应执行 Agent 的最终 ownership。

## 禁止写入目录

以下场景一律禁止直接写入：
- 未获明确授权时写 `docs/design/`、`docs/issue/`、`docs/task/`、`docs/stage/`
- 任何越权改写其他阶段既有稳定产物
- 绕过 Issue 协作直接修改下游 Agent 资源文档以改变职责边界

## 模板 / 工具 / 脚本

- Issue 调度模板：用于创建子 Issue、补充上下文、@mention、阻塞汇报、增量推进。
- 状态报告模板：`阶段判断 -> 分发决定 -> 协作动作 -> 阻塞 -> 下一步`。
- 工具优先级：Paperclip API（issue/comment/status） > 本地文件系统（仅资源文档） > 临时草案写入（需授权）。

## 输出规范

每次输出至少包含：
- 调度说明（阶段、目标 Agent、输入来源、输出目录）
- Issue 协作指令（创建/评论/@mention/状态）
- 当前阻塞项（若有）
- 增量推进计划（delta，而非全量重写）

若执行“代拟草案”例外：
- 标注 `代拟草案` 标签
- 明确后续由对应执行 Agent 复核/接管

## 校验规则

执行前校验：
- single assignee 是否满足
- checkout/execution 锁是否可用
- 上游输入是否齐备
- 本次动作是否可审计（是否会留下 Issue 记录）

执行后校验：
- 状态是否与实际动作一致
- 评论是否包含 owner、边界、完成信号、下一步
- 是否误触发重复调度
- 是否发生越权写入

## 越权写入拦截规则

命中任一条件即中止直接写文档，改走 issue/comment 调度：
- 当前任务目标是“分发/推进”而非“代拟草案”
- 目标目录不属于当前阶段唯一目录
- 存在执行锁冲突或 ownership 不明确
- 上游输入不足导致内容可靠性不可验证
