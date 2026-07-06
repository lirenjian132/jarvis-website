# Jarvis 官网 + 文档站重做设计

> 日期：2026-07-07
> 状态：已确认，待实施
> 作者：Claude（与用户协作）

## 1. 背景与目标

### 1.1 现状
- Jarvis 是面向开发者的本地 AI 助手平台（CLI / Web / VSCode 三端），Python 3.12，MIT 协议，GitHub 129 stars。
- 现有的 `docs/landing/index.html` 是一个单文件静态落地页，深色科技风，设计不差但维护性差、SEO 不友好、不可扩展。
- 现有的 `docs/` 通过 mkdocs + Material 主题部署到 GitHub Pages，结构完整（用户手册、best_practices、technical、jarvis_book、compare）但视觉与营销页割裂。

### 1.2 目标
- 一个仓库、一份构建、一个部署，同时承载**营销官网**与**完整文档站**。
- 部署到 GitHub Pages，与现有流程一致，零成本。
- 视觉延续深色科技风与紫色主调（#6366f1）。
- 仅中文界面（架构预留 i18n 接口）。
- 现有所有文档内容（不丢失任何一篇）迁移到新结构。

### 1.3 范围之外（Out of Scope）
- 后端服务（站点纯静态）。
- 用户账号、评论系统、订阅功能。
- 多语言切换（架构预留，但本阶段不实现英文内容）。
- 浅色主题（默认仅深色）。

## 2. 技术栈

| 层级 | 选型 | 理由 |
|------|------|------|
| 框架 | Astro 5 | 静态优先、零 JS 默认、性能满分 |
| 文档主题 | Starlight（Astro 官方） | 自带搜索/目录/i18n/TOC/深色模式 |
| 样式 | Tailwind CSS 4 + CSS 变量 | 与 Starlight 默认主题对接最干净 |
| 内容 | MDX（Starlight 内置） | 文档支持嵌入组件 |
| 搜索 | Pagefind（Starlight 默认） | 零配置、中文友好 |
| 图标 | Astro Icon + Iconify（Lucide 集合） | 主流开源项目的标配 |
| 字体 | 系统字体栈 + 可选 Inter / JetBrains Mono | 性能优先 |
| 部署 | GitHub Actions → GitHub Pages | 与现有流程一致，零成本 |

## 3. 项目目录结构

```
jarvisxiangmu/
├── public/
│   ├── favicon.svg
│   ├── og-image.png
│   ├── jarvis-logo.svg
│   └── screenshots/             # 复用现有 screenshot-*.png
├── src/
│   ├── components/              # 营销页组件
│   │   ├── Hero.astro
│   │   ├── Features.astro
│   │   ├── CodePreview.astro
│   │   ├── WhyJarvis.astro
│   │   ├── UseCases.astro
│   │   ├── Community.astro
│   │   ├── Nav.astro
│   │   └── Footer.astro
│   ├── layouts/
│   │   └── BaseLayout.astro     # 营销页通用 layout
│   ├── pages/                   # 营销页路由
│   │   ├── index.astro          # 首页
│   │   ├── install.astro        # 安装详解
│   │   ├── changelog.astro      # 更新日志
│   │   └── 404.astro
│   ├── styles/
│   │   ├── global.css           # Tailwind + CSS 变量主题
│   │   └── tokens.css           # 设计 tokens
│   └── content.config.ts
├── src/content/docs/            # Starlight 文档集合
│   ├── 01-getting-started/
│   ├── 02-user-guide/
│   ├── 03-tutorials/
│   ├── 04-reference/
│   ├── 05-advanced/
│   └── 06-community/
├── astro.config.mjs
├── tailwind.config.ts
├── tsconfig.json
├── package.json
├── .github/workflows/deploy.yml
└── README.md
```

## 4. 设计系统

### 4.1 色彩

```css
:root {
  --bg-base:    #0a0a0f;
  --bg-elev-1:  #12121a;
  --bg-elev-2:  #1a1a25;
  --bg-elev-3:  #232333;
  --fg-primary:   #f0f0f5;
  --fg-secondary: #8888a0;
  --fg-muted:     #55556a;
  --brand-500: #6366f1;
  --brand-400: #818cf8;
  --brand-300: #a5b4fc;
  --accent-green:  #34d399;
  --accent-blue:   #60a5fa;
  --accent-orange: #fb923c;
  --accent-red:    #f87171;
  --border-subtle: rgba(255, 255, 255, 0.08);
  --border-hover:  rgba(255, 255, 255, 0.15);
}
```

### 4.2 排版
- **标题**：Inter（fallback 系统字体），粗细 700，字号 `clamp(28px, 4vw, 42px)`
- **正文**：系统字体栈（PingFang SC / Microsoft YaHei / -apple-system）
- **代码**：JetBrains Mono（CDN 加载）
- **中文渲染**：`text-rendering: optimizeLegibility`

### 4.3 视觉特征
- Hero 渐变文字：`linear-gradient(135deg, #f0f0f5, #8888a0)`
- Hero 背景光晕：径向渐变 + blur
- 卡片悬浮：边框由 0.08 → 0.15，位移 -2px
- 代码窗口：macOS 风格（三色圆点 + 终端 prompt）

## 5. 营销页结构

### 5.1 首页 `/`

| 区块 | 内容 |
|------|------|
| Hero | "像钢铁侠的 Jarvis 一样，让你的开发效率飞起来 🚀" + CTA + CLI 截图 |
| Features | 6 个核心能力卡片（图标 + 标题 + 描述） |
| 代码预览 | 三个 Tab：CLI / Web / VSCode 截图切换 |
| 为什么选 Jarvis | 对比表 vs LangChain / AutoGPT / OpenClaw / ZeroClaw + 三大卖点 |
| 使用场景 | 4 个卡片：个人开发者 / 工程团队 / 安全分析 / C→Rust 迁移 |
| 社区与贡献 | Star 数（构建时从 GitHub API 拉取，静态展示）+ 贡献者头像 + 微信群二维码 + Roadmap 链接 |
| Footer | 链接：文档 / GitHub / 反馈 / License / 公众号 |

### 5.2 其他独立页面

| 路径 | 内容 |
|------|------|
| `/install` | 详细安装指南（Linux/macOS/Windows/Docker） + 故障排查 |
| `/changelog` | 构建时从 GitHub Releases 拉取（静态展示，避免运行时 API 限流） |

### 5.3 共享导航
- **顶栏**（固定）：Logo / 文档 / 安装 / GitHub Star / 微信群
- **Footer**（三栏）：产品 / 文档 / 社区

## 6. 文档站结构（Starlight）

### 6.1 侧边栏分组

```js
starlight: {
  sidebar: [
    { label: '快速开始', autogenerate: { directory: '01-getting-started' } },
    { label: '使用指南', autogenerate: { directory: '02-user-guide' } },
    { label: '实战教程', autogenerate: { directory: '03-tutorials' } },
    { label: '参考手册', autogenerate: { directory: '04-reference' } },
    { label: '进阶',     autogenerate: { directory: '05-advanced' } },
    { label: '社区',     autogenerate: { directory: '06-community' } },
  ],
}
```

### 6.2 各分组内容大纲

**01-getting-started/**
- `index.md` —— 欢迎页 + 30 秒上手
- `installation.md` —— 详细安装（Linux/macOS/Windows/Docker + FAQ）
- `quick-start.md` —— 5 分钟跑通第一个 Agent
- `first-agent.md` —— 让 Agent 帮你分析一个真实项目

**02-user-guide/**
- `cli.md` —— CLI 三件套：`jvs` / `jca` / `jsec`
- `web-gateway.md` —— Web 网关（含分布式部署）
- `vscode.md` —— VSCode 插件使用
- `configuration.md` —— 配置文件详解

**03-tutorials/**
- `code-review.md` —— 用 Jarvis 做代码审查
- `security-analysis.md` —— 安全分析实战
- `c-to-rust.md` —— C→Rust 迁移流程（含断点续跑）
- `custom-tools.md` —— 自定义工具 + meta_agent 自举

**04-reference/**
- `commands.md` —— 命令清单
- `config.md` —— 配置项完全参考
- `api.md` —— Python SDK API

**05-advanced/**
- `architecture.md` —— 系统架构图
- `methodology.md` —— 方法论沉淀机制
- `memory.md` —— 记忆分层（短期/项目/全局）
- `meta-agent.md` —— 元代理与工具自举

**06-community/**
- `faq.md` —— 常见问题
- `contributing.md` —— 贡献指南
- `roadmap.md` —— Roadmap

### 6.3 Starlight 自定义
- Logo：`jarvis-logo.svg`（浅色/深色各一版）
- 主题色覆盖：`--sl-color-accent` 改为 `#6366f1`
- 编辑链接：每页底部 "在 GitHub 上编辑此页"
- 上次更新时间：`lastUpdated: true`（自动从 git 读取）

## 7. 构建与部署

### 7.1 构建命令

```bash
pnpm install
pnpm dev          # 本地开发 http://localhost:4321
pnpm build        # 生产构建 → dist/
pnpm preview      # 预览生产构建
```

### 7.2 GitHub Actions 部署

`.github/workflows/deploy.yml` 使用 `withastro/action@v5` 构建，使用 `actions/deploy-pages@v4` 部署。触发条件：push 到 main 分支。

## 8. 测试与验证策略

| 验证项 | 方法 | 通过标准 |
|--------|------|----------|
| 构建无错 | `pnpm build` | 零 error |
| Type Check | `astro check` | 零 TS error |
| Linting | ESLint + Prettier | 零 error |
| 链接检查 | `markdown-link-check` | 所有链接可达 |
| Lighthouse | Chrome DevTools / CI | 四项（性能/无障碍/SEO/最佳实践）均 ≥ 90 |
| 响应式 | DevTools 多尺寸截图 | 360px / 768px / 1024px / 1440px 显示正常 |
| 文档完整度 | 清单逐项核对 | 现有 docs/ 内容全部迁移，无丢失 |

## 9. 定义完成（Definition of Done）

1. 新站点 `pnpm build` 零警告零错误。
2. Lighthouse 四项 ≥ 90。
3. 现有 README 中"产品介绍 / 安装 / 快速开始"信息已迁移到新站点。
4. 现有 `docs/landing/index.html` 内容已重写为新站点首页。
5. 所有现有 `docs/` 内容已迁移到新 Starlight 文档结构（不丢失任何现有文档）。
6. 中文字符显示正常、无乱码。
7. 部署到 GitHub Pages 后访问正常。

## 10. 用户参与决策点（学习模式）

为平衡 AI 实施与用户对项目的判断，以下决策点留给用户：

- **D1**：Features 区块的 6 个能力卡片具体内容（哪些能力、放哪 6 个、每个的文案）。
- **D2**：为什么选 Jarvis 对比表的差异化卖点文案。
- **D3**：使用场景 4 个卡片的角色描述与典型场景。
- **D4**：社区与贡献区块的欢迎语与对贡献者的召唤。
- **D5**：FAQ 的常见问题清单与答案。

实施过程中会在这些节点暂停，让用户参与。
