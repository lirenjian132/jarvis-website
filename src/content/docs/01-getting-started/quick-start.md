---
title: 5 分钟快速开始
description: 跑通你的第一个 Jarvis Agent
---

## 第 1 步：启动

```bash
jvs
```

首次启动会引导你配置 API Key（OpenAI / Anthropic / 其他兼容 provider）。

## 第 2 步：给个任务

启动后输入：

```text
❯ 你好，帮我看看当前目录有什么
```

Jarvis 会扫描当前目录、识别项目结构、给出总结。

## 第 3 步：真正干活

```text
❯ 帮我给 src/main.py 加上 type hints
```

观察 Jarvis 的行为：
- 读取文件
- 分析代码
- 给出修改方案（执行前会要求确认）
- 修改后自动跑构建/检查（如有配置）

## 三件套速记

| 命令 | 用途 |
|------|------|
| `jvs` | 通用 Agent（默认入口） |
| `jca` | 代码 Agent（专注代码任务） |
| `jsec` | 安全分析（专用入口） |
