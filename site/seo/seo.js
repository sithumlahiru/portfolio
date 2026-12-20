// SEO console: turns settings.json into the managed <head> block of index.html, robots.txt and sitemap.xml.
// Used by the console page (browser) and runnable from Node for a one-off rebuild.

export const START = '<!-- seo:start · managed by /site/seo, edits inside this block get replaced -->';
export const END = '<!-- seo:end -->';

const esc = (s) => String(s ?? '')
  .replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const trim = (s) => String(s ?? '').trim();

export function origin(s) {
  try { return new URL(trim(s.siteUrl)).origin; } catch { return ''; }
}

export function absUrl(path, s) {
  const p = trim(path);
  if (!p) return '';
  try { return new URL(p, origin(s) + '/').href; } catch { return p; }
}

export function canonical(s) {
  return absUrl(trim(s.canonical) || '/', s);
}

export function robotsDirective(s) {
  const r = s.robots || {};
  const parts = [r.index === false ? 'noindex' : 'index', r.follow === false ? 'nofollow' : 'follow'];
  if (r.index !== false) parts.push('max-image-preview:large');
  return parts.join(', ');
}

export function structuredData(s) {
  const p = s.person || {};
  const url = canonical(s);
  const graph = [{
    '@type': 'WebSite',
    '@id': url + '#website',
    url,
    name: trim(s.og?.siteName) || trim(p.name) || trim(s.title),
    inLanguage: trim(s.locale).replace('_', '-') || undefined,
  }];
  if (trim(p.name)) {
    const person = {
      '@type': 'Person',
      '@id': url + '#person',
      name: trim(p.name),
      url,
      jobTitle: trim(p.jobTitle) || undefined,
      image: absUrl(p.image, s) || undefined,
      email: trim(p.email) ? 'mailto:' + trim(p.email) : undefined,
      sameAs: (p.sameAs || []).map(trim).filter(Boolean),
    };
    if (trim(p.worksForName)) {
      person.worksFor = { '@type': 'Organization', name: trim(p.worksForName), url: trim(p.worksForUrl) || undefined };
    }
    if (trim(p.country)) person.address = { '@type': 'PostalAddress', addressCountry: trim(p.country) };
    if (!person.sameAs.length) delete person.sameAs;
    graph.push(person);
    graph[0].publisher = { '@id': url + '#person' };
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

export function buildHead(s) {
  const og = s.og || {};
  const tw = s.twitter || {};
  const v = s.verification || {};
  const url = canonical(s);
  const title = trim(s.title);
  const desc = trim(s.description);
  const ogTitle = trim(og.title) || title;
  const ogDesc = trim(og.description) || desc;
  const img = absUrl(og.image, s);
  const m = (name, content) => trim(content) ? `<meta name="${name}" content="${esc(trim(content))}">` : null;
  const p = (prop, content) => trim(content) ? `<meta property="${prop}" content="${esc(trim(content))}">` : null;
  const handle = (h) => { h = trim(h); return h && !h.startsWith('@') ? '@' + h : h; };
  const json = JSON.stringify(structuredData(s), null, 2).replace(/</g, '\\u003c');

  const lines = [
    START,
    `<title>${esc(title)}</title>`,
    m('description', desc),
    m('author', s.author),
    m('robots', robotsDirective(s)),
    `<link rel="canonical" href="${esc(url)}">`,
    m('theme-color', s.themeColor),
    m('google-site-verification', v.google),
    m('msvalidate.01', v.bing),
    p('og:type', 'website'),
    p('og:site_name', og.siteName),
    p('og:locale', s.locale),
    p('og:url', url),
    p('og:title', ogTitle),
    p('og:description', ogDesc),
    p('og:image', img),
    img ? p('og:image:width', og.imageWidth) : null,
    img ? p('og:image:height', og.imageHeight) : null,
    img ? p('og:image:alt', og.imageAlt) : null,
    m('twitter:card', tw.card || (img ? 'summary_large_image' : 'summary')),
    m('twitter:site', handle(tw.handle)),
    m('twitter:creator', handle(tw.handle)),
    m('twitter:title', ogTitle),
    m('twitter:description', ogDesc),
    m('twitter:image', img),
    img ? m('twitter:image:alt', og.imageAlt) : null,
    `<script type="application/ld+json">\n${json}\n</script>`,
    END,
  ];
  return lines.filter(Boolean).join('\n');
}

// Put the managed block into index.html: replace an existing block, else take the place of <title>.
export function applyHead(html, block) {
  const managed = /<!-- seo:start[\s\S]*?<!-- seo:end -->/;
  if (managed.test(html)) return html.replace(managed, () => block);
  const title = /<title>[\s\S]*?<\/title>/i;
  if (title.test(html)) return html.replace(title, () => block);
  return html.replace(/<\/head>/i, () => block + '\n</head>');
}

export function buildRobots(s) {
  const r = s.robots || {};
  const lines = ['User-agent: *'];
  lines.push(r.index === false ? 'Disallow: /' : 'Allow: /');
  lines.push('Disallow: /site/');
  const extra = trim(r.extra);
  if (extra) lines.push('', extra);
  lines.push('', `Sitemap: ${origin(s)}/sitemap.xml`, '');
  return lines.join('\n');
}

export function buildSitemap(s, date = new Date().toISOString().slice(0, 10)) {
  const urls = [canonical(s), ...((s.sitemap && s.sitemap.extra) || []).map((u) => absUrl(u, s))]
    .filter((u, i, a) => u && a.indexOf(u) === i);
  const body = urls.map((u) => `  <url>\n    <loc>${esc(u)}</loc>\n    <lastmod>${date}</lastmod>\n  </url>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}

// Plain-language checks shown in the console. level: ok | warn | error
export function checks(s) {
  const out = [];
  const add = (level, text) => out.push({ level, text });
  const title = trim(s.title);
  const desc = trim(s.description);
  if (!title) add('error', 'The page title is empty.');
  else if (title.length < 30) add('warn', `The title is short (${title.length} characters). 30–60 gives search results more to show.`);
  else if (title.length > 60) add('warn', `The title is ${title.length} characters. Google usually cuts it off after about 60.`);
  else add('ok', `Title length is good (${title.length} characters).`);
  if (!desc) add('error', 'The description is empty, so Google will pick its own text from the page.');
  else if (desc.length < 70) add('warn', `The description is short (${desc.length} characters). Aim for 70–160.`);
  else if (desc.length > 160) add('warn', `The description is ${desc.length} characters. Google usually cuts it off after about 160.`);
  else add('ok', `Description length is good (${desc.length} characters).`);
  if (!/^https:\/\//.test(trim(s.siteUrl))) add('error', 'The site address should start with https://.');
  if (s.robots && s.robots.index === false) add('warn', 'Search engines are told not to index the site.');
  else add('ok', 'Search engines are allowed to index the site.');
  if (!trim(s.og?.image)) add('warn', 'No share image, so links on LinkedIn, X and Slack show without a picture.');
  else if (!trim(s.og?.imageAlt)) add('warn', 'The share image has no alt text.');
  else add('ok', 'Share image and alt text are set.');
  if (!trim(s.person?.name)) add('warn', 'No name in the structured data, so Google can’t link the site to you as a person.');
  else if (!(s.person.sameAs || []).filter((x) => trim(x)).length) add('warn', 'Add profile links (LinkedIn, Dribbble…) so Google can connect them to you.');
  else add('ok', `Structured data names you and links ${s.person.sameAs.filter((x) => trim(x)).length} profiles.`);
  if (!trim(s.verification?.google)) add('warn', 'No Google Search Console code. Add one to see how the site does in search.');
  return out;
}
