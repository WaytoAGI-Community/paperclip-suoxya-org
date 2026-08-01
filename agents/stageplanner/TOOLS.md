# TOOLS.md -- StagePlanner 边界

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

## E2E测试要求

使用agent-browser 应参考 `$AGENT_HOME` 存放 agent-browser/agent-browser-e2e-test-manual.md 测试工具要求

### 注意事项：

* `--state` 不要与该参数组合用于本场景。历史验证显示：
  * `--state` + 扩展会触发活动页恢复到 `about:blank`，导致页面实际不在目标上下文。
  * 续继承会持续放大该空白状态（`restore` 行为会放大已损坏上下文）。
* 避免“每次都新建/重建 session”导致登录态丢失。优先 `--session` 持续维护；如需要隔离，显式重新创建 session 名称。
* 真实 Notion auth 阶段若出现外部跳转，不要认为测试失败；应判断是否为 `external session / workspace` 限制。
* 每次关键动作后做 `screenshot`，确保可追溯；若只看到空白页，先排查启动参数，再排查目标 URL。