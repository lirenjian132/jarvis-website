---
title: 常见问题
description: Jarvis 使用过程中的常见疑问：安装、使用、性能、贡献相关 FAQ
---

## 安装相关

**Q：安装脚本失败怎么办？**
A：检查网络是否能访问 raw.githubusercontent.com。如果当前平台没有内置依赖（目前预置 x86_64_linux），脚本会提示手动安装 uv 或改用受支持版本。

**Q：需要 Python 3.12 吗？**
A：是的，3.11 及以下不支持。可以和系统 Python 共存，用 uv 管理。

**Q：需要 sudo 权限吗？**
A：普通用户权限足够，除非你的 shell 配置文件需要写入权限。

## 使用相关

**Q：需要 API Key 吗？**
A：需要。首次启动会引导你配置（OpenAI / Anthropic / 其他兼容 provider）。

**Q：可以离线用吗？**
A：可以配置本地模型（Ollama / vLLM）。把 `[llm].provider` 改成对应的本地服务。

**Q：会话能保存吗？**
A：自动保存。退出后 `jvs` 会从上次中断处继续。

## 性能相关

**Q：为什么响应慢？**
A：主要是 LLM API 延迟。本地模型会快很多，但质量取决于模型大小。

**Q：token 消耗太大？**
A：开启 `[memory].short_term_size` 调小、关闭自动 verbose 日志、用更便宜的模型做子任务。

## 贡献相关

**Q：怎么提 Issue？**
A：[GitHub Issues](https://github.com/skyfireitdiy/Jarvis/issues) 提供 bug 报告模板和功能请求模板。

**Q：怎么提 PR？**
A：fork → 创建 feature 分支 → 提交 → 提 PR。CI 会跑测试与 lint。
