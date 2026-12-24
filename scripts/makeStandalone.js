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

// Preserve full <head> metadata (Plus Jakarta Sans, Inter, OG/Twitter tags, theme-color, JSON-LD) from index.template.html
const templateHtmlPath = path.join(rootDir, 'index.template.html');
const templateHtml = fs.existsSync(templateHtmlPath) ? fs.readFileSync(templateHtmlPath, 'utf8') : '';
const headMatch = templateHtml.match(/<head[^>]*>([\s\S]*?)<\/head>/i);
const htmlTagMatch = templateHtml.match(/<html[^>]*>/i);
const htmlOpenTag = htmlTagMatch ? htmlTagMatch[0] : '<html lang="en" class="light">';

const fallbackHead = `
    <meta charset="UTF-8" />
    <meta name="referrer" content="strict-origin-when-cross-origin" />
    <meta name="theme-color" content="#0f294a" />
    <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><circle cx='50' cy='50' r='48' fill='%230f294a'/><circle cx='50' cy='50' r='38' fill='none' stroke='%23ea580c' stroke-width='4'/><path d='M50 20 L50 80 M20 50 L80 50 M29 29 L71 71 M29 71 L71 29' stroke='%23ffffff' stroke-width='3'/></svg>" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>IGENITE — National Schemes & Scholarships Portal of India</title>
    <meta name="description" content="Find, check eligibility, and apply directly on official .gov.in portals for Central and State Government schemes, NSP scholarships, PM-KISAN, Ayushman Bharat, and DBT programs across India." />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="en_IN" />
    <meta property="og:title" content="IGENITE — National Schemes & Scholarships Portal of India" />
    <meta property="og:description" content="Explore verified Indian Central and State Government schemes, scholarships, and Direct Benefit Transfer (DBT) programs in 22 official languages." />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="IGENITE — National Schemes & Scholarships Portal of India" />
    <meta name="twitter:description" content="Check eligibility and apply on official .gov.in portals for schemes and scholarships across India." />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" rel="stylesheet" />`;

// Strip any module CSP meta tag that can interfere with offline file:/// inline execution
const headContent = (headMatch ? headMatch[1] : fallbackHead)
  .replace(/<meta[^>]*http-equiv=["']Content-Security-Policy["'][^>]*>\s*/i, '');

const standaloneHtml = `<!doctype html>
${htmlOpenTag}
  <head>
${headContent}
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
