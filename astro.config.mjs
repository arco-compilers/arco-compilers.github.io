import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://arco-compilers.github.io',
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
});
