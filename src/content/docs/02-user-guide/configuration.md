---
title: 配置文件
description: Jarvis 配置目录结构、config.toml 详解、Agent 定义与环境变量优先级
---

## 配置目录结构

```
.jarvis/
├── config.toml          # 主配置
├── agents/              # Agent 定义
│   └── default.json
├── memory/              # 记忆数据
│   ├── short-term/
│   ├── project/
│   └── global/
└── methodology/         # 方法论沉淀
    └── *.md
```

## 主配置 `config.toml`

```toml
[general]
language = "zh-CN"
theme = "dark"

[llm]
provider = "openai"
model = "gpt-4"
api_key = "${OPENAI_API_KEY}"  # 支持环境变量

[tools]
auto_load = true
max_parallel = 4

[memory]
short_term_size = 100
project_retention_days = 30
```

## Agent 定义 `.jarvis_agents.json`

```json
{
  "agents": {
    "code-reviewer": {
      "role": "code-reviewer",
      "system_prompt": "你是严格的代码审查员...",
      "tools": ["git", "shell", "static-analysis"]
    }
  }
}
```

## 环境变量

优先级：**环境变量 > 配置文件 > 默认值**。

常用环境变量：

- `OPENAI_API_KEY`
- `ANTHROPIC_API_KEY`
- `JARVIS_LOG_LEVEL`（debug / info / warn / error）
