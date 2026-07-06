---
title: 记忆分层
description: Jarvis 三层记忆系统详解：短期 / 项目 / 全局记忆，标签化检索与隐私保护
---

## 为什么分层

不同范围的知识有不同的生命周期：

- **短期记忆**：当前会话用，会话结束可以丢
- **项目记忆**：项目相关的偏好、约定，跟项目走
- **全局记忆**：跨项目的个人偏好、经验教训，跟用户走

## 存储位置

```
~/.jarvis/memory/         # 全局记忆
./.jarvis/memory/         # 项目记忆（优先）
```

## 标签化

每条记忆带一组标签，便于检索：

```json
{
  "content": "用户偏好：Rust 项目用 cargo nextest 跑测试",
  "tags": ["preference", "rust", "testing"],
  "scope": "global",
  "created_at": "2026-07-01T10:00:00Z"
}
```

## 检索

不需要向量数据库。Jarvis 用标签匹配 + 时间衰减 + 关键词回退：

```python
agent.run("上次那个 Rust 测试的命令是什么？")
# 自动检索：tags=["rust", "testing"] + 时间最近
```

## 管理

```bash
# 查看记忆
jarvis memory list --scope project

# 删除某条
jarvis memory forget <id>

# 导出备份
jarvis memory export > memory-backup.json

# 恢复
jarvis memory import memory-backup.json
```

## 隐私

所有记忆**完全本地存储**，不会上传任何云端。
