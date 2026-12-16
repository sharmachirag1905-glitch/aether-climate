import { defineConfig } from 'vite';

const pagesBase = '/aether-climate/';
const isGitHubPagesBuild = process.env.GITHUB_ACTIONS === 'true';

export default defineConfig({
  base: isGitHubPagesBuild ? pagesBase : '/',
  plugins: [{
    name: 'github-pages-root-paths',
    transformIndexHtml: {
      order: 'post',
      handler(html) {
        if (!isGitHubPagesBuild) return html;

        return html.replace(/\b(href|src)="\/(?!\/)([^"]*)"/g, (match, attribute, path) => {
          if (path.startsWith(pagesBase.slice(1))) return match;
          return `${attribute}="${pagesBase}${path}"`;
        });
      },
    },
  }],
  build: {
    rollupOptions: {
      input: {
        home: 'index.html',
        about: 'about/index.html',
        reviews: 'reviews/index.html',
        order: 'order/index.html',
      },
    },
  },
});
