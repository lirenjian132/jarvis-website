---
title: Python SDK API
description: 在自己的 Python 代码中调用 Jarvis
---

## 安装

```bash
pip install jarvis-ai
```

或作为本地依赖：

```bash
uv tool install -e /path/to/Jarvis
```

## 基础用法

```python
from jarvis import Agent

agent = Agent(model="gpt-4")
response = agent.run("解释这段代码", context={"file": "main.py"})
print(response)
```

## 自定义工具

```python
from jarvis import tool

@tool
def get_weather(city: str) -> str:
    """获取指定城市的天气。"""
    import urllib.request
    data = urllib.request.urlopen(f"https://wttr.in/{city}?format=3").read()
    return data.decode()
```

## 多 Agent 协作

```python
from jarvis import Agent, Team

reviewer = Agent(role="code-reviewer")
writer = Agent(role="doc-writer")

team = Team([reviewer, writer])
result = team.collaborate("review and document this PR")
```

## 异步 API

```python
import asyncio
from jarvis import AsyncAgent

async def main():
    agent = AsyncAgent(model="gpt-4")
    result = await agent.arun("...")
    print(result)

asyncio.run(main())
```

## 完整 API 索引

详见 [API 参考](https://github.com/skyfireitdiy/Jarvis/blob/main/src/jarvis/)（源代码）。
