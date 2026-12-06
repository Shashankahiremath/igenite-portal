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

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [devTemplatePlugin(), react(), autoUpdateDocsPlugin(), viteSingleFile()],
  build: {
    assetsInlineLimit: 10000000 // Inlines all images up to 10MB into single-file bundle
  }
})

