# {模块名称 / 功能名称} Issue 清单

## 0. 文档元信息

- Issue 清单文件：`doc/issue/ISSUES_{slug}.md`
- 来源设计稿：
  - 主设计稿：`doc/design/{design_file}.md`
  - 补充设计稿：`doc/design/{optional_design_file}.md`
  - 背景设计稿：`doc/design/{optional_background_file}.md`
  - 参考设计稿：`doc/design/{optional_reference_file}.md`
- 生成 Agent：`IssueDispatcher`
- 所属流水线阶段：`issue`
- 上游阶段：`design`
- 下游阶段：`task`
- 下游 Agent：
  - `TaskDesignAgent`
- 共享设计稿来源：`doc/design/`
- 是否作为当前实现合同：`是 / 否`
- 备注：
  - 本文档由设计稿拆解生成，作为 task 阶段任务规划输入。
  - 若与设计稿冲突，以 `doc/design/` 中稳定设计稿为准。
  - 若与当前 API / 代码实现冲突，必须记录为阻塞或澄清项，不得静默覆盖。

---

## 1. 关联设计稿信息

- 主设计稿：`doc/design/{main_design_doc}.md`
- 重点补充设计稿：`doc/design/{supplement_design_doc}.md`
- 关联设计稿：`doc/design/{related_design_doc_1}.md`
- 关联设计稿：`doc/design/{related_design_doc_2}.md`
- 背景设计稿：`doc/design/{background_design_doc}.md`
- 参考设计稿：`doc/design/{reference_design_doc}.md`

- 本清单覆盖范围：
  - {覆盖范围 1}
  - {覆盖范围 2}
  - {覆盖范围 3}

- 明确排除范围：
  - {排除范围 1}
  - {排除范围 2}
  - {排除范围 3}

- 关键约束：
  - {关键约束 1}
  - {关键约束 2}
  - {关键约束 3}

- 补充说明：
  - {对本批 Issue 拆解边界的说明}
  - {哪些内容只作为背景，不拆入本批 Issue}
  - {哪些设计稿章节是本次拆解的准绳}

---

## 2. Issue 总览表

| Issue ID | 标题 | 类型 | 优先级 | 标签 | 前置依赖 | 分发去向 |
|---|---|---|---|---|---|---|
| `{ISSUE-ID-001}` | {Issue 标题} | backend / frontend / full-stack / shared / docs / tooling | P0 / P1 / P2 | `{tag1},{tag2},{tag3}` | 无 | `@TaskDesignAgent` |
| `{ISSUE-ID-002}` | {Issue 标题} | backend / frontend / full-stack / shared / docs / tooling | P0 / P1 / P2 | `{tag1},{tag2},{tag3}` | `{ISSUE-ID-001}` | `@TaskDesignAgent` |
| `{ISSUE-ID-003}` | {Issue 标题} | shared | P0 / P1 / P2 | `{tag1},{tag2},{tag3}` | `{ISSUE-ID-001}`, `{ISSUE-ID-002}` | `@TaskDesignAgent` |

---

## 3. Issue 明细

### {ISSUE-ID-001}

- 标题：{Issue 标题}
- 类型：backend / frontend / shared / docs / tooling
- 优先级：P0 / P1 / P2
- 标签：`{tag1},{tag2},{tag3}`
- 描述：
  {说明这个 Issue 要做什么、为什么要做、与设计稿哪部分相关。}

- 验收条件：
  - {可量化验收条件 1}
  - {可量化验收条件 2}
  - {可量化验收条件 3}

- 前置依赖：无 / `{ISSUE-ID-xxx}`

- 关联路径：
  - `{path/to/file_or_directory}`
  - `{path/to/another_file_or_directory}`

- 分发去向：`@TaskDesignAgent`

- 主责 Agent：
  - `TaskDesignAgent`

- 协作 Agent：
  - 无 / `{其他协作 Agent}`

- 设计决策引用：
  - `{DEC-001}`
  - `{DEC-002}`

- 备注：
  - {可选补充说明}
  - {如有歧义，标记 `[CLARIFICATION_NEEDED]`}

---

### {ISSUE-ID-002}

- 标题：{Issue 标题}
- 类型：backend / frontend / shared / docs / tooling
- 优先级：P0 / P1 / P2
- 标签：`{tag1},{tag2},{tag3}`
- 描述：
  {说明这个 Issue 要做什么、为什么要做、与设计稿哪部分相关。}

- 验收条件：
  - {可量化验收条件 1}
  - {可量化验收条件 2}
  - {可量化验收条件 3}

- 前置依赖：`{ISSUE-ID-001}`

- 关联路径：
  - `{path/to/file_or_directory}`
  - `{path/to/another_file_or_directory}`

- 分发去向：`@TaskDesignAgent`

- 主责 Agent：
  - `TaskDesignAgent`

- 协作 Agent：
  - 无 / `{其他协作 Agent}`

- 设计决策引用：
  - `{DEC-xxx}`

- 备注：
  - {可选补充说明}

---

## 4. 共享任务与依赖说明

- `{ISSUE-ID-001}` 是后续工作的前置基础；在该 Issue 未完成前，不应推进依赖它的后续 Issue。
- `{ISSUE-ID-002}` 依赖 `{ISSUE-ID-001}` 的合同 / 数据 / 接口 / 基础能力。
- `{ISSUE-ID-003}` 是 shared 类型 Issue，由 `TaskDesignAgent` 统一规划，并在 task 文档中显式拆分各 domain 的执行边界。
- 若后续发现某个 Issue 的实现范围超出当前设计稿，必须回到 Issue 评论区记录澄清，不得直接下沉到 task 阶段。
- 若某个 Issue 需要新增设计决策，必须标记 `[CLARIFICATION_NEEDED]`，由 `CEOOrchestrator` 判断是否回退到 `DesignArchitect`。

---

## 5. 分发去向说明

- `TaskDesignAgent`：
  - 统一领取 frontend / backend / full-stack / shared 类型 Issue。
  - 根据 `type`、标签、关联路径与验收条件分别规划 UI、交互、状态、接口、数据、Schema、脚本、服务端逻辑和跨端联调。
  - domain 必须写入 Issue/task 字段；不得再通过拆分 Agent 身份表达前后端边界。

- `Shared Issue` 处理规则：
  - shared 类型 Issue 必须明确主责 Agent。
  - 另一个 Agent 作为协作方。
  - 不允许 shared Issue 无主责。
  - 若主责不清，必须标记 `[CLARIFICATION_NEEDED]`。

---

## 6. 推荐推进顺序

1. 先完成所有无前置依赖的 P0 Issue。
2. 再推进依赖 P0 基础能力的 frontend / backend Issue。
3. shared Issue 必须在双方依赖项稳定后推进。
4. P1 / P2 Issue 不得阻塞 P0 主链路。
5. 若发现合同字段、路径、设计范围不一致，优先暂停并记录 Issue 评论。

推荐顺序：

```text
{ISSUE-ID-001}
  ↓
{ISSUE-ID-002} / {ISSUE-ID-003}
  ↓
{ISSUE-ID-004}
  ↓
{ISSUE-ID-SHARED-FINAL}
```

---

## 7. 阻塞与澄清记录

如存在阻塞，按以下格式记录：

```markdown
### [BLOCKED] {ISSUE-ID}

- 阻塞原因：
- 影响范围：
- 当前责任 Agent：
- 需要唤醒的 Agent：
- 建议处理方式：
- 是否需要回退到 design：
```

如存在需求歧义，按以下格式记录：

```markdown
### [CLARIFICATION_NEEDED] {ISSUE-ID}

- 歧义点：
- 可能解释 A：
- 可能解释 B：
- 默认采用解释：
- 需要确认方：
- 是否阻塞 task 阶段：
```

---

## 8. Issue-First 协作说明

* Issue 是最小调度单元。
* 同一 Issue 任一时刻只允许一个主责 Agent。
* shared Issue 必须有主责 Agent 与协作 Agent。
* 必须通过 Issue 评论区补充上下文、阻塞、回退和评审意见。
* 必须通过 `@mention` 唤醒目标 Agent。
* 不假设 Agent 之间存在隐式共享内存。
* 不允许绕过 Issue 直接下发 task。

```
