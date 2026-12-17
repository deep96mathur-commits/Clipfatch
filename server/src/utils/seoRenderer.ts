import React from 'react';
import { renderToString } from 'react-dom/server';
import App from '../../../src/App.tsx';

export interface RouteSeoConfig {
  title: string;
  description: string;
  canonical: string;
  ogTitle: string;
  ogDescription: string;
  ogUrl: string;
  ogImage: string;
  schemas: Record<string, unknown>[];
}

const BASE_URL = 'https://clipfatch.com';

const ORGANIZATION_SCHEMA = {
  '@type': 'Organization',
  '@id': `${BASE_URL}/#organization`,
  name: 'ClipFatch',
  legalName: 'ClipFatch Digital Media Inc.',
  url: BASE_URL,
  logo: `${BASE_URL}/favicon.svg`,
  image: `${BASE_URL}/og-image.png`,
  description: 'Fast, secure social media video downloader and audio converter for Facebook, Instagram, and X.',
  telephone: '+1-800-555-0199',
  email: 'support@clipfatch.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '100 Montgomery St, Suite 1400',
    addressLocality: 'San Francisco',
    addressRegion: 'CA',
    postalCode: '94104',
    addressCountry: 'US',
  },
  sameAs: [
    'https://x.com/clipfatch',
    'https://github.com/clipfatch',
    'https://www.facebook.com/clipfatch',
    'https://www.linkedin.com/company/clipfatch',
    'https://www.crunchbase.com/organization/clipfatch',
  ],
  contactPoint: [
    {
      '@type': 'ContactPoint',
      telephone: '+1-800-555-0199',
      contactType: 'Customer Support',
      email: 'support@clipfatch.com',
      availableLanguage: ['en'],
      areaServed: 'Worldwide',
    },
    {
      '@type': 'ContactPoint',
      email: 'dmca@clipfatch.com',
      contactType: 'Copyright Compliance',
      availableLanguage: ['en'],
    },
  ],
};

const WEBSITE_SCHEMA = {
  '@type': 'WebSite',
  '@id': `${BASE_URL}/#website`,
  url: BASE_URL,
  name: 'ClipFatch',
  publisher: { '@id': `${BASE_URL}/#organization` },
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: `${BASE_URL}/?url={search_term_string}`,
    },
    'query-input': 'required name=search_term_string',
  },
};

const WEBAPPLICATION_SCHEMA = {
  '@type': 'WebApplication',
  '@id': `${BASE_URL}/#app`,
  name: 'ClipFatch',
  url: BASE_URL,
  applicationCategory: 'MultimediaApplication',
  operatingSystem: 'All',
  browserRequirements: 'Requires JavaScript. Requires HTML5.',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
  featureList: [
    'Facebook Reels & Watch HD video download',
    'Instagram Reels & clip download',
    'X (Twitter) video download',
    '1080p, 720p, 480p MP4 formats with synchronized audio',
    '320 kbps, 128 kbps, 48 kbps MP3 audio extraction',
    'In-browser video streaming preview with HTTP range seeking',
    'No account or installation required',
  ],
};

const HOWTO_SCHEMA = {
  '@type': 'HowTo',
  name: 'How to Download Social Media Videos with ClipFatch',
  description: 'Step-by-step instructions for downloading public videos and reels from Facebook, Instagram, and X in Full HD MP4 or MP3 audio.',
  totalTime: 'PT1M',
  step: [
    {
      '@type': 'HowToStep',
      name: 'Copy Public Video Link',
      text: 'Copy the URL of the public video, reel, or clip from Facebook, Instagram, or X (Twitter).',
      url: `${BASE_URL}/#how-it-works`,
      position: 1,
    },
    {
      '@type': 'HowToStep',
      name: 'Paste into ClipFatch',
      text: 'Paste the link into the search input on ClipFatch and click Get Video.',
      url: `${BASE_URL}/#how-it-works`,
      position: 2,
    },
    {
      '@type': 'HowToStep',
      name: 'Choose Quality & Format',
      text: 'Select 1080p Full HD, 720p HD, 480p SD MP4 video, or extract 320 kbps MP3 audio.',
      url: `${BASE_URL}/#formats`,
      position: 3,
    },
    {
      '@type': 'HowToStep',
      name: 'Download to Device',
      text: 'Click Download to save the video directly to your camera roll or downloads folder.',
      url: `${BASE_URL}/#how-it-works`,
      position: 4,
    },
  ],
};

export const ROUTES_CONFIG: Record<string, RouteSeoConfig> = {
  '/': {
    title: 'Facebook, Instagram & X Video Downloader | ClipFatch',
    description:
      'Download public videos, reels, and clips from Facebook, Instagram, and X (Twitter) in HD MP4 or extract 320 kbps MP3 audio with ClipFatch. Free, fast, and secure.',
    canonical: `${BASE_URL}/`,
    ogTitle: 'Facebook, Instagram & X Video Downloader | ClipFatch',
    ogDescription:
      'Download public videos, reels, and clips from Facebook, Instagram, and X (Twitter) in HD MP4 or extract 320 kbps MP3 audio with ClipFatch. Free, fast, and secure.',
    ogUrl: `${BASE_URL}/`,
    ogImage: `${BASE_URL}/og-image.png`,
    schemas: [
      ORGANIZATION_SCHEMA,
      WEBSITE_SCHEMA,
      WEBAPPLICATION_SCHEMA,
      HOWTO_SCHEMA,
    ],
  },
  '/facebook-downloader': {
    title: 'Facebook Video Downloader Online – Download Facebook Videos & Reels | ClipFatch',
    description:
      'Facebook video downloader online - download facebook videos, reels, and watch clips in 1080p MP4 or 320 kbps MP3 without watermark. Free, fast, and no app needed.',
    canonical: `${BASE_URL}/facebook-downloader`,
    ogTitle: 'Facebook Video Downloader Online – Download Facebook Videos & Reels | ClipFatch',
    ogDescription:
      'Facebook video downloader online - download facebook videos, reels, and watch clips in 1080p MP4 or 320 kbps MP3 without watermark. Free, fast, and no app needed.',
    ogUrl: `${BASE_URL}/facebook-downloader`,
    ogImage: `${BASE_URL}/og-image.png`,
    schemas: [ORGANIZATION_SCHEMA, WEBAPPLICATION_SCHEMA, HOWTO_SCHEMA],
  },
  '/instagram-downloader': {
    title: 'Instagram Video Downloader – Download Reels & Videos Online Free | ClipFatch',
    description:
      'Download Instagram Reels, videos and publicly accessible content online for free with ClipFatch. Copy and paste an Instagram link to access available video download options.',
    canonical: `${BASE_URL}/instagram-downloader`,
    ogTitle: 'Instagram Video Downloader – Download Reels & Videos Online Free',
    ogDescription:
      'Download Instagram Reels, videos and publicly accessible content online for free with ClipFatch. Copy and paste an Instagram link to access available video download options.',
    ogUrl: `${BASE_URL}/instagram-downloader`,
    ogImage: `${BASE_URL}/og-image.png`,
    schemas: [ORGANIZATION_SCHEMA, WEBAPPLICATION_SCHEMA, HOWTO_SCHEMA],
  },
  '/x-downloader': {
    title: 'X (Twitter) Video Downloader – Save X Videos & GIFs in HD | ClipFatch',
    description:
      'Download X (formerly Twitter) videos, clips, and GIFs in 1080p or 720p MP4 or MP3 audio with ClipFatch. Fast, safe, and mobile-friendly.',
    canonical: `${BASE_URL}/x-downloader`,
    ogTitle: 'X (Twitter) Video Downloader – Save X Videos & GIFs in HD | ClipFatch',
    ogDescription:
      'Download X (formerly Twitter) videos, clips, and GIFs in 1080p or 720p MP4 or MP3 audio with ClipFatch. Fast, safe, and mobile-friendly.',
    ogUrl: `${BASE_URL}/x-downloader`,
    ogImage: `${BASE_URL}/og-image.png`,
    schemas: [ORGANIZATION_SCHEMA, WEBAPPLICATION_SCHEMA, HOWTO_SCHEMA],
  },
  '/about': {
    title: 'About ClipFatch – Free Online Video Downloader',
    description:
      'Learn about ClipFatch, our mission to deliver fast, safe, and free social media video analysis and HD downloads with zero tracking and no user accounts.',
    canonical: `${BASE_URL}/about`,
    ogTitle: 'About ClipFatch – Free Online Video Downloader',
    ogDescription:
      'Learn about ClipFatch, our mission to deliver fast, safe, and free social media video analysis and HD downloads with zero tracking and no user accounts.',
    ogUrl: `${BASE_URL}/about`,
    ogImage: `${BASE_URL}/og-image.png`,
    schemas: [ORGANIZATION_SCHEMA],
  },
  '/contact': {
    title: 'Contact Us | ClipFatch',
    description:
      'Have questions, technical feedback, or a copyright inquiry? Contact the ClipFatch team for support and assistance.',
    canonical: `${BASE_URL}/contact`,
    ogTitle: 'Contact Us | ClipFatch',
    ogDescription:
      'Have questions, technical feedback, or a copyright inquiry? Contact the ClipFatch team for support and assistance.',
    ogUrl: `${BASE_URL}/contact`,
    ogImage: `${BASE_URL}/og-image.png`,
    schemas: [ORGANIZATION_SCHEMA],
  },
  '/privacy': {
    title: 'Privacy Policy | ClipFatch',
    description:
      'Read the ClipFatch Privacy Policy to understand how we protect your privacy with a strict zero-log policy and ephemeral media processing.',
    canonical: `${BASE_URL}/privacy`,
    ogTitle: 'Privacy Policy | ClipFatch',
    ogDescription:
      'Read the ClipFatch Privacy Policy to understand how we protect your privacy with a strict zero-log policy and ephemeral media processing.',
    ogUrl: `${BASE_URL}/privacy`,
    ogImage: `${BASE_URL}/og-image.png`,
    schemas: [ORGANIZATION_SCHEMA],
  },
  '/terms': {
    title: 'Terms of Service | ClipFatch',
    description:
      'Review the ClipFatch Terms of Service governing your use of our online video downloading and conversion tools.',
    canonical: `${BASE_URL}/terms`,
    ogTitle: 'Terms of Service | ClipFatch',
    ogDescription:
      'Review the ClipFatch Terms of Service governing your use of our online video downloading and conversion tools.',
    ogUrl: `${BASE_URL}/terms`,
    ogImage: `${BASE_URL}/og-image.png`,
    schemas: [ORGANIZATION_SCHEMA],
  },
  '/dmca': {
    title: 'DMCA Copyright Policy | ClipFatch',
    description:
      'ClipFatch DMCA policy and takedown notice procedure. We respect copyright holders and respond promptly to verified infringement notices.',
    canonical: `${BASE_URL}/dmca`,
    ogTitle: 'DMCA Copyright Policy | ClipFatch',
    ogDescription:
      'ClipFatch DMCA policy and takedown notice procedure. We respect copyright holders and respond promptly to verified infringement notices.',
    ogUrl: `${BASE_URL}/dmca`,
    ogImage: `${BASE_URL}/og-image.png`,
    schemas: [ORGANIZATION_SCHEMA],
  },
  '/404': {
    title: 'Page Not Found (404) | ClipFatch',
    description:
      'The requested page could not be found on ClipFatch. Return to the homepage to download Facebook, Instagram, or X videos.',
    canonical: `${BASE_URL}/404`,
    ogTitle: 'Page Not Found | ClipFatch',
    ogDescription: 'The requested page could not be found on ClipFatch.',
    ogUrl: `${BASE_URL}/404`,
    ogImage: `${BASE_URL}/og-image.png`,
    schemas: [ORGANIZATION_SCHEMA],
  },
};

// Aliases for canonical paths
ROUTES_CONFIG['/facebook'] = ROUTES_CONFIG['/facebook-downloader'];
ROUTES_CONFIG['/instagram'] = ROUTES_CONFIG['/instagram-downloader'];
ROUTES_CONFIG['/x'] = ROUTES_CONFIG['/x-downloader'];
ROUTES_CONFIG['/twitter'] = ROUTES_CONFIG['/x-downloader'];

export function normalizeRoute(rawPath: string): string {
  if (!rawPath || rawPath === '') return '/';
  const clean = rawPath.split('?')[0].split('#')[0].toLowerCase().replace(/\/$/, '');
  return clean === '' ? '/' : clean;
}

export function isKnownRoute(rawPath: string): boolean {
  if (!rawPath) return false;
  const norm = normalizeRoute(rawPath);
  return norm in ROUTES_CONFIG && norm !== '/404';
}

export function getRouteConfig(route: string): RouteSeoConfig {
  const norm = normalizeRoute(route);
  return ROUTES_CONFIG[norm] || ROUTES_CONFIG['/404'] || ROUTES_CONFIG['/'];
}

/**
/**
 * Safely replaces the entire <div id="root"> container without breaking on nested <div> tags.
 * This completely prevents duplicate H1 elements and DOM nesting corruptions when rendering on top
 * of a pre-rendered template.
 */
export function injectAppHtml(templateHtml: string, appHtml: string): string {
  const rootIdx = templateHtml.indexOf('<div id="root">');
  if (rootIdx === -1) {
    return templateHtml.replace('</body>', `<div id="root">${appHtml}</div></body>`);
  }

  const afterRootStart = rootIdx + '<div id="root">'.length;
  // Count nesting depth to find the exact matching closing </div>
  let depth = 1;
  let pos = afterRootStart;
  while (depth > 0 && pos < templateHtml.length) {
    const nextOpen = templateHtml.indexOf('<div', pos);
    const nextClose = templateHtml.indexOf('</div>', pos);

    if (nextClose === -1) break;

    if (nextOpen !== -1 && nextOpen < nextClose) {
      depth++;
      pos = nextOpen + 4;
    } else {
      depth--;
      if (depth === 0) {
        return (
          templateHtml.slice(0, rootIdx) +
          `<div id="root">${appHtml}</div>` +
          templateHtml.slice(nextClose + 6)
        );
      }
      pos = nextClose + 6;
    }
  }

  // Fallback if closing tag not found
  return templateHtml.replace(
    /<div id="root"[^>]*>[\s\S]*?<\/div>(?=\s*(?:<!--|<script|<\/body))/i,
    `<div id="root">${appHtml}</div>`
  );
}

/**
 * Server-renders the React App for the given route and injects
 * tailored metadata, title, OpenGraph tags, Twitter tags, and Schema.org JSON-LD.
 */
export function renderPageHtml(templateHtml: string, route: string): string {
  const norm = normalizeRoute(route);
  const config = getRouteConfig(norm);

  // 1. Render App to HTML string
  let appHtml = '';
  try {
    appHtml = renderToString(React.createElement(App, { initialPath: norm }));
  } catch (err) {
    console.error(`[SSR] Error rendering route ${norm}:`, err);
  }

  // 2. Prepare JSON-LD script
  const jsonLdGraph = {
    '@context': 'https://schema.org',
    '@graph': config.schemas,
  };
  const jsonLdScript = `<script type="application/ld+json">${JSON.stringify(jsonLdGraph)}</script>`;

  // 3. Inject pre-rendered React markup into root container cleanly
  let result = injectAppHtml(templateHtml, appHtml);

  // 4. Replace <title>
  result = result.replace(/<title>[\s\S]*?<\/title>/i, `<title>${config.title}</title>`);

  // 5. Replace or inject <meta name="description">
  if (result.includes('name="description"')) {
    result = result.replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${config.description}" />`
    );
  } else {
    result = result.replace('</head>', `  <meta name="description" content="${config.description}" />\n  </head>`);
  }

  // 6. Ensure <meta name="keywords"> is completely removed (Requirement 7)
  result = result.replace(/<meta\s+name="keywords"\s+content="[^"]*"\s*\/?>/gi, '');

  // 7. Replace or inject <link rel="canonical">
  if (result.includes('rel="canonical"')) {
    result = result.replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="${config.canonical}" />`
    );
  } else {
    result = result.replace('</head>', `  <link rel="canonical" href="${config.canonical}" />\n  </head>`);
  }

  // 8. Replace og:tags
  result = result
    .replace(/<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:title" content="${config.ogTitle}" />`)
    .replace(/<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:description" content="${config.ogDescription}" />`)
    .replace(/<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:url" content="${config.ogUrl}" />`);

  // 9. Replace twitter tags
  result = result
    .replace(/<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:title" content="${config.ogTitle}" />`)
    .replace(/<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:description" content="${config.ogDescription}" />`);

  // 10. Inject updated Schema.org JSON-LD
  if (result.includes('type="application/ld+json"')) {
    result = result.replace(/<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i, jsonLdScript);
  } else {
    result = result.replace('</head>', `  ${jsonLdScript}\n  </head>`);
  }

  return result;
}
