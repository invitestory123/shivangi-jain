'use strict';

(() => {
  const cfg = window.BLOOM_CONFIG;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (str = '') => String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
  const imgUrl = name => `./assets/images/${name}`;
  const reducedMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  const ICONS = {
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15" rx="1.5"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
    ganesh: '<img src="./assets/images/ganesh-symbol.svg" alt="" aria-hidden="true" />',
    paw: '<svg viewBox="0 0 64 64" fill="currentColor" aria-hidden="true"><ellipse cx="18" cy="24" rx="5.5" ry="7.5" transform="rotate(-18 18 24)"/><ellipse cx="28" cy="16" rx="5.2" ry="7.5" transform="rotate(-6 28 16)"/><ellipse cx="39" cy="17" rx="5.2" ry="7.5" transform="rotate(8 39 17)"/><ellipse cx="48" cy="26" rx="5.5" ry="7.2" transform="rotate(20 48 26)"/><path d="M32 28c-8.5 0-15 6.5-15 13.5 0 4.6 3.8 7.5 8 7.5 2.8 0 4.8-1.4 7-1.4s4.2 1.4 7 1.4c4.2 0 8-2.9 8-7.5C47 34.5 40.5 28 32 28z"/></svg>',
    on: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
    off: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4V5z"/><path d="m16 9 6 6M22 9l-6 6"/></svg>',
    bloom: `<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="currentColor">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="12" cy="6.6" rx="3.1" ry="4.6" transform="rotate(${a} 12 12)"/>`).join('')}</g><circle cx="12" cy="12" r="2.1" fill="#f3e3b8"/></svg>`
  };

  const heading = (eyebrow, title) =>
    `<p class="eyebrow" data-r>${esc(eyebrow)}</p>` +
    `<h2 class="h2 write" data-r style="--d:.15s">${esc(title)}</h2>` +
    `<div class="rule" data-r style="--d:.5s"><img src="./assets/images/divider-v2.webp" alt="" aria-hidden="true" /></div>`;

  const flora = (cls, file, attrs = '') =>
    `<div class="flora ${cls}" ${attrs}><span class="rs"><img src="${imgUrl(file)}" alt="" aria-hidden="true" /></span></div>`;

  document.title = cfg.meta.title;
  document.documentElement.classList.add('locked');

  $('#coverTitle').innerHTML = `
    <div class="cover-names-card">
      <h2 class="cover-names">
        <span>${esc(cfg.hero.names[0])}</span>
        <span class="camp">&amp;</span>
        <span>${esc(cfg.hero.names[1])}</span>
      </h2>
    </div>`;

  const hero = cfg.hero;
  $('#heroText').innerHTML = `
    ${hero.blessing ? `<div class="hero-ganesh"><span class="hero-ganesh-halo"><span class="hero-ganesh-icon">${ICONS.ganesh}</span></span><p class="hero-ganesh-text">${esc(hero.blessing)}</p></div>` : ''}
    <p class="eyebrow hero-kicker">${esc(hero.eyebrow)}</p>
    <h1 class="names"><span class="n1">${esc(hero.names[0])}</span><span class="amp">&amp;</span><span class="n2">${esc(hero.names[1])}</span></h1>
    ${hero.place ? `<div class="hero-diamond" aria-hidden="true"><span></span><i></i><span></span></div><p class="hero-venue">${esc(hero.place)}</p>` : ''}`;
  $('#tapHint').innerHTML = `<span>${esc(hero.hint)}</span>`;

  const heroStartEl = $('#hero');
  if (heroStartEl) heroStartEl.dataset.guide = 'hero';

  const heroMessengerEl = $('#heroMessenger');
  if (heroMessengerEl) heroMessengerEl.innerHTML = '';

  const heroScratchEl = $('#heroScratch');
  if (heroScratchEl && cfg.scratch) {
    const s = cfg.scratch;
    const dateHtml = esc(s.date).replace(/\|/g, '<span class="sep-pipe">|</span>');
    heroScratchEl.innerHTML = `
      <div class="scard-wrap sk hero-scard" data-sk="rect">
        <div class="scratch" id="scratch">
          <span class="d">${dateHtml}</span>
          <span class="dd">${esc(s.day)}</span>
        </div>
        <div class="paw-scratcher" id="pawScratcher" aria-hidden="true">${ICONS.paw}</div>
        ${['stl', 'str', 'sbl', 'sbr'].map(c => flora(`corner ${c}`, 'cluster-v2.webp')).join('')}
      </div>
      <div class="btns hero-scratch-btns">
        <button type="button" class="btn" id="pawScratchBtn">${ICONS.paw}${esc(s.pawBtn || "Let Truffle's paw scratch")}</button>
      </div>`;
  }

  const renderers = {};

  renderers.invitation = () => {
    const inv = cfg.invitation;
    return `
    <section class="sec inv inv-editorial" data-guide="invitation">
      <div class="inv-in inv-editorial-in">
        <p class="inv-lead" data-r style="--d:.12s">${esc(inv.lead)}</p>
        ${inv.portrait ? `<figure class="inv-portrait-wrap" data-r style="--d:.18s"><img src="${esc(inv.portrait)}" alt="${esc(inv.portraitAlt || '')}" class="inv-portrait" loading="lazy" /></figure>` : ''}
        ${inv.couple.map((person, idx) => `
          ${idx > 0 ? '<div class="inv-diamond" data-r style="--d:.2s" aria-hidden="true"><span></span><i></i><span></span></div>' : ''}
          <div class="inv-person" data-r style="--d:${(0.2 + idx * 0.14).toFixed(2)}s">
            <h2 class="inv-name write" data-r style="--d:.22s">${esc(person.name)}</h2>
            <p class="inv-rel">${esc(person.grandLabel)}</p>
            <div class="inv-names-group">
              ${person.grandparents.map(gp => `<p class="inv-family-line">${esc(gp)}</p>`).join('')}
            </div>
            <div class="inv-heart-rule" aria-hidden="true"><span></span><i>♥</i><span></span></div>
            <p class="inv-rel">${esc(person.parentLabel)}</p>
            <div class="inv-names-group">
              <p class="inv-family-line">${esc(person.parents[0])}</p>
              <p class="inv-family-amp">&amp;</p>
              <p class="inv-family-line">${esc(person.parents[1])}</p>
            </div>
          </div>`).join('')}
      </div>
    </section>`;
  };

  renderers.countdown = () => {
    const c = cfg.countdown;
    const units = ['days', 'hours', 'minutes', 'seconds'];
    return `
    <section class="sec" data-guide="countdown">
      <div class="frame" data-r>
        ${heading(c.eyebrow, c.heading)}
        <div class="cd" id="cd" data-r style="--d:.35s">${units.map(u => `<div><b data-u="${u}">00</b><span>${esc(c[u])}</span></div>`).join('')}</div>
        ${flora('corner tr', 'cluster-v2.webp')}
        ${flora('lean bl', 'extra4-v2.webp')}
      </div>
    </section>`;
  };

  renderers.events = () => {
    const evs = cfg.events;
    return `
    <section class="sec evsec" data-guide="events">
      <div class="arch-wrap">
        <div class="arch sk" data-sk="arch" data-r>
          ${flora('crown', 'flower-v2.webp')}
          ${heading(evs.eyebrow, evs.heading)}
          ${evs.items.map((item, idx) => `
            ${idx ? '<div class="sep rule" data-r><img src="./assets/images/divider-v2.webp" alt="" aria-hidden="true" /></div>' : ''}
            <div class="ev" data-r>
              ${flora(`evsprig ${idx % 2 ? 'er' : 'el'}`, idx % 2 ? 'extra4-v2.webp' : 'sprig-v2.webp')}
              <p class="when">${esc(item.day)} · ${esc(item.date)}</p>
              <h3 class="write">${esc(item.label)}</h3>
              <p class="time">${esc(item.time)}</p>
              ${item.dressCode ? `<p class="dress-pill"><span class="dress-lbl">${esc(evs.dressLabel || 'Color Scheme')}:</span> ${esc(item.dressCode)}</p>` : ''}
              ${item.note ? `<p class="note">${esc(item.note)}</p>` : ''}
            </div>`).join('')}
        </div>
      </div>
    </section>`;
  };

  renderers.venue = () => {
    const v = cfg.venue;
    return `
    <section class="sec venuesec" data-guide="venue">
      <div class="frame sk venue-frame" data-sk="rect" data-r>
        ${heading(v.eyebrow, v.heading)}
        <h3 class="venue-name" data-r style="--d:.25s">${esc(v.name)}</h3>
        ${(v.details || v.state) ? `
        <div class="venue-loc" data-r style="--d:.3s">
          ${v.details ? `<p class="venue-details">${esc(v.details)}</p>` : ''}
          ${v.state ? `<p class="venue-state">${esc(v.state)}</p>` : ''}
        </div>` : ''}
        ${v.note ? `<p class="p venue-note" data-r style="--d:.38s">${esc(v.note)}</p>` : ''}
        ${v.mapUrl ? `<div class="btns" data-r style="--d:.45s"><a class="btn" href="${esc(v.mapUrl)}" target="_blank" rel="noopener">${ICONS.pin}${esc(v.mapLabel)}</a></div>` : ''}
        ${flora('corner tl', 'cluster-v2.webp')}
        ${flora('corner br', 'cluster-v2.webp')}
      </div>
    </section>`;
  };

  renderers.memories = () => {
    const m = cfg.memories;
    const posClasses = ['mem-pos--left', 'mem-pos--right', 'mem-pos--center', 'mem-pos--left', 'mem-pos--right'];
    const tilts = ['-2deg', '1.8deg', '-0.5deg', '-1.8deg', '1.6deg'];

    return `
    <section class="sec memsec" data-guide="memories">
      ${heading(m.eyebrow, m.heading)}
      ${m.note ? `<p class="p" data-r style="--d:.3s">${esc(m.note)}</p>` : ''}
      <div class="mem-vines" id="memVines" data-r style="--d:.35s">
        <svg class="mem-vine-canvas" id="memVineCanvas" aria-hidden="true"></svg>
        <div class="mem-stagger">
          ${m.items.map((item, idx) => `
            <figure class="mem-card mem-card--${idx + 1} ${posClasses[idx] || ''}" style="--tilt:${tilts[idx] || '0deg'}">
              <div class="mem-hanger" aria-hidden="true">
                <span class="mem-twig mem-twig--l"></span>
                <span class="mem-twig mem-twig--r"></span>
                <span class="mem-pin">${ICONS.bloom}</span>
              </div>
              <div class="mem-frame">
                ${item.src
                  ? `<img src="${esc(item.src)}" alt="${esc(item.label)}" loading="lazy" />`
                  : `<div class="mem-placeholder">
                      <span class="mem-bloom">${ICONS.bloom}</span>
                      <span class="mem-num">${esc(item.roman)}</span>
                      <span class="mem-soon">Photo arriving soon</span>
                    </div>`}
              </div>
              <figcaption class="mem-cap">${esc(item.label)}</figcaption>
            </figure>`).join('')}
        </div>
      </div>
    </section>`;
  };

  renderers.social = () => {
    const s = cfg.social;
    return `
    <section class="sec socsec" data-guide="social">
      <div class="frame sk soc-frame" data-sk="rect" data-r>
        ${heading(s.eyebrow, s.heading)}
        <p class="p soc-note" data-r style="--d:.3s">${esc(s.note)}</p>
        <div class="btns" data-r style="--d:.4s">
          <a class="btn solid" href="${esc(s.url)}" target="_blank" rel="noopener">${ICONS.ig}${esc(s.handle)}</a>
        </div>
        ${flora('corner tr', 'cluster-v2.webp')}
        ${flora('lean bl', 'extra4-v2.webp')}
      </div>
    </section>`;
  };

  renderers.rsvp = () => {
    const r = cfg.rsvp;
    return `
    <section class="sec" id="rsvp">
      <div class="frame sk" data-sk="rect" data-r>
        ${flora('corner tl', 'cluster-v2.webp')}
        ${heading(r.eyebrow, r.heading)}
        <form class="form" id="rsvpForm" novalidate data-r style="--d:.35s">
          <div class="fld" id="fName"><label for="rName">${esc(r.nameLabel)}</label><input id="rName" type="text" autocomplete="name" placeholder="${esc(r.namePlaceholder)}" /><p class="err">${esc(r.errName)}</p></div>
          <div class="fld" id="fChoice"><span class="lbl">${esc(r.attendingLabel)}</span>
            <div class="choice"><label><input type="radio" name="att" value="yes" />${esc(r.yesText)}</label><label><input type="radio" name="att" value="no" />${esc(r.noText)}</label></div>
            <p class="err">${esc(r.errChoice)}</p>
          </div>
          <div class="fld" id="fGuests" hidden><label for="rGuests">${esc(r.guestsLabel)}</label><input id="rGuests" type="number" min="1" max="20" inputmode="numeric" value="1" /></div>
          <div class="fld"><label for="rNote">${esc(r.noteLabel)}</label><textarea id="rNote" placeholder="${esc(r.notePlaceholder)}"></textarea></div>
          <p class="err" id="rErr">${esc(r.error)}</p>
          <button type="submit" class="btn solid" id="rSend">${esc(r.confirm)}</button>
        </form>
        ${flora('corner br', 'cluster-v2.webp')}
      </div>
    </section>`;
  };

  renderers.closing = () => {
    const c = cfg.closing;
    return `
    <section class="sec closing" data-guide="closing">
      <p class="dua" data-r style="--d:.2s">${esc(c.dua)}</p>
      <p class="line" data-r style="--d:.35s">${esc(c.line)}</p>
      <p class="cn write" data-r style="--d:.5s">${esc(c.names)}</p>
      ${flora('mini bloom-in', 'flower-v2.webp', 'data-r style="--d:.8s"')}
      ${c.pawQuote ? `
      <div class="paw-stamp" id="pawStamp" data-r style="--d:.9s">
        <div class="paw-stamp-seal" aria-hidden="true">
          <span class="paw-stamp-icon">${ICONS.paw}</span>
        </div>
        <span class="paw-stamp-active" aria-hidden="true">${ICONS.paw}</span>
        <p class="paw-stamp-quote">“${esc(c.pawQuote)}”</p>
        ${c.pawSign ? `<p class="paw-stamp-sign">— ${esc(c.pawSign)}</p>` : ''}
      </div>` : ''}
    </section>`;
  };

  $('#sections').innerHTML = cfg.sections
    .filter(k => renderers[k])
    .map(k => renderers[k]())
    .join('');

  /* Sketch-drawn SVG frames */
  function mulberry(seed) {
    return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  }

  function framePoints(kind, x1, y1, x2, y2, r, step = 9) {
    const pts = [];
    const seg = (ax, ay, bx, by) => {
      const n = Math.max(1, Math.round(Math.hypot(bx - ax, by - ay) / step));
      for (let i = 0; i < n; i++) pts.push([ax + ((bx - ax) * i) / n, ay + ((by - ay) * i) / n]);
    };
    const arc = (cx, cy, rad, a0, a1) => {
      const n = Math.max(2, Math.round((Math.abs(a1 - a0) * rad) / step));
      for (let i = 0; i < n; i++) {
        const a = a0 + ((a1 - a0) * i) / n;
        pts.push([cx + rad * Math.cos(a), cy + rad * Math.sin(a)]);
      }
    };
    const PI = Math.PI;
    if (kind === 'arch') {
      const archR = (x2 - x1) / 2;
      const cx = x1 + archR;
      seg(x1, y2 - r, x1, y1 + archR);
      arc(cx, y1 + archR, archR, PI, 2 * PI);
      seg(x2, y1 + archR, x2, y2 - r);
      arc(x2 - r, y2 - r, r, 0, PI / 2);
      seg(x2 - r, y2, x1 + r, y2);
      arc(x1 + r, y2 - r, r, PI / 2, PI);
    } else {
      seg(x1 + r, y1, x2 - r, y1);
      arc(x2 - r, y1 + r, r, -PI / 2, 0);
      seg(x2, y1 + r, x2, y2 - r);
      arc(x2 - r, y2 - r, r, 0, PI / 2);
      seg(x2 - r, y2, x1 + r, y2);
      arc(x1 + r, y2 - r, r, PI / 2, PI);
      seg(x1, y2 - r, x1, y1 + r);
      arc(x1 + r, y1 + r, r, PI, 1.5 * PI);
    }
    return pts;
  }

  function jitterPoints(pts, rng, amp) {
    const p1 = rng() * 6.28, p2 = rng() * 6.28, p3 = rng() * 6.28, p4 = rng() * 6.28;
    let dist = 0;
    const out = pts.map(([x, y], idx) => {
      if (idx) dist += Math.hypot(x - pts[idx - 1][0], y - pts[idx - 1][1]);
      return [
        x + amp * (Math.sin(dist * 0.019 + p1) + 0.5 * Math.sin(dist * 0.061 + p2)),
        y + amp * (Math.sin(dist * 0.023 + p3) + 0.5 * Math.sin(dist * 0.057 + p4))
      ];
    });
    const tail = out.slice(1, 4).map(([x, y]) => [x + amp * 0.9, y - amp * 0.7]);
    return out.concat(tail);
  }

  const smoothPath = pts => {
    let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
    for (let i = 1; i < pts.length - 1; i++) {
      const mx = (pts[i][0] + pts[i + 1][0]) / 2;
      const my = (pts[i][1] + pts[i + 1][1]) / 2;
      d += `Q${pts[i][0].toFixed(1)} ${pts[i][1].toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`;
    }
    return d;
  };

  function attachSketch(el, idx) {
    const kind = el.dataset.sk;
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'sk-svg');
    svg.setAttribute('aria-hidden', 'true');
    el.prepend(svg);

    let lastW = 0;
    let lastH = 0;
    const draw = () => {
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      if (!w || !h || (w === lastW && h === lastH)) return;
      lastW = w;
      lastH = h;
      const rng = mulberry(97 + idx * 131);
      const rad = kind === 'arch' ? 16 : 20;
      const inset = 7;
      const outer = jitterPoints(framePoints(kind, 1.5, 1.5, w - 1.5, h - 1.5, rad), rng, 1.5);
      const inner = jitterPoints(framePoints(kind, inset, inset, w - inset, h - inset, Math.max(4, rad - inset)), rng, 1.2);
      svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
      svg.innerHTML = `<path class="o" d="${smoothPath(outer)}"/><path class="i" d="${smoothPath(inner)}"/>`;
      $$('path', svg).forEach(p => {
        const len = Math.ceil(p.getTotalLength());
        p.style.strokeDasharray = len;
        p.style.strokeDashoffset = len;
      });
    };

    draw();
    if (window.ResizeObserver) new ResizeObserver(() => requestAnimationFrame(draw)).observe(el);
    else addEventListener('resize', draw);
  }

  $$('[data-sk]').forEach(attachSketch);

  /* Reveal on scroll */
  const revObs = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('in');
    revObs.unobserve(entry.target);
  }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  $$('[data-r]').forEach(el => revObs.observe(el));

  document.addEventListener('animationend', e => {
    if (e.animationName === 'write') e.target.classList.add('written');
  });

  /* Interactive botanicals */
  let userTapped = false;
  document.addEventListener('click', e => {
    const floraEl = e.target.closest('.garland, .hang, .flora');
    if (!floraEl || !document.body.classList.contains('go')) return;
    const rs = floraEl.querySelector('.rs');
    if (rs) {
      rs.classList.remove('rustle');
      void rs.offsetWidth;
      rs.classList.add('rustle');
    }
    if (window.WedPetals) WedPetals.puff(e.clientX, e.clientY, 7);
    if (!userTapped) {
      userTapped = true;
      document.body.classList.add('tapped');
    }
  });

  const heroEl = $('#hero');
  let heroVisible = true;
  let petalsReady = false;
  if (!reducedMotion) {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const sy = Math.min(window.scrollY, innerHeight * 1.2);
        heroEl.style.setProperty('--sy', sy.toFixed(1));
      });
    };
    addEventListener('scroll', onScroll, { passive: true });
  }

  new IntersectionObserver(([entry]) => {
    heroVisible = entry.isIntersecting;
    if (petalsReady && window.WedPetals) WedPetals.ambient(heroVisible);
  }, { threshold: 0.25 }).observe(heroEl);

  /* Countdown */
  const cdEl = $('#cd');
  if (cdEl) {
    const targetMs = new Date(cfg.countdown.targetIso).getTime();
    const pad2 = n => String(n).padStart(2, '0');
    const updateCd = () => {
      const rem = Math.max(0, Math.floor((targetMs - Date.now()) / 1000));
      const vals = {
        days: Math.floor(rem / 86400),
        hours: Math.floor(rem / 3600) % 24,
        minutes: Math.floor(rem / 60) % 60,
        seconds: rem % 60
      };
      $$('[data-u]', cdEl).forEach(el => {
        const next = pad2(vals[el.dataset.u]);
        if (el.textContent === next) return;
        el.textContent = next;
        el.classList.remove('tick');
        void el.offsetWidth;
        el.classList.add('tick');
      });
    };
    updateCd();
    setInterval(updateCd, 1000);
  }

  /* Scratch card, continuous memory vine & traveling hero dog */

  let scratchRevealed = false;

  function initMemoryVine() {
    const wrap = $('#memVines');
    const svg = $('#memVineCanvas');
    if (!wrap || !svg) return;

    const draw = () => {
      const box = wrap.getBoundingClientRect();
      const w = box.width;
      const h = box.height;
      if (w < 40 || h < 40) return;

      const hangers = $$('.mem-hanger', wrap);
      if (!hangers.length) return;
      const pts = hangers.map(el => {
        const r = el.getBoundingClientRect();
        return {
          x: r.left + r.width * 0.5 - box.left,
          y: r.top + 3 - box.top
        };
      });

      const knots = [{ x: Math.max(8, pts[0].x - 68), y: Math.max(4, pts[0].y - 26) }];
      knots.push(pts[0]);
      if (pts[1]) {
        knots.push({ x: w * 0.52, y: (pts[0].y + pts[1].y) * 0.5 - 10 });
        knots.push(pts[1]);
      }
      if (pts[2]) {
        knots.push({ x: Math.min(w - 18, pts[1].x + 28), y: (pts[1].y + pts[2].y) * 0.5 + 8 });
        knots.push(pts[2]);
      }
      if (pts[3]) {
        knots.push({ x: w * 0.42, y: (pts[2].y + pts[3].y) * 0.5 + 10 });
        knots.push(pts[3]);
      }
      if (pts[4]) {
        knots.push({ x: w * 0.52, y: (pts[3].y + pts[4].y) * 0.5 - 6 });
        knots.push(pts[4]);
        knots.push({ x: Math.min(w - 8, pts[4].x + 56), y: pts[4].y + 28 });
      }

      const catmullPath = arr => {
        if (arr.length < 2) return '';
        let d = `M ${arr[0].x.toFixed(1)} ${arr[0].y.toFixed(1)}`;
        for (let i = 0; i < arr.length - 1; i++) {
          const p0 = arr[Math.max(0, i - 1)];
          const p1 = arr[i];
          const p2 = arr[i + 1];
          const p3 = arr[Math.min(arr.length - 1, i + 2)];
          const cp1x = p1.x + (p2.x - p0.x) / 6;
          const cp1y = p1.y + (p2.y - p0.y) / 6;
          const cp2x = p2.x - (p3.x - p1.x) / 6;
          const cp2y = p2.y - (p3.y - p1.y) / 6;
          d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
        }
        return d;
      };

      const d = catmullPath(knots);
      svg.setAttribute('viewBox', `0 0 ${w.toFixed(1)} ${h.toFixed(1)}`);
      svg.setAttribute('width', w.toFixed(1));
      svg.setAttribute('height', h.toFixed(1));

      const NS = 'http://www.w3.org/2000/svg';
      const stem = document.createElementNS(NS, 'path');
      stem.setAttribute('d', d);
      stem.setAttribute('fill', 'none');
      stem.setAttribute('stroke', '#435a48');
      stem.setAttribute('stroke-width', '2.35');
      stem.setAttribute('stroke-linecap', 'round');

      const wisp = document.createElementNS(NS, 'path');
      wisp.setAttribute('d', d);
      wisp.setAttribute('fill', 'none');
      wisp.setAttribute('stroke', '#7d927a');
      wisp.setAttribute('stroke-width', '1.15');
      wisp.setAttribute('stroke-dasharray', '14 8');
      wisp.setAttribute('opacity', '0.72');
      wisp.setAttribute('transform', 'translate(2.5 3)');

      svg.replaceChildren(stem, wisp);

      const totalLen = stem.getTotalLength();
      let htmlParts = '';
      let side = 1;
      for (let dist = 18; dist < totalLen - 12; dist += 34) {
        const pA = stem.getPointAtLength(Math.max(0, dist - 2));
        const pB = stem.getPointAtLength(Math.min(totalLen, dist + 2));
        const p = stem.getPointAtLength(dist);
        const angle = Math.atan2(pB.y - pA.y, pB.x - pA.x) * (180 / Math.PI) + side * 42;
        const leafFill = side > 0 ? '#7d927a' : '#435a48';
        htmlParts += `<path d="M0 0C4.2 -4.2 10.5 -4.2 14.5 0C10.5 4.2 4.2 4.2 0 0Z" fill="${leafFill}" opacity=".9" transform="translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${angle.toFixed(1)}) scale(0.95)"/>`;
        side *= -1;
      }

      const flowerFills = ['#d7aaa7', '#e8c2be', '#dfb6b2'];
      let fIdx = 0;
      for (let dist = 30; dist < totalLen - 16; dist += 76) {
        const p = stem.getPointAtLength(dist);
        const fill = flowerFills[fIdx % flowerFills.length];
        const sc = fIdx % 2 ? 0.92 : 1.08;
        fIdx++;
        htmlParts += `<g transform="translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) scale(${sc})">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-4.6" rx="2.7" ry="4.2" fill="${fill}" opacity=".95" transform="rotate(${a})"/>`).join('')}<circle cx="0" cy="0" r="2.1" fill="#f3e3b8" stroke="#995862" stroke-width=".6"/></g>`;
      }

      const deco = document.createElementNS(NS, 'g');
      deco.innerHTML = htmlParts;
      svg.appendChild(deco);
    };

    requestAnimationFrame(draw);
    addEventListener('resize', () => requestAnimationFrame(draw), { passive: true });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => requestAnimationFrame(draw));
    setTimeout(() => requestAnimationFrame(draw), 700);
  }

  function createLabradorSvg() {
    return `
    <div class="lab-rig-reveal">
      <svg class="lab-svg" viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="labShadowGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="rgba(67,90,72,0.28)"/>
            <stop offset="100%" stop-color="rgba(67,90,72,0)"/>
          </radialGradient>
          <linearGradient id="labCoatMain" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f7ebd0"/>
            <stop offset="55%" stop-color="#e8ce95"/>
            <stop offset="100%" stop-color="#d2b06f"/>
          </linearGradient>
          <linearGradient id="labCoatShade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#dfbf80"/>
            <stop offset="100%" stop-color="#c39d5a"/>
          </linearGradient>
          <radialGradient id="labCreamChest" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stop-color="#fff9ec"/>
            <stop offset="100%" stop-color="#efe0bb"/>
          </radialGradient>
          <linearGradient id="labEarGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#dfbe7b"/>
            <stop offset="100%" stop-color="#bd944f"/>
          </linearGradient>
        </defs>

        <ellipse class="lab-shadow" cx="90" cy="148" rx="44" ry="10" fill="url(#labShadowGrad)"/>

        <!-- ================= FRONT SEATED WELCOMING POSE (Start & Finale) ================= -->
        <g id="labFront">
          <g id="labFrontTail" transform="translate(114 126)">
            <path d="M0 0 C14 -2 24 -12 26 -24 C29 -28 24 -32 20 -26 C16 -17 9 -10 0 -8 Z" fill="url(#labCoatShade)" stroke="#8b693c" stroke-width="1.2" stroke-linejoin="round"/>
          </g>
          <!-- Seated haunches & back paws -->
          <ellipse cx="66" cy="130" rx="18" ry="15" fill="url(#labCoatShade)" stroke="#8b693c" stroke-width="1.2"/>
          <ellipse cx="114" cy="130" rx="18" ry="15" fill="url(#labCoatShade)" stroke="#8b693c" stroke-width="1.2"/>
          <ellipse cx="56" cy="142" rx="9.5" ry="5" fill="#f7ebd0" stroke="#8b693c" stroke-width="1.1"/>
          <ellipse cx="124" cy="142" rx="9.5" ry="5" fill="#f7ebd0" stroke="#8b693c" stroke-width="1.1"/>

          <!-- Breathing torso + cream ruff + floral wedding collar -->
          <g id="labFrontChest" transform="translate(90 112)">
            <path d="M-24 -22 C-28 0 -24 26 -16 32 L16 32 C24 26 28 0 24 -22 Z" fill="url(#labCoatMain)" stroke="#8b693c" stroke-width="1.25"/>
            <path d="M-16 -18 C-18 -2 -12 18 0 22 C12 18 18 -2 16 -18 Z" fill="url(#labCreamChest)"/>
            <!-- Front sitting legs -->
            <path d="M-19 -6 C-20 12 -18 24 -16 33 C-10 34 -7 33 -7 29 C-8 16 -9 4 -10 -4 Z" fill="url(#labCoatMain)" stroke="#8b693c" stroke-width="1.15"/>
            <path d="M19 -6 C20 12 18 24 16 33 C10 34 7 33 7 29 C8 16 9 4 10 -4 Z" fill="url(#labCoatMain)" stroke="#8b693c" stroke-width="1.15"/>
            <ellipse cx="-12" cy="34" rx="7.5" ry="4.4" fill="#fbf3df" stroke="#8b693c" stroke-width="1.1"/>
            <ellipse cx="12" cy="34" rx="7.5" ry="4.4" fill="#fbf3df" stroke="#8b693c" stroke-width="1.1"/>

            <!-- Floral garland & wedding bow tie -->
            <g transform="translate(0 -20)">
              <path d="M-20 -2 Q0 9 20 -2" stroke="#435a48" stroke-width="2.6" stroke-linecap="round" fill="none"/>
              <circle cx="-13" cy="2.5" r="3.4" fill="#d7aaa7" stroke="#803e4a" stroke-width=".6"/>
              <circle cx="-13" cy="2.5" r="1.1" fill="#f3e3b8"/>
              <circle cx="13" cy="2.5" r="3.4" fill="#d7aaa7" stroke="#803e4a" stroke-width=".6"/>
              <circle cx="13" cy="2.5" r="1.1" fill="#f3e3b8"/>
              <ellipse cx="-7" cy="5.5" rx="3.2" ry="1.8" transform="rotate(-22 -7 5.5)" fill="#7d927a"/>
              <ellipse cx="7" cy="5.5" rx="3.2" ry="1.8" transform="rotate(22 7 5.5)" fill="#7d927a"/>
              <!-- Navy polka dot wedding bow -->
              <path d="M-11 0 L-2 4 L-11 9 Z" fill="#2d425a" stroke="#1d2d40" stroke-width=".9" stroke-linejoin="round"/>
              <path d="M11 0 L2 4 L11 9 Z" fill="#2d425a" stroke="#1d2d40" stroke-width=".9" stroke-linejoin="round"/>
              <circle cx="0" cy="4.5" r="3.1" fill="#354f6c" stroke="#1d2d40" stroke-width=".9"/>
              <circle cx="-6.5" cy="4.5" r=".9" fill="#eef3f8" opacity=".8"/>
              <circle cx="6.5" cy="4.5" r=".9" fill="#eef3f8" opacity=".8"/>
            </g>
          </g>

          <!-- Front head with ears, eyes, eyelids & optional wedding envelope -->
          <g id="labFrontHead" transform="translate(90 66)">
            <path d="M-22 -14 C-31 -8 -34 10 -27 17 C-21 19 -17 10 -18 -2 Z" fill="url(#labEarGrad)" stroke="#8b693c" stroke-width="1.2"/>
            <path d="M22 -14 C31 -8 34 10 27 17 C21 19 17 10 18 -2 Z" fill="url(#labEarGrad)" stroke="#8b693c" stroke-width="1.2"/>
            <path d="M-23 -8 C-25 -25 25 -25 23 -8 C24 4 21 17 13 21 C5 25 -5 25 -13 21 C-21 17 -24 4 -23 -8 Z" fill="url(#labCoatMain)" stroke="#8b693c" stroke-width="1.25"/>
            <!-- Soft muzzle & warm nose -->
            <ellipse cx="0" cy="11" rx="13" ry="10.5" fill="#fbf3df"/>
            <path d="M-5 5 C-3 2 3 2 5 5 C6 8 3 11 0 11 C-3 11 -6 8 -5 5 Z" fill="#32251d"/>
            <ellipse cx="-1.8" cy="5.5" rx="1.6" ry=".9" fill="#ffffff" opacity=".45"/>
            <path d="M0 11 L0 15 M-6 15 Q0 19 6 15" stroke="#5c422c" stroke-width="1.35" stroke-linecap="round" fill="none"/>
            <!-- Eyes & blinking eyelids -->
            <g class="lab-eye-l" transform="translate(-10 -3)">
              <circle cx="0" cy="0" r="3.4" fill="#2c1e14"/>
              <circle cx="-1" cy="-1" r="1.2" fill="#ffffff"/>
              <ellipse class="lab-eyelid" cx="0" cy="0" rx="4" ry="3.8" fill="#e8ce95" opacity="0"/>
            </g>
            <g class="lab-eye-r" transform="translate(10 -3)">
              <circle cx="0" cy="0" r="3.4" fill="#2c1e14"/>
              <circle cx="-1" cy="-1" r="1.2" fill="#ffffff"/>
              <ellipse class="lab-eyelid" cx="0" cy="0" rx="4" ry="3.8" fill="#e8ce95" opacity="0"/>
            </g>
            <!-- Soft eyebrows -->
            <path d="M-13 -8.5 Q-10 -10.5 -7 -8.5" stroke="#a67f48" stroke-width="1.1" stroke-linecap="round" fill="none"/>
            <path d="M7 -8.5 Q10 -10.5 13 -8.5" stroke="#a67f48" stroke-width="1.1" stroke-linecap="round" fill="none"/>
            <!-- Tiny wedding invitation in mouth -->
            <g class="lab-front-invite" opacity="0" transform="translate(0 16) rotate(-5)">
              <rect x="-13" y="-6" width="26" height="16" rx="2" fill="#fbf7ef" stroke="#8b693c" stroke-width="1"/>
              <path d="M-13 -6 L0 3 L13 -6" stroke="#c9b17e" stroke-width="1" fill="none"/>
              <circle cx="0" cy="3" r="2.7" fill="#995862"/>
            </g>
          </g>
        </g>

        <!-- ================= SIDE ARTICULATED WALK / SIT / STRETCH RIG ================= -->
        <g id="labSide" opacity="0">
          <!-- Plume tail -->
          <g id="labSideTail" transform="translate(46 98)">
            <path d="M0 0 C-14 -4 -24 -14 -28 -24 C-31 -29 -25 -32 -20 -25 C-14 -16 -6 -9 2 -5 Z" fill="url(#labCoatShade)" stroke="#8b693c" stroke-width="1.2" stroke-linejoin="round"/>
          </g>
          <!-- Far Back & Far Front legs -->
          <g id="labLegBR" transform="translate(59 109)">
            <path d="M-5 0 C-7 13 -4 25 -4 34 C-4 37 4 38 6 35 L4 24 C5 15 6 7 5 0 Z" fill="url(#labCoatShade)" stroke="#8b693c" stroke-width="1.1"/>
            <ellipse cx="2" cy="36" rx="6.5" ry="3.8" fill="#e5c88c" stroke="#8b693c" stroke-width="1"/>
          </g>
          <g id="labLegFR" transform="translate(107 104)">
            <path d="M-4 0 L-3 36 C-3 40 4 41 6 37 L5 0 Z" fill="url(#labCoatShade)" stroke="#8b693c" stroke-width="1.1"/>
            <ellipse cx="2.5" cy="39" rx="6.5" ry="3.8" fill="#e5c88c" stroke="#8b693c" stroke-width="1"/>
          </g>

          <!-- Articulated Torso + Seated Haunch Overlay -->
          <g id="labSideTorso" transform="translate(82 96)">
            <path d="M-36 -6 C-38 -20 -18 -24 6 -22 C24 -20 34 -12 36 0 C37 14 28 22 12 22 L-22 20 C-34 18 -35 6 -36 -6 Z" fill="url(#labCoatMain)" stroke="#8b693c" stroke-width="1.25"/>
            <path d="M18 -14 C28 -8 33 4 26 16 C18 20 12 18 14 6 Z" fill="url(#labCreamChest)"/>
            <!-- Folded seated thigh when sitting -->
            <ellipse class="lab-side-haunch" cx="-22" cy="18" rx="15" ry="12" fill="url(#labCoatMain)" stroke="#8b693c" stroke-width="1.15" opacity="0"/>
            <!-- Floral collar & bow -->
            <g transform="translate(27 -12) rotate(22)">
              <path d="M-11 0 Q0 5 11 0" stroke="#435a48" stroke-width="2.4" stroke-linecap="round" fill="none"/>
              <circle cx="-6" cy="2" r="2.8" fill="#d7aaa7" stroke="#803e4a" stroke-width=".55"/>
              <circle cx="-6" cy="2" r=".9" fill="#f3e3b8"/>
              <ellipse cx="2" cy="3" rx="2.8" ry="1.5" fill="#7d927a"/>
              <path d="M3 1 L11 -2 L11 6 Z" fill="#2d425a" stroke="#1d2d40" stroke-width=".85"/>
              <circle cx="4" cy="2" r="2.4" fill="#354f6c" stroke="#1d2d40" stroke-width=".85"/>
            </g>
          </g>

          <!-- Near Back & Near Front legs -->
          <g id="labLegBL" transform="translate(53 108)">
            <path d="M-6 0 C-9 13 -5 25 -5 35 C-5 39 4 39 6 36 L4 24 C5 15 6 7 5 0 Z" fill="url(#labCoatMain)" stroke="#8b693c" stroke-width="1.15"/>
            <ellipse cx="1.5" cy="37" rx="7" ry="4" fill="#fbf3df" stroke="#8b693c" stroke-width="1.1"/>
          </g>
          <g id="labLegFL" transform="translate(101 103)">
            <path d="M-4.5 0 L-3.5 37 C-3.5 41 4.5 42 6.5 38 L5.5 0 Z" fill="url(#labCoatMain)" stroke="#8b693c" stroke-width="1.15"/>
            <ellipse cx="2.5" cy="40" rx="7" ry="4" fill="#fbf3df" stroke="#8b693c" stroke-width="1.1"/>
          </g>

          <!-- Side Head with tilt, ear, blinking eye & invitation card -->
          <g id="labSideHead" transform="translate(114 73)">
            <path d="M-12 -18 C2 -26 22 -20 24 -7 C30 -5 34 0 33 6 C31 12 22 14 12 13 C2 13 -12 8 -14 -4 Z" fill="url(#labCoatMain)" stroke="#8b693c" stroke-width="1.25"/>
            <path d="M12 -4 C24 -3 32 0 32 5 C30 11 21 13 12 12 Z" fill="#fbf3df"/>
            <!-- Nose & smile -->
            <path d="M29 -1 C32 -1 34 1 33 4 C32 6 29 6 28 4 Z" fill="#32251d"/>
            <path d="M21 9 Q26 11 30 8" stroke="#5c422c" stroke-width="1.2" stroke-linecap="round" fill="none"/>
            <!-- Eye & eyelid -->
            <g transform="translate(15 -8)">
              <circle cx="0" cy="0" r="3" fill="#2c1e14"/>
              <circle cx="-.8" cy="-.8" r="1" fill="#ffffff"/>
              <ellipse class="lab-eyelid" cx="0" cy="0" rx="3.6" ry="3.4" fill="#e8ce95" opacity="0"/>
            </g>
            <!-- Soft ear -->
            <g id="labSideEar" transform="translate(-2 -12)">
              <path d="M0 0 C-10 4 -12 19 -5 24 C1 26 7 16 6 2 Z" fill="url(#labEarGrad)" stroke="#8b693c" stroke-width="1.15"/>
            </g>
            <!-- Tiny wedding invitation in mouth -->
            <g class="lab-side-invite" opacity="0" transform="translate(27 9) rotate(12)">
              <rect x="-8" y="-5" width="22" height="14" rx="2" fill="#fbf7ef" stroke="#8b693c" stroke-width="1"/>
              <path d="M-8 -5 L3 2 L14 -5" stroke="#c9b17e" stroke-width=".95" fill="none"/>
              <circle cx="3" cy="2" r="2.3" fill="#995862"/>
            </g>
          </g>
        </g>
      </svg>
    </div>`;
  }

  function initLabradorJourney() {
    const pageEl = $('#page');
    const rigWrap = $('#labRigWrap');
    const pawTrailEl = $('#pawTrail');
    const heroSlotEl = $('#heroMessenger');
    const pawStampEl = $('#pawStamp');
    if (!pageEl || !rigWrap) return;

    rigWrap.innerHTML = createLabradorSvg();

    const frontGroup = $('#labFront', rigWrap);
    const sideGroup = $('#labSide', rigWrap);
    const frontTail = $('#labFrontTail', rigWrap);
    const frontChest = $('#labFrontChest', rigWrap);
    const frontHead = $('#labFrontHead', rigWrap);
    const frontInvite = $('.lab-front-invite', rigWrap);
    const sideTail = $('#labSideTail', rigWrap);
    const sideTorso = $('#labSideTorso', rigWrap);
    const sideHaunch = $('.lab-side-haunch', rigWrap);
    const sideHead = $('#labSideHead', rigWrap);
    const sideEar = $('#labSideEar', rigWrap);
    const sideInvite = $('.lab-side-invite', rigWrap);
    const legFL = $('#labLegFL', rigWrap);
    const legFR = $('#labLegFR', rigWrap);
    const legBL = $('#labLegBL', rigWrap);
    const legBR = $('#labLegBR', rigWrap);
    const eyelids = $$('.lab-eyelid', rigWrap);

    const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
    const lerp = (a, b, t) => a + (b - a) * t;
    const smoothstep = t => t * t * (3 - 2 * t);

    let waypoints = [];
    const buildWaypoints = () => {
      const pageRect = pageEl.getBoundingClientRect();
      const pw = pageRect.width || 390;
      const ph = pageEl.scrollHeight || 4000;
      const vh = window.innerHeight || 800;
      const maxScroll = Math.max(1, ph - vh);
      const progForY = (y, viewFrac = 0.46) => clamp((y - vh * viewFrac) / maxScroll, 0, 1);

      const elBox = el => {
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return {
          l: r.left - pageRect.left,
          r: r.right - pageRect.left,
          t: r.top - pageRect.top,
          b: r.bottom - pageRect.top,
          cx: r.left - pageRect.left + r.width * 0.5,
          cy: r.top - pageRect.top + r.height * 0.5
        };
      };

      const slotBox = elBox(heroSlotEl);
      const startX = slotBox ? slotBox.cx : pw * 0.5;
      const startY = slotBox ? slotBox.cy : 320;
      const invName = elBox($('.inv-name'));
      const cdBox = elBox($('.cd'));
      const evItems = $$('.ev', pageEl).map(elBox).filter(Boolean);
      const archBox = elBox($('.arch'));
      const venueBox = elBox($('.venue-frame'));
      const memCards = $$('.mem-card', pageEl).map(elBox).filter(Boolean);
      const socBox = elBox($('.soc-frame'));
      const stampBox = elBox(pawStampEl);

      const safeLeft = clamp(pw * 0.14, 42, 76);
      const safeRight = clamp(pw * 0.86, pw - 76, pw - 42);

      const raw = [
        // 1. Welcome Hero: seated center facing guest
        { at: 0.00, x: startX, y: startY, facing: 1, front: 1, sit: 1, stretch: 0, tilt: 0, look: 0, invite: 0, tail: 1, scale: 1.04 },
        // 2. Stand up gradually & stretch on early downward scroll
        { at: 0.025, x: startX + 10, y: startY + 75, facing: 1, front: 0, sit: 0.15, stretch: 0.15, tilt: 0, look: 0, invite: 0, tail: 1.1, scale: 0.92 },
        { at: 0.055, x: startX - 18, y: startY + 145, facing: 1, front: 0, sit: 0, stretch: 1, tilt: -6, look: 0, invite: 0, tail: 1.4, scale: 0.86 }
      ];

      const addWp = wp => {
        const prev = raw[raw.length - 1];
        wp.at = clamp(Math.max(prev.at + 0.006, wp.at), 0, 0.99);
        raw.push(wp);
      };

      // Wedding Announcement: sit beside couple's names
      if (invName) {
        addWp({ at: progForY(invName.cy, 0.44), x: safeLeft, y: invName.cy + 10, facing: 1, front: 0, sit: 1, stretch: 0, tilt: 4, look: -8, invite: 0, tail: 1.2, scale: 0.82 });
      }

      // Countdown: walk smoothly past digits along open side
      if (cdBox) {
        addWp({ at: progForY(cdBox.cy, 0.48), x: safeLeft, y: cdBox.cy, facing: 1, front: 0, sit: 0, stretch: 0, tilt: 0, look: 0, invite: 0, tail: 1, scale: 0.78 });
      }

      // Celebrations: walk cleanly down outer margin alongside events
      if (evItems.length) {
        const firstEv = evItems[0];
        const midEv = evItems[Math.floor(evItems.length * 0.5)];
        const lastEv = evItems[evItems.length - 1];
        addWp({ at: progForY(firstEv.cy, 0.5), x: safeLeft, y: firstEv.cy, facing: 1, front: 0, sit: 0, stretch: 0, tilt: 0, look: 0, invite: 0, tail: 1.05, scale: 0.76 });
        if (midEv && midEv !== firstEv) {
          addWp({ at: progForY(midEv.cy, 0.5), x: safeRight, y: midEv.cy, facing: -1, front: 0, sit: 0, stretch: 0, tilt: 0, look: 0, invite: 0, tail: 1.15, scale: 0.76 });
        }
        if (lastEv && lastEv !== midEv) {
          addWp({ at: progForY(lastEv.cy, 0.5), x: safeLeft, y: lastEv.cy, facing: 1, front: 0, sit: 0, stretch: 0, tilt: 0, look: 0, invite: 0, tail: 1.1, scale: 0.78 });
        }
      } else if (archBox) {
        addWp({ at: progForY(archBox.cy, 0.5), x: safeLeft, y: archBox.cy, facing: 1, front: 0, sit: 0, stretch: 0, tilt: 0, look: 0, invite: 0, tail: 1.1, scale: 0.76 });
      }

      // Venue Details: walk toward venue card
      if (venueBox) {
        addWp({ at: progForY(venueBox.cy, 0.5), x: safeRight, y: venueBox.cy + 10, facing: -1, front: 0, sit: 0.75, stretch: 0, tilt: 0, look: -6, invite: 0, tail: 1.25, scale: 0.8 });
      }

      // Moments Section – 5 photographs interactions synchronized directly with scroll progress
      if (memCards.length >= 5) {
        const [m1, m2, m3, m4, m5] = memCards;
        // Photo 1 (Left): walk toward 1st photo & sit beside it
        addWp({ at: progForY(m1.cy, 0.48), x: clamp(m1.r + 44, pw * 0.58, safeRight), y: m1.cy + 8, facing: -1, front: 0, sit: 1, stretch: 0, tilt: 4, look: -6, invite: 0, tail: 1.15, scale: 0.82 });
        // Photo 2 (Right): walk to 2nd photo, look at it & wag tail
        addWp({ at: progForY(m2.cy, 0.48), x: clamp(m2.l - 44, safeLeft, pw * 0.42), y: m2.cy + 6, facing: 1, front: 0, sit: 0.1, stretch: 0, tilt: -5, look: -15, invite: 0, tail: 2.2, scale: 0.82 });
        // Photo 3 (Centre): walk underneath 3rd photo & tilt head cutely
        addWp({ at: progForY(m3.b + 28, 0.52), x: m3.cx, y: m3.b + 30, facing: 1, front: 0, sit: 0.3, stretch: 0, tilt: 17, look: -10, invite: 0, tail: 1.5, scale: 0.84 });
        // Photo 4 (Left): sit beside 4th photo & look toward couple
        addWp({ at: progForY(m4.cy, 0.48), x: clamp(m4.r + 44, pw * 0.58, safeRight), y: m4.cy + 8, facing: -1, front: 0, sit: 1, stretch: 0, tilt: -4, look: -12, invite: 0, tail: 1.4, scale: 0.82 });
        // Photo 5 (Right): walk toward 5th photo, pause briefly & continue
        addWp({ at: progForY(m5.cy, 0.48), x: clamp(m5.l - 44, safeLeft, pw * 0.42), y: m5.cy + 6, facing: 1, front: 0, sit: 0.85, stretch: 0, tilt: 5, look: -8, invite: 0, tail: 1.3, scale: 0.82 });
      }

      // Social section: arrive carrying tiny wax-sealed invitation card in mouth
      if (socBox) {
        addWp({ at: progForY(socBox.cy, 0.54), x: safeLeft + 10, y: socBox.cy, facing: 1, front: 0, sit: 0.15, stretch: 0, tilt: 0, look: 0, invite: 1, tail: 1.4, scale: 0.84 });
      }

      // Final Page: walk to centre, turn toward visitor, sit down & wag tail
      const finalY = stampBox ? stampBox.t - 54 : ph - 180;
      const preEndAt = clamp(Math.max(raw[raw.length - 1].at + 0.008, 0.965), 0.92, 0.985);
      raw.push({ at: preEndAt, x: pw * 0.5, y: finalY - 14, facing: 1, front: 0.65, sit: 0.75, stretch: 0, tilt: 0, look: 0, invite: 1, tail: 1.7, scale: 0.96 });
      raw.push({ at: 1.00, x: pw * 0.5, y: finalY, facing: 1, front: 1, sit: 1, stretch: 0, tilt: 3, look: 0, invite: 1, tail: 2.0, scale: 1.02 });

      waypoints = raw;
    };

    const samplePath = prog => {
      if (!waypoints.length) return null;
      if (prog <= waypoints[0].at) return waypoints[0];
      const last = waypoints[waypoints.length - 1];
      if (prog >= last.at) return last;
      for (let i = 0; i < waypoints.length - 1; i++) {
        const a = waypoints[i];
        const b = waypoints[i + 1];
        if (prog >= a.at && prog <= b.at) {
          const span = Math.max(0.0001, b.at - a.at);
          const t = smoothstep((prog - a.at) / span);
          return {
            x: lerp(a.x, b.x, t),
            y: lerp(a.y, b.y, t),
            facing: Math.abs(b.x - a.x) > 14 ? (b.x >= a.x ? 1 : -1) : (t < 0.5 ? a.facing : b.facing),
            front: lerp(a.front, b.front, t),
            sit: lerp(a.sit, b.sit, t),
            stretch: lerp(a.stretch, b.stretch, t),
            tilt: lerp(a.tilt, b.tilt, t),
            look: lerp(a.look, b.look, t),
            invite: lerp(a.invite, b.invite, t),
            tail: lerp(a.tail, b.tail, t),
            scale: lerp(a.scale, b.scale, t)
          };
        }
      }
      return last;
    };

    let targetProg = 0;
    let smoothProg = 0;
    let prevX = null;
    let prevY = null;
    let walkPhase = 0;
    let walkEnergy = 0;
    let pawAccum = 0;
    let stepLeftSide = 1;
    let blinkState = 0;
    let nextBlinkAt = performance.now() + 2600;

    const spawnPawPrint = (x, y, dx, dy) => {
      if (!pawTrailEl || reducedMotion) return;
      const deg = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
      const offset = stepLeftSide * 9;
      stepLeftSide *= -1;
      const perpX = Math.cos((deg) * Math.PI / 180) * offset;
      const perpY = Math.sin((deg) * Math.PI / 180) * offset;
      const step = document.createElement('span');
      step.className = 'paw-step';
      step.style.left = `${(x + perpX).toFixed(1)}px`;
      step.style.top = `${(y + 42 + perpY).toFixed(1)}px`;
      step.style.transform = `rotate(${deg.toFixed(1)}deg)`;
      step.innerHTML = ICONS.paw;
      pawTrailEl.appendChild(step);
      if (window.gsap) {
        window.gsap.fromTo(step, { opacity: 0.55, scale: 0.9 }, {
          opacity: 0, scale: 0.72, duration: 2.3, ease: 'power1.out', onComplete: () => step.remove()
        });
      } else {
        setTimeout(() => step.remove(), 1800);
      }
    };

    const tick = now => {
      if (!waypoints.length) buildWaypoints();
      const sy = window.scrollY;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (!window.ScrollTrigger) {
        targetProg = clamp(sy / maxScroll, 0, 1);
      }

      if (reducedMotion) {
        smoothProg = targetProg;
      } else {
        smoothProg += (targetProg - smoothProg) * 0.22;
      }

      const state = samplePath(smoothProg);
      if (!state) return;

      if (prevX === null) {
        prevX = state.x;
        prevY = state.y;
      }
      const dx = state.x - prevX;
      const dy = state.y - prevY;
      const dist = Math.hypot(dx, dy);
      const dirSign = (targetProg >= smoothProg - 0.0005) ? 1 : -1;

      if (dist > 0.35 && state.sit < 0.75 && state.front < 0.75) {
        walkPhase += dist * 0.13 * dirSign;
        walkEnergy = Math.min(1, walkEnergy + dist * 0.08);
        pawAccum += dist;
        if (pawAccum >= 32) {
          pawAccum = 0;
          spawnPawPrint(state.x, state.y, dx, dy);
        }
      } else {
        walkEnergy *= 0.82;
        if (walkEnergy < 0.01) walkEnergy = 0;
      }
      prevX = state.x;
      prevY = state.y;

      const tSec = now * 0.001;
      const breath = Math.sin(tSec * 2.2) * (1 - walkEnergy * 0.7);
      const wag = Math.sin(tSec * (5.2 * state.tail)) * (12 + state.tail * 4);

      if (now >= nextBlinkAt) {
        blinkState = 1;
        setTimeout(() => { blinkState = 0; }, 135);
        nextBlinkAt = now + 2800 + Math.random() * 2400;
      }

      // Master position, scale & walk orientation
      const frontFlip = state.front > 0.5 ? 1 : state.facing;
      const walkBob = walkEnergy * Math.abs(Math.sin(walkPhase)) * -3.5;
      rigWrap.style.transform = `translate3d(${state.x.toFixed(1)}px, ${(state.y + walkBob).toFixed(1)}px, 0) scale(${state.scale.toFixed(3)})`;

      // Cross-fade front seated pose & articulated side walking rig
      frontGroup.setAttribute('opacity', state.front.toFixed(3));
      sideGroup.setAttribute('opacity', (1 - state.front).toFixed(3));
      sideGroup.setAttribute('transform', `scale(${state.facing}, 1) translate(${state.facing < 0 ? -180 : 0}, 0)`);

      // Front seated bones
      if (frontTail) frontTail.setAttribute('transform', `translate(114 126) rotate(${(wag * 0.9).toFixed(1)})`);
      if (frontChest) frontChest.setAttribute('transform', `translate(90 ${(112 + breath * 1.1).toFixed(2)}) scale(1 ${(1 + breath * 0.018).toFixed(4)})`);
      if (frontHead) frontHead.setAttribute('transform', `translate(90 ${(66 + breath * 0.9).toFixed(2)}) rotate(${(state.tilt + Math.sin(tSec * 1.4) * 1.5).toFixed(1)})`);
      if (frontInvite) frontInvite.setAttribute('opacity', state.invite.toFixed(2));

      // Side walking / sitting / stretching bones
      const strideA = Math.sin(walkPhase) * 24 * walkEnergy;
      const strideB = -strideA;
      const sitDrop = state.sit * 12;
      const stretchDip = state.stretch * 11;
      const torsoRot = state.sit * -18 + state.stretch * 14 + (walkEnergy * Math.sin(walkPhase * 2) * 1.8);

      if (sideTorso) sideTorso.setAttribute('transform', `translate(82 ${(96 + sitDrop * 0.55 + stretchDip * 0.25 + breath * 0.9).toFixed(2)}) rotate(${torsoRot.toFixed(1)})`);
      if (sideHaunch) sideHaunch.setAttribute('opacity', smoothstep(clamp((state.sit - 0.25) / 0.65, 0, 1)).toFixed(2));
      if (sideTail) sideTail.setAttribute('transform', `translate(${(46 - state.sit * 4).toFixed(1)} ${(98 + sitDrop * 0.9).toFixed(1)}) rotate(${(wag + state.stretch * 16).toFixed(1)})`);
      if (sideHead) sideHead.setAttribute('transform', `translate(${(114 - state.sit * 4 + state.stretch * 6).toFixed(1)} ${(73 - state.sit * 6 + stretchDip * 0.9 + breath * 0.8).toFixed(1)}) rotate(${(state.tilt + state.look - state.stretch * 8).toFixed(1)})`);
      if (sideEar) sideEar.setAttribute('transform', `translate(-2 -12) rotate(${(walkEnergy * Math.sin(walkPhase) * 5 - state.tilt * 0.25).toFixed(1)})`);
      if (sideInvite) sideInvite.setAttribute('opacity', state.invite.toFixed(2));

      // 4 legs: crouch smoothly during sit, stretch forward during stretch, stride smoothly when walking
      const legSitFL = state.sit * -10 + state.stretch * -26;
      const legSitFR = state.sit * -8 + state.stretch * -22;
      const legBackFold = state.sit * 48;

      if (legFL) legFL.setAttribute('transform', `translate(101 ${(103 + sitDrop * 0.35 + stretchDip * 0.4).toFixed(1)}) rotate(${(strideA + legSitFL).toFixed(1)})`);
      if (legFR) legFR.setAttribute('transform', `translate(107 ${(104 + sitDrop * 0.35 + stretchDip * 0.4).toFixed(1)}) rotate(${(strideB + legSitFR).toFixed(1)})`);
      if (legBL) legBL.setAttribute('transform', `translate(53 ${(108 + sitDrop * 0.8).toFixed(1)}) rotate(${(strideB * 0.9 + legBackFold).toFixed(1)})`);
      if (legBR) legBR.setAttribute('transform', `translate(59 ${(109 + sitDrop * 0.8).toFixed(1)}) rotate(${(strideA * 0.9 + legBackFold).toFixed(1)})`);

      eyelids.forEach(el => el.setAttribute('opacity', blinkState ? '1' : '0'));

      if (pawStampEl) pawStampEl.classList.toggle('is-paw-placed', smoothProg > 0.95);
    };

    const refresh = () => {
      buildWaypoints();
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    };

    if (window.gsap && window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);
      window.ScrollTrigger.create({
        trigger: pageEl,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: self => {
          targetProg = self.progress;
        }
      });
      window.gsap.ticker.add(() => tick(performance.now()));
    } else {
      addEventListener('scroll', () => {
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        targetProg = clamp(window.scrollY / maxScroll, 0, 1);
      }, { passive: true });
      const loop = now => {
        tick(now);
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    }

    buildWaypoints();
    addEventListener('resize', refresh, { passive: true });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh);
    setTimeout(refresh, 750);
  }

  function initScratch() {
    const host = $('#scratch');
    const pawEl = $('#pawScratcher');
    const pawBtn = $('#pawScratchBtn');
    if (!host || !window.WedScratch) return;
    const ctrl = WedScratch.mount(host, {
      foil: ['#e5c579', '#f6e4ad', '#c89f48', '#eed28b'],
      ink: 'rgba(92, 62, 16, .88)',
      sparkle: 'rgba(255, 250, 232, .9)',
      font: '"Cormorant Garamond", Georgia, serif',
      title: 'Scratch to reveal',
      subtitle: '',
      onReveal: () => {
        scratchRevealed = true;
        host.parentNode.classList.add('done');
        if (pawEl) pawEl.classList.add('is-done');
        if (pawBtn) {
          pawBtn.hidden = true;
          if (pawBtn.parentNode) pawBtn.parentNode.hidden = true;
        }
        if (window.WedPetals) WedPetals.burst({ from: host, count: 48 });
      }
    });

    let pawRunning = false;
    function runPawScratch() {
      if (scratchRevealed || pawRunning || !ctrl) return;
      pawRunning = true;
      if (pawBtn) pawBtn.disabled = true;
      if (pawEl) pawEl.classList.add('is-scratching');
      const waypoints = [
        [0.14, 0.25], [0.86, 0.26],
        [0.16, 0.50], [0.85, 0.50],
        [0.18, 0.75], [0.82, 0.74]
      ];
      let seg = 0;
      let t = 0;
      const stepsPerSeg = 9;
      let prev = waypoints[0];

      const tick = () => {
        if (scratchRevealed) return;
        const nextPt = waypoints[seg + 1];
        if (!nextPt) {
          if (pawEl) pawEl.classList.remove('is-scratching');
          ctrl.reveal();
          return;
        }
        t++;
        const frac = t / stepsPerSeg;
        const cur = [
          waypoints[seg][0] + (nextPt[0] - waypoints[seg][0]) * frac,
          waypoints[seg][1] + (nextPt[1] - waypoints[seg][1]) * frac
        ];
        ctrl.scratchNormalized(prev[0], prev[1], cur[0], cur[1]);
        if (pawEl) {
          pawEl.style.left = `${(cur[0] * 100).toFixed(1)}%`;
          pawEl.style.top = `${(cur[1] * 100).toFixed(1)}%`;
        }
        prev = cur;
        if (t >= stepsPerSeg) {
          seg++;
          t = 0;
        }
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }

    if (pawBtn) pawBtn.addEventListener('click', runPawScratch);
    if (pawEl) pawEl.addEventListener('click', runPawScratch);
  }

  /* Music & Intro Mantra */
  const audio = $('#music');
  const introMantra = $('#introMantra');
  const musicBtn = $('#musicBtn');
  audio.src = cfg.music.src;
  if (introMantra && cfg.cover.mantraSrc) introMantra.src = cfg.cover.mantraSrc;

  const syncMusicBtn = () => {
    musicBtn.innerHTML = audio.paused ? ICONS.off : ICONS.on;
    musicBtn.setAttribute('aria-label', audio.paused ? cfg.music.playAria : cfg.music.pauseAria);
    musicBtn.classList.toggle('playing', !audio.paused);
  };
  audio.addEventListener('play', syncMusicBtn);
  audio.addEventListener('pause', syncMusicBtn);
  musicBtn.addEventListener('click', () => (audio.paused ? audio.play().catch(() => { }) : audio.pause()));
  syncMusicBtn();

  /* Opening cover & Ganesha intro */
  const coverEl = $('#cover');
  const openVideo = $('#openVideo');
  $('#coverHint').innerHTML = `<span>${esc(cfg.cover.hint)}</span>`;
  $('#skip').textContent = `${cfg.cover.skip} ›`;

  let openingStarted = false;
  let coverDismissed = false;
  let mantraTimer = null;

  function fadeOutMantra() {
    if (!introMantra || introMantra.paused) return;
    const step = () => {
      if (introMantra.volume > 0.06) {
        introMantra.volume = Math.max(0, introMantra.volume - 0.06);
        requestAnimationFrame(step);
      } else {
        introMantra.pause();
        introMantra.currentTime = 0;
      }
    };
    requestAnimationFrame(step);
  }

  function startMusic() {
    audio.volume = 0.55;
    audio.play().catch(() => { });
  }

  function startMantra() {
    if (!introMantra || !introMantra.src) return;
    introMantra.volume = 0.85;
    introMantra.play().catch(() => { });
  }

  function enterPage() {
    if (coverDismissed) return;
    coverDismissed = true;
    if (mantraTimer) clearTimeout(mantraTimer);
    fadeOutMantra();
    startMusic();
    document.documentElement.classList.remove('locked');
    window.scrollTo(0, 0);
    document.body.classList.add('go');
    coverEl.classList.add('gone');
    musicBtn.hidden = false;
    requestAnimationFrame(() => window.dispatchEvent(new Event('resize')));
    setTimeout(() => window.dispatchEvent(new Event('resize')), 1400);
    setTimeout(() => coverEl.remove(), 1400);
    setTimeout(() => {
      petalsReady = true;
      if (window.WedPetals && heroVisible) WedPetals.ambient(true);
    }, 3200);
    setTimeout(() => {
      if (userTapped) return;
      $$('#hero .rs').forEach((el, idx) => setTimeout(() => {
        el.classList.remove('rustle');
        void el.offsetWidth;
        el.classList.add('rustle');
      }, idx * 140));
      if (window.WedPetals && heroVisible) {
        $$('#hero .garland, #hero .hang').forEach(el => {
          const r = el.getBoundingClientRect();
          WedPetals.puff(
            r.left + r.width * (el.classList.contains('gl') || el.classList.contains('hang-l') ? 0.3 : 0.7),
            r.top + r.height * (el.classList.contains('hang') ? 0.45 : 0.3),
            5
          );
        });
      }
    }, 5300);
  }

  function startOpen() {
    if (openingStarted) return;
    openingStarted = true;
    startMantra();
    coverEl.classList.add('opening');
    openVideo.play().catch(() => { });
    mantraTimer = setTimeout(enterPage, 6500);
  }

  openVideo.addEventListener('ended', () => {
    if (!coverDismissed) setTimeout(enterPage, 1400);
  });
  if (introMantra) introMantra.addEventListener('ended', enterPage);
  coverEl.addEventListener('click', startOpen);
  coverEl.addEventListener('keydown', e => (e.key === 'Enter' || e.key === ' ') && startOpen());
  $('#skip').addEventListener('click', e => {
    e.stopPropagation();
    openingStarted = true;
    enterPage();
  });

  const onReady = () => {
    initScratch();
    initMemoryVine();
    initLabradorJourney();
  };
  if (document.readyState === 'complete') onReady();
  else window.addEventListener('load', onReady);
})();
