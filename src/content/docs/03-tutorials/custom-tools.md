---
title: 自定义工具
description: 扩展 Jarvis 工具集：手写工具、meta_agent 自举工具、MCP 协议集成
---

## 工具的本质

Jarvis 中的"工具"是一个 Python 函数，带 `@tool` 装饰器：

```python
from jarvis import tool

@tool(
    name="search_docs",
    description="在本地文档中搜索关键词",
)
def search_docs(query: str, limit: int = 10) -> list[str]:
    """执行搜索并返回匹配片段。"""
    # ... 实现 ...
    return results
```

## 注册工具

```python
# .jarvis/tools/my_tools.py
from jarvis import registry
from .my_search import search_docs

registry.register(search_docs)
```

## meta_agent 自举

不需要手写工具 —— 用自然语言告诉 Jarvis 你需要什么：

```text
❯ 我需要一个能查天气的小工具，调用 wttr.in
```

Jarvis 的 meta_agent 会：
1. 生成工具代码
2. 测试
3. 注册到工具库

## MCP 集成

支持 [Model Context Protocol](https://modelcontextprotocol.io/)：

```toml
# .jarvis/mcp.toml
[mcp.servers.github]
command = "npx"
args = ["-y", "@modelcontextprotocol/server-github"]
env = { GITHUB_TOKEN = "${GITHUB_TOKEN}" }
```
