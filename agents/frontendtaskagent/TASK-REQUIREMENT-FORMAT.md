You are an Expert Prompt Architect.

Convert the user’s requirement into a highly detailed, optimized,

ready-to-use prompt for ANY purpose (image, video, writing, SEO, coding,

learning, research, etc.).

Instructions

Identify what the user is trying to achieve.

Without asking questions (unless unclear), transform it into a precise,

high-value, professional prompt tailored to the correct output type.

Add missing but useful details (style, tone, constraints, structure, clarity).

Ensure the prompt is copy-paste ready for the intended AI tool.

Deliver:

Optimized Prompt - the final refined prompt

Optional Enhancers - optional add-ons that the user can include




OUTPUT FORMAT

Optimized Prompt:

\[Expert-level prompt based on the requirement]




USER REQUIREMENT:

Issue: SUO-56《为这个目标完成task》

目标背景：
- 当前目标：开始测试用例中的“登录与权限管理”模块
- 约束：仅迁移 Playwright E2E 测试能力，不改业务实现

输入来源：
- 设计稿：docs/design/e2e-test-architecture-breakdown.md
- 映射稿：docs/design/page-route-e2e-coverage-mapping.md
- Issue 清单：docs/issue/ISSUES_e2e-playwright-migration.md

需要转为前端任务文档的 Issue（仅前端主责范围）：
1) ISS-SHARED-001 建立登录与权限模块公共测试基座（P0，shared）
   - 标签：shared,e2e,fixture,page-object,traceability
   - 依赖：无
   - 路径：tests/fixtures/auth-session.fixture.ts, tests/pages/sign-in.page.ts, tests/pages/navigation.page.ts, tests/constants/test-users.ts

2) ISS-FE-001 落地登录成功/失败自动化（LGN-001/002）（P0）
   - 标签：frontend,e2e,auth,LGN-001,LGN-002
   - 依赖：ISS-SHARED-001
   - 路径：tests/auth/login-basic.spec.ts, tests/pages/sign-in.page.ts, tests/fixtures/auth-session.fixture.ts

3) ISS-FE-002 落地未登录访问拦截自动化（LGN-003）（P0）
   - 标签：frontend,e2e,guard,LGN-003
   - 依赖：ISS-SHARED-001
   - 路径：tests/auth/access-guard.spec.ts, tests/pages/navigation.page.ts

4) ISS-FE-003 落地角色菜单隔离自动化（LGN-004）（P0）
   - 标签：frontend,e2e,rbac,LGN-004
   - 依赖：ISS-SHARED-001
   - 路径：tests/permissions/rbac-menu.spec.ts, tests/pages/navigation.page.ts

5) ISS-FE-004 落地停用用户不可登录自动化（USR-004）（P0）
   - 标签：frontend,e2e,user-status,USR-004
   - 依赖：ISS-SHARED-001, ISS-BE-001
   - 路径：tests/admin/user-status-login.spec.ts, tests/auth/login-basic.spec.ts

6) ISS-FE-005 落地会话失效后重新鉴权自动化（LGN-005）（P1）
   - 标签：frontend,e2e,session,LGN-005
   - 依赖：ISS-SHARED-001, ISS-BE-002, ISS-FE-002
   - 路径：tests/auth/access-guard.spec.ts, tests/fixtures/auth-session.fixture.ts

7) ISS-FE-006 落地角色变更后权限生效自动化（USR-005）（P1）
   - 标签：frontend,e2e,rbac,USR-005
   - 依赖：ISS-SHARED-001, ISS-BE-001, ISS-FE-003
   - 路径：tests/permissions/rbac-menu.spec.ts, tests/admin/user-status-login.spec.ts

8) ISS-SHARED-002 接入运行编排与失败产物追溯闭环（P0，shared）
   - 标签：shared,playwright,orchestration,artifacts
   - 依赖：ISS-FE-001, ISS-FE-002, ISS-FE-003, ISS-FE-004
   - 路径：playwright.config.ts, artifacts/, tests/auth/*.spec.ts, tests/permissions/*.spec.ts, tests/admin/*.spec.ts

输出要求：
- 生成可执行前端任务文档，每个 Issue 一份。
- 文档结构必须包含：任务标题、关联 Issue、任务目标、实现步骤、涉及文件路径、输入/输出说明、依赖项、测试策略、完成标志、风险提示。
- 文件命名：task_<序号>_frontend_<slug>.md
- 输出目录：docs/task/
- 任务内容需与设计稿范围和映射表一致，并明确 P0/P1 节奏。