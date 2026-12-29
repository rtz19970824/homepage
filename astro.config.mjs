import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

const rawBase = process.env.BASE_PATH || '/';
const normalizedBase = rawBase === '/' ? '/' : `/${rawBase.replace(/^\/+|\/+$/g, '')}`;
const siteUrl = process.env.SITE_URL || 'https://rtz19970824.github.io';

function rehypeBasePath(base) {
  return () => (tree) => {
    if (!base || base === '/') return;
    const visit = (node) => {
      if (node?.type === 'element' && node.tagName === 'a' && typeof node.properties?.href === 'string') {
        const href = node.properties.href;
        if (
          href.startsWith('/') &&
          !href.startsWith('//') &&
          href !== base &&
          !href.startsWith(`${base}/`)
        ) {
          node.properties.href = href === '/' ? `${base}/` : `${base}${href}`;
        }
      }
      if (Array.isArray(node?.children)) {
        for (const child of node.children) visit(child);
      }
    };
    visit(tree);
  };
}

const rehypePlugins = [rehypeKatex, rehypeBasePath(normalizedBase)];

export default defineConfig({
  site: siteUrl,
  base: normalizedBase,
  integrations: [
    mdx({
      remarkPlugins: [remarkMath],
      rehypePlugins,
    }),
    sitemap({
      filter: (page) => {
        if (normalizedBase !== '/' && page === new URL(normalizedBase, siteUrl).href) return false;
        return true;
      },
    }),
  ],
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins,
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
