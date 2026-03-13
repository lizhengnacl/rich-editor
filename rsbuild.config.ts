import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';

export default defineConfig({
  plugins: [pluginReact()],
  server: {
    port: 3010,
  },
  resolve: {
    alias: {
      '@': './src',
    },
  },
  html: {
    title: '在线富文本编辑器',
  },
});
