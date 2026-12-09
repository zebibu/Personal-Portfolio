/**
 * Prerenders every route to static HTML with route-specific <title>, description,
 * canonical and Open Graph tags, then writes sitemap.xml. Runs after `vite build`.
 */
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const ssrEntry = path.join(root, 'dist-ssr', 'entry-server.js')

const { render, getMeta, prerenderRoutes, profile } = await import(pathToFileURL(ssrEntry).href)
let template = await fs.readFile(path.join(dist, 'index.html'), 'utf8')

// Preload the primary Latin font so headline text renders in Geist on first paint.
const font = (await fs.readdir(path.join(dist, 'assets'))).find((f) => /^geist-latin-wght-normal-.*\.woff2$/.test(f))
if (font) template = template.replace('</title>', `</title>\n    <link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin />`)
const site = profile.siteUrl.replace(/\/$/, '')

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const personLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: profile.title,
  url: site,
  image: `${site}${profile.portrait}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Brescia', addressCountry: 'IT' },
  sameAs: [profile.socials.github, profile.socials.linkedin],
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'University of Brescia' },
    { '@type': 'CollegeOrUniversity', name: 'Samara University' },
  ],
  knowsAbout: ['React', 'TypeScript', 'Node.js', 'Express', 'MySQL', 'PostgreSQL', 'Full-stack development'],
}

function applyMeta(html, meta) {
  const url = `${site}${meta.path === '/' ? '/' : meta.path}`
  const t = esc(meta.title)
  const d = esc(meta.description)
  return html
    .replace(/<title>.*?<\/title>/, `<title>${t}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${d}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${t}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${d}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${t}$2`)
    .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${d}$2`)
}

for (const route of prerenderRoutes) {
  const appHtml = render(route)
  let html = template.replace('<div id="root"><!--app-html-->', `<div id="root" data-route="${route}">${appHtml}`)
  html = applyMeta(html, getMeta(route))
  const ld = route === '/' ? `<script type="application/ld+json">${JSON.stringify(personLd)}</script>` : ''
  html = html.replace('<!--structured-data-->', ld)
  const file = route === '/' ? path.join(dist, 'index.html') : path.join(dist, route, 'index.html')
  await fs.mkdir(path.dirname(file), { recursive: true })
  await fs.writeFile(file, html)
  // Also emit /route.html so hosts that resolve clean URLs to "<path>.html" serve the right page.
  if (route !== '/') await fs.writeFile(path.join(dist, `${route}.html`), html)
  console.log(`  prerendered ${route}`)
}

// 404 page (served by most static hosts for unknown paths)
{
  let html = template.replace('<div id="root"><!--app-html-->', `<div id="root" data-route="*">${render('/404')}`).replace('<!--structured-data-->', '')
  html = applyMeta(html, getMeta('/404')).replace('<head>', '<head>\n    <meta name="robots" content="noindex" />')
  await fs.writeFile(path.join(dist, '404.html'), html)
  console.log('  prerendered /404')
}

const today = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${prerenderRoutes.map((r) => `  <url><loc>${site}${r}</loc><lastmod>${today}</lastmod><priority>${r === '/' ? '1.0' : '0.8'}</priority></url>`).join('\n')}
</urlset>
`
await fs.writeFile(path.join(dist, 'sitemap.xml'), sitemap)
await fs.rm(path.join(root, 'dist-ssr'), { recursive: true, force: true })
console.log('  wrote sitemap.xml')
