// Builds the static concept websites in public/concepts/<slug>/ from the configs in concepts-src/sites/.
// Each site picks its own hero and its own sequence of sections, so every product gets a layout that fits its purpose.
// Usage: node concepts-src/build.mjs [slug ...]
import { readdirSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = dirname(fileURLToPath(import.meta.url))
const out = join(root, '..', 'public', 'concepts')
const PORTFOLIO = 'https://personal-portfolio-zebibus-projects.vercel.app'
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const plain = (s) => esc(String(s).replace(/\*/g, ''))
const pad = (n) => String(n).padStart(2, '0')
const arrow = '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3.5 10.5l7-7M5 3.5h5.5V9" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
const right = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
const left = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M13 8H3M7 4L3 8l4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'

const img = (c, i, alt, attrs = '') =>
  `<img src="/concepts/${c.slug}/img/s${i}.webp" srcset="/concepts/${c.slug}/img/s${i}-sm.webp 900w, /concepts/${c.slug}/img/s${i}.webp 1788w" sizes="(max-width: 900px) 94vw, 1100px" width="1788" height="1132" alt="${esc(alt)}" ${attrs}>`

const NAV = { tour: 'Tour', runway: 'Screens', gallery: 'Screens', features: 'Features', flow: 'How it works', timeline: 'How it works', stack: 'Stack' }
const ID = { tour: 'tour', runway: 'screens', gallery: 'gallery', features: 'features', flow: 'flow', timeline: 'journey', stack: 'stack' }

function page(c) {
  const caseUrl = `${PORTFOLIO}/projects/${c.slug}`
  const views = c.views.map((v, i) => ({ ...v, i }))
  const layout = c.layout || ['marquee', 'statement', 'tour', 'runway', 'features', 'flow', 'stack', 'cta']
  const hero = c.hero || 'wordmark'
  const firstScreens = layout.includes('runway') ? '#screens' : layout.includes('gallery') ? '#gallery' : '#features'
  const disclaimer = `Portfolio concept. ${esc(c.name)}${c.fictional ? ` and ${esc(c.fictional)} are` : ' is'} fictional and every name and figure on these screens is demo data.`
  const siteData = {
    slug: c.slug, code: c.code, bg: c.bg, light: !!c.light, overlap: c.overlap, heroTilt: c.heroTilt, pinZoom: c.pinZoom, hero,
    tour: c.tour.map(({ v, x, y, s }) => ({ v, x, y, s })),
    views: views.map((v) => ({ id: v.id, label: v.label, pins: v.pins.map(({ x, y }) => ({ x, y })) })),
  }
  const device = (i = c.heroView ?? 0, cls = 'main') => `<div class="device ${cls}">
        <div class="device-bar" aria-hidden="true"><i></i><i></i><i></i><span>${esc(c.url)}</span></div>
        ${img(c, i, `${c.name} ${views[i].label} screen with demo data`, cls === 'main' ? 'fetchpriority="high"' : 'loading="lazy"')}
      </div>`
  const chips = () => (c.chips || []).map((ch, i) => `<div class="float-chip" style="${ch.pos};--d:${i * -2}s" aria-hidden="true"><span class="ic">${ch.icon}</span><span><b>${esc(ch.b)}</b><br><span class="sub">${esc(ch.s)}</span></span></div>`).join('\n      ')
  const kicker = `<span class="tag"><span class="dot"></span><span class="shine">${esc(c.kicker)}</span></span>`
  const ctas = (cls = '') => `<div class="cta-btns ${cls}">
        <a class="pill accent-pill" href="${firstScreens}" data-magnetic>See the screens<span class="arw">${right}</span></a>
        <a class="pill ghost" href="${caseUrl}" data-magnetic>Case study<span class="arw">${arrow}</span></a>
      </div>`
  const nowCard = () => `<div class="now hero-rise">
      <span class="mono"><span class="ndot"></span>${esc(c.now.kicker)}</span>
      <h2>${esc(c.now.title)}</h2>
      <p>${esc(c.now.sub)}</p>
      <div class="chips">${c.now.chips.map((t) => `<span>${esc(t)}</span>`).join('')}</div>
      <div class="now-foot"><span>${esc(c.now.foot)}</span><a href="${firstScreens}">See the screens ${right}</a></div>
    </div>`
  const h1 = (cls = '') => `<h1 class="display hero-h1 ${cls}" id="hero-title" data-split>${esc(c.headline || c.tagline)}</h1>`
  const facts = () => (c.facts ? `<ul class="facts">${c.facts.map((f) => `<li><b>${esc(f.n)}</b><span>${esc(f.l)}</span></li>`).join('')}</ul>` : '')

  const heroes = {
    wordmark: () => `
  <div class="hero-kicker">${kicker}</div>
  <div class="wordmark-clip"><h1 class="wordmark display" id="hero-title" data-chars>${esc(c.word)}</h1></div>
  <div class="hero-stage">
    <div class="hero-rise">
      ${device()}
      ${chips()}
    </div>
  </div>
  <div class="wrap hero-foot">
    ${nowCard()}
    <div class="intro hero-rise"><p>${esc(c.intro)}</p><span class="mono">${disclaimer}</span></div>
  </div>`,
    split: () => `
  <div class="wrap split-grid">
    <div class="split-copy">
      <div class="hero-rise">${kicker}</div>
      ${h1()}
      <p class="lede hero-rise">${esc(c.intro)}</p>
      <div class="hero-rise">${ctas('left')}</div>
      <div class="hero-rise">${facts()}</div>
      <span class="mono disclaimer hero-rise">${disclaimer}</span>
    </div>
    <div class="split-visual hero-rise">
      ${c.blueprint ? `<div class="bp" aria-hidden="true"><span class="bp-w">${esc(c.blueprint.w)}</span><span class="bp-h">${esc(c.blueprint.h)}</span><span class="bp-c tl">${esc(c.blueprint.tl)}</span><span class="bp-c br">${esc(c.blueprint.br)}</span></div>` : ''}
      ${device()}
      ${chips()}
    </div>
  </div>`,
    chat: () => `
  <div class="wrap split-grid">
    <div class="split-copy">
      <div class="hero-rise">${kicker}</div>
      ${h1()}
      <p class="lede hero-rise">${esc(c.intro)}</p>
      <div class="hero-rise">${ctas('left')}</div>
      <span class="mono disclaimer hero-rise">${disclaimer}</span>
    </div>
    <div class="chat-visual hero-rise">
      ${device(c.heroView ?? 0, 'main back')}
      <div class="chat" role="img" aria-label="Animated example: a customer asks about a shirt on WhatsApp, the AI assistant answers from stock and a payment link is sent.">
        <div class="chat-head" aria-hidden="true"><span class="av">${esc(c.chat.avatar)}</span><span><b>${esc(c.chat.name)}</b><small>${esc(c.chat.channel)}</small></span><span class="live">AI on</span></div>
        <div class="msgs" aria-hidden="true">${c.chat.msgs.map((m) => `<div class="msg ${m.who}">${m.who === 'ai' ? '<em>AI reply</em>' : ''}${m.who === 'card' ? `<span class="pay">${m.icon || ''}</span>` : ''}<span>${esc(m.t)}</span></div>`).join('')}<div class="typing"><i></i><i></i><i></i></div></div>
      </div>
    </div>
  </div>`,
    center: () => `
  <div class="wrap center-copy">
    <div class="hero-rise">${kicker}</div>
    ${h1('center')}
    <p class="lede hero-rise center">${esc(c.intro)}</p>
    <div class="hero-rise">${ctas('')}</div>
  </div>
  <div class="center-stage hero-rise">
    ${c.route ? routeSvg(c) : ''}
    <div class="center-device">${device()}${chips()}</div>
  </div>
  <p class="mono disclaimer wrap center-note">${disclaimer}</p>`,
    deck: () => `
  <div class="wrap split-grid deck-grid">
    <div class="split-copy">
      <div class="hero-rise">${kicker}</div>
      ${h1()}
      <p class="lede hero-rise">${esc(c.intro)}</p>
      <div class="hero-rise">${ctas('left')}</div>
      <div class="hero-rise">${facts()}</div>
      <span class="mono disclaimer hero-rise">${disclaimer}</span>
    </div>
    <div class="deck hero-rise">
      ${[2, 1, 0].map((i, k) => `<div class="deck-card d${k}">${device(i, k === 2 ? 'main' : 'sub')}<span class="deck-label mono">${esc(views[i].label)}</span></div>`).join('\n      ')}
      ${chips()}
    </div>
  </div>`,
    poster: () => `
  <div class="wrap poster">
    <div class="poster-top hero-rise">${kicker}<span class="mono">${esc(c.posterMeta)}</span></div>
    <h1 class="poster-lines" id="hero-title" aria-label="${plain(c.posterLines.join(' '))}">${c.posterLines.map((l, i) => `<span class="poster-line pl${i % 3}" aria-hidden="true"><span>${esc(l)}</span></span>`).join('')}</h1>
    <div class="poster-body">
      <div class="poster-copy hero-rise"><p class="lede">${esc(c.intro)}</p>${ctas('left')}<span class="mono disclaimer">${disclaimer}</span></div>
      <div class="poster-visual hero-rise"><div class="stamp" aria-hidden="true"><svg viewBox="0 0 120 120"><defs><path id="sc" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1 -92 0"/></defs><text><textPath href="#sc">${esc(c.stamp)}</textPath></text></svg><b>${esc(c.stampMid)}</b></div>${device()}${chips()}</div>
    </div>
  </div>`,
    receipt: () => `
  <div class="wrap split-grid">
    <div class="split-copy">
      <div class="hero-rise">${kicker}</div>
      ${h1()}
      <p class="lede hero-rise">${esc(c.intro)}</p>
      <div class="hero-rise">${ctas('left')}</div>
      <span class="mono disclaimer hero-rise">${disclaimer}</span>
    </div>
    <div class="receipt-visual hero-rise" role="img" aria-label="Animated example: a receipt prints with the items, the total, the loyalty points earned and the credit balance.">
      <div class="loyalty" aria-hidden="true"><span class="mono">${esc(c.card.tier)}</span><b>${esc(c.card.name)}</b><span class="pts">${esc(c.card.points)}</span><span class="mono num">${esc(c.card.phone)}</span><i class="chip-ic"></i></div>
      <div class="receipt" aria-hidden="true">
        <div class="r-head"><b>${esc(c.receipt.shop)}</b><span class="mono">${esc(c.receipt.meta)}</span></div>
        <div class="r-lines">${c.receipt.lines.map(([a, b]) => `<div class="r-line"><span>${esc(a)}</span><span>${esc(b)}</span></div>`).join('')}</div>
        <div class="r-total"><span>Total</span><b>${esc(c.receipt.total)}</b></div>
        ${c.receipt.after.map((t) => `<div class="r-after">${esc(t)}</div>`).join('')}
        <div class="r-stamp">${esc(c.receipt.stamp)}</div>
      </div>
    </div>
  </div>`,
    bento: () => `
  <div class="wrap bento-hero">
    <div class="bento-top">
      <div><div class="hero-rise">${kicker}</div>${h1()}</div>
      <div class="hero-rise"><p class="lede">${esc(c.intro)}</p>${ctas('left')}</div>
    </div>
    <div class="bento hero-rise">
      <div class="bt big">${device()}</div>
      ${c.bento.map((b, i) => `<div class="bt t${i}${b.accent ? ' acc' : ''}"><span class="ic">${b.icon}</span><span class="mono">${esc(b.k)}</span><b${b.count ? ` data-count="${b.count}" data-prefix="${esc(b.prefix || '')}"` : ''}>${esc(b.v)}</b><small>${esc(b.s)}</small></div>`).join('\n      ')}
      <div class="bt tags"><div class="tag-roll">${[...c.bentoTags, ...c.bentoTags].map((t) => `<span>${esc(t)}</span>`).join('')}</div></div>
    </div>
    <p class="mono disclaimer">${disclaimer}</p>
  </div>`,
    fullbleed: () => `
  <div class="fb-bg" aria-hidden="true">${img(c, c.heroView ?? 0, '', 'fetchpriority="high"')}</div>
  <div class="fb-hud" aria-hidden="true"><i class="br tl"></i><i class="br tr"></i><i class="br bl"></i><i class="br brr"></i><span class="fb-clock mono">--:--:--</span><span class="fb-coord mono">45.5416° N · 10.2118° E · SIMULATED GPS</span></div>
  <div class="fb-ticker" aria-hidden="true"><div class="fb-roll">${[...c.ticker, ...c.ticker].map((t) => `<span class="mono">${esc(t)}</span>`).join('')}</div></div>
  <div class="wrap fb-copy">
    <div class="fb-panel">
      <div class="hero-rise">${kicker}</div>
      ${h1()}
      <p class="lede hero-rise">${esc(c.intro)}</p>
      <div class="hero-rise">${ctas('left')}</div>
      <span class="mono disclaimer hero-rise">${disclaimer}</span>
    </div>
  </div>`,
  }

  const sections = {
    marquee: () => `
<div class="marquee" aria-hidden="true">
  <div class="marquee-row">${c.marquee[0].map((t) => `<span data-t="${esc(t)}"></span>`).join('')}</div>
  <div class="marquee-row outline">${c.marquee[1].map((t) => `<span data-t="${esc(t)}"></span>`).join('')}</div>
</div>`,
    statement: () => `
<section class="statement" aria-label="The problem">
  <div class="statement-in wrap"><p data-words>${esc(c.statement)}</p></div>
</section>`,
    tour: () => `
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
</section>`,
    runway: () => `
<section class="sec runway" id="screens" aria-labelledby="screens-title">
  <div class="wrap">
    <span class="eyebrow mono" data-reveal>Screens · ${pad(views.length)}</span>
    <h2 class="display h2" id="screens-title" data-split>${esc(c.screensTitle)}</h2>
    <p class="lede blur-in">${esc(c.screensLede)}</p>
    <div class="runway-grid" data-reveal>
      <div class="stage">
        <div class="hud" aria-hidden="true"><i class="br tl"></i><i class="br tr"></i><i class="br bl"></i><i class="br brr"></i><span class="json mono"></span><span class="meta mono"></span></div>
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
</section>`,
    gallery: () => `
<section class="hscroll gallery" id="gallery" aria-labelledby="gallery-title" data-hscroll>
  <div class="hs-in">
    <div class="wrap">
      <span class="eyebrow mono">Screens · ${pad(views.length)}</span>
      <h2 class="display h2" id="gallery-title" data-split>${esc(c.screensTitle)}</h2>
    </div>
    <div class="hs-track">
      ${views.map((v) => `<figure class="g-item">${img(c, v.i, `${c.name} ${v.label} screen`, 'loading="lazy"')}<figcaption><span class="mono">${pad(v.i + 1)} · ${esc(v.label)}</span><span>${esc(v.pins[0].d)}</span></figcaption></figure>`).join('\n      ')}
    </div>
    <div class="hs-bar" aria-hidden="true"><i></i></div>
  </div>
</section>`,
    features: () => {
      const style = c.featuresStyle || 'cards'
      const head = `<span class="eyebrow mono" data-reveal>Features · ${pad(c.features.length)}</span>
    <h2 class="display h2" id="features-title" data-split>${esc(c.featuresTitle)}</h2>`
      if (style === 'list')
        return `
<section class="sec flist" id="features" aria-labelledby="features-title">
  <div class="wrap flist-grid">
    <div class="flist-head">${head}</div>
    <ol class="flist-items">
      ${c.features.map((f, i) => `<li data-reveal><span class="mono">${pad(i + 1)}</span><h3>${esc(f.title)}</h3><p>${esc(f.body)}</p></li>`).join('\n      ')}
    </ol>
  </div>
</section>`
      if (style === 'bento')
        return `
<section class="sec" id="features" aria-labelledby="features-title">
  <div class="wrap">
    ${head}
    <div class="fbento">
      ${c.features.map((f, i) => `<article class="card fb${i}" data-reveal style="--d:${(i % 3) * 0.07}s"><span class="mono">${pad(i + 1)}</span><h3>${esc(f.title)}</h3><p>${esc(f.body)}</p>${i === 7 ? `<div class="fb-shot">${img(c, Math.min(1, views.length - 1), '', 'loading="lazy"')}</div>` : ''}</article>`).join('\n      ')}
    </div>
  </div>
</section>`
      return `
<section class="sec" id="features" aria-labelledby="features-title">
  <div class="wrap">
    ${head}
    <div class="cards">
      ${c.features.map((f, i) => `<article class="card${(c.features.length === 8 ? [0, 4, 6, 7] : []).includes(i) ? ' wide' : ''}" data-reveal style="--d:${(i % 4) * 0.07}s"><span class="mono">${pad(i + 1)}</span><h3>${esc(f.title)}</h3><p>${esc(f.body)}</p></article>`).join('\n      ')}
    </div>
  </div>
</section>`
    },
    flow: () => {
      const style = c.flowStyle || 'h'
      if (style === 'steps')
        return `
<section class="sec steps-sec" id="flow" aria-labelledby="flow-title">
  <div class="wrap steps-grid">
    <div class="steps-head"><span class="eyebrow mono" data-reveal>How it works</span><h2 class="display h2" id="flow-title" data-split>${esc(c.flowTitle)}</h2></div>
    <ol class="vsteps">
      ${c.flow.map((s, i) => `<li data-reveal><span class="vn">${pad(i + 1)}</span><div><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p></div></li>`).join('\n      ')}
    </ol>
  </div>
</section>`
      return `
<section class="flow hscroll${style === 'board' ? ' board' : ''}" id="flow" aria-labelledby="flow-title" data-hscroll>
  <div class="hs-in">
    <div class="wrap">
      <span class="eyebrow mono">How it works</span>
      <h2 class="display h2" id="flow-title" data-split>${esc(c.flowTitle)}</h2>
    </div>
    <div class="hs-track">
      ${c.flow.map((s, i) => style === 'board'
        ? `<article class="step col"><div class="col-head"><span class="cdot"></span><h3>${esc(s.t)}</h3><span class="cnt">${pad(i + 1)}</span></div><div class="job"><span class="plate mono">${esc(c.boardJobs[i].plate)}</span><b class="car">${esc(c.boardJobs[i].car)}</b><p>${esc(s.d)}</p></div></article>`
        : `<article class="step"><span class="big" aria-hidden="true">${pad(i + 1)}</span><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p></article>`).join('\n      ')}
    </div>
    <div class="hs-bar" aria-hidden="true"><i></i></div>
  </div>
</section>`
    },
    timeline: () => `
<section class="sec timeline" id="journey" aria-labelledby="journey-title">
  <div class="wrap">
    <span class="eyebrow mono" data-reveal>How it works</span>
    <h2 class="display h2" id="journey-title" data-split>${esc(c.flowTitle)}</h2>
    <div class="tl-wrap"><span class="tl-line" aria-hidden="true"><i></i></span>
    <ol class="tl-list">
      ${c.flow.map((s, i) => { const t = c.tour[Math.min(i, c.tour.length - 1)]; return `<li data-reveal><span class="tl-dot" aria-hidden="true">${pad(i + 1)}</span><div class="tl-text"><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p></div><div class="tl-shot" aria-hidden="true" style="background-image:url(/concepts/${c.slug}/img/s${t.v}-sm.webp);background-size:${Math.max(t.s, 1.4) * 100}%;background-position:${t.x}% ${t.y}%"></div></li>` }).join('\n      ')}
    </ol></div>
  </div>
</section>`,
    stack: () => `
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
</section>`,
    cta: () => `
<section class="cta" aria-labelledby="cta-title">
  <div class="wrap">
    <h2 class="display" id="cta-title" data-split>${esc(c.cta)}</h2>
    <div class="cta-btns" data-reveal>
      <a class="pill accent-pill" href="${caseUrl}" data-magnetic>Read the case study<span class="arw">${arrow}</span></a>
      <a class="pill ghost" href="${PORTFOLIO}/#contact" data-magnetic>Work with me<span class="arw">${arrow}</span></a>
    </div>
  </div>
  <div class="giant" aria-hidden="true" data-text="${esc(c.word)}"></div>
</section>`,
  }

  const navLinks = layout.filter((k) => NAV[k]).map((k) => `<a href="#${ID[k]}">${NAV[k]}</a>`).join('')

  return `<!doctype html>
<html lang="en" class="no-js${c.light ? ' light' : ''}">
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
<style>:root{${c.light ? '--chrome:#ffffff;--chrome-2:#eef0f3;--chrome-dot:#d5d9df;--chrome-text:#6b7280;--shadow:rgba(30,40,60,.28);--grain:.03;' : ''}${Object.entries(c.theme).map(([k, v]) => `${k}:${v}`).join(';')}}${c.css || ''}</style>
</head>
<body class="${c.grain === false ? '' : 'grain'} hero-${hero}">
<a class="skip" href="#main">Skip to content</a>
<div class="loader" aria-hidden="true"><div class="loader-in"><div class="loader-top"><span class="loader-name">${esc(c.name)}</span><span class="loader-num">000</span></div><div class="loader-bar"><i></i></div></div></div>

<header class="nav">
  <a class="brand" href="#top" aria-label="${esc(c.name)} home"><span class="brand-mark" aria-hidden="true">${esc(c.name[0])}</span>${esc(c.name)}</a>
  <nav class="links" aria-label="Sections">${navLinks}</nav>
  <a class="pill" href="${caseUrl}" data-magnetic><span><span class="lbl-long">Read the </span>case study</span><span class="arw">${arrow}</span></a>
</header>

<main id="main">
<section class="hero hero-v-${hero}" id="top" aria-labelledby="hero-title">
  <div class="hero-bg" aria-hidden="true"><canvas></canvas></div>
  ${heroes[hero]()}
</section>
${layout.map((k) => sections[k]()).join('\n')}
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

function routeSvg(c) {
  const stops = c.route
  const n = stops.length
  const pts = stops.map((s, i) => [60 + (i * 880) / (n - 1), 70 + (i % 2 ? -34 : 34)])
  let d = `M${pts[0][0]} ${pts[0][1]}`
  for (let i = 1; i < n; i++) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]
    d += ` C${x0 + 120} ${y0}, ${x1 - 120} ${y1}, ${x1} ${y1}`
  }
  return `<div class="route" aria-hidden="true"><svg viewBox="0 0 1000 140" preserveAspectRatio="none"><path class="r-base" d="${d}"/><path class="r-draw" d="${d}"/></svg>
      ${stops.map((s, i) => `<span class="stop" style="left:${(pts[i][0] / 10).toFixed(1)}%;top:${((pts[i][1] / 140) * 100).toFixed(1)}%"><i></i><b>${esc(s.t)}</b><small>${esc(s.s)}</small></span>`).join('')}
      <span class="truck">${c.truckIcon || ''}</span></div>`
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
