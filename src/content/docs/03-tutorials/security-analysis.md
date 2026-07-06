---
title: 安全分析实战
description: 用 jsec 做安全扫描：集成 semgrep / bandit / gitleaks / pip-audit，自动聚合报告
---

## 启动

```bash
jsec --target ./src
```

## 集成能力

- **依赖漏洞扫描**：基于 pip-audit 的 Python 依赖检查
- **静态分析**：基于 semgrep / bandit 的代码扫描
- **密钥检测**：基于 trufflehog / gitleaks 的敏感信息扫描
- **配置审计**：检查常见的安全配置错误

## 输出报告

Jarvis 会自动：
1. 运行所有启用的扫描器
2. 聚合去重
3. 按 CVSS 评分排序
4. 生成可读的修复建议

## 自定义规则

```toml
# .jarvis/security.toml
[scanners.semgrep]
rules_dir = "./security-rules"
severity_threshold = "medium"

[scanners.gitleaks]
allow_patterns = ["test_*.py"]
```

## 报告导出

```bash
jsec --target ./src --format html --output security-report.html
```

支持格式：`text` / `json` / `html` / `markdown`。
