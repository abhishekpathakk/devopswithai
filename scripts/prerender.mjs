import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE_ALT,
  NOT_FOUND_SEO,
  SEO_ROUTES,
  SITE_NAME,
  SITE_URL,
  getRouteSeo,
  getStructuredData,
} from '../src/seo/routes.js';
import { render } from '../dist-ssr/entry-server.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const SSR_DIR = path.join(ROOT_DIR, 'dist-ssr');
const TEMPLATE_PATH = path.join(DIST_DIR, 'index.html');
const prerenderRoutes = process.env.VITE_HIDE_STUDENT_PORTAL === 'true'
  ? SEO_ROUTES.filter((route) => route.path !== '/student-portal')
  : SEO_ROUTES;

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeText(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function serializeJsonLd(data) {
  return JSON.stringify(data).replace(/<\/script/gi, '<\\/script');
}

function replaceOrThrow(html, pattern, replacement, label, routePath) {
  if (!pattern.test(html)) {
    throw new Error(`[prerender] Failed to match ${label} in template for route "${routePath}"`);
  }
  return html.replace(pattern, () => replacement);
}

async function buildPageHtml(template, routePath, seo) {
  const appHtml = await render(routePath);
  const canonicalUrl =
    seo.path === '/404'
      ? `${SITE_URL}/404`
      : `${SITE_URL}${seo.path === '/' ? '/' : seo.path}`;
  const jsonLd = getStructuredData(routePath);

  let html = template;

  html = replaceOrThrow(
    html,
    /<div id="root"><\/div>/i,
    `<div id="root">${appHtml}</div>`,
    '<div id="root"></div>',
    routePath
  );

  html = replaceOrThrow(
    html,
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeText(seo.title)}</title>`,
    '<title>',
    routePath
  );

  html = replaceOrThrow(
    html,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeAttr(seo.description)}" />`,
    'meta[name="description"]',
    routePath
  );

  html = replaceOrThrow(
    html,
    /<meta\s+name="keywords"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="keywords" content="${escapeAttr(seo.keywords)}" />`,
    'meta[name="keywords"]',
    routePath
  );

  html = replaceOrThrow(
    html,
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="robots" content="${escapeAttr(seo.robots)}" />`,
    'meta[name="robots"]',
    routePath
  );

  const aboutPreloadTag =
    routePath === '/about'
      ? '\n    <link rel="preload" as="image" href="/assets/abhishek-360.webp" imagesrcset="/assets/abhishek-360.webp 360w, /assets/abhishek-636.webp 800w" imagesizes="(max-width: 768px) 220px, 330px" type="image/webp" fetchpriority="high" />'
      : '';

  html = replaceOrThrow(
    html,
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${escapeAttr(canonicalUrl)}" />${aboutPreloadTag}`,
    'link[rel="canonical"]',
    routePath
  );

  html = replaceOrThrow(
    html,
    /<script\s+type="application\/ld\+json"\s+id="route-jsonld">[\s\S]*?<\/script>/i,
    `<script type="application/ld+json" id="route-jsonld">${serializeJsonLd(jsonLd)}</script>`,
    'script#route-jsonld',
    routePath
  );

  html = replaceOrThrow(
    html,
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:type" content="${escapeAttr(seo.ogType)}" />`,
    'meta[property="og:type"]',
    routePath
  );

  html = replaceOrThrow(
    html,
    /<meta\s+property="og:site_name"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:site_name" content="${escapeAttr(SITE_NAME)}" />`,
    'meta[property="og:site_name"]',
    routePath
  );

  html = replaceOrThrow(
    html,
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${escapeAttr(canonicalUrl)}" />`,
    'meta[property="og:url"]',
    routePath
  );

  html = replaceOrThrow(
    html,
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escapeAttr(seo.title)}" />`,
    'meta[property="og:title"]',
    routePath
  );

  html = replaceOrThrow(
    html,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escapeAttr(seo.description)}" />`,
    'meta[property="og:description"]',
    routePath
  );

  html = replaceOrThrow(
    html,
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image" content="${escapeAttr(DEFAULT_OG_IMAGE)}" />`,
    'meta[property="og:image"]',
    routePath
  );

  html = replaceOrThrow(
    html,
    /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image:alt" content="${escapeAttr(DEFAULT_OG_IMAGE_ALT)}" />`,
    'meta[property="og:image:alt"]',
    routePath
  );

  html = replaceOrThrow(
    html,
    /<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:url" content="${escapeAttr(canonicalUrl)}" />`,
    'meta[name="twitter:url"]',
    routePath
  );

  html = replaceOrThrow(
    html,
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${escapeAttr(seo.title)}" />`,
    'meta[name="twitter:title"]',
    routePath
  );

  html = replaceOrThrow(
    html,
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${escapeAttr(seo.description)}" />`,
    'meta[name="twitter:description"]',
    routePath
  );

  html = replaceOrThrow(
    html,
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:image" content="${escapeAttr(DEFAULT_OG_IMAGE)}" />`,
    'meta[name="twitter:image"]',
    routePath
  );

  return html;
}

function validateRenderedHtml(html, routePath, seenTitles) {
  const mainMatch = html.match(/<main\b[^>]*>([\s\S]+?)<\/main>/i);
  if (!mainMatch || mainMatch[1].replace(/<[^>]+>/g, '').trim().length === 0) {
    throw new Error(`[prerender] Rendered HTML for "${routePath}" has empty or missing <main>`);
  }

  const h1Match = html.match(/<h1\b[^>]*>([\s\S]+?)<\/h1>/i);
  if (!h1Match || h1Match[1].replace(/<[^>]+>/g, '').trim().length === 0) {
    throw new Error(`[prerender] Rendered HTML for "${routePath}" is missing an <h1> heading`);
  }

  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  if (!titleMatch || titleMatch[1].trim().length === 0) {
    throw new Error(`[prerender] Rendered HTML for "${routePath}" is missing <title>`);
  }
  const titleText = titleMatch[1].trim();
  if (seenTitles.has(titleText)) {
    throw new Error(
      `[prerender] Duplicate <title> "${titleText}" for "${routePath}" (already used by "${seenTitles.get(titleText)}")`
    );
  }
  seenTitles.set(titleText, routePath);

  const canonicalMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"\s*\/?>/i);
  if (!canonicalMatch || !canonicalMatch[1].startsWith(SITE_URL)) {
    throw new Error(`[prerender] Rendered HTML for "${routePath}" has invalid or missing canonical URL`);
  }

  const jsonLdMatch = html.match(
    /<script\s+type="application\/ld\+json"\s+id="route-jsonld">([\s\S]*?)<\/script>/i
  );
  if (!jsonLdMatch) {
    throw new Error(`[prerender] Rendered HTML for "${routePath}" is missing #route-jsonld`);
  }
  JSON.parse(jsonLdMatch[1].replace(/<\\\/script/gi, '</script'));
}

function getOutputPath(routePath) {
  if (routePath === '/') {
    return path.join(DIST_DIR, 'index.html');
  }
  if (routePath === '/404') {
    return path.join(DIST_DIR, '404.html');
  }
  const slug = routePath.replace(/^\/+/, '');
  return path.join(DIST_DIR, slug, 'index.html');
}

function generateSitemapXml(routes) {
  const urls = routes
    .map((route) => {
      const loc = `${SITE_URL}${route.path === '/' ? '/' : route.path}`;
      return [
        '  <url>',
        `    <loc>${escapeText(loc)}</loc>`,
        `    <changefreq>${escapeText(route.changefreq)}</changefreq>`,
        `    <priority>${escapeText(route.priority)}</priority>`,
        '  </url>',
      ].join('\n');
    })
    .join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urls,
    '</urlset>',
    '',
  ].join('\n');
}

function inlineMainStylesheet(templateHtml) {
  return templateHtml.replace(
    /<link\s+rel="stylesheet"\s+(?:crossorigin\s+)?href="(\/assets\/index-[^"]+\.css)"\s*\/?>/i,
    (fullMatch, href) => {
      const cssPath = path.join(DIST_DIR, href.replace(/^\/+/, ''));
      if (!cssPath.startsWith(DIST_DIR + path.sep) || !fs.existsSync(cssPath)) {
        return fullMatch;
      }
      const css = fs.readFileSync(cssPath, 'utf8');
      return `<style>${css}</style>`;
    }
  );
}

async function main() {
  if (!fs.existsSync(TEMPLATE_PATH)) {
    throw new Error(`[prerender] Missing client build template at ${TEMPLATE_PATH}`);
  }

  const template = inlineMainStylesheet(fs.readFileSync(TEMPLATE_PATH, 'utf8'));
  const seenTitles = new Map();

  const targets = [
    ...prerenderRoutes.map((route) => ({
      routePath: route.path,
      seo: getRouteSeo(route.path),
    })),
    {
      routePath: '/404',
      seo: NOT_FOUND_SEO,
    },
  ];

  for (const target of targets) {
    const html = await buildPageHtml(template, target.routePath, target.seo);
    validateRenderedHtml(html, target.routePath, seenTitles);
    const outPath = getOutputPath(target.routePath);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, html, 'utf8');
  }

  const sitemapPath = path.join(DIST_DIR, 'sitemap.xml');
  fs.writeFileSync(sitemapPath, generateSitemapXml(prerenderRoutes), 'utf8');

  if (fs.existsSync(SSR_DIR)) {
    fs.rmSync(SSR_DIR, { recursive: true, force: true });
  }

  console.log(
    `[prerender] Successfully generated ${prerenderRoutes.length} routes + 404.html + sitemap.xml`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
