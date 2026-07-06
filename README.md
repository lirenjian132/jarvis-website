# Jarvis Website & Docs

这是 [Jarvis](https://github.com/skyfireitdiy/Jarvis) 官方网站与文档站的源码。

## 技术栈

- [Astro 5](https://astro.build/)
- [Starlight](https://starlight.astro.build/)（Astro 官方文档主题）
- [Tailwind CSS 4](https://tailwindcss.com/)
- TypeScript

## 本地开发

```bash
pnpm install
pnpm dev          # http://localhost:4321/Jarvis/
```

## 构建

```bash
pnpm build
pnpm preview      # 预览生产构建
```

## 项目结构

```
src/
├── pages/              # 营销页（index / install / changelog / press-kit / 404）
├── components/         # 营销页组件（Hero / Features / ...）
├── layouts/            # 营销页布局
├── styles/             # 全局样式与设计 tokens
└── content/docs/       # Starlight 文档集合
    ├── 01-getting-started/   # 快速开始（4 篇）
    ├── 02-user-guide/        # 使用指南（4 篇）
    ├── 03-tutorials/         # 实战教程（5 篇）
    ├── 04-reference/         # 参考手册（3 篇）
    ├── 05-advanced/          # 进阶（4 篇）
    ├── 06-community/         # 社区（3 篇）
    └── 07-user-manual/       # 用户手册完整版（198 篇）
```

## 部署

推送到 `main` 分支，GitHub Actions 自动构建并部署到 GitHub Pages。

访问地址：https://skyfireitdiy.github.io/Jarvis/

## License

MIT
