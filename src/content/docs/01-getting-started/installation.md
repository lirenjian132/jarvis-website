---
title: 安装详解
description: 全平台安装指南（Linux / macOS / Windows / Docker）
---

详细的安装说明请参考 [官网安装页面](/Jarvis/install/)。下面是简要摘要。

## 系统要求

- **操作系统**：Linux（主要）、Windows 10/11（WSL 或原生）、macOS
- **Python**：3.12
- **Docker**（可选）

## 一键安装（推荐）

### Linux / macOS

```bash
bash -c "$(curl -fsSL https://raw.githubusercontent.com/skyfireitdiy/Jarvis/main/scripts/install.sh)"
```

### Windows PowerShell

```powershell
iex ((New-Object System.Net.WebClient).DownloadString('https://raw.githubusercontent.com/skyfireitdiy/Jarvis/main/scripts/install.ps1'))
```

## 手动安装

```bash
git clone https://github.com/skyfireitdiy/Jarvis.git
cd Jarvis
uv tool install -e . --python 3.12
```

## Docker

```bash
docker pull skyfireitdiy/jarvis:latest
docker run -it skyfireitdiy/jarvis:latest jvs
```

## 安装后验证

```bash
jvs --version
```

看到版本号说明安装成功。
