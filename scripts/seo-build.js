import { clinicStructuredData, getPageSeo, seoPages, siteOrigin } from '../src/seo.js';

const escapeHtml = (text) => text.replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);

function pageHtml(html, path) {
  const page = getPageSeo(path);
  return html
    .replace(/<title>.*?<\/title>/s, `<title>${escapeHtml(page.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/?\s*>/, `<meta name="description" content="${escapeHtml(page.description)}">`)
    .replace('</head>', `    <link rel="canonical" href="${escapeHtml(page.canonical)}">
    <meta name="robots" content="${page.robots}">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="Highland Hills Dental Centre">
    <meta property="og:title" content="${escapeHtml(page.title)}">
    <meta property="og:description" content="${escapeHtml(page.description)}">
    <meta property="og:url" content="${escapeHtml(page.canonical)}">
    <script type="application/ld+json">${JSON.stringify(clinicStructuredData).replace(/</g, '\\u003c')}</script>
  </head>`);
}

// Publish route-specific HTML metadata as well as updating it during client navigation.
// Page bodies still render in React; this is not full content prerendering.
export default function seoBuild() {
  return {
    name: 'clinic-seo',
    enforce: 'post',
    generateBundle(_options, bundle) {
      const entry = bundle['index.html'];
      if (!entry || entry.type !== 'asset') throw new Error('SEO build requires index.html');
      const template = String(entry.source);
      entry.source = pageHtml(template, '/');
      for (const path of Object.keys(seoPages).filter((path) => path !== '/')) {
        this.emitFile({ type: 'asset', fileName: `${path.slice(1)}/index.html`, source: pageHtml(template, path) });
      }
      this.emitFile({ type: 'asset', fileName: '404.html', source: pageHtml(template, '/404') });
      const urls = Object.keys(seoPages).map((path) => `  <url><loc>${escapeHtml(siteOrigin + path)}</loc></url>`).join('\n');
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n` });
    },
  };
}
