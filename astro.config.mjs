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
      social: {
        github: 'https://github.com/skyfireitdiy/Jarvis',
      },
      sidebar: [
        { label: '快速开始', autogenerate: { directory: '01-getting-started' } },
        { label: '使用指南', autogenerate: { directory: '02-user-guide' } },
        { label: '实战教程', autogenerate: { directory: '03-tutorials' } },
        { label: '参考手册', autogenerate: { directory: '04-reference' } },
        { label: '进阶',     autogenerate: { directory: '05-advanced' } },
        { label: '社区',     autogenerate: { directory: '06-community' } },
        { label: '用户手册（完整版）', autogenerate: { directory: '07-user-manual' } },
      ],
      lastUpdated: true,
      editLink: {
        baseUrl: 'https://github.com/skyfireitdiy/Jarvis/edit/main/src/content/docs/',
      },
      expressiveCode: {
        defaultProps: {
          wrap: true,
          showLineNumbers: false,
        },
      },
      customCss: ['./src/styles/global.css'],
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
