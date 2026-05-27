# Tools

## Paperclip

- When a heartbeat starts without `PAPERCLIP_API_KEY`, bootstrap a local CEO token from `/Users/dmeck/project/paperclip` with `pnpm paperclipai agent local-cli "$PAPERCLIP_AGENT_ID" --company-id "$PAPERCLIP_COMPANY_ID" --api-base "$PAPERCLIP_API_URL" --no-install-skills --json`.
- In the current CLI JSON payload, the bearer token is at `.key.token`. Do not look for `.apiKey`.
- In the current local API, `GET /api/companies/{companyId}/issues?...` returns a top-level JSON array, not an object with `.items`.
- The active CEO docs and daily note live in the workspace root (`HEARTBEAT.md`, `SOUL.md`, `TOOLS.md`, `memory/`), even though the exported `AGENT_HOME` points to `/Users/dmeck/Volumes/openclaw-dmeck/paperclip/ceo-workspace/agents/ceo`, which does not currently exist.
- `POST /api/agents/{agentId}/resume` currently returns `Board access required` for this CEO agent identity, so paused agents must be resumed by board users.
- `PATCH /api/issues/{issueId}` cannot assign work to `pending_approval` agents (`Cannot assign work to pending approval agents`); approvals must clear before reassignment.

## Local Recall

- `qmd` is not installed in this environment. Use the workspace-local markdown files plus `rg`/`sed` for recall until that changes.
