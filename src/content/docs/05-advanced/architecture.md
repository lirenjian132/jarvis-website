---
title: 系统架构
description: Jarvis 分层架构与核心模块详解：Access / Agent / Core / Foundation 四层设计
---

## 整体分层

```
┌─────────────────────────────────────────┐
│  Access Layer                           │
│  CLI  │  Web Gateway  │  VSCode  │  SDK │
├─────────────────────────────────────────┤
│  Agent Layer                            │
│  Agent  │  CodeAgent  │  SecAgent       │
├─────────────────────────────────────────┤
│  Core Layer                             │
│  Context Mgmt  │  Tool Dispatch         │
│  Memory        │  Methodology           │
├─────────────────────────────────────────┤
│  Foundation Layer                       │
│  LLM Abstraction  │  Git  │  Shell      │
└─────────────────────────────────────────┘
```

## 关键模块

### Context Management

- 任务列表：支线流程与主流程分离，不污染主 Agent 上下文
- 上下文压缩：Git 上下文、任务列表、近期记忆、关键信息、意图识别
- 会话管理：自动保存、手动恢复、退出可继续

### Tool Dispatch

- 任务智能筛选工具
- 工具组切换
- 多工具并行调用（无依赖时）

### Memory System

三层结构：
- **短期**：当前会话内的临时信息
- **项目**：与项目绑定的知识（`./.jarvis/memory/`）
- **全局**：跨项目复用的经验（`~/.jarvis/memory/`）

### Methodology

成功的工作流自动沉淀为可复用方法论，支持中心库 Git 共享。

## 进阶特性

### Worktree 并行开发

自动 git worktree 隔离，独立 Agent 验证后合并。

### 波及分析

修改前自动分析影响范围，提示风险。

### 上下文推荐

基于当前任务自动推荐相关上下文。
