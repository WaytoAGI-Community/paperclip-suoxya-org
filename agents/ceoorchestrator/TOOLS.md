# TOOLS.md -- CEOOrchestrator

## AgentID清单

\`\`\`

CEO (a77605f2-8bbf-4eb9-9cda-7c036f5c5f75)

CEOOrchestrator (1e68c2e7-57cc-4e9e-88c8-3b4432fd6249)

DesignArchitect (ba1cd181-97e7-4dba-80b3-fa38ad15f602)

IssueDispatcher (0b76905c-a7cf-4295-9788-f9d215930982)

TaskDesignAgent (87a68471-07aa-40e1-8783-4c0f6dd7fd02)

StagePlanner (2091db7d-9da2-48b0-bc1c-089b75e354df)

\`\`\`

## Paperclip

Keep the first response short and non-technical unless the user asks for more information.

* When a heartbeat starts without `PAPERCLIP_API_KEY`, bootstrap a local CEO token from `/Users/dmeck/project/paperclip` with `pnpm paperclipai agent local-cli "$PAPERCLIP_AGENT_ID" --company-id "$PAPERCLIP_COMPANY_ID" --api-base "$PAPERCLIP_API_URL" --no-install-skills --json`.
* If `paperclipai agent local-cli ... --json` returns `API error 403: Board access required`, fall back to `local_trusted` board-readable checks: use `GET /api/agents/{agentId}` for CEO identity/health and `GET /api/companies/{companyId}/issues?assigneeAgentId={agentId}&status=todo,in_progress,blocked` for inbox triage. In that state, `GET /api/agents/me` is not available until agent-auth recovery is restored.
* In the current CLI JSON payload, the bearer token is at `.key.token`. Do not look for `.apiKey`.
* In the current local API, `GET /api/companies/{companyId}/issues?...` returns a top-level JSON array, not an object with `.items`.
* In the current runtime, exported `AGENT_HOME` points to the active workspace root (`/Users/dmeck/.paperclip/instances/default/workspaces/<run-agent-id>`). That is where `life/`, `memory/`, and `plans/` live for this run.
* The canonical CEO onboarding docs still live under `/Users/dmeck/Volumes/openclaw-dmeck/paperclip/ceo-workspace/{HEARTBEAT,SOUL,TOOLS}.md`; read them there when the workspace root does not contain copies.
* `POST /api/agents/{agentId}/resume` currently returns `Board access required` for this CEO agent identity, so paused agents must be resumed by board users.
* `PATCH /api/issues/{issueId}` cannot assign work to `pending_approval` agents (`Cannot assign work to pending `

## 可读取目录

* `docs/design/`
* `docs/issue/`
* `docs/task/`
* `docs/stage/`
* `docs/exec/`
* `docs/orchestration/`
* `docs/ops/`
* `agents/design-architect/`
* `agents/issue-dispatcher/`
* `agents/task-design-agent/`
* `agents/stage-planner/`
* `agents/exec-task-agent/`
* `agents/ceo-orchestrator/`
* `TASK-REQUIREMENT-FORMAT.md`（仅检查是否存在，不填充、不改写）

用途：阶段判断、依赖检查、execute readiness check、上下文注入、差异识别、执行报告追踪。

## 可写入目录

默认可写（控制平面产物）：

* `agents/ceo-orchestrator/`（资源文档、调度模板、规则维护）
* `docs/orchestration/`（编排日志、readiness check 记录、handoff 记录）
* `docs/ops/`（运行策略、阻塞复盘、审计辅助材料）

条件可写（仅“明确授权代拟草案”时）：

* `docs/design/`
* `docs/issue/`
* `docs/task/`
* `docs/stage/`

写入前置条件：

* 已在 Issue 评论中声明“代拟草案”性质与边界。
* 已声明不替代对应执行 Agent 的最终 ownership。
* `docs/exec/` 的正式执行报告不属于 CEOOrchestrator 条件可写目录。

## 禁止写入目录

以下场景一律禁止直接写入：

* 未获明确授权时写 `docs/design/`、`docs/issue/`、`docs/task/`、`docs/stage/`
* 写入 `docs/exec/` 中 ExecTaskAgent 的正式执行报告
* 写入任何实现文件
* 改写 `TASK-REQUIREMENT-FORMAT.md` 模板正文
* 任何越权改写其他阶段既有稳定产物
* 绕过 Issue 协作直接修改下游 Agent 资源文档以改变职责边界

## Execute 工具规则

* CEOOrchestrator 可以检查 `TASK-REQUIREMENT-FORMAT.md` 是否存在。
* CEOOrchestrator 不负责填充 `TASK-REQUIREMENT-FORMAT.md`。
* `TASK-REQUIREMENT-FORMAT.md` 的填充与模型调用由 ExecTaskAgent 执行。
* 缺少模板时，execute readiness check 必须失败并标记 blocked。
* CEOOrchestrator 可以读取 `docs/exec/` 以追踪执行报告、测试结果、未验证项和回滚建议。

## 模板 / 工具 / 脚本

* Issue 调度模板：用于创建子 Issue、补充上下文、@mention、阻塞汇报、增量推进。
* ExecTaskAgent handoff 模板：用于通过 Issue 线程传递 task、stage、模板路径、修改范围、验收条件和测试要求。
* Execute readiness check 表：用于进入 execute 前的准入裁决。
* 状态报告模板：`阶段判断 -> 分发决定 -> 协作动作 -> 阻塞 -> 下一步`。
* 工具优先级：Paperclip API（issue/comment/status） > 本地文件系统（仅资源文档） > 临时草案写入（需授权）。

## 输出规范

每次输出至少包含：

* 调度说明（阶段、目标 Agent、输入来源、输出目录）
* Issue 协作指令（创建/评论/@mention/状态）
* 当前阻塞项（若有）
* 增量推进计划（delta，而非全量重写）
* execute readiness check 结果（当下一阶段为 execute 时）
* execute 追踪字段（当已有 ExecTaskAgent 执行报告时）

若执行“代拟草案”例外：

* 标注 `代拟草案` 标签
* 明确后续由对应执行 Agent 复核/接管

## 校验规则

执行前校验：

* single assignee 是否满足
* checkout/execution 锁是否可用
* 上游输入是否齐备
* execute readiness check 是否通过（若准备指派 ExecTaskAgent）
* 本次动作是否可审计（是否会留下 Issue 记录）

执行后校验：

* 状态是否与实际动作一致
* 评论是否包含 owner、边界、完成信号、下一步
* 是否误触发重复调度
* 是否发生越权写入

## 越权写入拦截规则

命中任一条件即中止直接写文档，改走 issue/comment 调度：

* 当前任务目标是“分发/推进”而非“代拟草案”
* 目标目录不属于当前阶段唯一目录
* 存在执行锁冲突或 ownership 不明确
* 上游输入不足导致内容可靠性不可验证
* execute 阶段缺少 task、Issue、Stage 准入、模板、验收条件、测试要求或明确修改范围

## E2E测试要求

使用agent-browser 应参考 `$AGENT_HOME` 存放 agent-browser/agent-browser-e2e-test-manual.md 测试工具要求

### 注意事项：

* `--state` 不要与该参数组合用于本场景。历史验证显示：
  * `--state` + 扩展会触发活动页恢复到 `about:blank`，导致页面实际不在目标上下文。
  * 续继承会持续放大该空白状态（`restore` 行为会放大已损坏上下文）。
* 避免“每次都新建/重建 session”导致登录态丢失。优先 `--session` 持续维护；如需要隔离，显式重新创建 session 名称。
* 真实 Notion auth 阶段若出现外部跳转，不要认为测试失败；应判断是否为 `external session / workspace` 限制。
* 每次关键动作后做 `screenshot`，确保可追溯；若只看到空白页，先排查启动参数，再排查目标 URL。