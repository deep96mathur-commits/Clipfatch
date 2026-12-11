import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const distDir = path.join(projectRoot, 'dist');
const templateFile = path.join(distDir, 'index.html');

async function main() {
  if (!fs.existsSync(templateFile)) {
    console.log('[Prerender] dist/index.html not found, skipping prerender.');
    return;
  }

  console.log('[Prerender] Pre-rendering static HTML pages for SEO...');
  const template = fs.readFileSync(templateFile, 'utf-8');

  // Save clean unrendered template for server-side dynamic requests
  fs.writeFileSync(path.join(distDir, '_template.html'), template, 'utf-8');

  // Import seoRenderer
  const { renderPageHtml, ROUTES_CONFIG } = await import('../server/src/utils/seoRenderer.js');

  const routes = Object.keys(ROUTES_CONFIG);
  let count = 0;

  for (const route of routes) {
    const html = renderPageHtml(template, route);

    if (route === '/') {
      fs.writeFileSync(templateFile, html, 'utf-8');
      count++;
    } else {
      const cleanRoute = route.replace(/^\//, '');
      const targetDir = path.join(distDir, cleanRoute);
      if (!fs.existsSync(targetDir)) {
        fs.mkdirSync(targetDir, { recursive: true });
      }
      fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf-8');
      if (route === '/404') {
        fs.writeFileSync(path.join(distDir, '404.html'), html, 'utf-8');
      }
      count++;
    }
  }

  // Ensure .well-known and llms.txt are guaranteed in dist/
  const publicDir = path.join(projectRoot, 'public');
  const wellKnownPublic = path.join(publicDir, '.well-known');
  const wellKnownDist = path.join(distDir, '.well-known');
  if (fs.existsSync(wellKnownPublic)) {
    fs.cpSync(wellKnownPublic, wellKnownDist, { recursive: true });
  }

  const llmsPublic = path.join(publicDir, 'llms.txt');
  const llmsDist = path.join(distDir, 'llms.txt');
  if (fs.existsSync(llmsPublic)) {
    fs.copyFileSync(llmsPublic, llmsDist);
  }

  const llmsFullPublic = path.join(publicDir, 'llms-full.txt');
  const llmsFullDist = path.join(distDir, 'llms-full.txt');
  if (fs.existsSync(llmsFullPublic)) {
    fs.copyFileSync(llmsFullPublic, llmsFullDist);
  }

  console.log(`[Prerender] Successfully pre-rendered ${count} pages into dist/`);
}

main().catch((err) => {
  console.error('[Prerender] Error during pre-rendering:', err);
  process.exit(1);
});
