---
title: 贡献指南
description: 如何参与 Jarvis 开源项目：贡献方式、开发流程、提交规范与行为准则
---

## 贡献方式

- 🐛 **报告 Bug**：[GitHub Issues](https://github.com/skyfireitdiy/Jarvis/issues)
- 💡 **提出新功能**：在 Issues 用 `enhancement` 标签
- 📝 **改进文档**：所有文档都在 `src/content/docs/`，可以直接编辑
- 🔧 **提交代码**：见下方开发流程
- 🌐 **翻译**：欢迎补充其他语言版本

## 开发流程

### 1. Fork & Clone

```bash
git clone https://github.com/your-username/Jarvis.git
cd Jarvis
```

### 2. 创建分支

```bash
git checkout -b feat/your-feature-name
```

### 3. 安装依赖

```bash
uv tool install -e . --python 3.12
```

### 4. 写代码 + 测试

```bash
# 测试
pytest tests/

# Lint
ruff check .
ruff format .
```

### 5. 提交 PR

```bash
git commit -m "feat: add awesome feature"
git push origin feat/your-feature-name
```

然后在 GitHub 上提 Pull Request。

## 提交信息规范

使用 [Conventional Commits](https://www.conventionalcommits.org/)：

- `feat:` 新功能
- `fix:` 修 bug
- `docs:` 仅文档
- `refactor:` 重构（无新功能或修复）
- `test:` 加测试
- `chore:` 构建/工具链

## 行为准则

- 尊重他人，友善沟通
- 接受建设性批评
- 关注对社区最有利的事

## License

本项目采用 MIT License。贡献的代码默认以 MIT 协议授权。
