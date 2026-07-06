---
title: 代码审查实战
description: 用 jca Agent 做严格代码审查：自动化 diff 审查、报告生成、多 Agent 交叉验证
---

## 场景

PR 提交后想让 AI 做一轮严格审查，发现潜在 bug 和代码异味。

## 操作

```bash
cd your-project
jca "对当前分支与 main 的差异做严格代码审查"
```

## Jarvis 会做什么

1. 读取 `git diff main..HEAD`
2. 启动独立的 code-reviewer Agent
3. 检查：
   - 潜在的边界条件 bug
   - 资源泄漏（文件句柄、连接）
   - 错误处理遗漏
   - 命名与可读性
   - 测试覆盖度
4. 输出结构化报告

## 报告示例

```markdown
## 发现的问题（按严重程度排序）

### 🔴 Critical
- src/api/users.py:42 —— 缺少事务回滚

### 🟡 Warning
- src/utils/parser.py:18 —— 未处理 None 输入

### 🟢 Suggestion
- 建议把 helper 函数提取到独立模块
```

## 高级用法

### 强制覆盖特定检查

```bash
jca "审查时重点检查并发安全和 SQL 注入"
```

### 结合 CI

在 CI 中：

```yaml
- name: AI Code Review
  run: jca --non-interactive "review diff" > review.md
```

### 多 Agent 交叉验证

```bash
jca --reviewers 3 "审查当前 PR"
```

启动 3 个独立的审查 Agent，交叉对比结果。
