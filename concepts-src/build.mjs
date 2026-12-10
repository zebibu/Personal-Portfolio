// Builds the static concept websites in public/concepts/<slug>/ from the configs in concepts-src/sites/.
// Usage: node concepts-src/build.mjs [slug ...]
import { readdirSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = dirname(fileURLToPath(import.meta.url))
const out = join(root, '..', 'public', 'concepts')
const PORTFOLIO = 'https://personal-portfolio-zebibus-projects.vercel.app'
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const pad = (n) => String(n).padStart(2, '0')
const arrow = '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3.5 10.5l7-7M5 3.5h5.5V9" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
const right = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
const left = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M13 8H3M7 4L3 8l4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'

const img = (c, i, alt, attrs = '') =>
  `<img src="/concepts/${c.slug}/img/s${i}.webp" srcset="/concepts/${c.slug}/img/s${i}-sm.webp 900w, /concepts/${c.slug}/img/s${i}.webp 1788w" sizes="(max-width: 900px) 94vw, 1100px" width="1788" height="1132" alt="${esc(alt)}" ${attrs}>`

function page(c) {
  const caseUrl = `${PORTFOLIO}/projects/${c.slug}`
  const views = c.views.map((v, i) => ({ ...v, i }))
  const siteData = {
    slug: c.slug, code: c.code, bg: c.bg, overlap: c.overlap, heroTilt: c.heroTilt, pinZoom: c.pinZoom,
    tour: c.tour.map(({ v, x, y, s }) => ({ v, x, y, s })),
    views: views.map((v) => ({ id: v.id, label: v.label, pins: v.pins.map(({ x, y }) => ({ x, y })) })),
  }
  return `<!doctype html>
<html lang="en" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(c.name)}: ${esc(c.tagline)} · Portfolio concept</title>
<meta name="description" content="${esc(c.summary)} A portfolio concept designed and built by Zebibu Alemayew Beyene.">
<meta name="theme-color" content="${c.theme['--bg']}">
<meta property="og:title" content="${esc(c.name)}: ${esc(c.tagline)}">
<meta property="og:description" content="${esc(c.summary)}">
<meta property="og:image" content="${PORTFOLIO}/concepts/${c.slug}/img/og.jpg">
<meta property="og:type" content="website">
<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><circle cx='16' cy='16' r='16' fill='${c.theme['--accent']}'/><text x='16' y='22' font-family='Arial' font-weight='700' font-size='17' text-anchor='middle' fill='${c.theme['--accent-ink']}'>${c.name[0]}</text></svg>`)}">
<link rel="preload" href="/concepts/_shared/fonts/${c.fontFiles[0]}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/concepts/_shared/engine.css">
<style>:root{${Object.entries(c.theme).map(([k, v]) => `${k}:${v}`).join(';')}}${c.css || ''}</style>
</head>
<body class="${c.grain === false ? '' : 'grain'}">
<a class="skip" href="#main">Skip to content</a>
<div class="loader" aria-hidden="true"><div class="loader-in"><div class="loader-top"><span class="loader-name">${esc(c.name)}</span><span class="loader-num">000</span></div><div class="loader-bar"><i></i></div></div></div>

<header class="nav">
  <a class="brand" href="#top" aria-label="${esc(c.name)} home"><span class="brand-mark" aria-hidden="true">${esc(c.name[0])}</span>${esc(c.name)}</a>
  <nav class="links" aria-label="Sections">
    <a href="#tour">Tour</a><a href="#screens">Screens</a><a href="#features">Features</a><a href="#flow">How it works</a><a href="#stack">Stack</a>
  </nav>
  <a class="pill" href="${caseUrl}" data-magnetic><span><span class="lbl-long">Read the </span>case study</span><span class="arw">${arrow}</span></a>
</header>

<main id="main">
<section class="hero" id="top" aria-labelledby="hero-title">
  <div class="hero-bg" aria-hidden="true"><canvas></canvas></div>
  <div class="hero-kicker"><span class="tag"><span class="dot"></span><span class="shine">${esc(c.kicker)}</span></span></div>
  <div class="wordmark-clip"><h1 class="wordmark display" id="hero-title" data-chars>${esc(c.word)}</h1></div>
  <div class="hero-stage">
    <div class="hero-rise">
      <div class="device">
        <div class="device-bar" aria-hidden="true"><i></i><i></i><i></i><span>${esc(c.url)}</span></div>
        ${img(c, c.heroView ?? 0, `${c.name} ${views[c.heroView ?? 0].label} screen with demo data`, 'fetchpriority="high"')}
      </div>
      ${c.chips.map((ch, i) => `<div class="float-chip" style="${ch.pos};--d:${i * -2}s" aria-hidden="true"><span class="ic">${ch.icon}</span><span><b>${esc(ch.b)}</b><br><span style="color:var(--muted)">${esc(ch.s)}</span></span></div>`).join('\n      ')}
    </div>
  </div>
  <div class="wrap hero-foot">
    <div class="now hero-rise">
      <span class="mono"><span class="tag-dot" style="width:7px;height:7px;border-radius:50%;background:var(--accent);display:inline-block"></span>${esc(c.now.kicker)}</span>
      <h2>${esc(c.now.title)}</h2>
      <p>${esc(c.now.sub)}</p>
      <div class="chips">${c.now.chips.map((t) => `<span>${esc(t)}</span>`).join('')}</div>
      <div class="now-foot"><span>${esc(c.now.foot)}</span><a href="#screens">See the screens ${right}</a></div>
    </div>
    <div class="intro hero-rise">
      <p>${esc(c.intro)}</p>
      <span class="mono">Portfolio concept. ${esc(c.name)}${c.fictional ? ` and ${esc(c.fictional)} are` : ' is'} fictional and every name and figure on these screens is demo data.</span>
    </div>
  </div>
</section>

<div class="marquee" aria-hidden="true">
  <div class="marquee-row">${c.marquee[0].map((t) => `<span>${esc(t)}<i>✦</i></span>`).join('')}</div>
  <div class="marquee-row outline">${c.marquee[1].map((t) => `<span>${esc(t)}<i>✦</i></span>`).join('')}</div>
</div>

<section class="statement" aria-label="The problem">
  <div class="statement-in wrap"><p data-words>${esc(c.statement)}</p></div>
</section>

<section class="tour" id="tour" aria-labelledby="tour-title">
  <div class="tour-in">
    <div class="tour-side">
      <span class="eyebrow mono">Camera tour</span>
      <h2 class="sr-only" id="tour-title">A guided tour of ${esc(c.name)}</h2>
      <div class="tour-rail" aria-hidden="true">${c.tour.map(() => '<i><b></b></i>').join('')}</div>
      <div class="tour-copy">
        ${c.tour.map((s, i) => `<div class="tour-step${i === 0 ? ' on' : ''}"><span class="mono">${pad(i + 1)} / ${pad(c.tour.length)}</span><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p></div>`).join('\n        ')}
      </div>
    </div>
    <div class="tour-view">
      <div class="tour-cam">${views.map((v) => img(c, v.i, `${c.name} ${v.label} screen`, `loading="lazy" class="${v.i === c.tour[0].v ? 'on' : ''}"`)).join('')}</div>
      <div class="hud" aria-hidden="true"><i class="br tl"></i><i class="br tr"></i><i class="br bl"></i><i class="br brr"></i><i class="reticle"></i><span class="read"></span><span class="read2"></span></div>
    </div>
  </div>
</section>

<section class="sec runway" id="screens" aria-labelledby="screens-title">
  <div class="wrap">
    <span class="eyebrow mono" data-reveal>Screens · ${pad(views.length)}</span>
    <h2 class="display h2" id="screens-title" data-split>${esc(c.screensTitle)}</h2>
    <p class="lede blur-in">${esc(c.screensLede)}</p>
    <div class="runway-grid" data-reveal>
      <div class="stage">
        <div class="hud" aria-hidden="true"><i class="br tl"></i><i class="br tr"></i><i class="br bl"></i><i class="br brr"></i><span class="json mono" style="text-transform:none"></span><span class="meta mono"></span></div>
        <div class="screen">
          <div class="screen-cam">
            ${views.map((v) => img(c, v.i, `${c.name} ${v.label} screen`, `loading="lazy" class="${v.i === 0 ? 'on' : ''}"`)).join('\n            ')}
            ${views.map((v) => v.pins.map((p, k) => `<button type="button" class="pin${v.i === 0 ? ' on' : ''}" data-v="${v.i}" data-i="${k}" style="left:${p.x}%;top:${p.y}%" aria-label="${k + 1}: ${esc(p.t)}"${v.i === 0 ? '' : ' tabindex="-1"'}>${k + 1}</button>`).join('')).join('\n            ')}
          </div>
        </div>
        <div class="tline">
          <button type="button" class="tl-btn tl-prev" aria-label="Previous screen">${left}</button>
          <div class="tl-segs">${views.map((v) => `<button type="button" class="tl-seg"><b></b>${pad(v.i + 1)}<span>&nbsp;&nbsp;${esc(v.label)}</span><span class="sr-only">: show ${esc(v.label)}</span></button>`).join('')}</div>
          <button type="button" class="tl-btn tl-play"></button>
          <button type="button" class="tl-btn tl-next" aria-label="Next screen">${right}</button>
        </div>
      </div>
      <aside class="panel" aria-live="polite">
        <span class="mono">On this screen</span>
        <h3>${esc(views[0].label)}</h3>
        ${views.map((v) => `<ul class="plist"${v.i === 0 ? '' : ' hidden'}>${v.pins.map((p, k) => `<li><button type="button" aria-pressed="false"><span class="n">${k + 1}</span><span><b>${esc(p.t)}</b><small>${esc(p.d)}</small></span><span class="plus" aria-hidden="true">+</span></button></li>`).join('')}</ul>`).join('\n        ')}
        <p class="panel-foot">Tap a pin to push the camera in. Real screens from the working prototype, with demo data.</p>
      </aside>
    </div>
  </div>
</section>

<section class="sec" id="features" aria-labelledby="features-title" style="padding-top:0">
  <div class="wrap">
    <span class="eyebrow mono" data-reveal>Features · ${pad(c.features.length)}</span>
    <h2 class="display h2" id="features-title" data-split>${esc(c.featuresTitle)}</h2>
    <div class="cards">
      ${c.features.map((f, i) => `<article class="card${f.wide ? ' wide' : ''}" data-reveal style="--d:${(i % 4) * 0.07}s"><span class="mono">${pad(i + 1)}</span><h3>${esc(f.title)}</h3><p>${esc(f.body)}</p></article>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="flow" id="flow" aria-labelledby="flow-title">
  <div class="flow-in">
    <div class="wrap">
      <span class="eyebrow mono">How it works</span>
      <h2 class="display h2" id="flow-title" data-split>${esc(c.flowTitle)}</h2>
    </div>
    <div class="flow-track">
      ${c.flow.map((s, i) => `<article class="step"><span class="big" aria-hidden="true">${pad(i + 1)}</span><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p></article>`).join('\n      ')}
    </div>
    <div class="flow-bar" aria-hidden="true"><i></i></div>
  </div>
</section>

<section class="sec" id="stack" aria-labelledby="stack-title">
  <div class="wrap stack-grid">
    <div>
      <span class="eyebrow mono" data-reveal>How I would build it</span>
      <h2 class="display h2" id="stack-title" data-split>${esc(c.stackTitle)}</h2>
      <p class="lede blur-in">${esc(c.stackLede)}</p>
      <div class="techs" data-reveal>${c.stack.map((t) => `<span>${esc(t)}</span>`).join('')}</div>
    </div>
    <div class="layers">
      ${c.layers.map((l, i) => `<div class="layer" data-reveal style="--d:${i * 0.08}s"><span class="mono">${esc(l.name)}</span><ul>${l.items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="cta" aria-labelledby="cta-title">
  <div class="wrap">
    <h2 class="display" id="cta-title" data-split>${esc(c.cta)}</h2>
    <div class="cta-btns" data-reveal>
      <a class="pill accent-pill" href="${caseUrl}" data-magnetic>Read the case study<span class="arw">${arrow}</span></a>
      <a class="pill ghost" href="${PORTFOLIO}/#contact" data-magnetic>Work with me<span class="arw">${arrow}</span></a>
    </div>
  </div>
  <div class="giant" aria-hidden="true" data-text="${esc(c.word)}"></div>
</section>
</main>

<footer class="foot">
  <div class="wrap foot-in">
    <p>${esc(c.name)} is a portfolio concept designed and built by <a href="${PORTFOLIO}">Zebibu Alemayew Beyene</a>. It is not a real product or company; the screens come from a working prototype filled with demo data.</p>
    <p class="mono" style="text-transform:none;letter-spacing:0">Type: ${esc(c.fontCredit)} · SIL Open Font License</p>
  </div>
</footer>

<script type="application/json" id="site-data">${JSON.stringify(siteData)}</script>
<script src="/concepts/_shared/engine.js" defer></script>
</body>
</html>
`
}

const want = process.argv.slice(2)
const files = readdirSync(join(root, 'sites')).filter((f) => f.endsWith('.mjs'))
for (const f of files) {
  const c = (await import(pathToFileURL(join(root, 'sites', f)).href)).default
  if (want.length && !want.includes(c.slug)) continue
  mkdirSync(join(out, c.slug), { recursive: true })
  writeFileSync(join(out, c.slug, 'index.html'), page(c))
  console.log('built', c.slug)
}
