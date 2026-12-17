// VITE
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const root = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        home: resolve(root, 'index.html'),
        raiz: resolve(root, 'trabalhos/raiz/index.html'),
        andressa: resolve(root, 'trabalhos/andressa-campos/index.html'),
        notfound: resolve(root, '404.html'),
      },
    },
  },
});
