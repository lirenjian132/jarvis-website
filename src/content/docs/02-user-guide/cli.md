---
title: CLI 命令行
description: jvs / jca / jsec 三件套详解
---

## 三件套

| 命令 | 用途 |
|------|------|
| `jvs` | 通用 Agent —— 默认入口，适合大多数任务 |
| `jca` | 代码 Agent —— 专注代码相关任务（编辑、审查、重构） |
| `jsec` | 安全分析 —— 专用入口，集成了常见安全扫描工具 |

## 通用选项

```bash
jvs --help          # 查看所有可用参数
jvs --model gpt-4   # 指定模型
jvs --verbose       # 显示详细日志
```

## 常用场景

### 进入交互模式

```bash
jvs
```

### 单次执行

```bash
jvs "解释一下 src/main.py"
```

### 处理特定文件

```bash
jca --file src/api.py "给这个文件加 docstring"
```

### 安全扫描

```bash
jsec --target ./src
```

## 配置位置

CLI 配置默认读取：
- `~/.jarvis/config.toml`（全局）
- `./.jarvis/config.toml`（项目级，优先级更高）
