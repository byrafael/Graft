import { defineConfig } from 'vitepress';

export default defineConfig({
  title: 'Graft',
  description: 'Programmable Git orchestration for AI coding agents',
  base: '/',
  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Guide', link: '/getting-started' },
      { text: 'API', link: '/api/' },
    ],
    sidebar: {
      '/': [
        {
          text: 'Introduction',
          items: [
            { text: 'Getting Started', link: '/getting-started' },
            { text: 'Architecture', link: '/architecture' },
          ],
        },
        {
          text: 'Reference',
          items: [
            { text: 'Server API', link: '/api/' },
            { text: 'SDK', link: '/api/sdk' },
          ],
        },
      ],
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/your-org/graft' },
    ],
  },
});
