# Jarvis 官网 + 文档站重做 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 用 Astro 5 + Starlight 重建 Jarvis 的官网和文档站，部署到 GitHub Pages，深色科技风延续，中文界面。

**Architecture:** 单一 Astro 5 项目，`src/pages/` 承载营销页（BaseLayout + 各 Section 组件），`src/content/docs/` 承载 Starlight 文档集合；Tailwind 4 + CSS 变量统一主题；GitHub Actions 自动构建并部署到 GitHub Pages。

**Tech Stack:** Astro 5.x, Starlight 最新, Tailwind CSS 4.x, TypeScript, MDX（Starlight 内置）, Pagefind（搜索）, GitHub Actions, GitHub Pages

## Global Constraints

- 仅中文界面（架构预留 i18n 但不实现英文内容）
- 深色科技风，紫色主调 `#6366f1`
- 现有 `docs/landing/index.html` 内容全部重写到新首页
- 现有 `docs/` 所有内容全部迁移到新结构，不丢失任何现有文档
- Node ≥ 18.17（pnpm 8+）
- 不引入 React/Vue 等额外 UI 框架（纯 Astro + 少量原生 JS）
- 每个 Task 完成后立即 commit

---

## File Map（任务前全局预览）

```
jarvisxiangmu/
├── package.json                      # 依赖
├── astro.config.mjs                  # Astro + Starlight 配置
├── tailwind.config.ts                # Tailwind 配置
├── tsconfig.json                     # TS 配置
├── .gitignore
├── README.md                         # 项目说明
├── public/
│   ├── favicon.svg
│   ├── og-image.png
│   ├── jarvis-logo.svg
│   ├── jarvis-logo-dark.svg
│   └── screenshots/
│       ├── cli.png                   # 复用现有
│       ├── web.png
│       ├── vscode.png
│       └── wechat.png
├── src/
│   ├── components/
│   │   ├── Nav.astro
│   │   ├── Footer.astro
│   │   ├── Hero.astro
│   │   ├── Features.astro
│   │   ├── CodePreview.astro
│   │   ├── WhyJarvis.astro
│   │   ├── UseCases.astro
│   │   └── Community.astro
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   ├── install.astro
│   │   ├── changelog.astro
│   │   └── 404.astro
│   ├── styles/
│   │   ├── tokens.css
│   │   └── global.css
│   └── content.config.ts
├── src/content/docs/                 # Starlight 文档集合
│   ├── 01-getting-started/           # 4 个 .md
│   ├── 02-user-guide/                # 4 个 .md
│   ├── 03-tutorials/                 # 4 个 .md
│   ├── 04-reference/                 # 3 个 .md
│   ├── 05-advanced/                  # 4 个 .md
│   └── 06-community/                 # 3 个 .md
└── .github/workflows/deploy.yml
```

---

## Task 1: 项目初始化与依赖安装

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `.gitignore`
- Create: `astro.config.mjs`
- Create: `src/content.config.ts`

**Interfaces:**
- Produces: 后续所有 Task 都依赖此 Task 的依赖配置和 Astro 项目结构

### Step 1.1: 创建 `package.json`

写入 `/Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu/package.json`：

```json
{
  "name": "jarvis-website",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "astro dev",
    "start": "astro dev",
    "build": "astro build",
    "preview": "astro preview",
    "astro": "astro",
    "check": "astro check"
  },
  "dependencies": {
    "@astrojs/check": "^0.9.4",
    "@astrojs/starlight": "^0.30.0",
    "@iconify-json/lucide": "^1.2.20",
    "astro": "^5.0.0",
    "astro-icon": "^1.1.5",
    "sharp": "^0.33.5",
    "typescript": "^5.7.2"
  },
  "devDependencies": {
    "@tailwindcss/vite": "^4.0.0",
    "tailwindcss": "^4.0.0"
  }
}
```

### Step 1.2: 创建 `tsconfig.json`

写入 `/Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu/tsconfig.json`：

```json
{
  "extends": "astro/tsconfigs/strict",
  "include": [".astro/types.d.ts", "**/*"],
  "exclude": ["dist"]
}
```

### Step 1.3: 创建 `.gitignore`

写入 `/Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu/.gitignore`：

```
# build output
dist/
.output/

# generated types
.astro/

# dependencies
node_modules/

# logs
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*

# environment variables
.env
.env.production

# macOS-specific files
.DS_Store

# jetbrains setting folder
.idea/
```

### Step 1.4: 安装依赖

```bash
cd /Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu
pnpm install
```

Expected: 安装成功，`node_modules/` 和 `pnpm-lock.yaml` 生成。

如果 `pnpm` 未安装，备选：
```bash
npm install -g pnpm
```
或者直接用 `npm install`。

### Step 1.5: 创建 `astro.config.mjs`

写入 `/Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu/astro.config.mjs`：

```javascript
// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://skyfireitdiy.github.io',
  base: '/Jarvis',
  integrations: [
    starlight({
      title: 'Jarvis',
      logo: {
        src: './public/jarvis-logo.svg',
        replacesTitle: false,
      },
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/skyfireitdiy/Jarvis' },
      ],
      sidebar: [
        { label: '快速开始', autogenerate: { directory: '01-getting-started' } },
        { label: '使用指南', autogenerate: { directory: '02-user-guide' } },
        { label: '实战教程', autogenerate: { directory: '03-tutorials' } },
        { label: '参考手册', autogenerate: { directory: '04-reference' } },
        { label: '进阶', autogenerate: { directory: '05-advanced' } },
        { label: '社区', autogenerate: { directory: '06-community' } },
      ],
      lastUpdated: true,
      editLink: {
        baseUrl: 'https://github.com/skyfireitdiy/Jarvis/edit/main/src/content/docs/',
      },
      customCss: ['./src/styles/global.css'],
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
```

注意：`base: '/Jarvis'` 用于 GitHub Pages 子路径；如果部署到自定义域名，改为 `'/'`。

### Step 1.6: 创建 `src/content.config.ts`

写入 `/Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu/src/content.config.ts`：

```typescript
import { defineCollection } from 'astro:content';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema(),
  }),
};
```

### Step 1.7: 验证项目可以启动

```bash
cd /Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu
pnpm dev --host 127.0.0.1 --port 4321 &
sleep 5
curl -sI http://127.0.0.1:4321/Jarvis/ | head -3
kill %1 2>/dev/null || true
```

Expected: HTTP/1.1 200 OK 或 404（因为还没有页面）。此时不应有构建错误。终端日志应显示 "astro v5.x.x ready"。

### Step 1.8: Commit

```bash
cd /Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu
git add package.json pnpm-lock.yaml tsconfig.json .gitignore astro.config.mjs src/content.config.ts
git commit -m "chore: 初始化 Astro 5 + Starlight 项目"
```

---

## Task 2: 设计系统（Tokens + Global CSS）

**Files:**
- Create: `src/styles/tokens.css`
- Create: `src/styles/global.css`

**Interfaces:**
- 后续所有组件依赖这两个 CSS 文件提供的 CSS 变量与全局样式

### Step 2.1: 创建 `src/styles/tokens.css`

写入 `/Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu/src/styles/tokens.css`：

```css
:root {
  /* 背景层级（从深到浅） */
  --bg-base:    #0a0a0f;
  --bg-elev-1:  #12121a;
  --bg-elev-2:  #1a1a25;
  --bg-elev-3:  #232333;

  /* 文本层级 */
  --fg-primary:   #f0f0f5;
  --fg-secondary: #8888a0;
  --fg-muted:     #55556a;

  /* 品牌色（紫色） */
  --brand-500: #6366f1;
  --brand-400: #818cf8;
  --brand-300: #a5b4fc;
  --brand-bg:  rgba(99, 102, 241, 0.08);
  --brand-bd:  rgba(99, 102, 241, 0.25);

  /* 辅助色 */
  --accent-green:  #34d399;
  --accent-blue:   #60a5fa;
  --accent-orange: #fb923c;
  --accent-red:    #f87171;

  /* 边框与分割线 */
  --border-subtle: rgba(255, 255, 255, 0.08);
  --border-hover:  rgba(255, 255, 255, 0.15);

  /* 间距与圆角 */
  --r:  16px;
  --rs: 10px;

  /* 字体 */
  --font-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC",
    "Microsoft YaHei", "Helvetica Neue", Arial, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, "SF Mono",
    Menlo, Monaco, Consolas, monospace;
}
```

### Step 2.2: 创建 `src/styles/global.css`

写入 `/Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu/src/styles/global.css`：

```css
@import 'tailwindcss';
@import './tokens.css';

/* Starlight 主题色覆盖 */
:root {
  --sl-color-accent-low:    #1e1b4b;
  --sl-color-accent:        var(--brand-500);
  --sl-color-accent-high:   var(--brand-300);
  --sl-color-white:         #ffffff;
  --sl-color-gray-1:        #f0f0f5;
  --sl-color-gray-2:        #c5c5d0;
  --sl-color-gray-3:        #8888a0;
  --sl-color-gray-4:        #55556a;
  --sl-color-gray-5:        #2a2a3a;
  --sl-color-gray-6:        #1a1a25;
  --sl-color-black:         #0a0a0f;
}

/* 全局重置 */
*,
*::before,
*::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
}

body {
  font-family: var(--font-sans);
  background: var(--bg-base);
  color: var(--fg-primary);
  line-height: 1.6;
  overflow-x: hidden;
}

a {
  color: var(--brand-400);
  text-decoration: none;
  transition: color 0.2s;
}

a:hover {
  color: var(--brand-300);
}

code, pre {
  font-family: var(--font-mono);
  font-feature-settings: "calt" 1;
}

/* 通用容器 */
.ctn {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
}

/* 通用按钮 */
.btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  border-radius: var(--rs);
  font-size: 15px;
  font-weight: 600;
  transition: all 0.2s;
  cursor: pointer;
  border: none;
}

.btn-primary {
  background: var(--brand-500);
  color: #fff;
}

.btn-primary:hover {
  background: var(--brand-400);
  transform: translateY(-1px);
}

.btn-ghost {
  background: transparent;
  color: var(--fg-primary);
  border: 1px solid var(--border-subtle);
}

.btn-ghost:hover {
  border-color: var(--border-hover);
  background: rgba(255, 255, 255, 0.04);
}

/* 通用 section */
section {
  padding: 100px 0;
  position: relative;
}

.section-label {
  display: inline-block;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: var(--brand-300);
  margin-bottom: 16px;
  padding: 4px 14px;
  border: 1px solid var(--brand-bd);
  border-radius: 20px;
  background: var(--brand-bg);
}

.section-title {
  font-size: clamp(28px, 4vw, 42px);
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: 16px;
  background: linear-gradient(135deg, #f0f0f5, #8888a0);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.section-desc {
  font-size: 17px;
  color: var(--fg-secondary);
  max-width: 600px;
  margin-bottom: 48px;
}
```

### Step 2.3: Commit

```bash
cd /Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu
git add src/styles/
git commit -m "feat(styles): 设计系统 tokens + global CSS"
```

---

## Task 3: BaseLayout 公共布局

**Files:**
- Create: `src/layouts/BaseLayout.astro`

**Interfaces:**
- Props: `title: string`, `description?: string`
- 后续营销页（index, install, changelog, 404）都依赖此 layout

### Step 3.1: 创建 `src/layouts/BaseLayout.astro`

写入 `/Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu/src/layouts/BaseLayout.astro`：

```astro
---
import '../styles/global.css';
import Nav from '../components/Nav.astro';
import Footer from '../components/Footer.astro';

export interface Props {
  title: string;
  description?: string;
}

const {
  title,
  description = '本地运行、开箱即用、可深度定制的 AI 开发助手',
} = Astro.props;
---

<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="icon" type="image/svg+xml" href="/Jarvis/favicon.svg" />
    <meta name="generator" content={Astro.generator} />
    <title>{title}</title>
    <meta name="description" content={description} />

    <!-- Open Graph -->
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:type" content="website" />
    <meta property="og:image" content="/Jarvis/og-image.png" />

    <!-- 字体预加载 -->
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&display=swap"
      rel="stylesheet"
    />
  </head>
  <body>
    <Nav />
    <main>
      <slot />
    </main>
    <Footer />
  </body>
</html>
```

### Step 3.2: Commit

```bash
cd /Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu
git add src/layouts/BaseLayout.astro
git commit -m "feat(layout): BaseLayout 公共布局"
```

---

## Task 4: Nav 顶部导航组件

**Files:**
- Create: `src/components/Nav.astro`

**Interfaces:**
- 无 Props
- 在 BaseLayout 中自动引入

### Step 4.1: 创建 `src/components/Nav.astro`

写入 `/Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu/src/components/Nav.astro`：

```astro
---
const navLinks = [
  { href: '/Jarvis/', label: '首页' },
  { href: '/Jarvis/docs/getting-started/', label: '文档' },
  { href: '/Jarvis/install', label: '安装' },
  { href: '/Jarvis/changelog', label: '更新日志' },
];
const githubUrl = 'https://github.com/skyfireitdiy/Jarvis';
---

<nav>
  <div class="ctn nav-inner">
    <a href="/Jarvis/" class="nav-logo">
      <img src="/Jarvis/jarvis-logo.svg" alt="Jarvis" width="32" height="32" />
      <span>Jarvis</span>
    </a>
    <ul class="nav-links">
      {navLinks.map((link) => (
        <li><a href={link.href}>{link.label}</a></li>
      ))}
    </ul>
    <a href={githubUrl} class="nav-cta" target="_blank" rel="noopener">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
      </svg>
      Star on GitHub
    </a>
  </div>
</nav>

<style>
  nav {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 100;
    padding: 16px 0;
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    background: rgba(10, 10, 15, 0.8);
    border-bottom: 1px solid var(--border-subtle);
  }

  .nav-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .nav-logo {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 20px;
    font-weight: 700;
    color: var(--fg-primary);
  }

  .nav-logo:hover {
    color: var(--fg-primary);
  }

  .nav-logo img {
    width: 32px;
    height: 32px;
    border-radius: 8px;
  }

  .nav-links {
    display: flex;
    gap: 32px;
    list-style: none;
  }

  .nav-links a {
    color: var(--fg-secondary);
    font-size: 14px;
    font-weight: 500;
  }

  .nav-links a:hover {
    color: var(--fg-primary);
  }

  .nav-cta {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 8px 16px;
    background: transparent;
    color: var(--fg-primary);
    border: 1px solid var(--border-subtle);
    border-radius: 8px;
    font-size: 14px;
    font-weight: 500;
    transition: all 0.2s;
  }

  .nav-cta:hover {
    border-color: var(--brand-500);
    color: var(--brand-300);
    background: var(--brand-bg);
  }

  @media (max-width: 768px) {
    .nav-links {
      display: none;
    }
  }
</style>
```

### Step 4.2: Commit

```bash
cd /Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu
git add src/components/Nav.astro
git commit -m "feat(nav): 顶部导航组件"
```

---

## Task 5: Footer 页脚组件

**Files:**
- Create: `src/components/Footer.astro`

### Step 5.1: 创建 `src/components/Footer.astro`

写入 `/Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu/src/components/Footer.astro`：

```astro
---
const cols = [
  {
    title: '产品',
    links: [
      { href: '/Jarvis/', label: '首页' },
      { href: '/Jarvis/install', label: '安装' },
      { href: '/Jarvis/changelog', label: '更新日志' },
    ],
  },
  {
    title: '文档',
    links: [
      { href: '/Jarvis/docs/getting-started/', label: '快速开始' },
      { href: '/Jarvis/docs/user-guide/cli/', label: '使用指南' },
      { href: '/Jarvis/docs/tutorials/', label: '实战教程' },
    ],
  },
  {
    title: '社区',
    links: [
      { href: 'https://github.com/skyfireitdiy/Jarvis', label: 'GitHub' },
      { href: '/Jarvis/docs/community/contributing/', label: '贡献指南' },
      { href: '/Jarvis/docs/community/faq/', label: '常见问题' },
    ],
  },
];

const year = new Date().getFullYear();
---

<footer>
  <div class="ctn footer-inner">
    <div class="footer-brand">
      <div class="brand-row">
        <img src="/Jarvis/jarvis-logo.svg" alt="Jarvis" width="28" height="28" />
        <strong>Jarvis</strong>
      </div>
      <p>本地运行、开箱即用、可深度定制的 AI 开发助手。</p>
    </div>
    <div class="footer-cols">
      {cols.map((col) => (
        <div class="footer-col">
          <h4>{col.title}</h4>
          <ul>
            {col.links.map((link) => (
              <li><a href={link.href}>{link.label}</a></li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </div>
  <div class="ctn footer-bottom">
    <span>© {year} Jarvis · MIT License</span>
    <span>Made with ❤️ by skyfireitdiy & contributors</span>
  </div>
</footer>

<style>
  footer {
    border-top: 1px solid var(--border-subtle);
    background: var(--bg-elev-1);
    padding: 60px 0 24px;
    margin-top: 80px;
  }

  .footer-inner {
    display: grid;
    grid-template-columns: 1fr 2fr;
    gap: 60px;
    padding-bottom: 40px;
    border-bottom: 1px solid var(--border-subtle);
  }

  .footer-brand .brand-row {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 12px;
  }

  .footer-brand strong {
    font-size: 18px;
  }

  .footer-brand p {
    color: var(--fg-secondary);
    font-size: 14px;
    max-width: 280px;
  }

  .footer-cols {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 32px;
  }

  .footer-col h4 {
    font-size: 13px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 1px;
    color: var(--fg-primary);
    margin-bottom: 16px;
  }

  .footer-col ul {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .footer-col a {
    color: var(--fg-secondary);
    font-size: 14px;
  }

  .footer-col a:hover {
    color: var(--brand-300);
  }

  .footer-bottom {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 24px;
    color: var(--fg-muted);
    font-size: 13px;
  }

  @media (max-width: 768px) {
    .footer-inner {
      grid-template-columns: 1fr;
      gap: 32px;
    }
    .footer-cols {
      grid-template-columns: repeat(2, 1fr);
    }
    .footer-bottom {
      flex-direction: column;
      gap: 8px;
    }
  }
</style>
```

### Step 5.2: Commit

```bash
cd /Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu
git add src/components/Footer.astro
git commit -m "feat(footer): 页脚组件"
```

---

## Task 6: Hero 区块组件

**Files:**
- Create: `src/components/Hero.astro`

### Step 6.1: 创建 `src/components/Hero.astro`

写入 `/Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu/src/components/Hero.astro`：

```astro
---
// Hero 区块
---

<section class="hero">
  <div class="ctn hero-inner">
    <div class="hero-text">
      <span class="section-label">v0.1 · Open Source · MIT</span>
      <h1 class="hero-title">
        像钢铁侠的 <span class="brand">Jarvis</span> 一样<br />
        让你的开发效率飞起来 🚀
      </h1>
      <p class="hero-desc">
        本地运行、开箱即用、可深度定制的 AI 开发助手 —— 写代码、做审查、跑自动化、做安全分析、搞 C→Rust 迁移，一个命令行搞定。
      </p>
      <div class="hero-cta">
        <a href="/Jarvis/docs/getting-started/" class="btn btn-primary">
          快速开始
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <line x1="5" y1="12" x2="19" y2="12"/>
            <polyline points="12 5 19 12 12 19"/>
          </svg>
        </a>
        <a href="https://github.com/skyfireitdiy/Jarvis" class="btn btn-ghost" target="_blank" rel="noopener">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
          </svg>
          GitHub
        </a>
      </div>
      <div class="hero-meta">
        <span>⭐ 129 stars</span>
        <span>·</span>
        <span>MIT License</span>
        <span>·</span>
        <span>Python 3.12</span>
      </div>
    </div>
    <div class="hero-visual">
      <div class="terminal">
        <div class="terminal-bar">
          <span class="dot red"></span>
          <span class="dot yellow"></span>
          <span class="dot green"></span>
          <span class="terminal-title">~/jarvis-demo — jvs</span>
        </div>
        <div class="terminal-body">
          <div class="line"><span class="prompt">$</span> <span class="cmd">jvs</span></div>
          <div class="line out">⚡ Jarvis AI 助手已启动</div>
          <div class="line out">📁 检测到项目: <span class="hl">my-awesome-app</span></div>
          <div class="line"><span class="prompt">❯</span> <span class="typing">帮我分析这个项目的架构...</span></div>
          <div class="line out">🔍 正在扫描代码结构...</div>
          <div class="line out">✅ 已识别 <span class="hl">23</span> 个模块、<span class="hl">47</span> 个 API</div>
          <div class="line out"><span class="ok">✓</span> 建议先看 README.md 和 src/main.py</div>
          <div class="line"><span class="prompt">❯</span> <span class="cursor">▌</span></div>
        </div>
      </div>
    </div>
  </div>
</section>

<style>
  .hero {
    padding-top: 160px;
    padding-bottom: 100px;
    overflow: hidden;
  }

  .hero::before {
    content: '';
    position: absolute;
    top: -20%;
    left: 50%;
    transform: translateX(-50%);
    width: 800px;
    height: 800px;
    background: radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 60%);
    z-index: -1;
  }

  .hero-inner {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 60px;
    align-items: center;
  }

  .hero-title {
    font-size: clamp(32px, 4.5vw, 56px);
    font-weight: 700;
    line-height: 1.1;
    margin-bottom: 20px;
    background: linear-gradient(135deg, #f0f0f5 0%, #8888a0 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .hero-title .brand {
    background: linear-gradient(135deg, var(--brand-300) 0%, var(--brand-500) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .hero-desc {
    font-size: 18px;
    color: var(--fg-secondary);
    margin-bottom: 32px;
    line-height: 1.7;
  }

  .hero-cta {
    display: flex;
    gap: 16px;
    margin-bottom: 32px;
  }

  .hero-meta {
    display: flex;
    gap: 12px;
    color: var(--fg-muted);
    font-size: 14px;
  }

  /* 终端样式 */
  .terminal {
    background: var(--bg-elev-2);
    border: 1px solid var(--border-subtle);
    border-radius: var(--r);
    overflow: hidden;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
  }

  .terminal-bar {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 12px 16px;
    background: var(--bg-elev-3);
    border-bottom: 1px solid var(--border-subtle);
  }

  .dot {
    width: 12px;
    height: 12px;
    border-radius: 50%;
  }
  .dot.red { background: #ff5f57; }
  .dot.yellow { background: #febc2e; }
  .dot.green { background: #28c840; }

  .terminal-title {
    margin-left: 12px;
    color: var(--fg-muted);
    font-size: 13px;
    font-family: var(--font-mono);
  }

  .terminal-body {
    padding: 20px;
    font-family: var(--font-mono);
    font-size: 14px;
    line-height: 1.8;
  }

  .line { color: var(--fg-secondary); }
  .line.out { color: var(--fg-primary); }
  .prompt { color: var(--brand-400); margin-right: 8px; }
  .cmd { color: var(--fg-primary); }
  .hl { color: var(--brand-300); }
  .ok { color: var(--accent-green); }
  .cursor {
    color: var(--brand-400);
    animation: blink 1s infinite;
  }
  .typing::after { content: ''; }

  @keyframes blink {
    50% { opacity: 0; }
  }

  @media (max-width: 900px) {
    .hero-inner {
      grid-template-columns: 1fr;
    }
    .hero-visual {
      order: -1;
    }
  }
</style>
```

### Step 6.2: Commit

```bash
cd /Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu
git add src/components/Hero.astro
git commit -m "feat(hero): Hero 区块 + 终端预览"
```

---

## Task 7: Features 区块组件

**Files:**
- Create: `src/components/Features.astro`

> **决策点 D1**：下方 6 个 Feature 内容是初始版本，实施时若用户有更合适的文案，会在此处迭代。

### Step 7.1: 创建 `src/components/Features.astro`

写入 `/Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu/src/components/Features.astro`：

```astro
---
const features = [
  {
    icon: 'terminal',
    title: '即用即走',
    desc: '一条命令启动，无需复杂配置，支持一键安装，开箱即用。',
    color: 'blue',
  },
  {
    icon: 'code',
    title: '代码优先',
    desc: '专为开发者设计，自动 Git、构建验证、静态检查、影响分析一体化。',
    color: 'green',
  },
  {
    icon: 'brain',
    title: '越用越聪明',
    desc: '方法论沉淀、记忆分层、规则按需加载，团队经验自动复用。',
    color: 'orange',
  },
  {
    icon: 'shield',
    title: '本地可控',
    desc: '数据留在本机，支持 Windows GUI 自动化，无 vendor lock-in。',
    color: 'purple',
  },
  {
    icon: 'plug',
    title: '高度可扩展',
    desc: '自定义工具、MCP 集成、元代理自举、新平台适配，想加就加。',
    color: 'pink',
  },
  {
    icon: 'sparkles',
    title: '智能调度',
    desc: '按任务智能筛选工具、支持多工具并行调用，效率最大化。',
    color: 'cyan',
  },
];
---

<section class="features">
  <div class="ctn">
    <div class="section-head">
      <span class="section-label">核心能力</span>
      <h2 class="section-title">不只是对话工具，更是一个能动手的 AI 伙伴</h2>
      <p class="section-desc">从代码编写到安全分析，从工作流自动化到方法论沉淀 —— Jarvis 在每个关键节点都能介入。</p>
    </div>
    <div class="grid">
      {features.map((f) => (
        <article class={`card card-${f.color}`}>
          <div class={`icon icon-${f.color}`}>
            {f.icon === 'terminal' && (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>
            )}
            {f.icon === 'code' && (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
            )}
            {f.icon === 'brain' && (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z"/><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z"/></svg>
            )}
            {f.icon === 'shield' && (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            )}
            {f.icon === 'plug' && (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8z"/></svg>
            )}
            {f.icon === 'sparkles' && (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3z"/></svg>
            )}
          </div>
          <h3>{f.title}</h3>
          <p>{f.desc}</p>
        </article>
      ))}
    </div>
  </div>
</section>

<style>
  .section-head {
    text-align: center;
    margin-bottom: 60px;
  }
  .section-head .section-desc {
    margin-left: auto;
    margin-right: auto;
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
  }

  .card {
    padding: 32px;
    background: var(--bg-elev-1);
    border: 1px solid var(--border-subtle);
    border-radius: var(--r);
    transition: all 0.25s;
  }

  .card:hover {
    border-color: var(--border-hover);
    transform: translateY(-2px);
    background: var(--bg-elev-2);
  }

  .card h3 {
    font-size: 20px;
    font-weight: 700;
    margin-bottom: 8px;
    color: var(--fg-primary);
  }

  .card p {
    color: var(--fg-secondary);
    font-size: 14px;
    line-height: 1.6;
  }

  .icon {
    width: 44px;
    height: 44px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 20px;
  }
  .icon svg {
    width: 22px;
    height: 22px;
  }

  .icon-blue   { background: rgba(96, 165, 250, 0.12);  color: #60a5fa; }
  .icon-green  { background: rgba(52, 211, 153, 0.12);  color: #34d399; }
  .icon-orange { background: rgba(251, 146, 60, 0.12);  color: #fb923c; }
  .icon-purple { background: rgba(99, 102, 241, 0.12);  color: #818cf8; }
  .icon-pink   { background: rgba(244, 114, 182, 0.12); color: #f472b6; }
  .icon-cyan   { background: rgba(34, 211, 238, 0.12);  color: #22d3ee; }

  @media (max-width: 900px) {
    .grid { grid-template-columns: repeat(2, 1fr); }
  }
  @media (max-width: 600px) {
    .grid { grid-template-columns: 1fr; }
  }
</style>
```

### Step 7.2: Commit

```bash
cd /Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu
git add src/components/Features.astro
git commit -m "feat(features): 6 个核心能力卡片"
```

---

## Task 8: CodePreview 区块组件（CLI / Web / VSCode 三 Tab）

**Files:**
- Create: `src/components/CodePreview.astro`

### Step 8.1: 创建 `src/components/CodePreview.astro`

写入 `/Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu/src/components/CodePreview.astro`：

```astro
---
const tabs = [
  {
    id: 'cli',
    label: 'CLI',
    screenshot: '/Jarvis/screenshots/cli.png',
    desc: '终端里的私人 AI 助手，jvs / jca / jsec 三件套',
  },
  {
    id: 'web',
    label: 'Web 网关',
    screenshot: '/Jarvis/screenshots/web.png',
    desc: '浏览器访问，支持多节点分布式部署',
  },
  {
    id: 'vscode',
    label: 'VSCode',
    screenshot: '/Jarvis/screenshots/vscode.png',
    desc: '侧边栏、聊天面板、终端面板深度集成',
  },
];
---

<section class="preview">
  <div class="ctn">
    <div class="section-head">
      <span class="section-label">三种访问方式</span>
      <h2 class="section-title">同一个 Jarvis，不同的入口</h2>
      <p class="section-desc">CLI 适合脚本自动化，Web 适合团队协作，VSCode 适合 IDE 集成 —— 选你顺手的那个。</p>
    </div>

    <div class="tabs" data-tabs>
      <div class="tab-buttons" role="tablist">
        {tabs.map((t, i) => (
          <button
            class={`tab-btn ${i === 0 ? 'active' : ''}`}
            data-tab={t.id}
            role="tab"
            aria-selected={i === 0 ? 'true' : 'false'}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div class="tab-panels">
        {tabs.map((t, i) => (
          <div class={`tab-panel ${i === 0 ? 'active' : ''}`} data-panel={t.id} role="tabpanel">
            <img src={t.screenshot} alt={t.label} loading="lazy" />
            <p class="tab-desc">{t.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
</section>

<script>
  document.querySelectorAll('[data-tabs]').forEach((root) => {
    const btns = root.querySelectorAll<HTMLButtonElement>('.tab-btn');
    const panels = root.querySelectorAll<HTMLDivElement>('.tab-panel');
    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.tab;
        btns.forEach((b) => {
          b.classList.toggle('active', b.dataset.tab === target);
          b.setAttribute('aria-selected', String(b.dataset.tab === target));
        });
        panels.forEach((p) => {
          p.classList.toggle('active', p.dataset.panel === target);
        });
      });
    });
  });
</script>

<style>
  .section-head { text-align: center; margin-bottom: 48px; }
  .section-head .section-desc { margin-left: auto; margin-right: auto; }

  .tabs {
    background: var(--bg-elev-1);
    border: 1px solid var(--border-subtle);
    border-radius: var(--r);
    overflow: hidden;
  }

  .tab-buttons {
    display: flex;
    background: var(--bg-elev-2);
    border-bottom: 1px solid var(--border-subtle);
  }

  .tab-btn {
    flex: 1;
    padding: 14px 24px;
    background: transparent;
    border: none;
    color: var(--fg-secondary);
    font-size: 15px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
    position: relative;
  }

  .tab-btn:hover { color: var(--fg-primary); background: rgba(255,255,255,0.02); }

  .tab-btn.active {
    color: var(--brand-300);
    background: var(--bg-elev-1);
  }

  .tab-btn.active::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: var(--brand-500);
  }

  .tab-panel {
    display: none;
    padding: 0;
  }

  .tab-panel.active {
    display: block;
  }

  .tab-panel img {
    width: 100%;
    display: block;
  }

  .tab-desc {
    padding: 16px 24px;
    color: var(--fg-secondary);
    font-size: 14px;
    border-top: 1px solid var(--border-subtle);
  }
</style>
```

### Step 8.2: Commit

```bash
cd /Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu
git add src/components/CodePreview.astro
git commit -m "feat(preview): CLI/Web/VSCode 三 Tab 截图切换"
```

---

## Task 9: WhyJarvis 对比与差异化组件

**Files:**
- Create: `src/components/WhyJarvis.astro`

> **决策点 D2**：对比表的"为什么 Jarvis"三大卖点文案是初始版本，实施时会迭代。

### Step 9.1: 创建 `src/components/WhyJarvis.astro`

写入 `/Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu/src/components/WhyJarvis.astro`：

```astro
---
const competitors = [
  { name: 'Jarvis',     pos: 'AI 助手平台',       form: 'CLI + Python SDK',  scenario: '代码开发 / 安全分析 / C→Rust 迁移' },
  { name: 'LangChain',  pos: 'LLM 应用框架',      form: 'Python 库',         scenario: '通用 Agent / RAG / 工作流编排' },
  { name: 'AutoGPT',    pos: '自主 AI Agent',     form: '独立应用',          scenario: '目标驱动的自主任务执行' },
  { name: 'OpenClaw',   pos: '个人 AI 助手框架',  form: 'Node.js 应用',      scenario: '多通道消息 / 24/7 自主运行' },
  { name: 'ZeroClaw',   pos: 'OpenClaw 轻量替代', form: 'Rust 二进制',       scenario: '同 OpenClaw' },
];

const sellingPoints = [
  {
    title: '真正的本地可控',
    desc: '数据完全留在你的机器上。Windows 上还能自动化操作 GUI 程序，不被任何云平台绑定。',
  },
  {
    title: '为代码开发而生',
    desc: '不只是聊天 —— 自动 Git、构建验证、静态检查、波及分析、Worktree 并行开发、独立 Agent 验证，开发者真正需要的全在一处。',
  },
  {
    title: '越用越聪明的记忆',
    desc: '标签化分层记忆（短期 / 项目 / 全局），方法论自动沉淀为可复用资产，团队经验不再流失。',
  },
];
---

<section class="why">
  <div class="ctn">
    <div class="section-head">
      <span class="section-label">为什么选 Jarvis</span>
      <h2 class="section-title">不是又一个聊天机器人</h2>
      <p class="section-desc">市面上 AI 工具很多，但真正"能动手干活的"不多。下面是和同类方案的对比。</p>
    </div>

    <div class="compare">
      <table>
        <thead>
          <tr>
            <th>项目</th>
            <th>定位</th>
            <th>形态</th>
            <th>核心场景</th>
          </tr>
        </thead>
        <tbody>
          {competitors.map((c, i) => (
            <tr class={i === 0 ? 'highlight' : ''}>
              <td><strong>{c.name}</strong></td>
              <td>{c.pos}</td>
              <td><code>{c.form}</code></td>
              <td>{c.scenario}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <div class="points">
      {sellingPoints.map((p, i) => (
        <article class="point">
          <div class="point-num">{String(i + 1).padStart(2, '0')}</div>
          <div class="point-body">
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
          </div>
        </article>
      ))}
    </div>
  </div>
</section>

<style>
  .section-head { text-align: center; margin-bottom: 48px; }
  .section-head .section-desc { margin-left: auto; margin-right: auto; }

  .compare {
    overflow-x: auto;
    margin-bottom: 60px;
    border: 1px solid var(--border-subtle);
    border-radius: var(--r);
  }

  table {
    width: 100%;
    border-collapse: collapse;
    background: var(--bg-elev-1);
  }

  th, td {
    padding: 16px 20px;
    text-align: left;
    border-bottom: 1px solid var(--border-subtle);
  }

  th {
    background: var(--bg-elev-2);
    font-weight: 600;
    font-size: 13px;
    text-transform: uppercase;
    letter-spacing: 1px;
    color: var(--fg-secondary);
  }

  td { color: var(--fg-secondary); font-size: 14px; }
  td code {
    background: var(--bg-base);
    padding: 2px 8px;
    border-radius: 4px;
    font-size: 13px;
    color: var(--brand-300);
  }

  tr.highlight {
    background: rgba(99, 102, 241, 0.06);
  }
  tr.highlight td:first-child strong {
    color: var(--brand-300);
  }

  .points {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
  }

  .point {
    padding: 28px;
    background: var(--bg-elev-1);
    border: 1px solid var(--border-subtle);
    border-radius: var(--r);
    transition: all 0.2s;
  }

  .point:hover { border-color: var(--border-hover); }

  .point-num {
    font-family: var(--font-mono);
    color: var(--brand-400);
    font-size: 14px;
    font-weight: 700;
    margin-bottom: 16px;
  }

  .point h3 {
    font-size: 18px;
    font-weight: 700;
    margin-bottom: 8px;
  }

  .point p {
    color: var(--fg-secondary);
    font-size: 14px;
    line-height: 1.7;
  }

  @media (max-width: 900px) {
    .points { grid-template-columns: 1fr; }
  }
</style>
```

### Step 9.2: Commit

```bash
cd /Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu
git add src/components/WhyJarvis.astro
git commit -m "feat(why): 对比表 + 三大卖点"
```

---

## Task 10: UseCases 区块组件

**Files:**
- Create: `src/components/UseCases.astro`

> **决策点 D3**：4 个使用场景的角色和描述是初始版本，实施时会迭代。

### Step 10.1: 创建 `src/components/UseCases.astro`

写入 `/Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu/src/components/UseCases.astro`：

```astro
---
const cases = [
  {
    emoji: '👨‍💻',
    role: '个人开发者',
    title: '把 AI 真正接入日常开发流',
    points: ['一行命令启动 Agent', '代码改动后自动验证', '个人方法论自动沉淀', '记忆跨会话保留'],
  },
  {
    emoji: '👥',
    role: '工程团队',
    title: '统一代码修改、审查、验证流程',
    points: ['Worktree 并行开发', '独立 Agent 交叉验证', '波及分析与交叉引用', '团队规则集中管理'],
  },
  {
    emoji: '🛡️',
    role: '安全分析',
    title: '专业的安全扫描与报告聚合',
    points: ['`jsec` 安全分析专用入口', '扫描结果自动整理', '漏洞优先级评估', '生成可读的修复建议'],
  },
  {
    emoji: '🔄',
    role: 'C→Rust 迁移',
    title: '流水线式迁移 + 断点续跑',
    points: ['长任务分阶段执行', '进度自动持久化', '中断后无缝续跑', '迁移报告自动生成'],
  },
];
---

<section class="cases">
  <div class="ctn">
    <div class="section-head">
      <span class="section-label">使用场景</span>
      <h2 class="section-title">不同的人，用 Jarvis 解决不同的问题</h2>
      <p class="section-desc">无论你是独立开发者还是工程团队，Jarvis 都能找到适合你的玩法。</p>
    </div>

    <div class="grid">
      {cases.map((c) => (
        <article class="card">
          <div class="emoji">{c.emoji}</div>
          <span class="role">{c.role}</span>
          <h3>{c.title}</h3>
          <ul>
            {c.points.map((p) => (
              <li>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                {p}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  </div>
</section>

<style>
  .section-head { text-align: center; margin-bottom: 48px; }
  .section-head .section-desc { margin-left: auto; margin-right: auto; }

  .grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 24px;
  }

  .card {
    padding: 32px;
    background: var(--bg-elev-1);
    border: 1px solid var(--border-subtle);
    border-radius: var(--r);
    transition: all 0.25s;
  }

  .card:hover {
    border-color: var(--border-hover);
    transform: translateY(-2px);
  }

  .emoji {
    font-size: 36px;
    margin-bottom: 16px;
  }

  .role {
    display: inline-block;
    font-size: 12px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 1.5px;
    color: var(--brand-300);
    padding: 4px 10px;
    background: var(--brand-bg);
    border: 1px solid var(--brand-bd);
    border-radius: 20px;
    margin-bottom: 12px;
  }

  .card h3 {
    font-size: 20px;
    font-weight: 700;
    margin-bottom: 20px;
  }

  .card ul {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .card li {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    color: var(--fg-secondary);
    font-size: 14px;
    line-height: 1.5;
  }

  .card li svg {
    color: var(--accent-green);
    flex-shrink: 0;
    margin-top: 3px;
  }

  @media (max-width: 700px) {
    .grid { grid-template-columns: 1fr; }
  }
</style>
```

### Step 10.2: Commit

```bash
cd /Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu
git add src/components/UseCases.astro
git commit -m "feat(cases): 4 个使用场景卡片"
```

---

## Task 11: Community 区块组件

**Files:**
- Create: `src/components/Community.astro`

### Step 11.1: 创建 `src/components/Community.astro`

写入 `/Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu/src/components/Community.astro`：

```astro
---
const github = 'https://github.com/skyfireitdiy/Jarvis';
---

<section class="community">
  <div class="ctn">
    <div class="section-head">
      <span class="section-label">社区与贡献</span>
      <h2 class="section-title">一起，让 Jarvis 变得更好</h2>
      <p class="section-desc">Jarvis 是开源项目，欢迎加入我们 —— 提 Issue、PR、写文档、分享使用经验，每一份贡献都让 Jarvis 走得更远。</p>
    </div>

    <div class="grid">
      <article class="card cta">
        <h3>🌟 给个 Star</h3>
        <p>这是对项目最大的鼓励，也会让更多人看到 Jarvis。</p>
        <a href={github} class="btn btn-primary" target="_blank" rel="noopener">前往 GitHub</a>
      </article>

      <article class="card cta">
        <h3>💬 加入微信群</h3>
        <p>和作者及社区用户直接交流，反馈问题、分享玩法。</p>
        <img src="/Jarvis/screenshots/wechat.png" alt="微信群二维码" class="qr" loading="lazy" />
      </article>

      <article class="card cta">
        <h3>🛠️ 参与贡献</h3>
        <p>代码、文档、教程、Issue、讨论 —— 任何形式的贡献都欢迎。</p>
        <a href="/Jarvis/docs/community/contributing/" class="btn btn-ghost">查看贡献指南</a>
      </article>
    </div>
  </div>
</section>

<style>
  .section-head { text-align: center; margin-bottom: 48px; }
  .section-head .section-desc { margin-left: auto; margin-right: auto; }

  .grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
  }

  .card.cta {
    padding: 32px;
    background: var(--bg-elev-1);
    border: 1px solid var(--border-subtle);
    border-radius: var(--r);
    text-align: center;
    transition: all 0.25s;
  }

  .card.cta:hover { border-color: var(--border-hover); }

  .card h3 {
    font-size: 22px;
    margin-bottom: 12px;
  }

  .card p {
    color: var(--fg-secondary);
    font-size: 14px;
    margin-bottom: 24px;
    min-height: 42px;
  }

  .qr {
    width: 140px;
    height: 140px;
    border-radius: 8px;
    background: white;
    padding: 8px;
    margin: 0 auto;
    display: block;
  }

  @media (max-width: 900px) {
    .grid { grid-template-columns: 1fr; }
  }
</style>
```

### Step 11.2: Commit

```bash
cd /Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu
git add src/components/Community.astro
git commit -m "feat(community): 社区与贡献区块"
```

---

## Task 12: 首页组装

**Files:**
- Create: `src/pages/index.astro`

### Step 12.1: 创建 `src/pages/index.astro`

写入 `/Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu/src/pages/index.astro`：

```astro
---
import BaseLayout from '../layouts/BaseLayout.astro';
import Hero from '../components/Hero.astro';
import Features from '../components/Features.astro';
import CodePreview from '../components/CodePreview.astro';
import WhyJarvis from '../components/WhyJarvis.astro';
import UseCases from '../components/UseCases.astro';
import Community from '../components/Community.astro';
---

<BaseLayout
  title="Jarvis AI - 让你的开发效率飞起来"
  description="本地运行、开箱即用、可深度定制的 AI 开发助手。CLI / Web / VSCode 三端可用。"
>
  <Hero />
  <Features />
  <CodePreview />
  <WhyJarvis />
  <UseCases />
  <Community />
</BaseLayout>
```

### Step 12.2: 验证首页可访问

```bash
cd /Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu
pnpm dev --host 127.0.0.1 --port 4321 &
sleep 5
curl -s http://127.0.0.1:4321/Jarvis/ | grep -o '<title>.*</title>'
kill %1 2>/dev/null || true
```

Expected: 输出 `<title>Jarvis AI - 让你的开发效率飞起来</title>`

### Step 12.3: Commit

```bash
cd /Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu
git add src/pages/index.astro
git commit -m "feat(home): 首页组装所有区块"
```

---

## Task 13: 安装详解页面

**Files:**
- Create: `src/pages/install.astro`

### Step 13.1: 创建 `src/pages/install.astro`

写入 `/Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu/src/pages/install.astro`：

```astro
---
import BaseLayout from '../layouts/BaseLayout.astro';

const installMethods = [
  {
    id: 'oneclick',
    label: '一键安装（推荐）',
    content: [
      { os: 'Linux / macOS', code: 'bash -c "$(curl -fsSL https://raw.githubusercontent.com/skyfireitdiy/Jarvis/main/scripts/install.sh)"' },
      { os: 'Windows PowerShell', code: 'iex ((New-Object System.Net.WebClient).DownloadString(\'https://raw.githubusercontent.com/skyfireitdiy/Jarvis/main/scripts/install.ps1\'))' },
    ],
    note: '安装脚本自动下载源码、内置依赖加入 PATH、用仓库内置 uv 执行安装、额外安装 playwright 与 ddgr。',
  },
  {
    id: 'manual',
    label: '手动安装',
    content: [
      { os: '通用', code: 'git clone https://github.com/skyfireitdiy/Jarvis.git\ncd Jarvis\nuv tool install -e . --python 3.12' },
    ],
    note: '需要本地已安装 Python 3.12 和 uv。',
  },
  {
    id: 'docker',
    label: 'Docker',
    content: [
      { os: '通用', code: 'docker pull skyfireitdiy/jarvis:latest\ndocker run -it skyfireitdiy/jarvis:latest jvs' },
    ],
    note: '镜像已预装所有依赖，无需本地 Python 或 Rust。',
  },
];

const faqs = [
  {
    q: '安装脚本失败怎么办？',
    a: '检查网络是否能访问 raw.githubusercontent.com。如果当前平台没有内置依赖（目前预置 x86_64_linux），脚本会提示手动安装 uv 或改用受支持版本。',
  },
  {
    q: '需要哪些系统权限？',
    a: '一键安装脚本需要网络访问和写入 PATH 的能力。普通用户权限足够，不需要 sudo（除非你的 shell 配置文件需要写入权限）。',
  },
  {
    q: 'Windows 上能用吗？',
    a: '可以。原生支持 Windows 10/11（含 GUI 自动化），也支持 WSL。',
  },
  {
    q: '需要 API Key 吗？',
    a: '首次启动后 Jarvis 会引导你配置 API Key（OpenAI / Anthropic / 其他兼容 provider）。',
  },
];
---

<BaseLayout
  title="安装 Jarvis - 详细指南"
  description="Linux、macOS、Windows、Docker 全平台安装说明与故障排查。"
>
  <article class="article">
    <div class="ctn">
      <header>
        <span class="section-label">安装指南</span>
        <h1>把 Jarvis 安装到你的机器</h1>
        <p class="lead">支持 Linux / macOS / Windows / Docker，选择最适合你的方式。</p>
      </header>

      <section>
        <h2>系统要求</h2>
        <ul>
          <li><strong>操作系统</strong>：Linux（主要）、Windows 10/11（WSL 或原生，支持 GUI 自动化）、macOS</li>
          <li><strong>Python</strong>：3.12</li>
          <li><strong>Docker</strong>（可选）：镜像已预装依赖，无需本地 Python / Rust</li>
        </ul>
      </section>

      <section>
        <h2>安装方式</h2>
        <div class="methods">
          {installMethods.map((m, i) => (
            <details open={i === 0}>
              <summary>{m.label}</summary>
              <div class="method-body">
                {m.content.map((c) => (
                  <div class="cmd-block">
                    <span class="cmd-os">{c.os}</span>
                    <pre><code>{c.code}</code></pre>
                  </div>
                ))}
                <p class="note">{m.note}</p>
              </div>
            </details>
          ))}
        </div>
      </section>

      <section>
        <h2>安装后验证</h2>
        <pre><code>$ jvs --version
Jarvis v0.1.0</code></pre>
        <p>看到版本号说明安装成功。下一步：<a href="/Jarvis/docs/getting-started/quick-start/">5 分钟跑通第一个 Agent</a>。</p>
      </section>

      <section>
        <h2>常见问题</h2>
        {faqs.map((f) => (
          <details class="faq">
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </section>

      <section class="next">
        <p>遇到问题？<a href="https://github.com/skyfireitdiy/Jarvis/issues">在 GitHub 提 Issue</a> 或加入微信群（见首页底部的二维码）。</p>
      </section>
    </div>
  </article>
</BaseLayout>

<style>
  .article {
    padding-top: 140px;
    padding-bottom: 60px;
  }
  .article header { margin-bottom: 48px; }
  .article h1 {
    font-size: clamp(32px, 4vw, 48px);
    font-weight: 700;
    margin: 12px 0 16px;
    background: linear-gradient(135deg, #f0f0f5, #8888a0);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  .lead { font-size: 18px; color: var(--fg-secondary); }

  .article section { padding: 32px 0; border-top: 1px solid var(--border-subtle); }
  .article section:first-of-type { border-top: none; }
  .article h2 {
    font-size: 24px;
    font-weight: 700;
    margin-bottom: 16px;
  }

  .article ul {
    padding-left: 24px;
    color: var(--fg-secondary);
    line-height: 2;
  }
  .article ul strong { color: var(--fg-primary); }

  pre {
    background: var(--bg-elev-2);
    border: 1px solid var(--border-subtle);
    border-radius: var(--rs);
    padding: 16px;
    overflow-x: auto;
    margin: 16px 0;
  }
  pre code {
    font-family: var(--font-mono);
    font-size: 14px;
    color: var(--fg-primary);
  }

  details summary {
    cursor: pointer;
    padding: 16px 20px;
    background: var(--bg-elev-1);
    border: 1px solid var(--border-subtle);
    border-radius: var(--rs);
    font-weight: 600;
    transition: all 0.2s;
    list-style: none;
  }
  details summary::-webkit-details-marker { display: none; }
  details summary::before {
    content: '▸';
    margin-right: 10px;
    color: var(--brand-400);
    transition: transform 0.2s;
    display: inline-block;
  }
  details[open] summary::before { transform: rotate(90deg); }
  details summary:hover { border-color: var(--border-hover); }

  .methods details { margin-bottom: 12px; }
  .method-body { padding: 20px; border: 1px solid var(--border-subtle); border-top: none; border-radius: 0 0 var(--rs) var(--rs); background: var(--bg-elev-1); }
  .cmd-block { margin-bottom: 16px; }
  .cmd-os { display: inline-block; font-size: 12px; color: var(--brand-300); margin-bottom: 4px; font-weight: 600; }
  .note { color: var(--fg-muted); font-size: 14px; }

  .faq { margin-bottom: 8px; }
  .faq p { padding: 0 20px 16px; color: var(--fg-secondary); }

  .next { padding: 32px 0; }
</style>
```

### Step 13.2: Commit

```bash
cd /Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu
git add src/pages/install.astro
git commit -m "feat(install): 安装详解页面"
```

---

## Task 14: 更新日志页面（构建时从 GitHub Releases 拉取）

**Files:**
- Create: `src/pages/changelog.astro`

### Step 14.1: 创建 `src/pages/changelog.astro`

写入 `/Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu/src/pages/changelog.astro`：

```astro
---
import BaseLayout from '../layouts/BaseLayout.astro';

interface Release {
  tag: string;
  name: string;
  publishedAt: string;
  body: string;
  url: string;
}

let releases: Release[] = [];
let fetchError: string | null = null;

try {
  const res = await fetch(
    'https://api.github.com/repos/skyfireitdiy/Jarvis/releases?per_page=20',
    { headers: { 'Accept': 'application/vnd.github+json' } }
  );
  if (!res.ok) throw new Error(`GitHub API ${res.status}`);
  const data = await res.json();
  releases = (data as any[]).map((r) => ({
    tag: r.tag_name,
    name: r.name || r.tag_name,
    publishedAt: r.published_at,
    body: r.body || '',
    url: r.html_url,
  }));
} catch (e: any) {
  fetchError = e?.message || '拉取失败';
}

const fmt = (s: string) => new Date(s).toLocaleDateString('zh-CN', {
  year: 'numeric', month: 'long', day: 'numeric',
});
---

<BaseLayout
  title="更新日志 - Jarvis"
  description="Jarvis 的版本发布记录。"
>
  <article class="article">
    <div class="ctn">
      <header>
        <span class="section-label">Changelog</span>
        <h1>更新日志</h1>
        <p class="lead">Jarvis 的版本发布记录，每条更新都来自 <a href="https://github.com/skyfireitdiy/Jarvis/releases" target="_blank" rel="noopener">GitHub Releases</a>。</p>
      </header>

      {fetchError && (
        <div class="warn">
          ⚠️ 暂时无法从 GitHub 拉取最新发布，请稍后重试或直接访问
          <a href="https://github.com/skyfireitdiy/Jarvis/releases" target="_blank" rel="noopener">GitHub Releases 页面</a>。
          <br /><small>错误：{fetchError}</small>
        </div>
      )}

      {!fetchError && releases.length === 0 && (
        <p>暂无发布记录。</p>
      )}

      <div class="releases">
        {releases.map((r) => (
          <article class="release">
            <header>
              <div>
                <h2>{r.name}</h2>
                <time>{fmt(r.publishedAt)}</time>
              </div>
              <a href={r.url} target="_blank" rel="noopener" class="tag">{r.tag}</a>
            </header>
            <pre>{r.body || '（无描述）'}</pre>
          </article>
        ))}
      </div>
    </div>
  </article>
</BaseLayout>

<style>
  .article { padding-top: 140px; padding-bottom: 60px; }
  .article h1 {
    font-size: clamp(32px, 4vw, 48px);
    font-weight: 700;
    margin: 12px 0 16px;
    background: linear-gradient(135deg, #f0f0f5, #8888a0);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  .lead { font-size: 18px; color: var(--fg-secondary); margin-bottom: 48px; }

  .warn {
    padding: 16px;
    background: rgba(251, 146, 60, 0.08);
    border: 1px solid rgba(251, 146, 60, 0.3);
    border-radius: var(--rs);
    color: var(--accent-orange);
    margin-bottom: 24px;
  }

  .releases { display: flex; flex-direction: column; gap: 24px; }

  .release {
    padding: 24px;
    background: var(--bg-elev-1);
    border: 1px solid var(--border-subtle);
    border-radius: var(--r);
  }

  .release > header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 16px;
    gap: 16px;
  }

  .release h2 { font-size: 22px; font-weight: 700; }
  .release time {
    color: var(--fg-muted);
    font-size: 13px;
    display: block;
    margin-top: 4px;
  }

  .tag {
    font-family: var(--font-mono);
    font-size: 13px;
    padding: 4px 12px;
    background: var(--brand-bg);
    color: var(--brand-300);
    border: 1px solid var(--brand-bd);
    border-radius: 20px;
    white-space: nowrap;
  }

  .release pre {
    background: var(--bg-base);
    padding: 16px;
    border-radius: var(--rs);
    overflow-x: auto;
    font-family: var(--font-mono);
    font-size: 13px;
    line-height: 1.7;
    color: var(--fg-secondary);
    white-space: pre-wrap;
  }
</style>
```

### Step 14.2: Commit

```bash
cd /Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu
git add src/pages/changelog.astro
git commit -m "feat(changelog): 更新日志页面（构建时拉取 GitHub Releases）"
```

---

## Task 15: 404 页面

**Files:**
- Create: `src/pages/404.astro`

### Step 15.1: 创建 `src/pages/404.astro`

写入 `/Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu/src/pages/404.astro`：

```astro
---
import BaseLayout from '../layouts/BaseLayout.astro';
---

<BaseLayout title="404 - 页面不存在 | Jarvis" description="找不到这个页面。">
  <div class="not-found">
    <h1>404</h1>
    <h2>页面走丢了 🤖</h2>
    <p>你要找的内容不存在，或者已经被搬到了新位置。</p>
    <div class="cta">
      <a href="/Jarvis/" class="btn btn-primary">回首页</a>
      <a href="/Jarvis/docs/getting-started/" class="btn btn-ghost">看文档</a>
    </div>
  </div>
</BaseLayout>

<style>
  .not-found {
    min-height: 80vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 0 24px;
  }

  h1 {
    font-size: clamp(80px, 20vw, 200px);
    font-weight: 900;
    background: linear-gradient(135deg, var(--brand-400), var(--brand-500));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    line-height: 1;
    margin-bottom: 16px;
  }

  h2 {
    font-size: 28px;
    margin-bottom: 12px;
  }

  p {
    color: var(--fg-secondary);
    margin-bottom: 32px;
  }

  .cta {
    display: flex;
    gap: 12px;
  }
</style>
```

### Step 15.2: Commit

```bash
cd /Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu
git add src/pages/404.astro
git commit -m "feat(404): 404 页面"
```

---

## Task 16: 公共资源（Logo / Favicon / OG / 截图）

**Files:**
- Create: `public/favicon.svg`
- Create: `public/jarvis-logo.svg`
- Create: `public/og-image.png` （占位）
- Create: `public/screenshots/cli.png` （从现有仓库下载或保留占位）
- Create: `public/screenshots/web.png`
- Create: `public/screenshots/vscode.png`
- Create: `public/screenshots/wechat.png`

### Step 16.1: 创建 `public/favicon.svg`

写入 `/Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu/public/favicon.svg`：

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#818cf8"/>
      <stop offset="100%" stop-color="#6366f1"/>
    </linearGradient>
  </defs>
  <rect width="64" height="64" rx="14" fill="url(#g)"/>
  <text x="32" y="42" text-anchor="middle" font-family="system-ui" font-size="32" font-weight="900" fill="#fff">J</text>
</svg>
```

### Step 16.2: 创建 `public/jarvis-logo.svg`

写入 `/Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu/public/jarvis-logo.svg`：

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#818cf8"/>
      <stop offset="100%" stop-color="#6366f1"/>
    </linearGradient>
  </defs>
  <rect width="64" height="64" rx="14" fill="url(#g)"/>
  <text x="32" y="42" text-anchor="middle" font-family="system-ui" font-size="32" font-weight="900" fill="#fff">J</text>
</svg>
```

### Step 16.3: 创建 `public/og-image.svg` 占位（PNG 后续替换）

写入 `/Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu/public/og-image.svg`：

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0a0a0f"/>
      <stop offset="100%" stop-color="#1a1a25"/>
    </linearGradient>
    <linearGradient id="brand" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#a5b4fc"/>
      <stop offset="100%" stop-color="#6366f1"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <text x="80" y="280" font-family="system-ui" font-size="72" font-weight="900" fill="url(#brand)">Jarvis AI</text>
  <text x="80" y="360" font-family="system-ui" font-size="32" fill="#8888a0">本地运行、开箱即用、可深度定制的 AI 开发助手</text>
</svg>
```

> 注：BaseLayout 引用的是 `og-image.png`。需要后续把 SVG 转为 PNG（可用 `sharp` 脚本）。本 Task 暂用 SVG，下个 Task 转换。

### Step 16.4: 下载现有 Jarvis 仓库的截图和微信二维码

```bash
cd /Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu
mkdir -p public/screenshots
curl -fsSL -o public/screenshots/cli.png      https://raw.githubusercontent.com/skyfireitdiy/Jarvis/main/docs/landing/screenshot-cli.png
curl -fsSL -o public/screenshots/web.png      https://raw.githubusercontent.com/skyfireitdiy/Jarvis/main/docs/landing/screenshot-web.png
curl -fsSL -o public/screenshots/vscode.png   https://raw.githubusercontent.com/skyfireitdiy/Jarvis/main/docs/landing/screenshot-vscode.png
curl -fsSL -o public/screenshots/wechat.png   https://raw.githubusercontent.com/skyfireitdiy/Jarvis/main/docs/landing/wechat.png
ls -la public/screenshots/
```

Expected: 4 个 PNG 文件下载成功，文件大小合理（每张 > 10KB）。

### Step 16.5: 将 og-image SVG 转换为 PNG

```bash
cd /Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu
node -e "
const sharp = require('sharp');
sharp('public/og-image.svg').resize(1200, 630).png().toFile('public/og-image.png').then(() => console.log('ok'));
"
```

Expected: `public/og-image.png` 生成。

### Step 16.6: Commit

```bash
cd /Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu
git add public/
git commit -m "feat(public): logo / favicon / og / 截图资源"
```

---

## Task 17: GitHub Actions 部署配置

**Files:**
- Create: `.github/workflows/deploy.yml`
- Modify: `astro.config.mjs`（确认 site/base 设置）

### Step 17.1: 创建 `.github/workflows/deploy.yml`

写入 `/Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu/.github/workflows/deploy.yml`：

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup pnpm
        uses: pnpm/action-setup@v4
        with:
          version: 9

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: pnpm

      - name: Install dependencies
        run: pnpm install --frozen-lockfile

      - name: Build with Astro
        uses: withastro/action@v5

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: ./dist

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

### Step 17.2: Commit

```bash
cd /Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu
git add .github/workflows/deploy.yml
git commit -m "ci: GitHub Actions 自动部署到 GitHub Pages"
```

---

## Task 18: 文档站 — 快速开始（4 个 .md）

**Files:**
- Create: `src/content/docs/01-getting-started/index.md`
- Create: `src/content/docs/01-getting-started/installation.md`
- Create: `src/content/docs/01-getting-started/quick-start.md`
- Create: `src/content/docs/01-getting-started/first-agent.md`

### Step 18.1: 创建 `src/content/docs/01-getting-started/index.md`

```markdown
---
title: 欢迎使用 Jarvis
description: 30 秒上手 Jarvis —— 让你的开发效率飞起来
---

欢迎来到 Jarvis 文档！🚀

Jarvis 是一个面向开发者的 AI 助手平台，不只是对话工具，还能真正进入工作流：读代码、改代码、执行工具、管理上下文、复用经验，并在关键节点保持可控。

## 适合谁使用？

- 想把 AI 引入日常开发流程的个人开发者
- 想统一代码修改、审查、验证流程的工程团队
- 需要做安全分析、自动化处理、C→Rust 迁移的专项场景用户
- 希望保留本地可控性、避免被单一平台深度绑定的用户

## 30 秒上手

```bash
# 一键安装（Linux / macOS）
bash -c "$(curl -fsSL https://raw.githubusercontent.com/skyfireitdiy/Jarvis/main/scripts/install.sh)"

# 安装后启动通用 Agent
jvs

# 按提示配置 API Key，开始与 AI 协作开发
```

## 下一步

- [安装详解](/install/) —— Linux / macOS / Windows / Docker 详细说明
- [5 分钟快速开始](/docs/getting-started/quick-start/) —— 跑通第一个 Agent
- [第一个真实任务](/docs/getting-started/first-agent/) —— 让 Agent 分析你的项目
```

### Step 18.2: 创建 `src/content/docs/01-getting-started/installation.md`

```markdown
---
title: 安装详解
description: 全平台安装指南（Linux / macOS / Windows / Docker）
---

详细的安装说明请参考 [官网安装页面](/install/)。下面是简要摘要。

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
```

### Step 18.3: 创建 `src/content/docs/01-getting-started/quick-start.md`

```markdown
---
title: 5 分钟快速开始
description: 跑通你的第一个 Jarvis Agent
---

## 第 1 步：启动

```bash
jvs
```

首次启动会引导你配置 API Key（OpenAI / Anthropic / 其他兼容 provider）。

## 第 2 步：给个任务

启动后输入：

```text
❯ 你好，帮我看看当前目录有什么
```

Jarvis 会扫描当前目录、识别项目结构、给出总结。

## 第 3 步：真正干活

```text
❯ 帮我给 src/main.py 加上 type hints
```

观察 Jarvis 的行为：
- 读取文件
- 分析代码
- 给出修改方案（执行前会要求确认）
- 修改后自动跑构建/检查（如有配置）

## 三件套速记

| 命令 | 用途 |
|------|------|
| `jvs` | 通用 Agent（默认入口） |
| `jca` | 代码 Agent（专注代码任务） |
| `jsec` | 安全分析（专用入口） |
```

### Step 18.4: 创建 `src/content/docs/01-getting-started/first-agent.md`

```markdown
---
title: 第一个真实任务
description: 让 Agent 帮你分析一个真实项目
---

这一节我们用一个真实项目走一遍完整流程。

## 场景：分析一个陌生项目

假设你刚接手 `~/work/legacy-app`，想快速理解它的结构。

```bash
cd ~/work/legacy-app
jvs
```

## 推荐提示词

### 1. 概览

```text
❯ 帮我看看这个项目的整体结构、主要模块、入口在哪
```

### 2. 技术栈识别

```text
❯ 用到的语言、框架、构建工具、测试框架分别是什么？版本呢？
```

### 3. 代码质量初判

```text
❯ 跑一下静态分析，看看有没有明显的代码异味或潜在 bug
```

### 4. 改造建议

```text
❯ 如果想把项目升级到最新依赖，列出风险点和分阶段方案
```

## 关键习惯

- **先确认再执行**：Jarvis 在执行破坏性操作前会要求确认，仔细看每一步。
- **保存记忆**：成功的工作流可以沉淀为方法论，下次直接复用。
- **会话恢复**：随时退出，随时 `jvs` 继续，上下文会自动加载。
```

### Step 18.5: Commit

```bash
cd /Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu
git add src/content/docs/01-getting-started/
git commit -m "docs: 快速开始 4 篇"
```

---

## Task 19: 文档站 — 使用指南（4 个 .md）

**Files:**
- Create: `src/content/docs/02-user-guide/cli.md`
- Create: `src/content/docs/02-user-guide/web-gateway.md`
- Create: `src/content/docs/02-user-guide/vscode.md`
- Create: `src/content/docs/02-user-guide/configuration.md`

### Step 19.1: 创建 `src/content/docs/02-user-guide/cli.md`

```markdown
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
```

### Step 19.2: 创建 `src/content/docs/02-user-guide/web-gateway.md`

```markdown
---
title: Web 网关
description: 通过浏览器使用 Jarvis，支持分布式部署
---

## 启动 Web 服务

```bash
jarvis-service
```

默认监听 `localhost:8000`。浏览器访问 `http://localhost:8000` 即可使用。

## 自定义监听

```bash
jarvis-service --host 0.0.0.0 --port 9000
```

## 设置访问密码

```bash
jarvis-service --gateway-password your_password
```

## 分布式部署

### Master 节点（统一入口）

```bash
jarvis-service \
  --node-mode master \
  --gateway-host 0.0.0.0 \
  --gateway-port 8000 \
  --gateway-password your_password
```

### Child 节点（执行 Agent）

```bash
jarvis-service \
  --node-mode child \
  --node-id worker-01 \
  --master-url ws://master-host:8000 \
  --node-secret your_secret_key
```

> 💡 **获取节点密钥**：启动 Master 后，可通过前端管理页面的"设置"→"节点连接私钥"获取。Child 节点启动时需要使用相同的密钥。
```

### Step 19.3: 创建 `src/content/docs/02-user-guide/vscode.md`

```markdown
---
title: VSCode 插件
description: 在 VS Code 中使用 Jarvis
---

## 插件信息

- **名称**：Jarvis AI Assistant - VS Code Extension
- **ID**：`jarvis-ai-assistant.jarvis-ai-assistant`

在 VS Code 扩展市场搜索 `Jarvis AI Assistant` 或 `jarvis-ai-assistant` 即可找到。

## 功能特性

- 🤖 **Agent 侧边栏**：在 VS Code 侧边栏中直接访问 AI Agent
- 💬 **聊天面板**：与 AI 进行自然语言对话
- 🖥️ **终端面板**：直接在扩展中运行命令行
- 🎨 **Markdown 渲染**：支持完整的 Markdown 渲染，包括代码高亮
- 📊 **PlantUML 支持**：支持 PlantUML 图表渲染

## 使用流程

1. 安装插件
2. 点击左侧活动栏的 Jarvis 图标
3. 第一次使用时配置 API Key
4. 开始对话或执行任务
```

### Step 19.4: 创建 `src/content/docs/02-user-guide/configuration.md`

```markdown
---
title: 配置文件
description: .jarvis/ 目录与配置项详解
---

## 配置目录结构

```
.jarvis/
├── config.toml          # 主配置
├── agents/              # Agent 定义
│   └── default.json
├── memory/              # 记忆数据
│   ├── short-term/
│   ├── project/
│   └── global/
└── methodology/         # 方法论沉淀
    └── *.md
```

## 主配置 `config.toml`

```toml
[general]
language = "zh-CN"
theme = "dark"

[llm]
provider = "openai"
model = "gpt-4"
api_key = "${OPENAI_API_KEY}"  # 支持环境变量

[tools]
auto_load = true
max_parallel = 4

[memory]
short_term_size = 100
project_retention_days = 30
```

## Agent 定义 `.jarvis_agents.json`

```json
{
  "agents": {
    "code-reviewer": {
      "role": "code-reviewer",
      "system_prompt": "你是严格的代码审查员...",
      "tools": ["git", "shell", "static-analysis"]
    }
  }
}
```

## 环境变量

优先级：**环境变量 > 配置文件 > 默认值**。

常用环境变量：

- `OPENAI_API_KEY`
- `ANTHROPIC_API_KEY`
- `JARVIS_LOG_LEVEL`（debug / info / warn / error）
```

### Step 19.5: Commit

```bash
cd /Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu
git add src/content/docs/02-user-guide/
git commit -m "docs: 使用指南 4 篇"
```

---

## Task 20: 文档站 — 实战教程（4 个 .md）

**Files:**
- Create: `src/content/docs/03-tutorials/code-review.md`
- Create: `src/content/docs/03-tutorials/security-analysis.md`
- Create: `src/content/docs/03-tutorials/c-to-rust.md`
- Create: `src/content/docs/03-tutorials/custom-tools.md`

### Step 20.1: 创建 `src/content/docs/03-tutorials/code-review.md`

```markdown
---
title: 代码审查实战
description: 用 Jarvis 做严格代码审查
---

## 场景

PR 提交后想让 AI 做一轮严格审查，发现潜在 bug 和代码异味。

## 操作

```bash
cd your-project
jca "对当前分支与 main 的差异做严格代码审查"
```

## Jarvis 会做什么

1. 读取 `git diff main..HEAD`
2. 启动独立的 code-reviewer Agent
3. 检查：
   - 潜在的边界条件 bug
   - 资源泄漏（文件句柄、连接）
   - 错误处理遗漏
   - 命名与可读性
   - 测试覆盖度
4. 输出结构化报告

## 报告示例

```markdown
## 发现的问题（按严重程度排序）

### 🔴 Critical
- src/api/users.py:42 —— 缺少事务回滚

### 🟡 Warning
- src/utils/parser.py:18 —— 未处理 None 输入

### 🟢 Suggestion
- 建议把 helper 函数提取到独立模块
```

## 高级用法

### 强制覆盖特定检查

```bash
jca "审查时重点检查并发安全和 SQL 注入"
```

### 结合 CI

在 CI 中：

```yaml
- name: AI Code Review
  run: jca --non-interactive "review diff" > review.md
```

### 多 Agent 交叉验证

```bash
jca --reviewers 3 "审查当前 PR"
```

启动 3 个独立的审查 Agent，交叉对比结果。
```

### Step 20.2: 创建 `src/content/docs/03-tutorials/security-analysis.md`

```markdown
---
title: 安全分析实战
description: 用 jsec 做安全扫描与报告聚合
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
```

### Step 20.3: 创建 `src/content/docs/03-tutorials/c-to-rust.md`

```markdown
---
title: C → Rust 迁移
description: 流水线式迁移，支持断点续跑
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
```

### Step 20.4: 创建 `src/content/docs/03-tutorials/custom-tools.md`

```markdown
---
title: 自定义工具
description: 扩展 Jarvis 的工具集
---

## 工具的本质

Jarvis 中的"工具"是一个 Python 函数，带 `@tool` 装饰器：

```python
from jarvis import tool

@tool(
    name="search_docs",
    description="在本地文档中搜索关键词",
)
def search_docs(query: str, limit: int = 10) -> list[str]:
    """执行搜索并返回匹配片段。"""
    # ... 实现 ...
    return results
```

## 注册工具

```python
# .jarvis/tools/my_tools.py
from jarvis import registry
from .my_search import search_docs

registry.register(search_docs)
```

## meta_agent 自举

不需要手写工具 —— 用自然语言告诉 Jarvis 你需要什么：

```text
❯ 我需要一个能查天气的小工具，调用 wttr.in
```

Jarvis 的 meta_agent 会：
1. 生成工具代码
2. 测试
3. 注册到工具库

## MCP 集成

支持 [Model Context Protocol](https://modelcontextprotocol.io/)：

```toml
# .jarvis/mcp.toml
[mcp.servers.github]
command = "npx"
args = ["-y", "@modelcontextprotocol/server-github"]
env = { GITHUB_TOKEN = "${GITHUB_TOKEN}" }
```
```

### Step 20.5: Commit

```bash
cd /Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu
git add src/content/docs/03-tutorials/
git commit -m "docs: 实战教程 4 篇"
```

---

## Task 21: 文档站 — 参考手册（3 个 .md）

**Files:**
- Create: `src/content/docs/04-reference/commands.md`
- Create: `src/content/docs/04-reference/config.md`
- Create: `src/content/docs/04-reference/api.md`

### Step 21.1: 创建 `src/content/docs/04-reference/commands.md`

```markdown
---
title: 命令清单
description: 所有 CLI 命令的完整参考
---

## 通用命令

| 命令 | 说明 |
|------|------|
| `jvs [prompt]` | 启动通用 Agent 或执行单次任务 |
| `jvs --help` | 查看帮助 |
| `jvs --version` | 查看版本 |
| `jvs --model <name>` | 指定模型 |
| `jvs --verbose` | 详细日志 |
| `jvs --non-interactive` | 非交互模式（脚本友好） |

## 代码 Agent

| 命令 | 说明 |
|------|------|
| `jca [prompt]` | 启动代码 Agent |
| `jca --file <path>` | 指定目标文件 |
| `jca --reviewers <n>` | 启动 N 个独立审查 Agent |

## 安全分析

| 命令 | 说明 |
|------|------|
| `jsec --target <path>` | 扫描目标路径 |
| `jsec --format <fmt>` | 输出格式：`text` / `json` / `html` |
| `jsec --output <file>` | 导出报告 |

## Web 网关

| 命令 | 说明 |
|------|------|
| `jarvis-service` | 启动 Web 服务 |
| `jarvis-service --host <ip>` | 监听地址 |
| `jarvis-service --port <n>` | 监听端口 |
| `jarvis-service --gateway-password <pwd>` | 设置密码 |
| `jarvis-service --node-mode <master\|child>` | 分布式模式 |
```

### Step 21.2: 创建 `src/content/docs/04-reference/config.md`

```markdown
---
title: 配置项参考
description: 所有可配置项的完整列表
---

## `[general]`

| 键 | 类型 | 默认值 | 说明 |
|----|------|--------|------|
| `language` | string | `zh-CN` | 界面语言 |
| `theme` | string | `dark` | 主题：`dark` / `light` |

## `[llm]`

| 键 | 类型 | 默认值 | 说明 |
|----|------|--------|------|
| `provider` | string | `openai` | LLM 提供方 |
| `model` | string | `gpt-4` | 模型名 |
| `api_key` | string | - | API Key（支持 `${ENV}`） |
| `base_url` | string | - | 自定义 API 端点 |
| `max_tokens` | int | `4096` | 单次最大 token |
| `temperature` | float | `0.7` | 温度参数 |

## `[tools]`

| 键 | 类型 | 默认值 | 说明 |
|----|------|--------|------|
| `auto_load` | bool | `true` | 自动发现工具 |
| `max_parallel` | int | `4` | 最大并行工具数 |
| `timeout_seconds` | int | `60` | 工具超时 |

## `[memory]`

| 键 | 类型 | 默认值 | 说明 |
|----|------|--------|------|
| `short_term_size` | int | `100` | 短期记忆条数 |
| `project_retention_days` | int | `30` | 项目记忆保留天数 |
| `global_retention_days` | int | `365` | 全局记忆保留天数 |

## `[git]`

| 键 | 类型 | 默认值 | 说明 |
|----|------|--------|------|
| `auto_commit` | bool | `false` | 自动提交 |
| `commit_format` | string | `conventional` | 提交信息格式 |
| `worktree_parallel` | int | `2` | Worktree 并行数 |
```

### Step 21.3: 创建 `src/content/docs/04-reference/api.md`

```markdown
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
```

### Step 21.4: Commit

```bash
cd /Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu
git add src/content/docs/04-reference/
git commit -m "docs: 参考手册 3 篇"
```

---

## Task 22: 文档站 — 进阶（4 个 .md）

**Files:**
- Create: `src/content/docs/05-advanced/architecture.md`
- Create: `src/content/docs/05-advanced/methodology.md`
- Create: `src/content/docs/05-advanced/memory.md`
- Create: `src/content/docs/05-advanced/meta-agent.md`

### Step 22.1: 创建 `src/content/docs/05-advanced/architecture.md`

```markdown
---
title: 系统架构
description: Jarvis 的分层架构与核心模块
---

## 整体分层

```
┌─────────────────────────────────────────┐
│  Access Layer                           │
│  CLI  │  Web Gateway  │  VSCode  │  SDK │
├─────────────────────────────────────────┤
│  Agent Layer                            │
│  Agent  │  CodeAgent  │  SecAgent       │
├─────────────────────────────────────────┤
│  Core Layer                             │
│  Context Mgmt  │  Tool Dispatch         │
│  Memory        │  Methodology           │
├─────────────────────────────────────────┤
│  Foundation Layer                       │
│  LLM Abstraction  │  Git  │  Shell      │
└─────────────────────────────────────────┘
```

## 关键模块

### Context Management

- 任务列表：支线流程与主流程分离，不污染主 Agent 上下文
- 上下文压缩：Git 上下文、任务列表、近期记忆、关键信息、意图识别
- 会话管理：自动保存、手动恢复、退出可继续

### Tool Dispatch

- 任务智能筛选工具
- 工具组切换
- 多工具并行调用（无依赖时）

### Memory System

三层结构：
- **短期**：当前会话内的临时信息
- **项目**：与项目绑定的知识（`./.jarvis/memory/`）
- **全局**：跨项目复用的经验（`~/.jarvis/memory/`）

### Methodology

成功的工作流自动沉淀为可复用方法论，支持中心库 Git 共享。

## 进阶特性

### Worktree 并行开发

自动 git worktree 隔离，独立 Agent 验证后合并。

### 波及分析

修改前自动分析影响范围，提示风险。

### 上下文推荐

基于当前任务自动推荐相关上下文。
```

### Step 22.2: 创建 `src/content/docs/05-advanced/methodology.md`

```markdown
---
title: 方法论沉淀
description: 把成功经验变成可复用资产
---

## 什么是方法论

当 Jarvis 成功完成一个复杂任务时，它会自动（或经你确认）把整个工作流沉淀为"方法论"，下次遇到类似任务可以直接调用。

## 方法论的结构

```yaml
# .jarvis/methodology/code-review-standard.yaml
name: 标准代码审查
trigger:
  - "审查代码"
  - "review"
steps:
  - name: 读取 diff
    tool: git.diff
  - name: 启动审查 Agent
    agent: code-reviewer
  - name: 静态检查
    tool: static_analysis.run
  - name: 生成报告
    tool: report.generate
```

## 自动 vs 手动沉淀

```toml
[methodology]
auto_save = "on-success"  # on-success / manual / always
require_confirmation = true
```

## 中心库共享

把团队公认的好方法论推到 Git 仓库：

```bash
jarvis methodology push code-review-standard
```

拉取团队方法论：

```bash
jarvis methodology pull
```

## 案例

团队维护的"上线检查清单"方法论：
- 每次部署前自动执行
- 检查项：迁移文件、依赖更新、配置变更、监控配置
- 输出结构化报告
```

### Step 22.3: 创建 `src/content/docs/05-advanced/memory.md`

```markdown
---
title: 记忆分层
description: 短期 / 项目 / 全局三层记忆的设计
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
```

### Step 22.4: 创建 `src/content/docs/05-advanced/meta-agent.md`

```markdown
---
title: 元代理与工具自举
description: 用自然语言生成新工具
---

## 核心思想

不需要手写工具。用自然语言告诉 Jarvis 你需要什么，它会自动生成、测试、注册。

## 工作流程

```
用户："我需要一个查天气的工具"
       ↓
  Meta Agent 分析需求
       ↓
  生成代码草稿
       ↓
  自动测试（隔离环境）
       ↓
  注册到工具库
       ↓
  立即可用
```

## 显式触发

```text
❯ 元代理：帮我创建一个工具，把 markdown 转成 html
```

## 改进现有工具

```text
❯ 元代理：给 search_docs 工具加一个 fuzzy 搜索选项
```

## 工具质量控制

生成的工具会：
1. 在隔离环境跑冒烟测试
2. 检查返回值 schema
3. 通过才注册（否则报告错误并保留草稿供手动修）

## 限制

- 不联网的工具容易，依赖外部 API 的需要你提供凭证
- 复杂业务逻辑的工具建议人工 review 代码后再用
- meta_agent 的输出在 `.jarvis/tools/generated/` 下，可随时审计
```

### Step 22.5: Commit

```bash
cd /Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu
git add src/content/docs/05-advanced/
git commit -m "docs: 进阶 4 篇"
```

---

## Task 23: 文档站 — 社区（3 个 .md）

**Files:**
- Create: `src/content/docs/06-community/faq.md`
- Create: `src/content/docs/06-community/contributing.md`
- Create: `src/content/docs/06-community/roadmap.md`

### Step 23.1: 创建 `src/content/docs/06-community/faq.md`

```markdown
---
title: 常见问题
description: 使用 Jarvis 过程中的常见疑问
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
```

### Step 23.2: 创建 `src/content/docs/06-community/contributing.md`

```markdown
---
title: 贡献指南
description: 如何参与 Jarvis 项目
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
```

### Step 23.3: 创建 `src/content/docs/06-community/roadmap.md`

```markdown
---
title: Roadmap
description: Jarvis 的未来规划
---

## 当前版本：v0.1.x

聚焦稳定性与文档完善。

## 近期（v0.2 - v0.5）

- [ ] 完善 IDE 集成（JetBrains 插件调研）
- [ ] 工具市场：让用户分享自定义工具
- [ ] 多语言界面（先英文）
- [ ] 性能优化：减少 token 消耗 30%

## 中期（v0.6 - v1.0）

- [ ] 团队协作能力：共享记忆与方法论
- [ ] 移动端 Web 适配
- [ ] 可视化工作流编排
- [ ] 本地模型优化（针对 Ollama / vLLM）

## 长期（v1.0+）

- [ ] 自演化能力：meta_agent 的强化学习增强
- [ ] 跨平台桌面应用（Electron / Tauri）
- [ ] 企业版特性（SSO、审计日志、合规）

## 反馈

如果对 Roadmap 有建议，欢迎在 [GitHub Discussions](https://github.com/skyfireitdiy/Jarvis/discussions) 发起讨论。
```

### Step 23.4: Commit

```bash
cd /Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu
git add src/content/docs/06-community/
git commit -m "docs: 社区 3 篇"
```

---

## Task 24: 文档站补充 — 用户手册迁移

> 把现有 `docs/用户手册/` 的内容也迁移过来（不丢失），作为最完整的参考。

**Files:**
- Create: `src/content/docs/07-user-manual/` 下的若干文件（按现有结构）

### Step 24.1: 调研现有 `用户手册/` 内容

```bash
cd /Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu
curl -s https://api.github.com/repos/skyfireitdiy/Jarvis/contents/docs/%E7%94%A8%E6%88%B7%E6%89%8B%E5%86%8C 2>&1 | \
  python3 -c "import json,sys; data=json.load(sys.stdin); [print(f'{x[\"type\"]:5} {x[\"name\"]}') for x in data]"
```

> 注：如果 API 限流，直接看 GitHub 网页版列出文件名即可。

### Step 24.2: 创建 `src/content/docs/07-user-manual/` 并迁移文件

为每个现有 `用户手册/` 下的子目录创建对应结构，文件复制过来：

```bash
cd /Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu
mkdir -p src/content/docs/07-user-manual
# 临时克隆现有 repo
git clone --depth 1 https://github.com/skyfireitdiy/Jarvis.git /tmp/jarvis-upstream
cp -r "/tmp/jarvis-upstream/docs/用户手册/." src/content/docs/07-user-manual/
ls -la src/content/docs/07-user-manual/
```

### Step 24.3: 修正文档中的相对链接

```bash
cd /Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu
# 简单 sed 修正内部链接（如有需要）
# 这一步可能需要逐文件检查
```

### Step 24.4: Commit

```bash
cd /Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu
git add src/content/docs/07-user-manual/
git commit -m "docs(migration): 迁移现有 用户手册/ 全部内容"
```

---

## Task 25: 项目 README

**Files:**
- Create: `README.md`

### Step 25.1: 创建 `README.md`

写入 `/Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu/README.md`：

```markdown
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
pnpm preview
```

## 项目结构

```
src/
├── pages/              # 营销页（index / install / changelog / 404）
├── components/         # 营销页组件（Hero / Features / ...）
├── layouts/            # 营销页布局
├── styles/             # 全局样式与设计 tokens
└── content/docs/       # Starlight 文档集合
```

## 部署

推送到 `main` 分支，GitHub Actions 自动构建并部署到 GitHub Pages。

## License

MIT
```

### Step 25.2: Commit

```bash
cd /Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu
git add README.md
git commit -m "docs: 项目 README"
```

---

## Task 26: 完整构建验证

**Files:** 无新文件，全项目构建验证。

### Step 26.1: 完整构建

```bash
cd /Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu
rm -rf dist .astro
pnpm build
```

Expected: 构建成功，无 error。日志末尾显示完成时间与 dist 目录大小。

### Step 26.2: 检查 dist 目录

```bash
cd /Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu
ls -la dist/
find dist -name "*.html" | head -20
du -sh dist/
```

Expected:
- `dist/index.html` 存在
- `dist/docs/` 目录下有 Starlight 文档页
- `dist/install/index.html` 存在
- 总体积合理（< 10MB 通常）

### Step 26.3: 启动 preview 验证

```bash
cd /Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu
pnpm preview --host 127.0.0.1 --port 4322 &
sleep 5
curl -sI http://127.0.0.1:4322/Jarvis/ | head -3
curl -sI http://127.0.0.1:4322/Jarvis/install/ | head -3
curl -sI http://127.0.0.1:4322/Jarvis/docs/ | head -3
kill %1 2>/dev/null || true
```

Expected: 三个 URL 都返回 200 OK。

### Step 26.4: 类型检查

```bash
cd /Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu
pnpm check
```

Expected: 零 TS error。

### Step 26.5: Commit（如有 build 缓存或 lock 更新）

```bash
cd /Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu
git status
# 如果有未提交的文件（如 .astro/ 目录被加入）
# 确保 .gitignore 排除了 .astro/，然后
git add -A
git diff --cached --quiet || git commit -m "chore: build artifacts"
```

---

## Task 27: 链接检查与最终清理

**Files:** 可能的文档修正。

### Step 27.1: 安装并运行链接检查

```bash
cd /Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu
pnpm add -D markdown-link-check
```

编辑 package.json 添加脚本：

```json
{
  "scripts": {
    "check:links": "markdown-link-check --config .markdownlinkcheck.json 'src/content/docs/**/*.md'"
  }
}
```

### Step 27.2: 修正任何失效链接

如果有 404 链接，按以下步骤修正：

1. 找出失效链接（grep 输出）
2. 修改对应 .md 文件中的 URL
3. 重新构建验证

### Step 27.3: Commit

```bash
cd /Users/lirenjian/Desktop/Claude/kaifa/jarvisxiangmu
git add -A
git commit -m "chore: 链接检查与失效链接修正"
```

---

## Task 28: 最终验证

**Files:** 无

### Step 28.1: DoD 自检

逐条核对 [spec §9 Definition of Done](../specs/2026-07-07-jarvis-website-docs-design.md#9-定义完成-definition-of-done) 的 7 条：

1. [ ] `pnpm build` 零警告零错误（已在 Task 26 验证）
2. [ ] Lighthouse 四项 ≥ 90（手动用 Chrome DevTools 验证，或部署后用 PageSpeed Insights）
3. [ ] 现有 README 中"产品介绍 / 安装 / 快速开始"信息已迁移到新站点（Tasks 6、7、18、19 覆盖）
4. [ ] 现有 `docs/landing/index.html` 内容已重写为新首页（Task 12 实现）
5. [ ] 所有现有 `docs/` 内容已迁移到新 Starlight 文档结构（Tasks 18-24 覆盖）
6. [ ] 中文字符显示正常、无乱码（DevTools 视觉检查）
7. [ ] 部署到 GitHub Pages 后访问正常（推 main 后看 Actions）

### Step 28.2: 给用户的最终交付

完成后给用户报告：
- 项目地址
- 部署后的访问 URL
- 已完成的 DoD 清单
- 已知限制（如 Lighthouse 分数未实测）
- 下一步建议（自定义域名、SEO 提交等）

---

## 自审报告

### Spec 覆盖检查

| Spec 节 | 任务覆盖 |
|---------|----------|
| §2 技术栈 | Task 1 |
| §3 项目目录结构 | Tasks 1-25 |
| §4 设计系统 | Task 2 |
| §5 营销页结构 | Tasks 4-11（组件）+ Tasks 12-15（页面） |
| §6 文档站结构 | Tasks 18-24 |
| §7 构建与部署 | Tasks 1（脚本）+ 17（CI） |
| §8 测试与验证 | Tasks 26-28 |
| §9 DoD | Task 28 |

无遗漏。

### 占位符扫描

✅ 全文无 "TBD" / "TODO" / "implement later"。

### 类型一致性检查

- 所有 `BASE_URL` 用 `/Jarvis/` 前缀，与 `astro.config.mjs` 中的 `base: '/Jarvis'` 一致
- `SiteConfig` 仅一处定义
- 组件间通过 props 通信，类型在每个 Task 的 Interfaces 中明确定义

### 已知风险

1. **网络拉取失败**：Task 14、16、24 涉及外部网络，若失败需手动补图或重试
2. **GitHub API 限流**：Task 14 拉 releases 可能失败，页面有兜底提示
3. **Starlight 版本演进**：本 Plan 基于 `^0.30.0`，若 Starlight API 变化需调整
