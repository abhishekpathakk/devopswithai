import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function previewSsgRewritePlugin() {
  return {
    name: 'preview-ssg-rewrite',
    configurePreviewServer(server) {
      const distDir = path.resolve(server.config.root, server.config.build?.outDir || 'dist');
      server.middlewares.use((req, _res, next) => {
        if (req.method === 'GET' && typeof req.url === 'string') {
          const [rawPath, query = ''] = req.url.split('?');
          const cleanPath = rawPath.replace(/^\/+|\/+$/g, '');
          if (cleanPath && !cleanPath.endsWith('.html')) {
            const candidate = path.resolve(distDir, cleanPath, 'index.html');
            if (
              candidate.startsWith(distDir + path.sep) &&
              fs.existsSync(candidate) &&
              fs.statSync(candidate).isFile()
            ) {
              req.url = `/${cleanPath}/index.html${query ? `?${query}` : ''}`;
            }
          }
        }
        next();
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), previewSsgRewritePlugin()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
    },
  },
  build: isSsrBuild
    ? undefined
    : {
        rolldownOptions: {
          output: {
            codeSplitting: {
              groups: [
                {
                  name: 'react-vendor',
                  test: /node_modules\/(react|react-dom|react-router|react-router-dom|scheduler)\//,
                },
                {
                  name: 'motion-vendor',
                  test: /node_modules\/framer-motion\//,
                },
                {
                  name: 'icons-vendor',
                  test: /node_modules\/lucide-react\//,
                },
              ],
            },
          },
        },
      },
}));
