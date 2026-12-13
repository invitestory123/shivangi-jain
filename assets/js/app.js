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

  $('#coverTitle').innerHTML = `<p>${esc(cfg.cover.eyebrow)}</p><h2>${esc(cfg.cover.names)}</h2>`;

  const hero = cfg.hero;
  $('#heroText').innerHTML = `
    ${hero.blessing ? `<div class="hero-ganesh"><span class="hero-ganesh-halo"><span class="hero-ganesh-icon">${ICONS.ganesh}</span></span><p class="hero-ganesh-text">${esc(hero.blessing)}</p></div>` : ''}
    <p class="eyebrow hero-kicker">${esc(hero.eyebrow)}</p>
    <h1 class="names"><span class="n1">${esc(hero.names[0])}</span><span class="amp">&amp;</span><span class="n2">${esc(hero.names[1])}</span></h1>
    <div class="hero-diamond" aria-hidden="true"><span></span><i></i><span></span></div>
    ${hero.place ? `<p class="hero-venue">${esc(hero.place)}</p>` : ''}`;
  $('#tapHint').innerHTML = `<span>${esc(hero.hint)}</span>`;

  const heroStartEl = $('#hero');
  if (heroStartEl) heroStartEl.dataset.guide = 'hero';

  const heroMessengerEl = $('#heroMessenger');
  if (heroMessengerEl && hero.messengerImage) {
    heroMessengerEl.innerHTML = `<img src="${esc(hero.messengerImage)}" alt="${esc(hero.messengerAlt || '')}" />`;
  }

  const heroScratchEl = $('#heroScratch');
  if (heroScratchEl && cfg.scratch) {
    const s = cfg.scratch;
    const dateHtml = esc(s.date).replace(/\|/g, '<span class="sep-pipe">|</span>');
    heroScratchEl.innerHTML = `
      <p class="hero-scratch-kicker">${esc(s.heading)}</p>
      <div class="scard-wrap sk hero-scard" data-sk="rect">
        <div class="scratch" id="scratch">
          <span class="k">${esc(s.kicker)}</span>
          <span class="d">${dateHtml}</span>
          <span class="dd">${esc(s.day)}</span>
          <span class="t">${esc(s.time)}</span>
        </div>
        <div class="paw-scratcher" id="pawScratcher" aria-hidden="true">${ICONS.paw}</div>
        ${['stl', 'str', 'sbl', 'sbr'].map(c => flora(`corner ${c}`, 'cluster-v2.webp')).join('')}
      </div>
      <div class="btns hero-scratch-btns">
        <button type="button" class="btn" id="pawScratchBtn">${ICONS.paw}${esc(s.pawBtn || "Let Truffle's paw scratch")}</button>
        <button type="button" class="btn" id="saveCal">${ICONS.cal}${esc(s.calendar)}</button>
      </div>`;
  }

  const renderers = {};

  renderers.invitation = () => {
    const inv = cfg.invitation;
    return `
    <section class="sec inv inv-editorial sec-sand" data-guide="invitation">
      ${flora('band bloom-in', 'garland-band-v2.webp', 'data-r')}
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
      ${flora('swag bloom-in', 'extra3-v2.webp', 'data-r style="--d:.3s"')}
    </section>`;
  };

  renderers.countdown = () => {
    const c = cfg.countdown;
    const units = ['days', 'hours', 'minutes', 'seconds'];
    return `
    <section class="sec sec-sage" data-guide="countdown">
      <div class="frame sk" data-sk="rect" data-r>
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
    <section class="sec evsec sec-cream" data-guide="events">
      ${flora('evband bloom-in', 'garland-band-v2.webp', 'data-r')}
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
              <div class="btns">
                <button type="button" class="btn" data-cal="${idx}">${ICONS.cal}${esc(evs.calendarLabel)}</button>
              </div>
            </div>`).join('')}
        </div>
      </div>
    </section>`;
  };

  renderers.venue = () => {
    const v = cfg.venue;
    return `
    <section class="sec venuesec sec-sage" data-guide="venue">
      <div class="frame sk venue-frame" data-sk="rect" data-r>
        ${heading(v.eyebrow, v.heading)}
        <h3 class="venue-name" data-r style="--d:.25s">${esc(v.name)}</h3>
        ${v.note ? `<p class="p venue-note" data-r style="--d:.35s">${esc(v.note)}</p>` : ''}
        ${v.mapUrl ? `<div class="btns" data-r style="--d:.45s"><a class="btn" href="${esc(v.mapUrl)}" target="_blank" rel="noopener">${ICONS.pin}${esc(v.mapLabel)}</a></div>` : ''}
        ${flora('corner tl', 'cluster-v2.webp')}
        ${flora('corner br', 'cluster-v2.webp')}
      </div>
    </section>`;
  };

  renderers.memories = () => {
    const m = cfg.memories;
    return `
    <section class="sec memsec sec-linen" data-guide="memories">
      ${heading(m.eyebrow, m.heading)}
      ${m.note ? `<p class="p" data-r style="--d:.3s">${esc(m.note)}</p>` : ''}
      <div class="mem-grid" data-r style="--d:.35s">
        ${m.items.map((item, idx) => `
          <figure class="mem-card ${idx === 4 ? 'mem-card--wide' : ''}">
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
    </section>`;
  };

  renderers.social = () => {
    const s = cfg.social;
    return `
    <section class="sec socsec sec-blush" data-guide="social">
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
      ${flora('swag2 bloom-in', 'extra2-v2.webp', 'data-r')}
      <p class="dua" data-r style="--d:.2s">${esc(c.dua)}</p>
      <p class="line" data-r style="--d:.35s">${esc(c.line)}</p>
      <p class="cn write" data-r style="--d:.5s">${esc(c.names)}</p>
      ${flora('mini bloom-in', 'flower-v2.webp', 'data-r style="--d:.8s"')}
      ${c.pawQuote ? `
      <div class="paw-stamp" data-r style="--d:.9s">
        <div class="paw-stamp-seal" aria-hidden="true">
          <span class="paw-stamp-icon">${ICONS.paw}</span>
        </div>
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

  /* Calendar & Scratch card */
  function initCalendar() {
    if (!window.WedCal) return;
    const coupleNames = cfg.closing.names;
    const calEvents = cfg.events.items.map(ev => ({
      title: `${ev.label} — ${coupleNames}`,
      start: ev.start,
      end: ev.end,
      location: [ev.venue, ev.address].filter(Boolean).join(', '),
      details: `${ev.label} of ${coupleNames}`
    }));

    const s = cfg.scratch;
    const saveBtn = $('#saveCal');
    if (saveBtn) {
      WedCal.attach(saveBtn, () => s.start ? [{
        title: s.kicker,
        start: s.start,
        end: s.end,
        location: s.location,
        details: s.kicker
      }] : calEvents, {
        heading: s.heading,
        note: `${s.day}, ${s.date} · ${s.time}`
      });
    }

    $$('[data-cal]').forEach(btn => {
      const idx = +btn.dataset.cal;
      const ev = cfg.events.items[idx];
      WedCal.attach(btn, () => [calEvents[idx]], {
        heading: ev.label,
        note: `${ev.day}, ${ev.date} · ${ev.time}`
      });
    });
  }

  let scratchRevealed = false;
  const truffleGuide = $('#truffleGuide');
  const truffleAvatar = $('#truffleAvatar');
  const truffleBubble = $('#truffleBubble');
  const truffleName = $('#truffleName');
  const truffleMsg = $('#truffleMsg');
  const guideStops = (cfg.truffleGuide && cfg.truffleGuide.stops) || {};
  let currentGuideKey = 'hero';

  function setTruffleMessage(key, forceBounce = false) {
    if (!truffleMsg || !cfg.truffleGuide) return;
    currentGuideKey = key;
    const msgKey = key === 'hero' && scratchRevealed && guideStops.heroRevealed ? 'heroRevealed' : key;
    const nextText = guideStops[msgKey] || '';
    if (truffleName) truffleName.textContent = cfg.truffleGuide.name || 'Truffle';
    if (nextText && truffleMsg.textContent !== nextText) {
      truffleMsg.textContent = nextText;
      forceBounce = true;
    }
    if (forceBounce && truffleGuide) {
      truffleGuide.classList.remove('is-hopping');
      void truffleGuide.offsetWidth;
      truffleGuide.classList.add('is-hopping');
    }
  }

  function initTruffleGuide() {
    if (!truffleGuide || !cfg.truffleGuide) return;
    const guideSections = $$('[data-guide]');
    setTruffleMessage('hero', false);

    const pickActiveSection = () => {
      const mid = window.innerHeight * 0.45;
      let best = guideSections[0];
      let bestDist = Infinity;
      guideSections.forEach(sec => {
        const r = sec.getBoundingClientRect();
        const dist = (mid >= r.top && mid <= r.bottom)
          ? 0
          : Math.min(Math.abs(r.top - mid), Math.abs(r.bottom - mid));
        if (dist < bestDist) {
          bestDist = dist;
          best = sec;
        }
      });
      if (best && best.dataset.guide !== currentGuideKey) {
        setTruffleMessage(best.dataset.guide);
      }
    };

    let guideTicking = false;
    addEventListener('scroll', () => {
      if (guideTicking) return;
      guideTicking = true;
      requestAnimationFrame(() => {
        guideTicking = false;
        pickActiveSection();
      });
    }, { passive: true });

    if (truffleAvatar) {
      truffleAvatar.addEventListener('click', () => {
        truffleGuide.classList.toggle('is-collapsed');
        truffleGuide.classList.remove('is-hopping');
        void truffleGuide.offsetWidth;
        truffleGuide.classList.add('is-hopping');
        if (window.WedPetals) {
          const r = truffleAvatar.getBoundingClientRect();
          WedPetals.puff(r.left + r.width / 2, r.top + r.height / 2, 5);
        }
      });
    }

    if (truffleBubble) {
      truffleBubble.addEventListener('click', () => {
        const idx = guideSections.findIndex(s => s.dataset.guide === currentGuideKey);
        const next = guideSections[idx + 1] || guideSections[0];
        if (next) next.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
      });
    }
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
        if (pawBtn) pawBtn.hidden = true;
        if (currentGuideKey === 'hero') setTruffleMessage('hero', true);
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
  musicBtn.addEventListener('click', () => (audio.paused ? audio.play().catch(() => {}) : audio.pause()));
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
    audio.play().catch(() => {});
  }

  function startMantra() {
    if (!introMantra || !introMantra.src) return;
    introMantra.volume = 0.85;
    introMantra.play().catch(() => {});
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
    if (truffleGuide) truffleGuide.hidden = false;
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
    openVideo.play().catch(() => {});
    mantraTimer = setTimeout(enterPage, 13600);
  }

  if (introMantra) introMantra.addEventListener('ended', enterPage);
  coverEl.addEventListener('click', startOpen);
  coverEl.addEventListener('keydown', e => (e.key === 'Enter' || e.key === ' ') && startOpen());
  $('#skip').addEventListener('click', e => {
    e.stopPropagation();
    openingStarted = true;
    enterPage();
  });

  const onReady = () => {
    initCalendar();
    initScratch();
    initTruffleGuide();
  };
  if (document.readyState === 'complete') onReady();
  else window.addEventListener('load', onReady);
})();
