---
title: 命令清单
description: Jarvis 所有 CLI 命令的完整参考：通用 / 代码 Agent / 安全分析 / Web 网关
---

## 通用命令

| 命令 | 说明 |
|------|------|
| `jvs [prompt]` | 启动通用 Agent 或执行单次任务 |
| `jvs --help` | 查看帮助 |
| `jvs --version` | 查看版本 |
| `jvs --model <name>` | 指定模型 |
| `jvs --verbose` | 详细日志 |
| `jvs --non-interactive` | 非交互模式（脚本友好） |

## 代码 Agent

| 命令 | 说明 |
|------|------|
| `jca [prompt]` | 启动代码 Agent |
| `jca --file <path>` | 指定目标文件 |
| `jca --reviewers <n>` | 启动 N 个独立审查 Agent |

## 安全分析

| 命令 | 说明 |
|------|------|
| `jsec --target <path>` | 扫描目标路径 |
| `jsec --format <fmt>` | 输出格式：`text` / `json` / `html` |
| `jsec --output <file>` | 导出报告 |

## Web 网关

| 命令 | 说明 |
|------|------|
| `jarvis-service` | 启动 Web 服务 |
| `jarvis-service --host <ip>` | 监听地址 |
| `jarvis-service --port <n>` | 监听端口 |
| `jarvis-service --gateway-password <pwd>` | 设置密码 |
| `jarvis-service --node-mode <master\|child>` | 分布式模式 |
