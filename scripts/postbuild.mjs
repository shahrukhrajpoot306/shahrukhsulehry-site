// Runs after "vite build". Creates a real HTML file for the case-study page
// with its own title/description, so LinkedIn/WhatsApp link previews show the
// right text (they don't run JavaScript).
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'

const html = readFileSync('dist/index.html', 'utf8')

// Pre-draw each page's HTML at build time, so text appears before JavaScript loads.
// React 19 puts image preload tags at the start; drop them (the head already preloads the photo).
const { render } = await import('../dist-ssr/entry-server.js')
const drawn = (path) => render(path).replace(/^(<link [^>]*>)+/, '')

// Extra Google data for one page (breadcrumbs, article details), added to the page's <head>
const ld = (data) => `<script type="application/ld+json">${JSON.stringify(data)}</script>`
const BASE = 'https://shahrukhsulehry.com'
const crumbs = (...items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [['Home', '/'], ...items].map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: BASE + path })),
})

const page = (title, desc, path, { body = drawn(path), head = '', ogTitle = title, ogDesc = desc } = {}) =>
  html
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`)
    .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
    .replaceAll(/(name="description" content=")[^"]*/g, `$1${desc}`)
    .replaceAll(/(property="og:description" content=")[^"]*/g, `$1${ogDesc}`)
    .replaceAll(/(property="og:title" content=")[^"]*/g, `$1${ogTitle}`)
    .replaceAll(/(property="og:url" content=")[^"]*/g, `$1https://shahrukhsulehry.com${path}`)
    .replace(/(rel="canonical" href=")[^"]*/, `$1https://shahrukhsulehry.com${path}`)
    .replace('</head>', () => `${head}</head>`)

// Home page: always take title + description from site.ts, so link previews never go stale
const { site, caseStudies, visibleCases, hasGap } = await import('../src/content/site.ts')
// FAQ data for Google: the same questions and answers as the FAQ section, word for word
const faq = ld({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: site.faq.items.filter((f) => !hasGap(f.q + f.a)).map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
})
writeFileSync('dist/index.html', page(site.seo.title, site.seo.description, '/', { head: faq, ogTitle: site.seo.ogTitle, ogDesc: site.seo.ogDescription }))

// Pages are saved as "name.html" (not "name/index.html"), so Cloudflare serves /real-estate
// directly instead of redirecting to /real-estate/ (Google prefers one address per page).
// One static HTML file per case study (list comes from src/content/site.ts)
mkdirSync('dist/work', { recursive: true })
for (const c of caseStudies) {
  const path = `/work/${c.slug}`
  const head =
    ld(crumbs([c.title.replace(/\u2060/g, ''), path])) +
    ld({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: c.title.replace(/\u2060/g, ''),
      description: c.seoDescription,
      url: BASE + path,
      image: `${BASE}/og-image.png`,
      author: { '@id': `${BASE}/#person` },
      publisher: { '@id': `${BASE}/#person` },
    })
  writeFileSync(`dist${path}.html`, page(c.seoTitle, c.seoDescription, path, { head, ogTitle: c.ogTitle, ogDesc: c.ogDescription }))
}
// Real estate page
writeFileSync(
  'dist/real-estate.html',
  page(site.realEstate.seoTitle, site.realEstate.seoDescription, '/real-estate', {
    head: ld(crumbs(['Real estate', '/real-estate'])),
    ogTitle: site.realEstate.ogTitle,
    ogDesc: site.realEstate.ogDescription,
  }),
)

// sitemap.xml: home + real estate page + every case study
const urls = ['/', '/real-estate', ...visibleCases.map((c) => `/work/${c.slug}`)]
const today = new Date().toISOString().slice(0, 10)
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>https://shahrukhsulehry.com${u}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`)
writeFileSync('dist/404.html', page('Page not found | ShahRukh Sulehry', 'This page does not exist.', '/404', { head: '<meta name="robots" content="noindex" />' }))
console.log(`postbuild: ${caseStudies.length} case-study page(s) + 404 written`)
