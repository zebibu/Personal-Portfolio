/* Concept-site engine. Original code, no dependencies.
   Reads page data from <script type="application/json" id="site-data">. */
(() => {
  const doc = document.documentElement
  doc.classList.remove('no-js')
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches
  const FINE = matchMedia('(pointer: fine)').matches
  const $ = (s, r = document) => r.querySelector(s)
  const $$ = (s, r = document) => [...r.querySelectorAll(s)]
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
  const lerp = (a, b, t) => a + (b - a) * t
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
  const css = (n) => getComputedStyle(doc).getPropertyValue(n).trim()
  const data = JSON.parse(($('#site-data') || { textContent: '{}' }).textContent)
  const vh = () => window.innerHeight
  const progress = (el) => {
    const r = el.getBoundingClientRect()
    const total = r.height - vh()
    return total <= 0 ? (r.top <= 0 ? 1 : 0) : clamp(-r.top / total, 0, 1)
  }

  /* ---------- theme switch (light / dark, remembered across concept sites) ---------- */
  const themeBtn = $('[data-theme-toggle]')
  const isDark = () => doc.classList.contains('dark')
  const syncTheme = () => {
    if (!themeBtn) return
    themeBtn.setAttribute('aria-label', isDark() ? (data.ui && data.ui.toLight) || 'Switch to light mode' : (data.ui && data.ui.toDark) || 'Switch to dark mode')
    themeBtn.setAttribute('aria-pressed', String(isDark()))
    const m = $('meta[name="theme-color"]'); if (m) m.setAttribute('content', css('--bg'))
  }
  if (themeBtn) themeBtn.addEventListener('click', () => {
    const d = !isDark()
    doc.classList.add('theme-anim')
    doc.classList.toggle('dark', d); doc.classList.toggle('light', !d)
    try { localStorage.setItem('concept-theme', d ? 'dark' : 'light') } catch (e) {}
    syncTheme(); dispatchEvent(new Event('themechange'))
    setTimeout(() => doc.classList.remove('theme-anim'), 450)
  })
  syncTheme()

  /* ---------- language menu ---------- */
  const lang = $('[data-lang]')
  if (lang) {
    const btn = $('.lang-btn', lang), list = $('.lang-list', lang)
    const open = (o) => { list.hidden = !o; btn.setAttribute('aria-expanded', String(o)) }
    btn.addEventListener('click', (e) => { e.stopPropagation(); open(list.hidden) })
    document.addEventListener('click', (e) => { if (!lang.contains(e.target)) open(false) })
    lang.addEventListener('keydown', (e) => { if (e.key === 'Escape') { open(false); btn.focus() } })
    $$('a', list).forEach((a) => a.addEventListener('click', () => { if (location.hash) a.href = a.getAttribute('href') + location.hash }))
  }

  /* ---------- text splitting ---------- */
  // *phrase in stars* marks a highlighted run of words
  const marked = (text) => {
    let on = false
    return text.split(/\s+/).map((w) => {
      const starts = w.startsWith('*')
      if (starts) on = true
      const hl = on
      if (w.replace(/^\*/, '').includes('*')) on = false
      return [w.replace(/\*/g, ''), hl]
    })
  }
  $$('[data-split]').forEach((el) => {
    const text = el.textContent.trim()
    el.setAttribute('aria-label', text.replace(/\*/g, ''))
    el.classList.add('split')
    el.innerHTML = marked(text)
      .map(([w, hl], i) => `<span class="w" aria-hidden="true"><span style="--i:${i}"${hl ? ' class="accent"' : ''}>${w}</span></span>`)
      .join(' ')
  })
  $$('[data-chars]').forEach((el) => {
    const text = el.textContent.trim()
    el.setAttribute('aria-label', text)
    el.innerHTML = [...text].map((c, i) => `<span class="ch" aria-hidden="true" style="--i:${i}">${c === ' ' ? '&nbsp;' : c}</span>`).join('')
  })
  $$('[data-words]').forEach((el) => {
    const text = el.textContent.trim()
    el.innerHTML = marked(text).map(([w, hl]) => `<span class="wd${hl ? ' hl' : ''}">${w}</span>`).join(' ')
  })

  /* ---------- fit the hero wordmark to the viewport ---------- */
  const wm = $('.wordmark')
  const fit = () => {
    if (!wm) return
    wm.style.fontSize = '100px'
    const rg = document.createRange()
    rg.selectNodeContents(wm)
    const w = rg.getBoundingClientRect().width || 600
    const target = Math.min(window.innerWidth * 0.94, 1900)
    wm.style.fontSize = `${Math.max(28, (100 * target) / w)}px`
    const stage = $('.hero-stage')
    if (stage) stage.style.marginTop = `${-parseFloat(wm.style.fontSize) * (innerWidth < 760 ? 0.12 : data.overlap ?? 0.34)}px`
  }
  fit()
  document.fonts && document.fonts.ready.then(fit)
  addEventListener('resize', fit)

  /* ---------- preloader ---------- */
  const loader = $('.loader')
  const start = () => {
    document.body.classList.add('started')
    $$('.hero').forEach((h) => h.classList.add('is-in'))
  }
  if (loader && !RM && !sessionStorage.getItem('seen-' + data.slug)) {
    const bar = $('.loader-bar i', loader)
    const num = $('.loader-num', loader)
    const t0 = performance.now()
    const dur = 1300
    const tick = (t) => {
      const p = clamp((t - t0) / dur, 0, 1)
      const e = ease(p)
      bar.style.transform = `scaleX(${e})`
      num.textContent = String(Math.round(e * 100)).padStart(3, '0')
      if (p < 1) requestAnimationFrame(tick)
      else {
        loader.classList.add('done')
        sessionStorage.setItem('seen-' + data.slug, '1')
        setTimeout(start, 250)
        setTimeout(() => loader.remove(), 1200)
      }
    }
    requestAnimationFrame(tick)
  } else {
    loader && loader.remove()
    requestAnimationFrame(start)
  }

  /* ---------- reveal on view ---------- */
  const io = new IntersectionObserver(
    (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target) } }),
    { rootMargin: '0px 0px -12% 0px' }
  )
  $$('[data-reveal], .split, .blur-in').forEach((el) => { if (!el.closest('.hero')) io.observe(el) })

  /* ---------- nav: hide on scroll down, highlight section ---------- */
  const nav = $('.nav')
  let lastY = scrollY
  const links = $$('.links a')
  const secs = links.map((a) => $(a.getAttribute('href'))).filter(Boolean)

  /* ---------- custom cursor + magnetic + spotlight ---------- */
  if (FINE && !RM) {
    const cur = document.createElement('div')
    cur.className = 'cursor'
    cur.setAttribute('aria-hidden', 'true')
    document.body.appendChild(cur)
    let cx = innerWidth / 2, cy = innerHeight / 2, tx = cx, ty = cy
    addEventListener('pointermove', (e) => { tx = e.clientX; ty = e.clientY; cur.classList.add('on') })
    document.addEventListener('pointerleave', () => cur.classList.remove('on'))
    const loop = () => { cx = lerp(cx, tx, 0.2); cy = lerp(cy, ty, 0.2); cur.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(loop) }
    loop()
    $$('a, button, .card').forEach((el) => {
      el.addEventListener('pointerenter', () => cur.classList.toggle('big', el.matches('[data-magnetic], .card')))
      el.addEventListener('pointerleave', () => cur.classList.remove('big'))
    })
    $$('[data-magnetic]').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect()
        const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2
        el.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`
      })
      el.addEventListener('pointerleave', () => { el.style.transition = 'transform .6s var(--ease)'; el.style.transform = ''; setTimeout(() => (el.style.transition = ''), 600) })
    })
    $$('.card').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect()
        const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height
        el.style.setProperty('--mx', `${px * 100}%`)
        el.style.setProperty('--my', `${py * 100}%`)
        el.style.transform = `perspective(900px) rotateX(${(0.5 - py) * 6}deg) rotateY(${(px - 0.5) * 8}deg)`
      })
      el.addEventListener('pointerleave', () => (el.style.transform = ''))
    })
  }

  /* ---------- hero device: scroll flatten + pointer tilt ---------- */
  const HERO = data.hero || 'wordmark'
  const device = HERO === 'fullbleed' ? null : $(HERO === 'deck' ? '.hero .deck' : '.hero .device.main')
  let tiltX = 0, tiltY = 0, mtx = 0, mty = 0
  if (device && FINE && !RM) {
    $('.hero').addEventListener('pointermove', (e) => { mtx = (e.clientX / innerWidth - 0.5) * 2; mty = (e.clientY / innerHeight - 0.5) * 2 })
  }
  const heroFrame = () => {
    if (!device) return
    const p = clamp(scrollY / (vh() * 0.75), 0, 1)
    tiltX = lerp(tiltX, mtx, 0.06); tiltY = lerp(tiltY, mty, 0.06)
    const e = RM ? 1 : ease(p)
    if (HERO === 'wordmark' || HERO === 'center' || HERO === 'bento') {
      const rx = RM ? 0 : lerp(data.heroTilt ?? 16, 0, e) - tiltY * 3
      const s = RM ? 1 : lerp(0.94, 1.04, e)
      device.style.transform = `perspective(1700px) rotateX(${rx}deg) rotateY(${tiltX * 4}deg) scale(${s})`
    } else if (HERO === 'deck') {
      device.style.transform = RM ? '' : `perspective(1600px) rotateX(${lerp(8, 0, e) - tiltY * 3}deg) rotateY(${lerp(-14, 0, e) + tiltX * 5}deg)`
      device.style.setProperty('--spread', RM ? '1' : String(1 - e * 0.6))
    } else {
      const ry = RM ? 0 : lerp(-(data.heroTilt ?? 14), -3, e) + tiltX * 5
      const rx = RM ? 0 : lerp(6, 0, e) - tiltY * 3
      device.style.transform = `perspective(1700px) rotateY(${ry}deg) rotateX(${rx}deg)`
    }
  }

  /* ---------- hero: chat conversation ---------- */
  const chat = $('.hero .chat')
  if (chat) {
    const msgs = $$('.msg', chat), typing = $('.typing', chat), box = $('.msgs', chat)
    if (RM) msgs.forEach((m) => m.classList.add('in'))
    else {
      let k = 0
      const step = () => {
        if (k >= msgs.length) { setTimeout(() => { msgs.forEach((m) => m.classList.remove('in')); k = 0; step() }, 4200); return }
        const m = msgs[k]
        const me = m.classList.contains('me')
        if (!me) typing.classList.add('on')
        setTimeout(() => { typing.classList.remove('on'); m.classList.add('in'); k++; setTimeout(step, 650) }, me ? 800 : 1300)
      }
      setTimeout(step, 1600)
    }
  }

  /* ---------- hero: printing receipt ---------- */
  const receipt = $('.hero .receipt')
  if (receipt) {
    const parts = $$('.r-line, .r-total, .r-after, .r-stamp', receipt)
    if (RM) { parts.forEach((p) => p.classList.add('in')); receipt.classList.add('printed') }
    else {
      const run = () => {
        parts.forEach((p) => p.classList.remove('in')); receipt.classList.remove('printed')
        parts.forEach((p, i) => setTimeout(() => p.classList.add('in'), 1500 + i * 360))
        setTimeout(() => receipt.classList.add('printed'), 1500 + parts.length * 360)
        setTimeout(run, 1500 + parts.length * 360 + 5200)
      }
      run()
    }
  }

  /* ---------- hero: bento counters ---------- */
  $$('.hero [data-count]').forEach((el) => {
    const to = parseFloat(el.dataset.count), pre = el.dataset.prefix || '', fmt = (v) => pre + Math.round(v).toLocaleString('en-US')
    if (RM) { el.textContent = fmt(to); return }
    el.textContent = fmt(0)
    const t0 = performance.now() + 900
    const tick = (t) => { const p = clamp((t - t0) / 1600, 0, 1); el.textContent = fmt(to * ease(p)); if (p < 1) requestAnimationFrame(tick) }
    requestAnimationFrame(tick)
  })

  /* ---------- hero: full-bleed clock ---------- */
  const clock = $('.fb-clock')
  if (clock) { const set = () => (clock.textContent = new Date().toTimeString().slice(0, 8) + ' LOCAL'); set(); setInterval(set, 1000) }

  /* ---------- route drawing with a moving truck ---------- */
  const route = $('.route')
  let routeFrame = null
  if (route) {
    const path = $('.r-draw', route), truck = $('.truck', route), stops = $$('.stop', route)
    const L = path.getTotalLength()
    path.style.strokeDasharray = L
    const xs = stops.map((s) => parseFloat(s.style.left) / 100)
    routeFrame = (t) => {
      const p = RM ? 1 : clamp(((t * 0.00007) % 1.3), 0, 1)
      path.style.strokeDashoffset = L * (1 - p)
      const pt = path.getPointAtLength(L * p), pt2 = path.getPointAtLength(Math.min(L, L * p + 4))
      truck.style.left = `${pt.x / 10}%`; truck.style.top = `${(pt.y / 140) * 100}%`
      const ang = Math.atan2((pt2.y - pt.y) * (route.clientHeight / 140), (pt2.x - pt.x) * (route.clientWidth / 1000))
      if (p < 1) truck.style.setProperty('--r', `${ang}rad`)
      stops.forEach((s, i) => s.classList.toggle('hit', pt.x / 1000 >= xs[i] - 0.005))
    }
  }

  /* ---------- velocity marquee ---------- */
  const rows = $$('.marquee-row').map((row, i) => {
    row.innerHTML += row.innerHTML
    return { row, x: 0, dir: i % 2 ? 1 : -1 }
  })
  let vel = 0, lastScroll = scrollY

  /* ---------- scroll-lit statement ---------- */
  const st = $('.statement')
  const stWords = st ? $$('.wd', st) : []

  /* ---------- camera tour ---------- */
  const tour = $('.tour')
  const T = tour && data.tour
  let tourState = null
  if (T) {
    const view = $('.tour-view', tour), cam = $('.tour-cam', tour)
    const imgs = $$('img', cam), steps = $$('.tour-step', tour), bars = $$('.tour-rail b', tour)
    const ret = $('.reticle', tour), read = $('.read', tour), read2 = $('.read2', tour)
    tour.style.setProperty('--steps', T.length)
    const at = (f) => {
      const n = T.length
      f = clamp(f, 0, n - 1)
      const i = Math.min(Math.floor(f), n - 2)
      let t = f - i
      t = ease(clamp((t - 0.3) / 0.55, 0, 1)) // hold on each step, then travel
      const a = T[i], b = T[i + 1] || a
      if (a.v !== b.v) {
        const mid = { x: 50, y: 50, s: 1 }
        return t < 0.5 ? { ...lerpCam(a, mid, t * 2), v: a.v } : { ...lerpCam(mid, b, (t - 0.5) * 2), v: b.v }
      }
      return { ...lerpCam(a, b, t), v: t < 0.5 ? a.v : b.v }
    }
    const lerpCam = (a, b, t) => ({ x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t), s: lerp(a.s, b.s, t) })
    tourState = () => {
      const p = progress(tour)
      const f = p * (T.length - 1 + 0.6)
      const c = at(f)
      const W = view.clientWidth, H = view.clientHeight
      let tx = W / 2 - (c.x / 100) * W * c.s, ty = H / 2 - (c.y / 100) * H * c.s
      tx = clamp(tx, W - W * c.s, 0); ty = clamp(ty, H - H * c.s, 0)
      cam.style.transform = `translate(${tx}px, ${ty}px) scale(${c.s})`
      imgs.forEach((im, k) => im.classList.toggle('on', k === c.v))
      const active = clamp(Math.round(f - 0.15), 0, T.length - 1)
      steps.forEach((s, k) => { s.classList.toggle('on', k === active); s.setAttribute('aria-hidden', k === active ? 'false' : 'true') })
      bars.forEach((b, k) => (b.style.transform = `scaleX(${clamp(f - k + 0.85, 0, 1)})`))
      ret.style.left = `${tx + (c.x / 100) * W * c.s}px`
      ret.style.top = `${ty + (c.y / 100) * H * c.s}px`
      ret.classList.toggle('on', c.s > 1.15)
      read.textContent = `X ${c.x.toFixed(1)} / Y ${c.y.toFixed(1)} · ZOOM ${c.s.toFixed(2)}×`
      read2.textContent = `${data.views[c.v].label.toUpperCase()} · ${String(c.v + 1).padStart(2, '0')}/${String(data.views.length).padStart(2, '0')}`
    }
  }

  /* ---------- screen runway with pins ---------- */
  const rw = $('.runway')
  if (rw && data.views) {
    const cam = $('.screen-cam', rw), imgs = $$('img', cam), pins = $$('.pin', rw)
    const segs = $$('.tl-seg', rw), lists = $$('.plist', rw), json = $('.json', rw), meta = $('.meta', rw)
    const play = $('.tl-play', rw), title = $('.panel h3', rw), screenEl = $('.screen', rw)
    const DUR = 7000
    let cur = 0, sel = -1, playing = !RM, t0 = performance.now(), elapsed = 0, visible = false
    const icon = () => {
      play.innerHTML = playing
        ? '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><rect x="3" y="2" width="3" height="10" fill="currentColor"/><rect x="8" y="2" width="3" height="10" fill="currentColor"/></svg>'
        : '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M4 2l8 5-8 5z" fill="currentColor"/></svg>'
      play.setAttribute('aria-label', playing ? (data.ui && data.ui.pause) || 'Pause the screen tour' : (data.ui && data.ui.play) || 'Play the screen tour')
    }
    const select = (i) => {
      sel = i
      const v = data.views[cur]
      const list = lists[cur]
      $$('button', list).forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)))
      list.classList.toggle('has-sel', i >= 0)
      pins.forEach((p) => p.classList.toggle('sel', +p.dataset.v === cur && +p.dataset.i === i))
      if (i >= 0) {
        const p = v.pins[i]
        cam.style.setProperty('--ox', `${p.x}%`); cam.style.setProperty('--oy', `${p.y}%`)
        const z = data.pinZoom ?? 1.8
        cam.style.transform = `scale(${z})`
        cam.style.setProperty('--inv', String(1 / z))
        screenEl.classList.add('zoomed')
        playing = false; icon()
      } else {
        cam.style.transform = ''
        cam.style.setProperty('--inv', '1')
        screenEl.classList.remove('zoomed')
      }
    }
    const show = (i, user) => {
      cur = (i + data.views.length) % data.views.length
      select(-1)
      imgs.forEach((im, k) => im.classList.toggle('on', k === cur))
      pins.forEach((p) => p.classList.toggle('on', +p.dataset.v === cur))
      lists.forEach((l, k) => (l.hidden = k !== cur))
      segs.forEach((s, k) => { s.classList.toggle('on', k === cur); s.classList.toggle('done', k < cur); s.setAttribute('aria-current', k === cur ? 'true' : 'false'); $('b', s).style.transform = '' })
      title.textContent = data.views[cur].label
      const v = data.views[cur]
      json.innerHTML = `{ "screen": "${v.id}",<br>&nbsp;&nbsp;"view": "${String(cur + 1).padStart(2, '0')}/${String(data.views.length).padStart(2, '0')}",<br>&nbsp;&nbsp;"pins": ${v.pins.length}, "data": "demo" }`
      meta.innerHTML = `${data.code} // SCREENS.SYS<br>VIEW ${String(cur + 1).padStart(2, '0')} : ${v.label.toUpperCase()}`
      elapsed = 0; t0 = performance.now()
      if (user) { playing = false; icon() }
    }
    pins.forEach((p) => p.addEventListener('click', () => {
      if (+p.dataset.v !== cur) return
      select(sel === +p.dataset.i ? -1 : +p.dataset.i)
    }))
    lists.forEach((l) => $$('button', l).forEach((b, k) => {
      b.addEventListener('click', () => select(sel === k ? -1 : k))
      b.addEventListener('pointerenter', () => pins.forEach((p) => p.classList.toggle('sel', (+p.dataset.v === cur && +p.dataset.i === k) || (+p.dataset.v === cur && +p.dataset.i === sel))))
      b.addEventListener('pointerleave', () => pins.forEach((p) => p.classList.toggle('sel', +p.dataset.v === cur && +p.dataset.i === sel)))
    }))
    segs.forEach((s, k) => s.addEventListener('click', () => show(k, true)))
    $('.tl-prev', rw).addEventListener('click', () => show(cur - 1, true))
    $('.tl-next', rw).addEventListener('click', () => show(cur + 1, true))
    play.addEventListener('click', () => { playing = !playing; if (playing) { select(-1); t0 = performance.now() - elapsed } icon() })
    rw.addEventListener('keydown', (e) => { if (e.key === 'Escape') select(-1) })
    new IntersectionObserver((es) => (visible = es[0].isIntersecting), { threshold: 0.35 }).observe(screenEl)
    const tick = (t) => {
      if (playing && visible) {
        elapsed = t - t0
        const seg = $('b', segs[cur])
        seg.style.transform = `scaleX(${clamp(elapsed / DUR, 0, 1)})`
        if (elapsed >= DUR) show(cur + 1)
      } else t0 = t - elapsed
      requestAnimationFrame(tick)
    }
    show(0); icon(); requestAnimationFrame(tick)
  }

  /* ---------- horizontal scroll sections ---------- */
  const hs = $$('[data-hscroll]')
  hs.forEach((h) => h.style.setProperty('--n', $$('.hs-track > *', h).length))
  const hsFrame = () => {
    if (innerWidth <= 760) return
    hs.forEach((h) => {
      const r = h.getBoundingClientRect()
      if (r.bottom < -50 || r.top > vh() + 50) return
      const track = $('.hs-track', h)
      const p = progress(h)
      const max = Math.max(0, track.scrollWidth - innerWidth + 48)
      track.style.transform = `translateX(${-max * ease(p)}px)`
      $('.hs-bar i', h).style.transform = `scaleX(${p})`
    })
  }

  /* ---------- vertical timeline that draws as you scroll ---------- */
  const tlSec = $('.timeline')
  const tlFrame = () => {
    if (!tlSec) return
    const list = $('.tl-list', tlSec), r = list.getBoundingClientRect()
    const p = clamp((vh() * 0.6 - r.top) / r.height, 0, 1)
    $('.tl-line i', tlSec).style.transform = `scaleY(${RM ? 1 : p})`
    $$('li', list).forEach((li) => li.classList.toggle('lit', RM || li.getBoundingClientRect().top < vh() * 0.6))
  }

  /* ---------- main loop ---------- */
  const frame = () => {
    const y = scrollY
    const dy = y - lastScroll
    lastScroll = y
    vel = lerp(vel, dy, 0.1)
    if (nav) {
      if (Math.abs(y - lastY) > 8) { nav.classList.toggle('hide', y > lastY && y > 400); lastY = y }
      let on = -1
      secs.forEach((s, i) => { const r = s.getBoundingClientRect(); if (r.top < vh() * 0.45 && r.bottom > vh() * 0.45) on = i })
      links.forEach((a, i) => a.classList.toggle('on', i === on))
    }
    heroFrame()
    if (!RM) rows.forEach((r) => {
      const half = r.row.scrollWidth / 2
      if (Math.abs(vel) > 0.3) r.dir = Math.sign(vel) * (r.row.parentElement.firstElementChild === r.row ? -1 : 1)
      r.x += r.dir * (0.6 + Math.min(Math.abs(vel) * 0.25, 14))
      if (r.x <= -half) r.x += half
      if (r.x > 0) r.x -= half
      r.row.style.transform = `translateX(${r.x}px)`
    })
    if (st && !RM) {
      const p = clamp(progress(st) * 1.25, 0, 1)
      const n = Math.round(p * stWords.length)
      stWords.forEach((w, i) => w.classList.toggle('lit', i < n))
    }
    tourState && tourState()
    hsFrame()
    tlFrame()
    routeFrame && routeFrame(performance.now())
    requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)

  /* ---------- canvas backgrounds ---------- */
  const cv = $('.hero-bg canvas')
  if (cv) {
    const ctx = cv.getContext('2d')
    const DPR = Math.min(devicePixelRatio || 1, 1.5)
    let W = 0, H = 0, on = true, mx = -999, my = -999
    const size = () => { W = cv.clientWidth; H = cv.clientHeight; cv.width = W * DPR; cv.height = H * DPR; ctx.setTransform(DPR, 0, 0, DPR, 0, 0) }
    size(); addEventListener('resize', size)
    cv.parentElement.parentElement.addEventListener('pointermove', (e) => { const r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top })
    new IntersectionObserver((es) => (on = es[0].isIntersecting)).observe(cv)
    let A, A2, BG, FG, ADD
    const readTheme = () => { A = css('--accent') || '#c8f169'; A2 = css('--accent-2') || A; BG = css('--bg') || '#000'; FG = css('--fg') || '#fff'; ADD = isDark() ? 'lighter' : 'source-over' }
    readTheme(); addEventListener('themechange', () => { readTheme(); if (RM) draw(0) })
    const rgba = (hex, a) => {
      const h = hex.replace('#', '')
      const n = parseInt(h.length === 3 ? h.replace(/./g, '$&$&') : h, 16)
      return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`
    }
    const kind = data.bg || 'aurora'
    let pts = []
    const seed = () => {
      if (kind === 'beams') pts = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 1.6 + 0.3, v: Math.random() * 0.0006 + 0.0002 }))
      if (kind === 'routes') {
        pts = Array.from({ length: 22 }, () => ({ x: Math.random() * 0.9 + 0.05, y: Math.random() * 0.8 + 0.1 }))
        pts.edges = []
        pts.forEach((p, i) => {
          const near = pts.map((q, j) => [j, Math.hypot(p.x - q.x, p.y - q.y)]).filter(([j]) => j !== i).sort((a, b) => a[1] - b[1]).slice(0, 2)
          near.forEach(([j]) => pts.edges.push([i, j, Math.random()]))
        })
      }
    }
    seed()
    const draw = (t) => {
      ctx.clearRect(0, 0, W, H)
      if (kind === 'beams') {
        ctx.globalCompositeOperation = ADD
        for (let i = 0; i < 6; i++) {
          const x = W * (0.12 + i * 0.16) + Math.sin(t * 0.00025 + i * 1.7) * W * 0.05
          const g = ctx.createLinearGradient(x, 0, x + W * 0.08, H)
          const col = i % 2 ? A2 : A
          g.addColorStop(0, rgba(col, 0.0)); g.addColorStop(0.35, rgba(col, 0.11 + 0.05 * Math.sin(t * 0.001 + i))); g.addColorStop(1, rgba(col, 0))
          ctx.fillStyle = g
          ctx.beginPath(); ctx.moveTo(x - 30, -10); ctx.lineTo(x + 60, -10); ctx.lineTo(x + W * 0.16 + 140, H); ctx.lineTo(x + W * 0.16 - 40, H); ctx.closePath(); ctx.fill()
        }
        ctx.globalCompositeOperation = 'source-over'
        pts.forEach((p) => {
          p.y -= p.v * 16; if (p.y < -0.02) p.y = 1.02
          ctx.fillStyle = rgba(A, 0.5); ctx.beginPath(); ctx.arc(p.x * W, p.y * H, p.r, 0, 7); ctx.fill()
        })
      } else if (kind === 'aurora') {
        ctx.globalCompositeOperation = ADD
        const blobs = [[A, 0.55, 0.3, 0.5], [A2, 0.3, 0.6, 0.45], [A, 0.8, 0.7, 0.35]]
        blobs.forEach(([c, bx, by, r], i) => {
          const x = W * (bx + Math.sin(t * 0.0002 + i * 2) * 0.12), y = H * (by + Math.cos(t * 0.00017 + i) * 0.1)
          const g = ctx.createRadialGradient(x, y, 0, x, y, Math.max(W, H) * r)
          g.addColorStop(0, rgba(c, 0.28)); g.addColorStop(1, rgba(c, 0))
          ctx.fillStyle = g; ctx.fillRect(0, 0, W, H)
        })
        ctx.globalCompositeOperation = 'source-over'
      } else if (kind === 'squares') {
        const s = 56, off = (t * 0.012) % s
        ctx.strokeStyle = rgba(FG, 0.07); ctx.lineWidth = 1
        for (let x = -s + off; x < W + s; x += s) for (let y = -s + off; y < H + s; y += s) {
          const hit = mx > x && mx < x + s && my > y && my < y + s
          if (hit) { ctx.fillStyle = rgba(A, 0.25); ctx.fillRect(x, y, s, s) }
          ctx.strokeRect(x + 0.5, y + 0.5, s, s)
        }
        const g = ctx.createRadialGradient(W / 2, H * 0.35, 0, W / 2, H * 0.35, W * 0.6)
        g.addColorStop(0, rgba(A, 0.14)); g.addColorStop(1, rgba(A, 0)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H)
      } else if (kind === 'dots') {
        const s = 28
        for (let x = s / 2; x < W; x += s) for (let y = s / 2; y < H; y += s) {
          const d = Math.hypot(x - mx, y - my)
          const push = d < 140 ? (140 - d) / 140 : 0
          const wave = Math.sin(x * 0.01 + t * 0.0012) * Math.cos(y * 0.012 + t * 0.0009)
          const r = 1 + wave * 0.8 + push * 2.4
          ctx.fillStyle = rgba(push > 0 ? A : FG, 0.12 + push * 0.6 + wave * 0.05)
          ctx.beginPath(); ctx.arc(x + (x - mx) * push * 0.15, y + (y - my) * push * 0.15, Math.max(0.4, r), 0, 7); ctx.fill()
        }
      } else if (kind === 'grid') {
        const s = 32
        for (let x = 0; x < W; x += s) { ctx.strokeStyle = rgba(FG, x % (s * 4) ? 0.04 : 0.09); ctx.beginPath(); ctx.moveTo(x + 0.5, 0); ctx.lineTo(x + 0.5, H); ctx.stroke() }
        for (let y = 0; y < H; y += s) { ctx.strokeStyle = rgba(FG, y % (s * 4) ? 0.04 : 0.09); ctx.beginPath(); ctx.moveTo(0, y + 0.5); ctx.lineTo(W, y + 0.5); ctx.stroke() }
        const sy = ((t * 0.06) % (H + 200)) - 100
        const g = ctx.createLinearGradient(0, sy - 90, 0, sy + 2)
        g.addColorStop(0, rgba(A, 0)); g.addColorStop(1, rgba(A, 0.16)); ctx.fillStyle = g; ctx.fillRect(0, sy - 90, W, 92)
        ctx.fillStyle = rgba(A, 0.5); ctx.fillRect(0, sy, W, 1)
        if (mx > 0) { ctx.strokeStyle = rgba(A, 0.5); ctx.beginPath(); ctx.moveTo(mx + 0.5, 0); ctx.lineTo(mx + 0.5, H); ctx.moveTo(0, my + 0.5); ctx.lineTo(W, my + 0.5); ctx.stroke()
          ctx.fillStyle = rgba(A, 0.9); ctx.font = '11px ' + (css('--mono') || 'monospace'); ctx.fillText(`${Math.round(mx)} , ${Math.round(my)}`, mx + 8, my - 8) }
        const g2 = ctx.createRadialGradient(W / 2, H * 0.4, 0, W / 2, H * 0.4, W * 0.55)
        g2.addColorStop(0, rgba(A, 0.1)); g2.addColorStop(1, rgba(A, 0)); ctx.fillStyle = g2; ctx.fillRect(0, 0, W, H)
      } else if (kind === 'routes') {
        ctx.lineWidth = 1
        pts.edges.forEach(([i, j, ph]) => {
          const a = pts[i], b = pts[j]
          ctx.strokeStyle = rgba(FG, 0.08)
          ctx.beginPath(); ctx.moveTo(a.x * W, a.y * H); ctx.lineTo(b.x * W, b.y * H); ctx.stroke()
          const k = (t * 0.00012 + ph) % 1
          ctx.fillStyle = rgba(A, 0.9)
          ctx.beginPath(); ctx.arc(lerp(a.x, b.x, k) * W, lerp(a.y, b.y, k) * H, 2, 0, 7); ctx.fill()
        })
        pts.forEach((p, i) => { ctx.fillStyle = rgba(i % 3 ? FG : A, i % 3 ? 0.25 : 0.7); ctx.beginPath(); ctx.arc(p.x * W, p.y * H, i % 3 ? 2 : 3.5, 0, 7); ctx.fill() })
      }
    }
    const loop = (t) => { if (on) draw(t); if (!RM) requestAnimationFrame(loop) }
    if (RM) draw(0); else requestAnimationFrame(loop)
    void BG
  }
})()
