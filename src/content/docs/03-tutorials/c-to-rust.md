---
title: C → Rust 迁移
description: 用 Jarvis 做大规模 C→Rust 迁移：分阶段执行、断点续跑、迁移报告自动生成
---

## 为什么需要流水线

C→Rust 迁移是长任务：可能涉及上千个文件、多次编译、反复调优。Jarvis 把这个过程拆成可中断、可恢复的阶段。

## 启动迁移

```bash
jvs "把 src/legacy/ 下的 C 代码迁移到 Rust，输出到 src/rust_port/"
```

## 阶段划分

1. **分析阶段**：识别所有 C 源文件、依赖关系、对外接口
2. **计划阶段**：生成迁移顺序、风险评估
3. **执行阶段**：逐文件转换 + 编译验证
4. **收尾阶段**：删除原文件、更新构建脚本

## 断点续跑

任意阶段可以 `Ctrl+C` 退出。下次启动时：

```bash
jvs "继续上次迁移"
```

进度自动从 `.jarvis/checkpoints/` 恢复。

## 配置并发度

```toml
[migration]
parallel_compiles = 4
test_after_each_file = true
keep_originals_until_done = true
```

## 迁移报告

完成后自动生成：

```markdown
# C→Rust 迁移报告

- 共迁移 47 个文件（12345 行 C 代码 → 15678 行 Rust）
- 编译：✅ 通过
- 测试：✅ 234 / 234 通过
- 性能对比：[详细数据]
- 已知差异：[列出语义不等价处]
```
