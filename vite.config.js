import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'
import { generateProjectDetails } from './scripts/updateProjectDetails.js'

function autoUpdateDocsPlugin() {
  let timer = null;
  return {
    name: 'auto-update-docs',
    buildStart() {
      generateProjectDetails().catch(console.error);
    },
    handleHotUpdate({ file }) {
      if (file.includes('PROJECT_DETAILS') || file.includes('scripts')) return;
      if (file.includes('src')) {
        clearTimeout(timer);
        timer = setTimeout(() => {
          generateProjectDetails().catch(console.error);
        }, 300);
      }
    }
  };
}

function devTemplatePlugin() {
  return {
    name: 'serve-dev-template',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url === '/' || req.url === '/index.html') {
          req.url = '/index.template.html';
        }
        next();
      });
    }
  };
}

function securityHeadersPlugin() {
  const applyHeaders = (_req, res, next) => {
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), payment=(), usb=(), geolocation=(self), microphone=(self)');
    next();
  };
  return {
    name: 'security-headers',
    configureServer(server) {
      server.middlewares.use(applyHeaders);
    },
    configurePreviewServer(server) {
      server.middlewares.use(applyHeaders);
    }
  };
}

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [securityHeadersPlugin(), devTemplatePlugin(), react(), autoUpdateDocsPlugin(), viteSingleFile()],
  build: {
    assetsInlineLimit: 10000000 // Inlines all images up to 10MB into single-file bundle
  }
})

