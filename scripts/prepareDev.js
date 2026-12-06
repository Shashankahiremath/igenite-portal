import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const templatePath = path.join(rootDir, 'index.template.html');
const indexHtmlPath = path.join(rootDir, 'index.html');

if (fs.existsSync(templatePath)) {
  fs.copyFileSync(templatePath, indexHtmlPath);
  console.log('Restored source index.html from template for Vite compilation.');
} else {
  console.warn('index.template.html not found!');
}
