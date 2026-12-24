import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import express from 'express';
import dotenv from 'dotenv';
import { createServerApp } from './server/src/app.js';
import { createRateLimiter } from './server/src/middleware/rateLimiter.js';
import { renderPageHtml, isKnownRoute } from './server/src/utils/seoRenderer.js';
import { renderPageMarkdown } from './server/src/utils/markdownRenderer.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ensure local .tmp directory exists and is used as TMPDIR for PyInstaller and FFmpeg
const localTmpDir = path.resolve(__dirname, '.tmp');
if (!fs.existsSync(localTmpDir)) {
  try {
    fs.mkdirSync(localTmpDir, { recursive: true });
  } catch {}
}
process.env.TMPDIR = localTmpDir;
process.env.TEMP = localTmpDir;
process.env.TMP = localTmpDir;

// Dev server must run on port 3000 in AI Studio environment
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;
const isProd = process.env.NODE_ENV === 'production';

// RFC 8288 Link header advertising agent resources and alternates
const AGENT_LINK_HEADER = '<https://clipfatch.com/llms.txt>; rel="help"; type="text/markdown", <https://clipfatch.com/?format=markdown>; rel="alternate"; type="text/markdown", <https://clipfatch.com/.well-known/mcp/server-card.json>; rel="service-desc"; type="application/json"';

async function startServer() {
  const app = createServerApp();

  // Root-level rate limiter to guard static and fallback endpoints against DoS
  const staticLimiter = createRateLimiter({
    windowMs: 15 * 60 * 1000,
    maxRequests: 1000,
  });
  app.use(staticLimiter);

  // Canonical trailing-slash 301 redirect:
  // Redirect slash URLs to no-slash (e.g. /about/ -> /about), keeping the query string.
  // Never redirect "/" or "/api/*" routes.
  app.use((req, res, next) => {
    if (req.path.length > 1 && req.path.endsWith('/') && !req.path.startsWith('/api')) {
      const cleanPath = req.path.replace(/\/+$/, '') || '/';
      const queryString = req.url.slice(req.path.length);
      return res.redirect(301, cleanPath + queryString);
    }
    if (req.query.format === 'markdown' || req.query.format === 'md') {
      res.setHeader('X-Robots-Tag', 'noindex');
    }
    next();
  });

  const publicPath = path.resolve(__dirname, 'public');

  // Explicit SEO & Agent static endpoints
  app.get('/robots.txt', (_req, res) => {
    const robotsPath = path.join(publicPath, 'robots.txt');
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.setHeader('Content-Signal', 'search=yes, ai-train=no');
    res.setHeader('Link', AGENT_LINK_HEADER);
    if (fs.existsSync(robotsPath)) {
      return res.sendFile(robotsPath);
    }
    res.send("User-agent: *\nAllow: /\nDisallow: /api/\n\nContent-Signal: search=yes, ai-train=no\n\nSitemap: https://clipfatch.com/sitemap.xml\n");
  });

  // Google AdSense ads.txt authorization endpoint
  app.get('/ads.txt', (_req, res) => {
    const adsTxtPath = path.join(publicPath, 'ads.txt');
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    if (fs.existsSync(adsTxtPath)) {
      return res.sendFile(adsTxtPath);
    }
    res.send('google.com, pub-8010675799758071, DIRECT, f08c47fec0942fa0\n');
  });

  app.get('/sitemap.xml', (_req, res) => {
    const sitemapPath = path.join(publicPath, 'sitemap.xml');
    if (fs.existsSync(sitemapPath)) {
      res.setHeader('Content-Type', 'application/xml; charset=utf-8');
      res.setHeader('Cache-Control', 'public, max-age=86400');
      return res.sendFile(sitemapPath);
    }
    res.status(404).end();
  });

  // llms.txt specification endpoint for AI models and agents
  app.get('/llms.txt', (_req, res) => {
    const llmsPath = path.join(publicPath, 'llms.txt');
    res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.setHeader('Vary', 'Accept');
    res.setHeader('Link', AGENT_LINK_HEADER);
    if (fs.existsSync(llmsPath)) {
      return res.sendFile(llmsPath);
    }
    res.send(renderPageMarkdown('/'));
  });

  // llms-full.txt extended documentation endpoint
  app.get('/llms-full.txt', (_req, res) => {
    const fullPath = path.join(publicPath, 'llms-full.txt');
    res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.setHeader('Vary', 'Accept');
    res.setHeader('Link', AGENT_LINK_HEADER);
    if (fs.existsSync(fullPath)) {
      return res.sendFile(fullPath);
    }
    res.status(404).send('# Not Found');
  });

  // SEP-1649 Model Context Protocol (MCP) Server Card
  app.get(['/.well-known/mcp/server-card.json', '/.well-known/mcp.json'], (_req, res) => {
    const cardPath = path.join(publicPath, '.well-known', 'mcp', 'server-card.json');
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    if (fs.existsSync(cardPath)) {
      return res.sendFile(cardPath);
    }
    res.status(404).json({ error: 'MCP server card not found' });
  });

  // Serve static assets from public directory (favicons, og-image, dotfiles for .well-known)
  app.use(express.static(publicPath, {
    maxAge: '1d',
    index: false,
    redirect: false,
    dotfiles: 'allow',
  }));

  // Only pass through actual static binary/script assets or API requests
  const STATIC_ASSET_REGEX = /\.(js|mjs|css|svg|png|jpg|jpeg|gif|ico|woff|woff2|ttf|eot|webp|avif|mp4|mp3|map|txt|xml|json)$/i;

  if (!isProd) {
    // Development mode: Mount Vite middleware with custom appType for SSR
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== 'true',
      },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    // SSR & Markdown content negotiation handler for pages
    app.get('*', async (req, res, next) => {
      // Pass through static assets or api requests
      if (STATIC_ASSET_REGEX.test(req.path) || req.path.startsWith('/api')) {
        return next();
      }

      // Check for Markdown content negotiation or explicit format query
      const acceptHeader = (req.headers.accept || '').toLowerCase();
      const formatQuery = typeof req.query.format === 'string' ? req.query.format.toLowerCase() : '';
      const wantsMarkdown =
        acceptHeader.includes('text/markdown') ||
        acceptHeader.includes('text/x-markdown') ||
        formatQuery === 'markdown' ||
        formatQuery === 'md';

      const isKnown = isKnownRoute(req.path);
      const statusCode = isKnown ? 200 : 404;

      if (wantsMarkdown) {
        const markdown = renderPageMarkdown(isKnown ? req.originalUrl : '/404');
        return res.status(statusCode).set({
          'Content-Type': 'text/markdown; charset=utf-8',
          'Cache-Control': statusCode === 200 ? 'no-cache' : 'no-cache',
          'Vary': 'Accept',
          'Link': AGENT_LINK_HEADER,
          'X-Robots-Tag': 'noindex',
        }).send(markdown);
      }

      try {
        const templatePath = path.resolve(__dirname, 'index.html');
        let template = fs.readFileSync(templatePath, 'utf-8');
        template = await vite.transformIndexHtml(req.originalUrl, template);

        // Pre-render the React application and inject SEO metadata
        const html = renderPageHtml(template, isKnown ? req.originalUrl : '/404');

        res.status(statusCode).set({
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'no-cache',
          'Vary': 'Accept',
          'Link': AGENT_LINK_HEADER,
        }).end(html);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  } else {
    // Production mode: Serve pre-built static bundle
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath, {
      maxAge: '1y',
      immutable: true,
      index: false, // Ensure page requests go to SSR handler
      redirect: false,
      dotfiles: 'allow',
    }));

    // SSR & Markdown content negotiation handler for pages in production
    app.get('*', (req, res, next) => {
      if (STATIC_ASSET_REGEX.test(req.path) || req.path.startsWith('/api')) {
        return next();
      }

      const acceptHeader = (req.headers.accept || '').toLowerCase();
      const formatQuery = typeof req.query.format === 'string' ? req.query.format.toLowerCase() : '';
      const wantsMarkdown =
        acceptHeader.includes('text/markdown') ||
        acceptHeader.includes('text/x-markdown') ||
        formatQuery === 'markdown' ||
        formatQuery === 'md';

      const isKnown = isKnownRoute(req.path);
      const statusCode = isKnown ? 200 : 404;

      if (wantsMarkdown) {
        const markdown = renderPageMarkdown(isKnown ? req.originalUrl : '/404');
        return res.status(statusCode).set({
          'Content-Type': 'text/markdown; charset=utf-8',
          'Cache-Control': statusCode === 200 ? 'public, max-age=0, must-revalidate' : 'no-cache',
          'Vary': 'Accept',
          'Link': AGENT_LINK_HEADER,
          'X-Robots-Tag': 'noindex',
        }).send(markdown);
      }

      try {
        const templatePath = fs.existsSync(path.resolve(distPath, '_template.html'))
          ? path.resolve(distPath, '_template.html')
          : path.resolve(distPath, 'index.html');
        const template = fs.readFileSync(templatePath, 'utf-8');
        const html = renderPageHtml(template, isKnown ? req.originalUrl : '/404');

        res.status(statusCode).set({
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': statusCode === 200 ? 'public, max-age=0, must-revalidate' : 'no-cache',
          'Vary': 'Accept',
          'Link': AGENT_LINK_HEADER,
        }).end(html);
      } catch (err) {
        next(err);
      }
    });
  }

  // Universal terminal 404 handler for any unmapped path or method
  app.use((req, res) => {
    res.status(404);
    const wantsMarkdown =
      (req.headers.accept || '').toLowerCase().includes('text/markdown') ||
      req.query.format === 'markdown' ||
      req.query.format === 'md';

    if (wantsMarkdown) {
      return res.set({
        'Content-Type': 'text/markdown; charset=utf-8',
        'Link': AGENT_LINK_HEADER,
        'X-Robots-Tag': 'noindex',
      }).send(renderPageMarkdown('/404'));
    }

    try {
      const templatePath = isProd
        ? (fs.existsSync(path.resolve(path.resolve(__dirname, 'dist'), '_template.html'))
            ? path.resolve(path.resolve(__dirname, 'dist'), '_template.html')
            : path.resolve(path.resolve(__dirname, 'dist'), 'index.html'))
        : path.resolve(__dirname, 'index.html');

      const template = fs.readFileSync(templatePath, 'utf-8');
      const html = renderPageHtml(template, '/404');
      return res.set({
        'Content-Type': 'text/html; charset=utf-8',
        'Link': AGENT_LINK_HEADER,
      }).end(html);
    } catch {
      return res.type('html').send('<!doctype html><title>404 Not Found</title><h1>404 Page Not Found</h1><p>The requested URL does not exist on ClipFatch.</p>');
    }
  });

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[ClipFatch] Server listening on http://0.0.0.0:${PORT} (mode: ${isProd ? 'production' : 'development'})`);
  });
}

startServer().catch((err) => {
  console.error('[ClipFatch] Fatal server startup error:', err);
  process.exit(1);
});
