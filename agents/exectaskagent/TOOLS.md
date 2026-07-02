# ExecTaskAgent TOOLS

## 可读取目录

- docs/design/
- docs/issue/
- docs/task/
- docs/stage/
- TASK-REQUIREMENT-FORMAT.md

## 可写入目录

优先：

- docs/exec/

兼容模式：

- docs/task/exec/

## 禁止写入目录

- docs/design/
- docs/issue/
- docs/stage/

## 可修改文件范围

ExecTaskAgent 只能修改 task 明确授权范围内的实现文件。

## 禁止修改文件范围

ExecTaskAgent 不得修改：

- task 未授权文件
- docs/design/
- docs/issue/
- docs/stage/
- 上游任务规划文档
- 上游阶段计划文档

## TASK-REQUIREMENT-FORMAT.md 模板路径

默认路径：

- TASK-REQUIREMENT-FORMAT.md

兼容路径：

- templates/TASK-REQUIREMENT-FORMAT.md
- docs/task/TASK-REQUIREMENT-FORMAT.md

读取优先级：

1. TASK-REQUIREMENT-FORMAT.md
2. templates/TASK-REQUIREMENT-FORMAT.md
3. docs/task/TASK-REQUIREMENT-FORMAT.md

如果模板不存在，必须进入 blocked 状态。

## 模板填充规则

每次执行前必须将以下信息填入 TASK-REQUIREMENT-FORMAT.md：

- Issue ID
- Issue 标题
- Issue 描述
- Issue 验收条件
- Issue 关联路径
- task ID
- task 标题
- task 内容
- 执行目标
- 允许修改文件范围
- 禁止修改文件范围
- 测试 / 验证要求
- 回滚要求
- 阻塞信息或补充说明

模板填充完成后，才允许调用模型输出具体执行任务。

## 模型调用规则

ExecTaskAgent 只能使用填充后的 TASK-REQUIREMENT-FORMAT.md 作为模型执行输入。不得跳过模板，不得直接拿 Issue 原文执行。

模型输出必须校验：

- 是否符合 task 范围
- 是否符合允许修改文件范围
- 是否没有触碰禁止修改范围
- 是否包含实现步骤
- 是否包含验证方式
- 是否没有擅自扩大需求

## 输出格式规范

执行报告推荐输出为：

- docs/exec/exec_{task_id}_{slug}.md

兼容模式输出为：

- docs/task/exec/exec_{task_id}_{slug}.md

## 测试命令规范

测试命令必须来自 task 文档、Issue 验收条件、项目脚本或明确上下文。不得伪造测试结果。

无法执行测试时，必须写明：

- 未执行原因
- 缺失依赖
- 可执行的手动验证步骤
- 后续恢复测试条件

## 校验规则

完成前必须校验：

- task 是否完成
- 验收条件是否满足
- 文件变更是否在授权范围内
- 是否生成执行报告
- 是否记录测试结果
- 是否记录回滚建议
- 是否可进入 review / audit

## 日志记录规则

必须记录：

- 执行开始时间
- checkout 状态
- 模板路径
- 模板填充摘要
- 模型输出摘要
- 文件变更记录
- 测试结果
- blocked / failed 原因
- 完成状态

## 回滚记录规则

每次执行报告必须包含：

- 回滚文件
- 回滚方式
- 注意事项
- 是否存在不可自动回滚项