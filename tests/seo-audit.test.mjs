import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');

const SITE_URL = 'https://www.devopswithai.in';
const APEX_URL_REGEX = /https:\/\/devopswithai\.in(?![a-z0-9.-])/i;
const OG_IMAGE_URL = `${SITE_URL}/website-preview.png`;
const GSC_FILENAME = 'google0e2ab8c282b57085.html';
const GSC_EXPECTED_CONTENT = `google-site-verification: ${GSC_FILENAME}`;
const MAX_JS_CHUNK_BYTES = 307200; // 300 kB

const CANONICAL_ROUTES = [
  {
    path: '/',
    distFile: 'index.html',
    expectedTypes: ['WebSite', 'ProfessionalService', 'Person'],
  },
  {
    path: '/about',
    distFile: path.join('about', 'index.html'),
    expectedTypes: ['Person', 'Organization', 'BreadcrumbList'],
  },
  {
    path: '/modernization-lab',
    distFile: path.join('modernization-lab', 'index.html'),
    expectedTypes: ['CollectionPage', 'ItemList', 'BreadcrumbList'],
  },
  {
    path: '/industrial-training',
    distFile: path.join('industrial-training', 'index.html'),
    expectedTypes: ['Course', 'BreadcrumbList'],
  },
  {
    path: '/student-portal',
    distFile: path.join('student-portal', 'index.html'),
    expectedTypes: ['WebPage', 'BreadcrumbList'],
  },
  {
    path: '/careers',
    distFile: path.join('careers', 'index.html'),
    expectedTypes: ['CollectionPage', 'ItemList', 'BreadcrumbList', 'JobPosting'],
  },
  {
    path: '/services',
    distFile: path.join('services', 'index.html'),
    expectedTypes: ['CollectionPage', 'ItemList', 'BreadcrumbList'],
  },
  {
    path: '/case-studies',
    distFile: path.join('case-studies', 'index.html'),
    expectedTypes: ['CollectionPage', 'ItemList', 'BreadcrumbList'],
  },
  {
    path: '/privacy-policy',
    distFile: path.join('privacy-policy', 'index.html'),
    expectedTypes: ['WebPage', 'BreadcrumbList'],
  },
  {
    path: '/terms-of-service',
    distFile: path.join('terms-of-service', 'index.html'),
    expectedTypes: ['WebPage', 'BreadcrumbList'],
  },
  ...[
    'app-development',
    'modernization',
    'rapid-mvp',
    'devops-cloud',
    'ai',
    'mlops',
    'dataops',
    'db-migration',
    'cloud-migration',
  ].map((serviceId) => ({
    path: `/services/${serviceId}`,
    distFile: path.join('services', serviceId, 'index.html'),
    expectedTypes: ['Service', 'BreadcrumbList'],
  })),
];

const VOID_TAGS = new Set([
  'area',
  'base',
  'br',
  'col',
  'embed',
  'hr',
  'img',
  'input',
  'link',
  'meta',
  'param',
  'source',
  'track',
  'wbr',
]);

function decodeHtmlEntities(str) {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/gi, "'")
    .replace(/&nbsp;/g, ' ');
}

function stripTags(html) {
  return decodeHtmlEntities(html.replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim();
}

function parseAttributes(tagStr) {
  const attrs = {};
  const attrRegex = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*(?:=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  // Skip tag name at start
  const firstSpace = tagStr.search(/\s/);
  if (firstSpace === -1) return attrs;
  const attrPart = tagStr.slice(firstSpace).replace(/\/?\s*>$/, '');
  let match;
  while ((match = attrRegex.exec(attrPart)) !== null) {
    const key = match[1].toLowerCase();
    const val = match[2] ?? match[3] ?? match[4] ?? '';
    attrs[key] = decodeHtmlEntities(val);
  }
  return attrs;
}

function extractHead(html) {
  const match = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i);
  assert.ok(match, 'HTML must contain a <head> section');
  return match[1];
}

function extractBody(html) {
  const match = html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i);
  assert.ok(match, 'HTML must contain a <body> section');
  return match[1];
}

function extractTitle(headHtml) {
  const match = headHtml.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
  return match ? decodeHtmlEntities(match[1]).trim() : null;
}

function extractMetas(headHtml) {
  const metas = [];
  const metaRegex = /<meta\b[^>]*>/gi;
  let match;
  while ((match = metaRegex.exec(headHtml)) !== null) {
    metas.push(parseAttributes(match[0]));
  }
  return metas;
}

function extractLinks(headHtml) {
  const links = [];
  const linkRegex = /<link\b[^>]*>/gi;
  let match;
  while ((match = linkRegex.exec(headHtml)) !== null) {
    links.push(parseAttributes(match[0]));
  }
  return links;
}

function extractJsonLd(headHtml, routePath) {
  const scriptRegex = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
  let match;
  let routeJsonLdRaw = null;
  while ((match = scriptRegex.exec(headHtml)) !== null) {
    const attrs = parseAttributes(`<script ${match[1]}>`);
    if (attrs.type === 'application/ld+json' && attrs.id === 'route-jsonld') {
      routeJsonLdRaw = match[2];
      break;
    }
  }
  assert.ok(
    routeJsonLdRaw !== null,
    `${routePath}: missing <script type="application/ld+json" id="route-jsonld">`
  );
  let parsed;
  try {
    parsed = JSON.parse(routeJsonLdRaw);
  } catch (err) {
    assert.fail(`${routePath}: invalid JSON-LD in #route-jsonld: ${err.message}`);
  }
  return { parsed, raw: routeJsonLdRaw };
}

function collectJsonLdNodes(node, out = []) {
  if (!node || typeof node !== 'object') return out;
  if (Array.isArray(node)) {
    for (const item of node) collectJsonLdNodes(item, out);
    return out;
  }
  if (node['@type']) {
    out.push(node);
  }
  for (const value of Object.values(node)) {
    if (value && typeof value === 'object') {
      collectJsonLdNodes(value, out);
    }
  }
  return out;
}

function hasNodeType(node, expectedType) {
  const t = node['@type'];
  if (Array.isArray(t)) return t.includes(expectedType);
  return t === expectedType;
}

function extractHeadings(bodyHtml) {
  const headings = [];
  const headingRegex = /<(h[1-6])\b([^>]*)>([\s\S]*?)<\/\1>/gi;
  let match;
  while ((match = headingRegex.exec(bodyHtml)) !== null) {
    headings.push({
      level: Number(match[1].slice(1)),
      attrs: parseAttributes(`<${match[1]}${match[2]}>`),
      text: stripTags(match[3]),
      index: match.index,
    });
  }
  return headings;
}

function hasInlineOpacityZero(styleStr) {
  if (!styleStr) return false;
  return /(?:^|;)\s*opacity\s*:\s*0(?:\.0+)?\s*(?:;|$)/i.test(styleStr);
}

function findH1OpacityZeroAncestors(bodyHtml) {
  // Strip script/style blocks before scanning DOM tag nesting
  const cleaned = bodyHtml
    .replace(/<script\b[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[\s\S]*?<\/style>/gi, '');

  const stack = [];
  const tagRegex = /<\/?([a-zA-Z][a-zA-Z0-9-]*)\b([^>]*)>/g;
  let match;
  while ((match = tagRegex.exec(cleaned)) !== null) {
    const fullTag = match[0];
    const tagName = match[1].toLowerCase();
    const isClosing = fullTag.startsWith('</');
    const isSelfClosing = fullTag.endsWith('/>') || VOID_TAGS.has(tagName);

    if (isClosing) {
      for (let i = stack.length - 1; i >= 0; i--) {
        if (stack[i].tagName === tagName) {
          stack.length = i;
          break;
        }
      }
      continue;
    }

    const attrs = parseAttributes(fullTag);
    if (tagName === 'h1') {
      const hiddenChain = [...stack, { tagName, attrs }].filter((entry) =>
        hasInlineOpacityZero(entry.attrs.style)
      );
      return hiddenChain.map((entry) => `<${entry.tagName} style="${entry.attrs.style}">`);
    }

    if (!isSelfClosing) {
      stack.push({ tagName, attrs });
    }
  }
  return [];
}

function extractInternalLinks(bodyHtml) {
  const hrefs = [];
  const anchorRegex = /<a\b([^>]*)>/gi;
  let match;
  while ((match = anchorRegex.exec(bodyHtml)) !== null) {
    const attrs = parseAttributes(match[0]);
    if (typeof attrs.href === 'string' && attrs.href.startsWith('/')) {
      hrefs.push(attrs.href);
    }
  }
  return hrefs;
}

function getMetaContent(metas, keyAttr, keyValue) {
  const found = metas.find(
    (m) => (m[keyAttr] || '').toLowerCase() === keyValue.toLowerCase()
  );
  return found ? found.content : undefined;
}

function assertValidRouteHtml(html, routeSpec, collectors) {
  const { path: routePath, expectedTypes } = routeSpec;
  const expectedCanonical = `${SITE_URL}${routePath}`;
  const headHtml = extractHead(html);
  const bodyHtml = extractBody(html);

  // 1. Unique <title>
  const title = extractTitle(headHtml);
  assert.ok(title && title.length > 0, `${routePath}: missing or empty <title>`);
  assert.ok(
    !collectors.titles.has(title),
    `${routePath}: duplicate <title> "${title}" (also on ${collectors.titles.get(title)})`
  );
  collectors.titles.set(title, routePath);

  // 2. Unique non-empty <meta name="description">
  const metas = extractMetas(headHtml);
  const description = getMetaContent(metas, 'name', 'description');
  assert.ok(
    description && description.trim().length > 0,
    `${routePath}: missing or empty <meta name="description">`
  );
  assert.ok(
    !collectors.descriptions.has(description),
    `${routePath}: duplicate meta description (also on ${collectors.descriptions.get(description)})`
  );
  collectors.descriptions.set(description, routePath);

  // 3. Canonical link
  const links = extractLinks(headHtml);
  const canonicalLink = links.find(
    (l) => (l.rel || '').toLowerCase() === 'canonical'
  );
  assert.ok(canonicalLink, `${routePath}: missing <link rel="canonical">`);
  assert.equal(
    canonicalLink.href,
    expectedCanonical,
    `${routePath}: canonical href mismatch`
  );

  // 4. Robots meta (indexable)
  const robots = getMetaContent(metas, 'name', 'robots');
  assert.ok(robots, `${routePath}: missing <meta name="robots">`);
  assert.match(
    robots.toLowerCase(),
    /\bindex\b/,
    `${routePath}: robots meta must allow indexing, got "${robots}"`
  );
  assert.ok(
    !/\bnoindex\b/i.test(robots),
    `${routePath}: robots meta must not contain noindex, got "${robots}"`
  );

  // 5. Open Graph tags
  const ogTitle = getMetaContent(metas, 'property', 'og:title');
  const ogDesc = getMetaContent(metas, 'property', 'og:description');
  const ogUrl = getMetaContent(metas, 'property', 'og:url');
  const ogType = getMetaContent(metas, 'property', 'og:type');
  const ogSiteName = getMetaContent(metas, 'property', 'og:site_name');
  const ogImage = getMetaContent(metas, 'property', 'og:image');

  assert.ok(ogTitle && ogTitle.trim().length > 0, `${routePath}: missing og:title`);
  assert.ok(
    !collectors.ogTitles.has(ogTitle),
    `${routePath}: duplicate og:title (also on ${collectors.ogTitles.get(ogTitle)})`
  );
  collectors.ogTitles.set(ogTitle, routePath);

  assert.ok(ogDesc && ogDesc.trim().length > 0, `${routePath}: missing og:description`);
  assert.ok(
    !collectors.ogDescriptions.has(ogDesc),
    `${routePath}: duplicate og:description (also on ${collectors.ogDescriptions.get(ogDesc)})`
  );
  collectors.ogDescriptions.set(ogDesc, routePath);

  assert.equal(ogUrl, expectedCanonical, `${routePath}: og:url mismatch`);
  assert.ok(ogType && ogType.trim().length > 0, `${routePath}: missing og:type`);
  assert.ok(ogSiteName && ogSiteName.trim().length > 0, `${routePath}: missing og:site_name`);
  assert.equal(ogImage, OG_IMAGE_URL, `${routePath}: og:image mismatch`);

  // 6. Twitter tags must use name="twitter:*", never property="twitter:*"
  const badTwitterProps = metas.filter((m) =>
    (m.property || '').toLowerCase().startsWith('twitter:')
  );
  assert.equal(
    badTwitterProps.length,
    0,
    `${routePath}: found invalid property="twitter:*" meta tags`
  );

  const twitterCard = getMetaContent(metas, 'name', 'twitter:card');
  const twitterTitle = getMetaContent(metas, 'name', 'twitter:title');
  const twitterDesc = getMetaContent(metas, 'name', 'twitter:description');
  const twitterUrl = getMetaContent(metas, 'name', 'twitter:url');
  const twitterImage = getMetaContent(metas, 'name', 'twitter:image');

  assert.ok(twitterCard, `${routePath}: missing name="twitter:card"`);
  assert.ok(twitterTitle, `${routePath}: missing name="twitter:title"`);
  assert.ok(twitterDesc, `${routePath}: missing name="twitter:description"`);
  assert.equal(twitterUrl, expectedCanonical, `${routePath}: twitter:url mismatch`);
  assert.equal(twitterImage, OG_IMAGE_URL, `${routePath}: twitter:image mismatch`);

  // Ensure head contains no non-www https://devopswithai.in URLs
  assert.ok(
    !APEX_URL_REGEX.test(headHtml),
    `${routePath}: head contains non-www https://devopswithai.in reference`
  );

  // 7. JSON-LD validation
  const { parsed: jsonLd, raw: jsonLdRaw } = extractJsonLd(headHtml, routePath);
  assert.equal(
    jsonLd['@context'],
    'https://schema.org',
    `${routePath}: JSON-LD @context must be https://schema.org`
  );
  assert.ok(
    Array.isArray(jsonLd['@graph']) && jsonLd['@graph'].length > 0,
    `${routePath}: JSON-LD must contain non-empty @graph array`
  );
  assert.ok(
    !APEX_URL_REGEX.test(jsonLdRaw),
    `${routePath}: JSON-LD contains non-www https://devopswithai.in URL`
  );

  const nodes = collectJsonLdNodes(jsonLd['@graph']);
  for (const expectedType of expectedTypes) {
    assert.ok(
      nodes.some((n) => hasNodeType(n, expectedType)),
      `${routePath}: JSON-LD @graph missing expected @type "${expectedType}"`
    );
  }

  if (routePath === '/careers') {
    const jobPostings = nodes.filter((n) => hasNodeType(n, 'JobPosting'));
    assert.ok(
      jobPostings.length >= 1,
      '/careers: expected at least 1 JobPosting in JSON-LD'
    );
    for (const job of jobPostings) {
      assert.ok(job.datePosted, '/careers: JobPosting missing datePosted');
      assert.ok(job.jobLocationType, '/careers: JobPosting missing jobLocationType');
    }
  }

  // 8. Semantic landmarks: <main> and <nav aria-label="Primary">
  const mainMatch = bodyHtml.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  assert.ok(mainMatch, `${routePath}: missing <main> element`);
  assert.ok(
    stripTags(mainMatch[1]).length > 20,
    `${routePath}: <main> content must be non-empty`
  );
  assert.match(
    bodyHtml,
    /<nav\b[^>]*\baria-label=["']Primary["'][^>]*>/i,
    `${routePath}: missing <nav aria-label="Primary">`
  );

  // 9. Headings: exactly one visible <h1>, no opacity:0 wrapper, strict hierarchy
  const headings = extractHeadings(bodyHtml);
  const h1s = headings.filter((h) => h.level === 1);
  assert.equal(
    h1s.length,
    1,
    `${routePath}: expected exactly 1 <h1>, found ${h1s.length}`
  );
  assert.ok(
    h1s[0].text.length > 0,
    `${routePath}: <h1> text must be non-empty`
  );

  const hiddenH1Chain = findH1OpacityZeroAncestors(bodyHtml);
  assert.equal(
    hiddenH1Chain.length,
    0,
    `${routePath}: <h1> is wrapped/styled with opacity:0 (${hiddenH1Chain.join(' -> ')})`
  );

  assert.equal(
    headings[0].level,
    1,
    `${routePath}: first heading must be <h1>, got <h${headings[0].level}>`
  );
  for (let i = 1; i < headings.length; i++) {
    const prev = headings[i - 1].level;
    const curr = headings[i].level;
    assert.ok(
      curr <= prev + 1,
      `${routePath}: skipped heading level <h${prev}> -> <h${curr}> ("${headings[i].text}")`
    );
  }

  // 10. Internal links & route-specific semantic checks (A8)
  const internalLinks = extractInternalLinks(bodyHtml);
  assert.ok(
    internalLinks.length >= 3,
    `${routePath}: expected internal <a href="/..."> links, found ${internalLinks.length}`
  );

  if (routePath === '/') {
    assert.ok(
      internalLinks.some((href) => href === '/case-studies'),
      '/: expected internal link to /case-studies'
    );
    assert.ok(
      internalLinks.some((href) => href === '/modernization-lab'),
      '/: expected internal link to /modernization-lab'
    );
  }

  if (routePath === '/about') {
    const abhishekImg = bodyHtml.match(/<img\b[^>]*src=["']\/assets\/abhishek(?:-\d+)?\.(?:png|webp)["'][^>]*>/i);
    assert.ok(abhishekImg, '/about: expected founder portrait (/assets/abhishek*.png|webp)');
    const imgAttrs = parseAttributes(abhishekImg[0]);
    assert.ok(imgAttrs.width, '/about: founder portrait missing width attribute');
    assert.ok(imgAttrs.height, '/about: founder portrait missing height attribute');
    assert.ok(
      imgAttrs.alt && imgAttrs.alt.trim().length > 10,
      '/about: founder portrait needs descriptive alt text'
    );
  }

  if (routePath.startsWith('/services/')) {
    assert.match(
      bodyHtml,
      /<nav\b[^>]*\baria-label=["']Breadcrumb["'][^>]*>/i,
      `${routePath}: missing <nav aria-label="Breadcrumb">`
    );
  }

  if (routePath === '/industrial-training') {
    const formMatch = bodyHtml.match(/<form\b[\s\S]*?<\/form>/i);
    assert.ok(formMatch, '/industrial-training: expected enrollment <form>');
    const labelMatches = [...formMatch[0].matchAll(/<label\b([^>]*)>/gi)];
    assert.ok(labelMatches.length > 0, '/industrial-training: expected <label> elements in form');
    for (const lm of labelMatches) {
      const attrs = parseAttributes(`<label${lm[1]}>`);
      assert.ok(
        attrs.for && attrs.for.trim().length > 0,
        '/industrial-training: form <label> missing for attribute'
      );
    }
  }
}

function assertValid404Html(html, label) {
  const headHtml = extractHead(html);
  const bodyHtml = extractBody(html);
  const metas = extractMetas(headHtml);
  const robots = getMetaContent(metas, 'name', 'robots');
  assert.ok(robots, `${label}: missing <meta name="robots">`);
  assert.match(
    robots.toLowerCase(),
    /\bnoindex\b/,
    `${label}: expected noindex in robots meta, got "${robots}"`
  );
  assert.match(
    robots.toLowerCase(),
    /\bnofollow\b/,
    `${label}: expected nofollow in robots meta, got "${robots}"`
  );

  const mainMatch = bodyHtml.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  assert.ok(mainMatch, `${label}: missing <main>`);
  assert.ok(stripTags(mainMatch[1]).length > 10, `${label}: <main> must be non-empty`);

  const headings = extractHeadings(bodyHtml);
  const h1s = headings.filter((h) => h.level === 1);
  assert.equal(h1s.length, 1, `${label}: expected exactly one <h1>`);
}

describe('Build / dist/ SEO & Prerender Audit', () => {
  it('contains all required static crawl assets and all 19 prerendered routes', () => {
    assert.ok(fs.existsSync(DIST_DIR), 'dist/ directory must exist (run npm run build)');

    for (const route of CANONICAL_ROUTES) {
      const fullPath = path.join(DIST_DIR, route.distFile);
      assert.ok(fs.existsSync(fullPath), `Missing prerendered route file: dist/${route.distFile}`);
    }

    for (const staticFile of ['404.html', 'sitemap.xml', 'robots.txt', GSC_FILENAME]) {
      const fullPath = path.join(DIST_DIR, staticFile);
      assert.ok(fs.existsSync(fullPath), `Missing static file: dist/${staticFile}`);
    }
  });

  it('dist/sitemap.xml is valid XML <urlset> with all 19 www URLs and zero apex URLs', () => {
    const sitemapPath = path.join(DIST_DIR, 'sitemap.xml');
    const xml = fs.readFileSync(sitemapPath, 'utf8');

    assert.match(xml, /<urlset\b[^>]*xmlns=["']http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9["'][^>]*>/i);
    assert.match(xml, /<\/urlset>/i);
    assert.ok(!APEX_URL_REGEX.test(xml), 'sitemap.xml must not contain non-www https://devopswithai.in URLs');

    const locs = [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/gi)].map((m) => m[1].trim());
    const expectedUrls = CANONICAL_ROUTES.map((r) => `${SITE_URL}${r.path}`);
    assert.equal(locs.length, expectedUrls.length, `Expected ${expectedUrls.length} <loc> entries, got ${locs.length}`);

    for (const expectedUrl of expectedUrls) {
      assert.ok(locs.includes(expectedUrl), `sitemap.xml missing URL: ${expectedUrl}`);
    }
  });

  it('dist/robots.txt and Google Search Console verification file match canonical contract', () => {
    const robotsTxt = fs.readFileSync(path.join(DIST_DIR, 'robots.txt'), 'utf8');
    assert.match(
      robotsTxt,
      new RegExp(`Sitemap:\\s*${SITE_URL.replace(/\./g, '\\.')}/sitemap\\.xml`, 'i'),
      'robots.txt must reference https://www.devopswithai.in/sitemap.xml'
    );
    assert.ok(!APEX_URL_REGEX.test(robotsTxt), 'robots.txt must not reference non-www URL');

    const gscContent = fs.readFileSync(path.join(DIST_DIR, GSC_FILENAME), 'utf8').trim();
    assert.equal(gscContent, GSC_EXPECTED_CONTENT);
  });

  it('all 19 prerendered HTML files satisfy metadata, JSON-LD, heading, and semantic checks', () => {
    const collectors = {
      titles: new Map(),
      descriptions: new Map(),
      ogTitles: new Map(),
      ogDescriptions: new Map(),
    };

    for (const route of CANONICAL_ROUTES) {
      const html = fs.readFileSync(path.join(DIST_DIR, route.distFile), 'utf8');
      assertValidRouteHtml(html, route, collectors);
    }
  });

  it('dist/404.html includes noindex, nofollow, <main>, and <h1>', () => {
    const html404 = fs.readFileSync(path.join(DIST_DIR, '404.html'), 'utf8');
    assertValid404Html(html404, 'dist/404.html');
  });

  it('all JS chunks in dist/assets/*.js are under 300 kB (307200 bytes)', () => {
    const assetsDir = path.join(DIST_DIR, 'assets');
    assert.ok(fs.existsSync(assetsDir), 'dist/assets/ directory must exist');
    const jsFiles = fs.readdirSync(assetsDir).filter((f) => f.endsWith('.js'));
    assert.ok(jsFiles.length > 0, 'Expected at least one JS chunk in dist/assets/');

    for (const file of jsFiles) {
      const size = fs.statSync(path.join(assetsDir, file)).size;
      assert.ok(
        size < MAX_JS_CHUNK_BYTES,
        `JS chunk dist/assets/${file} is ${size} bytes (must be < ${MAX_JS_CHUNK_BYTES})`
      );
    }
  });
});

const LIVE_ENABLED = process.env.LIVE_AUDIT === '1';

describe('Live Site HTTP Audit (https://www.devopswithai.in/)', { skip: !LIVE_ENABLED }, () => {
  it('A1: /sitemap.xml returns 200 XML with all 19 www URLs', async () => {
    const res = await fetch(`${SITE_URL}/sitemap.xml`);
    assert.equal(res.status, 200);
    const contentType = res.headers.get('content-type') || '';
    assert.match(contentType, /xml/i, `Expected XML content-type, got "${contentType}"`);
    const xml = await res.text();
    assert.match(xml, /<urlset\b/i);
    assert.ok(!APEX_URL_REGEX.test(xml), 'Live sitemap.xml must not contain non-www URLs');
    const locs = [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/gi)].map((m) => m[1].trim());
    for (const route of CANONICAL_ROUTES) {
      const expectedUrl = `${SITE_URL}${route.path}`;
      assert.ok(locs.includes(expectedUrl), `Live sitemap.xml missing ${expectedUrl}`);
    }
  });

  it('A2: /robots.txt and Google verification file return expected 200 responses', async () => {
    const robotsRes = await fetch(`${SITE_URL}/robots.txt`);
    assert.equal(robotsRes.status, 200);
    const robotsTxt = await robotsRes.text();
    assert.match(robotsTxt, /Sitemap:\s*https:\/\/www\.devopswithai\.in\/sitemap\.xml/i);

    const gscRes = await fetch(`${SITE_URL}/${GSC_FILENAME}`);
    assert.equal(gscRes.status, 200);
    const gscBody = (await gscRes.text()).trim();
    assert.equal(gscBody, GSC_EXPECTED_CONTENT);
  });

  it('A3: trailing-slash 301 normalization and apex-to-www 301 redirect', async () => {
    const slashRes = await fetch(`${SITE_URL}/about/`, { redirect: 'manual' });
    assert.equal(slashRes.status, 301, `Expected 301 for /about/, got ${slashRes.status}`);
    const slashLocation = slashRes.headers.get('location') || '';
    assert.ok(
      slashLocation === '/about' || slashLocation === `${SITE_URL}/about`,
      `Unexpected Location header for /about/: "${slashLocation}"`
    );

    const apexRes = await fetch('https://devopswithai.in/', { redirect: 'manual' });
    assert.equal(apexRes.status, 301, `Expected 301 for https://devopswithai.in/, got ${apexRes.status}`);
    const apexLocation = apexRes.headers.get('location') || '';
    assert.ok(
      apexLocation.startsWith(SITE_URL),
      `Expected apex redirect to ${SITE_URL}, got "${apexLocation}"`
    );
  });

  it('A4, A6, A7, A8: all 19 live routes return 200 with valid prerendered HTML, SEO metadata, JSON-LD, and semantics', async () => {
    const collectors = {
      titles: new Map(),
      descriptions: new Map(),
      ogTitles: new Map(),
      ogDescriptions: new Map(),
    };

    const responses = await Promise.all(
      CANONICAL_ROUTES.map(async (route) => {
        const res = await fetch(`${SITE_URL}${route.path}`, { redirect: 'manual' });
        const html = await res.text();
        return { route, status: res.status, html };
      })
    );

    for (const { route, status, html } of responses) {
      assert.equal(status, 200, `Live route ${route.path} returned HTTP ${status}`);
      assertValidRouteHtml(html, route, collectors);
    }
  });

  it('A5: nonexistent routes return HTTP 404 with noindex, nofollow and <h1>', async () => {
    for (const missingPath of ['/nonexistent-page-xyz', '/services/nonexistent-xyz']) {
      const res = await fetch(`${SITE_URL}${missingPath}`, { redirect: 'manual' });
      assert.equal(res.status, 404, `Expected 404 for ${missingPath}, got ${res.status}`);
      const html = await res.text();
      assertValid404Html(html, `live ${missingPath}`);
    }
  });

  it('A10: security headers on / and cache-control headers on /, /assets/*.js, /sitemap.xml, /robots.txt', async () => {
    const rootRes = await fetch(`${SITE_URL}/`);
    assert.equal(rootRes.status, 200);
    const rootHtml = await rootRes.text();

    const hsts = rootRes.headers.get('strict-transport-security') || '';
    const xcto = rootRes.headers.get('x-content-type-options') || '';
    const xfo = rootRes.headers.get('x-frame-options') || '';
    const referrerPolicy = rootRes.headers.get('referrer-policy') || '';
    const permissionsPolicy = rootRes.headers.get('permissions-policy') || '';
    const rootCache = rootRes.headers.get('cache-control') || '';

    assert.match(hsts, /max-age=/i, 'Missing strict-transport-security header');
    assert.equal(xcto.toLowerCase(), 'nosniff', 'x-content-type-options must be nosniff');
    assert.match(xfo, /SAMEORIGIN|DENY/i, 'Missing or weak x-frame-options header');
    assert.ok(referrerPolicy.length > 0, 'Missing referrer-policy header');
    assert.ok(permissionsPolicy.length > 0, 'Missing permissions-policy header');
    assert.match(rootCache, /(?:^|,\s*)max-age=0\b/i, `Expected max-age=0 on /, got "${rootCache}"`);
    assert.match(rootCache, /\bmust-revalidate\b/i, `Expected must-revalidate on /, got "${rootCache}"`);

    const assetMatch = rootHtml.match(/\/assets\/[^"'\s>]+\.js/);
    assert.ok(assetMatch, 'Could not locate /assets/*.js reference in live / HTML');
    const assetRes = await fetch(`${SITE_URL}${assetMatch[0]}`);
    assert.equal(assetRes.status, 200);
    const assetCache = assetRes.headers.get('cache-control') || '';
    assert.match(assetCache, /(?:^|,\s*)max-age=31536000\b/i, `Expected max-age=31536000 on ${assetMatch[0]}, got "${assetCache}"`);
    assert.match(assetCache, /\bimmutable\b/i, `Expected immutable on ${assetMatch[0]}, got "${assetCache}"`);

    for (const staticPath of ['/sitemap.xml', '/robots.txt']) {
      const staticRes = await fetch(`${SITE_URL}${staticPath}`);
      assert.equal(staticRes.status, 200);
      const staticCache = staticRes.headers.get('cache-control') || '';
      assert.match(staticCache, /(?:^|,\s*)max-age=3600\b/i, `Expected max-age=3600 on ${staticPath}, got "${staticCache}"`);
    }
  });
});
