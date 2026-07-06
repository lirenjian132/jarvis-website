---
title: 配置项参考
description: Jarvis 所有可配置项的完整参考：general / llm / tools / memory / git 等分组
---

## `[general]`

| 键 | 类型 | 默认值 | 说明 |
|----|------|--------|------|
| `language` | string | `zh-CN` | 界面语言 |
| `theme` | string | `dark` | 主题：`dark` / `light` |

## `[llm]`

| 键 | 类型 | 默认值 | 说明 |
|----|------|--------|------|
| `provider` | string | `openai` | LLM 提供方 |
| `model` | string | `gpt-4` | 模型名 |
| `api_key` | string | - | API Key（支持 `${ENV}`） |
| `base_url` | string | - | 自定义 API 端点 |
| `max_tokens` | int | `4096` | 单次最大 token |
| `temperature` | float | `0.7` | 温度参数 |

## `[tools]`

| 键 | 类型 | 默认值 | 说明 |
|----|------|--------|------|
| `auto_load` | bool | `true` | 自动发现工具 |
| `max_parallel` | int | `4` | 最大并行工具数 |
| `timeout_seconds` | int | `60` | 工具超时 |

## `[memory]`

| 键 | 类型 | 默认值 | 说明 |
|----|------|--------|------|
| `short_term_size` | int | `100` | 短期记忆条数 |
| `project_retention_days` | int | `30` | 项目记忆保留天数 |
| `global_retention_days` | int | `365` | 全局记忆保留天数 |

## `[git]`

| 键 | 类型 | 默认值 | 说明 |
|----|------|--------|------|
| `auto_commit` | bool | `false` | 自动提交 |
| `commit_format` | string | `conventional` | 提交信息格式 |
| `worktree_parallel` | int | `2` | Worktree 并行数 |
