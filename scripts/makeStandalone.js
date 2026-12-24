import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const distHtmlPath = path.join(rootDir, 'dist', 'index.html');
const rootHtmlPath = path.join(rootDir, 'index.html');

if (!fs.existsSync(distHtmlPath)) {
  console.error('dist/index.html does not exist. Run vite build first.');
  process.exit(1);
}

let html = fs.readFileSync(distHtmlPath, 'utf8');

// Extract all CSS style tags and normalize to clean <style> tags for file:/// compatibility
const styleMatches = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)];
const styleTag = styleMatches.map(m => `<style>${m[1]}</style>`).join('\n    ');

// Extract JS module bundle content (prefer Vite module script, fallback to any script)
const scriptMatch =
  html.match(/<script[^>]*type=["']module["'][^>]*>([\s\S]*?)<\/script>/i) ||
  html.match(/<script[^>]*>([\s\S]*?)<\/script>/i);
let scriptContent = scriptMatch ? scriptMatch[1] : '';

if (!scriptContent.trim()) {
  console.error('Failed to extract bundled script from dist/index.html.');
  process.exit(1);
}

// Classic <script> tags (used for file:/// compatibility) cannot contain `import.meta`.
// Replace Vite's modulepreload/motion `import.meta` references with safe classic-script equivalents.
scriptContent = scriptContent
  .replace(/import\.meta\.resolve\s*\?\s*import\.meta\.resolve\(([^)]+)\)\s*:\s*new URL\([^,]+,\s*import\.meta\.url\)\.href/g, 'String($1)')
  .replace(/import\.meta\.resolve/g, '(u=>String(u))')
  .replace(/import\.meta\.url/g, 'window.location.href');

// Extract favicon and fonts and meta from head
const title = 'IGENITE | National Schemes & Scholarships Portal of India';
const desc = 'Discover, check eligibility, and apply for Central and State Government Schemes, National Scholarship Portal (NSP) grants, PM-KISAN, Ayushman Bharat, and Direct Benefit Transfers (DBT) across India.';

const standaloneHtml = `<!doctype html>
<html lang="en" class="dark galaxy">
  <head>
    <meta charset="UTF-8" />
    <meta name="referrer" content="strict-origin-when-cross-origin" />
    <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><circle cx='50' cy='50' r='48' fill='%231e3a8a'/><circle cx='50' cy='50' r='38' fill='none' stroke='%23f97316' stroke-width='4'/><path d='M50 20 L50 80 M20 50 L80 50 M29 29 L71 71 M29 71 L71 29' stroke='%23ffffff' stroke-width='3'/></svg>" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${title}</title>
    <meta name="description" content="${desc}" />
    <!-- Google Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Outfit:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
    ${styleTag}
  </head>
  <body>
    <div id="root"></div>
    <script>
${scriptContent}
    </script>
  </body>
</html>
`;

fs.writeFileSync(rootHtmlPath, standaloneHtml, 'utf8');
fs.writeFileSync(distHtmlPath, standaloneHtml, 'utf8');
console.log('Successfully created standalone index.html (works directly via file:/// with 0 prompts or servers)!');
