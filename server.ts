import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import express from 'express';
import dotenv from 'dotenv';
import { createServerApp } from './server/src/app.js';
import { createRateLimiter } from './server/src/middleware/rateLimiter.js';
import { renderPageHtml } from './server/src/utils/seoRenderer.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Dev server must run on port 3000 in AI Studio environment
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;
const isProd = process.env.NODE_ENV === 'production';

async function startServer() {
  const app = createServerApp();

  // Root-level rate limiter to guard static and fallback endpoints against DoS
  const staticLimiter = createRateLimiter({
    windowMs: 15 * 60 * 1000,
    maxRequests: 1000,
  });
  app.use(staticLimiter);

  const publicPath = path.resolve(__dirname, 'public');

  // Explicit SEO static endpoints
  app.get('/robots.txt', (_req, res) => {
    const robotsPath = path.join(publicPath, 'robots.txt');
    if (fs.existsSync(robotsPath)) {
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      res.setHeader('Cache-Control', 'public, max-age=86400');
      return res.sendFile(robotsPath);
    }
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.send("User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: https://clipfatch.com/sitemap.xml\n");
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

  // Serve static assets from public directory (favicons, og-image, etc.)
  app.use(express.static(publicPath, {
    maxAge: '1d',
    index: false,
  }));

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

    // SSR Handler for HTML pages
    app.get('*', async (req, res, next) => {
      // Pass through asset files or api requests
      if (req.path.includes('.') || req.path.startsWith('/api')) {
        return next();
      }

      try {
        const templatePath = path.resolve(__dirname, 'index.html');
        let template = fs.readFileSync(templatePath, 'utf-8');
        template = await vite.transformIndexHtml(req.originalUrl, template);

        // Pre-render the React application and inject SEO metadata
        const html = renderPageHtml(template, req.originalUrl);

        res.status(200).set({
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'no-cache',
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
    }));

    // SSR Handler for HTML pages in production
    app.get('*', (req, res, next) => {
      if (req.path.includes('.') || req.path.startsWith('/api')) {
        return next();
      }

      try {
        const templatePath = path.resolve(distPath, 'index.html');
        const template = fs.readFileSync(templatePath, 'utf-8');
        const html = renderPageHtml(template, req.originalUrl);

        res.status(200).set({
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'public, max-age=0, must-revalidate',
        }).end(html);
      } catch (err) {
        next(err);
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[ClipFatch] Server listening on http://0.0.0.0:${PORT} (mode: ${isProd ? 'production' : 'development'})`);
  });
}

startServer().catch((err) => {
  console.error('[ClipFatch] Fatal server startup error:', err);
  process.exit(1);
});
