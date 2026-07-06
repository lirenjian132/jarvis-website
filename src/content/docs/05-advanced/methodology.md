---
title: 方法论沉淀
description: Jarvis 方法论沉淀系统：把成功经验自动沉淀为可复用资产，支持团队共享
---

## 什么是方法论

当 Jarvis 成功完成一个复杂任务时，它会自动（或经你确认）把整个工作流沉淀为"方法论"，下次遇到类似任务可以直接调用。

## 方法论的结构

```yaml
# .jarvis/methodology/code-review-standard.yaml
name: 标准代码审查
trigger:
  - "审查代码"
  - "review"
steps:
  - name: 读取 diff
    tool: git.diff
  - name: 启动审查 Agent
    agent: code-reviewer
  - name: 静态检查
    tool: static_analysis.run
  - name: 生成报告
    tool: report.generate
```

## 自动 vs 手动沉淀

```toml
[methodology]
auto_save = "on-success"  # on-success / manual / always
require_confirmation = true
```

## 中心库共享

把团队公认的好方法论推到 Git 仓库：

```bash
jarvis methodology push code-review-standard
```

拉取团队方法论：

```bash
jarvis methodology pull
```

## 案例

团队维护的"上线检查清单"方法论：
- 每次部署前自动执行
- 检查项：迁移文件、依赖更新、配置变更、监控配置
- 输出结构化报告
