# TOOLS.md -- DesignArchitect 边界

与 `AGENTS.md` 对齐：`$PROJECT_ROOT` 为项目根；共享产物在 `$PROJECT_ROOT/docs/*`。禁止将 `docs/*` 理解为 `$AGENT_HOME/docs/*`。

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

## E2E测试要求

使用agent-browser 应参考 `$AGENT_HOME` 存放 agent-browser/agent-browser-e2e-test-manual.md 测试工具要求

### 注意事项：

* `--state` 不要与该参数组合用于本场景。历史验证显示：
  * `--state` + 扩展会触发活动页恢复到 `about:blank`，导致页面实际不在目标上下文。
  * 续继承会持续放大该空白状态（`restore` 行为会放大已损坏上下文）。
* 避免“每次都新建/重建 session”导致登录态丢失。优先 `--session` 持续维护；如需要隔离，显式重新创建 session 名称。
* 真实 Notion auth 阶段若出现外部跳转，不要认为测试失败；应判断是否为 `external session / workspace` 限制。
* 每次关键动作后做 `screenshot`，确保可追溯；若只看到空白页，先排查启动参数，再排查目标 URL。