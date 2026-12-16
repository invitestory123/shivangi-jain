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
    wa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
    ganesh: '<img src="./assets/images/ganesh-symbol.svg" alt="" aria-hidden="true" />',
    paw: '<svg viewBox="0 0 64 64" fill="currentColor" aria-hidden="true"><ellipse cx="18" cy="24" rx="5.5" ry="7.5" transform="rotate(-18 18 24)"/><ellipse cx="28" cy="16" rx="5.2" ry="7.5" transform="rotate(-6 28 16)"/><ellipse cx="39" cy="17" rx="5.2" ry="7.5" transform="rotate(8 39 17)"/><ellipse cx="48" cy="26" rx="5.5" ry="7.2" transform="rotate(20 48 26)"/><path d="M32 28c-8.5 0-15 6.5-15 13.5 0 4.6 3.8 7.5 8 7.5 2.8 0 4.8-1.4 7-1.4s4.2 1.4 7 1.4c4.2 0 8-2.9 8-7.5C47 34.5 40.5 28 32 28z"/></svg>',
    on: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
    off: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4V5z"/><path d="m16 9 6 6M22 9l-6 6"/></svg>',
    bloom: `<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="currentColor">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="12" cy="6.6" rx="3.1" ry="4.6" transform="rotate(${a} 12 12)"/>`).join('')}</g><circle cx="12" cy="12" r="2.1" fill="#f3e3b8"/></svg>`
  };

  const heading = (eyebrow, title) =>
    `${eyebrow ? `<p class="eyebrow" data-r>${esc(eyebrow)}</p>` : ''}` +
    `<h2 class="h2 write" data-r style="--d:.15s">${esc(title)}</h2>` +
    `<div class="rule" data-r style="--d:.5s"><img src="./assets/images/divider-v2.webp" alt="" aria-hidden="true" /></div>`;

  const flora = (cls, file, attrs = '') =>
    `<div class="flora ${cls}" ${attrs}><span class="rs"><img src="${imgUrl(file)}" alt="" aria-hidden="true" /></span></div>`;

  document.title = cfg.meta.title;
  document.documentElement.classList.add('locked');

  $('#coverTitle').innerHTML = `
    <div class="cover-editorial">
      <div class="cover-monogram">
        <img src="./assets/images/ms-monogram.webp" alt="Mohit and Shivangi monogram" loading="eager" decoding="async" />
      </div>
      <p class="cover-invite-label">An invitation of love</p>
      <h2 class="cover-names-inline">
        <span>${esc(cfg.hero.names[0])}</span>
        <span class="camp">&amp;</span>
        <span>${esc(cfg.hero.names[1])}</span>
      </h2>
      <p class="cover-invite-sub">Open gently — a celebration awaits</p>
      <div class="slide-open" id="slideOpen" role="slider" aria-label="Slide to open the invitation" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" tabindex="0">
        <span class="slide-open-fill" id="slideFill" aria-hidden="true"></span>
        <span class="slide-open-label" id="slideLabel">Slide to open</span>
        <span class="slide-knob" id="slideKnob" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>
        </span>
      </div>
    </div>`;

  const hero = cfg.hero;
  $('#heroText').innerHTML = `
    ${hero.blessing ? `<div class="hero-ganesh"><span class="hero-ganesh-halo"><span class="hero-ganesh-icon">${ICONS.ganesh}</span></span><p class="hero-ganesh-text">${esc(hero.blessing)}</p></div>` : ''}
    <p class="eyebrow hero-kicker">${esc(hero.eyebrow)}</p>
    <h1 class="names"><span class="n1">${esc(hero.names[0])}</span><span class="amp">&amp;</span><span class="n2">${esc(hero.names[1])}</span></h1>
    ${hero.hashtag ? `<p class="hero-hashtag">${esc(hero.hashtag)}</p>` : ''}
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
          ${(s.venueLine1 || s.venue) ? `
          <span class="dv">
            <span class="dv-line1">${esc(s.venueLine1 || s.venue)}</span>
            ${s.venueLine2 ? `<span class="dv-line2">${esc(s.venueLine2)}</span>` : ''}
          </span>` : ''}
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
        ${c.eyebrow ? `<p class="eyebrow" data-r>${esc(c.eyebrow)}</p>` : ''}
        <h2 class="h2 write cd-heading" data-r style="--d:.12s">${esc(c.heading)}</h2>
        ${c.subheading ? `<p class="cd-sub" data-r style="--d:.24s">${esc(c.subheading)}</p>` : ''}
        <div class="rule" data-r style="--d:.42s"><img src="./assets/images/divider-v2.webp" alt="" aria-hidden="true" /></div>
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
    const tilts = ['-1.4deg', '1.2deg', '-0.7deg', '1.3deg', '-1.1deg'];

    return `
    <section class="sec memsec" data-guide="memories">
      ${heading(m.eyebrow, m.heading)}
      ${m.note ? `<p class="p" data-r style="--d:.3s">${esc(m.note)}</p>` : ''}
      <div class="mem-vines" id="memVines" data-r style="--d:.35s" aria-label="Swipe horizontally to view memories">
        <div class="mem-track" id="memTrack">
          <svg class="mem-vine-canvas" id="memVineCanvas" aria-hidden="true"></svg>
          <div class="mem-stagger">
            ${m.items.map((item, idx) => `
              <figure class="mem-card mem-card--${idx + 1}" style="--tilt:${tilts[idx] || '0deg'}">
                <div class="mem-hanger" aria-hidden="true">
                  <span class="mem-twig mem-twig--l"></span>
                  <span class="mem-twig mem-twig--r"></span>
                  <span class="mem-pin">${ICONS.bloom}</span>
                </div>
                <div class="mem-frame">
                  ${item.src
        ? `<img src="${esc(item.src)}" alt="${esc(item.label)}"${item.pos ? ` style="--mem-pos:${esc(item.pos)}"` : ''} loading="eager" decoding="async" />`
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
      </div>
      <div class="mem-swipe-bar" data-r style="--d:.4s">
        <button type="button" class="mem-nav-btn" id="memPrev" aria-label="Previous memory">&#8249;</button>
        <div class="mem-dots" id="memDots" aria-label="Memory navigation">
          ${m.items.map((_, idx) => `<button type="button" class="mem-dot${idx === 0 ? ' is-active' : ''}" data-mem-idx="${idx}" aria-label="View memory ${idx + 1}"></button>`).join('')}
        </div>
        <span class="mem-swipe-hint">Swipe horizontally</span>
        <button type="button" class="mem-nav-btn" id="memNext" aria-label="Next memory">&#8250;</button>
      </div>
    </section>`;
  };

  renderers.social = () => {
    const s = cfg.social;
    const safeTitle = esc(s.heading).replace(/Moh[\-\u2011]ment/g, '<span class="no-break">Moh&#8209;ment</span>');
    return `
    <section class="sec socsec" data-guide="social">
      <div class="frame sk soc-frame" data-sk="rect" data-r>
        ${s.eyebrow ? `<p class="eyebrow" data-r>${esc(s.eyebrow)}</p>` : ''}
        <h2 class="h2 write" data-r style="--d:.15s">${safeTitle}</h2>
        <div class="rule" data-r style="--d:.5s"><img src="./assets/images/divider-v2.webp" alt="" aria-hidden="true" /></div>
        <p class="p soc-note" data-r style="--d:.3s">${esc(s.note)}</p>
        <div class="btns" data-r style="--d:.4s">
          <a class="btn solid" href="${esc(s.url)}" target="_blank" rel="noopener">${ICONS.ig}${esc(s.handle)}</a>
        </div>
        ${s.hashtag ? `<p class="soc-hashtag" data-r style="--d:.48s">${esc(s.hashtagLabel || 'Click, post & tag us with')} <span>${esc(s.hashtag)}</span></p>` : ''}
        ${flora('corner tr', 'cluster-v2.webp')}
        ${flora('lean bl', 'extra4-v2.webp')}
      </div>
    </section>`;
  };

  renderers.rsvp = () => {
    const r = cfg.rsvp;
    const defaultMsg = `Hi! We received your wedding invitation for Shivangi & Mohit (1-2 Feb 2027). Sending our RSVP! Please find our Aadhaar card(s) attached for resort check-in.`;
    return `
    <section class="sec rsvpsec" data-guide="rsvp">
      <div class="frame sk rsvp-frame" data-sk="rect" data-r>
        ${flora('corner tl', 'cluster-v2.webp')}
        ${heading(r.eyebrow, r.heading)}
        ${r.note ? `<p class="p rsvp-note" data-r style="--d:.28s">${esc(r.note)}</p>` : ''}
        <div class="wa-rsvp-box" data-r style="--d:.34s">
          <div class="wa-fields">
            <input id="waName" type="text" autocomplete="name" placeholder="${esc(r.namePlaceholder || 'Your name')}" aria-label="Your name" />
            <label class="wa-guests"><span>${esc(r.guestsLabel || 'Guests')}</span><input id="waGuests" type="number" min="1" max="20" inputmode="numeric" value="1" /></label>
          </div>
          <div class="wa-status" role="radiogroup" aria-label="Attendance">
            <label><input type="radio" name="waStatus" value="attending" checked /><span>${esc(r.yesText || 'Joyfully attending')}</span></label>
            <label><input type="radio" name="waStatus" value="declining" /><span>${esc(r.noText || 'Unable to attend')}</span></label>
          </div>
          <div class="wa-options">
            ${(r.contacts || []).map((c, idx) => `
              <a class="btn ${idx === 0 ? 'solid' : ''} wa-btn" href="https://wa.me/${esc(c.waPhone)}?text=${encodeURIComponent(defaultMsg)}" data-wa-phone="${esc(c.waPhone)}" data-wa-role="${esc(c.role)}" target="_blank" rel="noopener">
                ${ICONS.wa}
                <span class="wa-btn-copy">
                  <strong>${esc(c.role)}</strong>
                  <small>+91 ${esc(c.phone)}</small>
                </span>
              </a>`).join('')}
          </div>
        </div>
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
        <span class="paw-stamp-active" aria-hidden="true">${ICONS.paw}</span>
        <p class="paw-stamp-quote">“${esc(c.pawQuote)}”</p>
        ${c.pawSign ? `<p class="paw-stamp-sign">— ${esc(c.pawSign)}</p>` : ''}
      </div>` : ''}
      <div class="family-signoff" data-r style="--d:1.05s">
        <span class="family-signoff-rule" aria-hidden="true"></span>
        <div class="ms-monogram" aria-label="Mohit and Shivangi monogram">
          <img src="./assets/images/ms-monogram.webp" alt="Mohit and Shivangi monogram" loading="eager" decoding="async" />
        </div>
        <p class="family-signoff-text">From Jain &amp; Bhatotia Family</p>
      </div>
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
        el.classList.add('tick');
        setTimeout(() => el.classList.remove('tick'), 560);
      });
    };
    updateCd();
    setInterval(updateCd, 1000);
  }

  /* Scratch card, continuous memory vine & traveling hero dog */

  let scratchRevealed = false;
  const scratchAnim = { active: false, nx: 0.5, ny: 0.5, hopUntil: 0 };

  function initMemoryVine() {
    const scroller = $('#memVines');
    const track = $('#memTrack') || scroller;
    const svg = $('#memVineCanvas');
    if (!scroller || !track || !svg) return;

    const draw = () => {
      const box = track.getBoundingClientRect();
      const w = box.width;
      const h = box.height;
      if (w < 40 || h < 40) return;

      const hangers = $$('.mem-hanger', track);
      if (!hangers.length) return;
      const pts = hangers.map(el => {
        const r = el.getBoundingClientRect();
        return {
          x: r.left + r.width * 0.5 - box.left,
          y: r.top + 3 - box.top
        };
      });

      const knots = [{ x: Math.max(0, pts[0].x - 70), y: Math.max(4, pts[0].y - 12) }];
      for (let i = 0; i < pts.length; i++) {
        knots.push(pts[i]);
        if (i < pts.length - 1) {
          const midX = (pts[i].x + pts[i + 1].x) * 0.5;
          const midY = (pts[i].y + pts[i + 1].y) * 0.5 + (i % 2 ? -9 : 11);
          knots.push({ x: midX, y: Math.max(4, midY) });
        }
      }
      const lastPt = pts[pts.length - 1];
      knots.push({ x: Math.min(w, lastPt.x + 70), y: Math.max(4, lastPt.y - 10) });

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

    const scheduleDraw = (() => {
      let rafId = 0;
      return () => {
        if (rafId) return;
        rafId = requestAnimationFrame(() => {
          rafId = 0;
          draw();
        });
      };
    })();
    scheduleDraw();
    addEventListener('resize', scheduleDraw, { passive: true });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(scheduleDraw);
    setTimeout(scheduleDraw, 700);

    // Horizontal swipe navigation, active dot sync & desktop drag-to-scroll
    const cards = $$('.mem-card', track);
    const dots = $$('.mem-dot', $('.memsec'));
    const prevBtn = $('#memPrev');
    const nextBtn = $('#memNext');

    const scrollToCard = idx => {
      if (!cards.length) return;
      const clamped = Math.max(0, Math.min(cards.length - 1, idx));
      const card = cards[clamped];
      const left = card.offsetLeft - (scroller.clientWidth - card.offsetWidth) * 0.5;
      scroller.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
    };

    const getActiveIdx = () => {
      if (!cards.length) return 0;
      const center = scroller.scrollLeft + scroller.clientWidth * 0.5;
      let best = 0;
      let bestDist = Infinity;
      for (let i = 0; i < cards.length; i++) {
        const cx = cards[i].offsetLeft + cards[i].offsetWidth * 0.5;
        const d = Math.abs(cx - center);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      }
      return best;
    };

    const syncDots = () => {
      const idx = getActiveIdx();
      dots.forEach((dot, i) => dot.classList.toggle('is-active', i === idx));
      if (prevBtn) prevBtn.disabled = idx <= 0;
      if (nextBtn) nextBtn.disabled = idx >= cards.length - 1;
    };

    let scrollRaf = 0;
    scroller.addEventListener('scroll', () => {
      if (scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = 0;
        syncDots();
      });
    }, { passive: true });

    dots.forEach(dot => dot.addEventListener('click', () => scrollToCard(Number(dot.dataset.memIdx || 0))));
    if (prevBtn) prevBtn.addEventListener('click', () => scrollToCard(getActiveIdx() - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => scrollToCard(getActiveIdx() + 1));

    let isDown = false;
    let dragStartX = 0;
    let startScrollLeft = 0;
    scroller.addEventListener('pointerdown', e => {
      if (e.pointerType === 'touch') return;
      isDown = true;
      dragStartX = e.clientX;
      startScrollLeft = scroller.scrollLeft;
      scroller.classList.add('is-dragging');
    });
    window.addEventListener('pointermove', e => {
      if (!isDown) return;
      scroller.scrollLeft = startScrollLeft - (e.clientX - dragStartX);
    });
    const endPointerDrag = () => {
      if (!isDown) return;
      isDown = false;
      scroller.classList.remove('is-dragging');
    };
    window.addEventListener('pointerup', endPointerDrag);
    window.addEventListener('pointercancel', endPointerDrag);
    syncDots();
  }

  function createTrufflePuppet() {
    const p = './assets/images/truffle-sprites';
    return `
    <div class="lab-rig-reveal">
      <div class="truffle-stage">
        <div id="truffleShadow" class="truffle-shadow"></div>

        <!-- ================= FRONT SEATED WATERCOLOR TRUFFLE (Hero & Finale) ================= -->
        <div id="truffleSitGroup" class="tr-group tr-sit">
          <div id="truffleSitTail" class="tr-layer tr-sit-tail">
            <img src="${p}/sit-tail.webp" width="368" height="520" alt="" decoding="async" draggable="false" />
          </div>
          <div id="truffleSitBody" class="tr-layer tr-sit-body">
            <img src="${p}/sit-body.webp" width="368" height="520" alt="" decoding="async" draggable="false" />
          </div>
          <div id="truffleSitHead" class="tr-layer tr-sit-head">
            <img src="${p}/sit-head.webp" width="368" height="520" alt="" decoding="async" draggable="false" />
            <span class="truffle-eyelid truffle-eyelid--sit-l"></span>
            <span class="truffle-eyelid truffle-eyelid--sit-r"></span>
          </div>
        </div>

        <!-- ================= SIDE WALKING / STRETCHING WATERCOLOR TRUFFLE ================= -->
        <div id="truffleWalkGroup" class="tr-group tr-walk" style="display:none">
          <div id="truffleWalkTail" class="tr-layer tr-walk-tail">
            <img src="${p}/walk-tail.webp" width="624" height="416" alt="" decoding="async" draggable="false" />
          </div>
          <div id="truffleLegBR" class="tr-layer tr-leg-br">
            <img src="${p}/walk-leg-br.webp" width="624" height="416" alt="" decoding="async" draggable="false" />
          </div>
          <div id="truffleLegFR" class="tr-layer tr-leg-fr">
            <img src="${p}/walk-leg-fr.webp" width="624" height="416" alt="" decoding="async" draggable="false" />
          </div>
          <div id="truffleWalkTorso" class="tr-layer tr-walk-torso">
            <img src="${p}/walk-torso.webp" width="624" height="416" alt="" decoding="async" draggable="false" />
          </div>
          <div id="truffleLegBL" class="tr-layer tr-leg-bl">
            <img src="${p}/walk-leg-bl.webp" width="624" height="416" alt="" decoding="async" draggable="false" />
          </div>
          <div id="truffleLegFL" class="tr-layer tr-leg-fl">
            <img src="${p}/walk-leg-fl.webp" width="624" height="416" alt="" decoding="async" draggable="false" />
          </div>
          <div id="truffleWalkHead" class="tr-layer tr-walk-head">
            <div id="truffleWalkFace" class="tr-walk-face">
              <img src="${p}/walk-face.webp" width="156" height="133" alt="" decoding="async" draggable="false" />
              <span class="truffle-eyelid truffle-eyelid--walk-l"></span>
              <span class="truffle-eyelid truffle-eyelid--walk-r"></span>
            </div>
          </div>
        </div>
      </div>
    </div>`;
  }

  function initLabradorJourney() {
    const pageEl = $('#page');
    const rigWrap = $('#labRigWrap');
    const pawTrailEl = $('#pawTrail');
    const heroSlotEl = $('#heroMessenger');
    const pawStampEl = $('#pawStamp');
    if (!pageEl || !rigWrap) return;

    rigWrap.innerHTML = createTrufflePuppet();

    const sitGroup = $('#truffleSitGroup', rigWrap);
    const sitTail = $('#truffleSitTail', rigWrap);
    const sitBody = $('#truffleSitBody', rigWrap);
    const sitHead = $('#truffleSitHead', rigWrap);
    const walkGroup = $('#truffleWalkGroup', rigWrap);
    const walkTail = $('#truffleWalkTail', rigWrap);
    const walkTorso = $('#truffleWalkTorso', rigWrap);
    const walkHead = $('#truffleWalkHead', rigWrap);
    const walkFace = $('#truffleWalkFace', rigWrap);
    const legFL = $('#truffleLegFL', rigWrap);
    const legFR = $('#truffleLegFR', rigWrap);
    const legBL = $('#truffleLegBL', rigWrap);
    const legBR = $('#truffleLegBR', rigWrap);
    const shadowEl = $('#truffleShadow', rigWrap);
    const eyelids = $$('.truffle-eyelid', rigWrap);

    const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
    const lerp = (a, b, t) => a + (b - a) * t;
    const smoothstep = t => t * t * (3 - 2 * t);

    let waypoints = [];
    let cachedMaxScroll = 1;
    const buildWaypoints = () => {
      const pageRect = pageEl.getBoundingClientRect();
      const pw = pageRect.width || 390;
      const ph = pageEl.scrollHeight || 4000;
      const vh = window.innerHeight || 800;
      const maxScroll = Math.max(1, ph - vh);
      cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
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
      const heroScardBox = elBox($('.hero-scard'));
      const stampBox = elBox(pawStampEl);

      const heroHideY = heroScardBox ? heroScardBox.b : startY + 260;
      const heroHoldAt = clamp(progForY(heroHideY, 0.34), 0.03, 0.08);
      const heroFadeAt = clamp(Math.max(heroHoldAt + 0.025, progForY(heroHideY + 60, 0.26)), 0.06, 0.13);

      const closeX = pw * 0.5 - 20;
      const finalY = stampBox ? stampBox.t - 90 : ph - 200;
      const preCloseAt = clamp(Math.max(heroFadeAt + 0.04, progForY(finalY - 120, 0.78)), 0.86, 0.955);
      const showCloseAt = clamp(preCloseAt + 0.028, 0.90, 0.985);

      // Truffle sits on Hero (where he scratches the date card) and only reappears at the Closing end quote
      waypoints = [
        { at: 0.00, x: startX, y: startY, facing: 1, sitPose: 1, crouch: 0, stretch: 0, tilt: 0, look: 0, tail: 1.05, scale: 1.24, opacity: 1 },
        { at: heroHoldAt, x: startX, y: startY, facing: 1, sitPose: 1, crouch: 0, stretch: 0, tilt: 2, look: 0, tail: 1.15, scale: 1.22, opacity: 1 },
        { at: heroFadeAt, x: startX, y: startY, facing: 1, sitPose: 1, crouch: 0, stretch: 0, tilt: 0, look: 0, tail: 1.0, scale: 1.18, opacity: 0 },
        { at: preCloseAt, x: closeX, y: finalY, facing: 1, sitPose: 1, crouch: 0, stretch: 0, tilt: 2, look: 0, tail: 1.7, scale: 1.12, opacity: 0 },
        { at: showCloseAt, x: closeX, y: finalY, facing: 1, sitPose: 1, crouch: 0, stretch: 0, tilt: 3, look: 0, tail: 1.9, scale: 1.12, opacity: 1 },
        { at: 1.00, x: closeX, y: finalY, facing: 1, sitPose: 1, crouch: 0, stretch: 0, tilt: 3, look: 0, tail: 1.9, scale: 1.12, opacity: 1 }
      ];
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
            sitPose: lerp(a.sitPose, b.sitPose, t),
            crouch: lerp(a.crouch, b.crouch, t),
            stretch: lerp(a.stretch, b.stretch, t),
            tilt: lerp(a.tilt, b.tilt, t),
            look: lerp(a.look, b.look, t),
            tail: lerp(a.tail, b.tail, t),
            scale: lerp(a.scale, b.scale, t),
            opacity: lerp(a.opacity, b.opacity, t)
          };
        }
      }
      return last;
    };

    let targetProg = 0;
    let smoothProg = 0;
    let smoothFacing = 1;
    let prevX = null;
    let prevY = null;
    let walkPhase = 0;
    let walkEnergy = 0;
    let pawAccum = 0;
    let stepLeftSide = 1;
    let blinkOn = false;
    let nextBlinkAt = performance.now() + 2600;
    let lastIdleAt = 0;
    let wasHidden = false;
    let prevShowSit = true;
    let prevBlinkOn = false;
    let prevPawPlaced = false;

    const spawnPawPrint = (x, y, dx, dy) => {
      if (!pawTrailEl || reducedMotion) return;
      while (pawTrailEl.childElementCount >= 14) {
        pawTrailEl.firstElementChild.remove();
      }
      const deg = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
      const offset = stepLeftSide * 9;
      stepLeftSide *= -1;
      const perpX = Math.cos((deg) * Math.PI / 180) * offset;
      const perpY = Math.sin((deg) * Math.PI / 180) * offset;
      const step = document.createElement('span');
      step.className = 'paw-step';
      step.style.transform = `translate3d(${(x + perpX).toFixed(1)}px, ${(y + 42 + perpY).toFixed(1)}px, 0) rotate(${deg.toFixed(1)}deg)`;
      step.innerHTML = ICONS.paw;
      pawTrailEl.appendChild(step);
      setTimeout(() => step.remove(), 1900);
    };

    const tick = now => {
      if (document.hidden || !coverDismissed) return;
      if (!waypoints.length) buildWaypoints();
      if (!window.ScrollTrigger) {
        targetProg = clamp(window.scrollY / cachedMaxScroll, 0, 1);
      }

      if (reducedMotion) {
        smoothProg = targetProg;
      } else {
        smoothProg += (targetProg - smoothProg) * 0.22;
      }

      const state = samplePath(smoothProg);
      if (!state) return;

      const pawPlaced = smoothProg > 0.90;
      if (pawStampEl && pawPlaced !== prevPawPlaced) {
        prevPawPlaced = pawPlaced;
        pawStampEl.classList.toggle('is-paw-placed', pawPlaced);
      }

      if (state.opacity <= 0.005) {
        if (!wasHidden) {
          wasHidden = true;
          rigWrap.style.opacity = '0';
        }
        prevX = state.x;
        prevY = state.y;
        walkEnergy = 0;
        return;
      }
      if (wasHidden) wasHidden = false;

      const isScrolling = Math.abs(targetProg - smoothProg) >= 0.00025 || walkEnergy > 0.008 || scratchAnim.active || now < scratchAnim.hopUntil;
      if (!isScrolling && now - lastIdleAt < 32) return;
      lastIdleAt = now;

      if (prevX === null) {
        prevX = state.x;
        prevY = state.y;
      }
      const dx = state.x - prevX;
      const dy = state.y - prevY;
      const dist = Math.hypot(dx, dy);
      const dirSign = (targetProg >= smoothProg - 0.0005) ? 1 : -1;

      if (dist > 0.35 && state.sitPose < 0.75 && state.opacity > 0.5) {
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
      const breath = Math.sin(tSec * 2.2) * (1 - walkEnergy * 0.65);
      const wag = Math.sin(tSec * (5.2 * state.tail)) * (11 + state.tail * 4);

      if (now >= nextBlinkAt) {
        blinkOn = true;
        setTimeout(() => { blinkOn = false; }, 140);
        nextBlinkAt = now + 2800 + Math.random() * 2400;
      }

      if (reducedMotion || state.opacity < 0.08) {
        smoothFacing = state.facing;
      } else {
        smoothFacing += (state.facing - smoothFacing) * 0.16;
      }

      const walkBob = walkEnergy * Math.abs(Math.sin(walkPhase)) * -4.5;
      rigWrap.style.opacity = state.opacity.toFixed(3);
      rigWrap.style.transform = `translate3d(${state.x.toFixed(1)}px, ${(state.y + walkBob).toFixed(1)}px, 0) scale(${state.scale.toFixed(3)})`;

      const showSit = state.sitPose >= 0.5;
      const pivotScale = showSit
        ? lerp(0.16, 1.0, (state.sitPose - 0.5) * 2)
        : lerp(0.16, 1.0, (0.5 - state.sitPose) * 2);

      if (showSit !== prevShowSit) {
        prevShowSit = showSit;
        sitGroup.style.display = showSit ? 'block' : 'none';
        walkGroup.style.display = showSit ? 'none' : 'block';
      }

      const faceSign = smoothFacing >= 0 ? 1 : -1;
      if (showSit) {
        sitGroup.style.transform = `scaleX(${pivotScale.toFixed(3)})`;
        if (sitTail) sitTail.style.transform = `rotate(${(wag * 0.95).toFixed(1)}deg)`;
        if (sitBody) sitBody.style.transform = `scaleY(${(1 + breath * 0.016).toFixed(4)})`;
        if (sitHead) sitHead.style.transform = `rotate(${(state.tilt * 0.65 + Math.sin(tSec * 1.4) * 1.4).toFixed(1)}deg)`;
      } else {
        const faceMag = Math.max(0.14, Math.abs(smoothFacing));
        const walkScaleX = faceSign * faceMag * pivotScale;
        walkGroup.style.transform = `scaleX(${walkScaleX.toFixed(3)})`;

        const strideA = Math.sin(walkPhase) * 11 * walkEnergy;
        const strideB = -strideA;
        const crouchY = state.crouch * 12;
        const stretchDip = state.stretch * 12;
        const torsoRot = state.stretch * 5 + (walkEnergy * Math.sin(walkPhase * 2) * 1.3) - state.crouch * 5;

        if (walkTorso) walkTorso.style.transform = `translate3d(0, ${(crouchY * 0.55 + stretchDip * 0.35 + breath * 2).toFixed(1)}px, 0) scale(${(1 + state.stretch * 0.025).toFixed(3)}, ${(1 + breath * 0.014 - state.stretch * 0.025).toFixed(3)}) rotate(${torsoRot.toFixed(1)}deg)`;
        if (walkTail) walkTail.style.transform = `translate3d(0, ${(crouchY * 0.65).toFixed(1)}px, 0) rotate(${(wag + state.stretch * 12).toFixed(1)}deg)`;
        if (walkHead) walkHead.style.transform = `translate3d(${(state.stretch * 6).toFixed(1)}px, ${(crouchY * 0.35 + stretchDip * 0.65 + breath * 1.5).toFixed(1)}px, 0) rotate(${(state.tilt + state.look - state.stretch * 5).toFixed(1)}deg)`;
        if (walkFace) walkFace.style.transform = `scaleX(${faceSign})`;

        const legStretchFront = state.stretch * -13;
        const legCrouchFront = state.crouch * -5;
        const legCrouchBack = state.crouch * 16;

        if (legFL) legFL.style.transform = `translate3d(0, ${(crouchY * 0.35 + stretchDip * 0.45).toFixed(1)}px, 0) rotate(${(strideA + legStretchFront + legCrouchFront).toFixed(1)}deg)`;
        if (legFR) legFR.style.transform = `translate3d(0, ${(crouchY * 0.35 + stretchDip * 0.45).toFixed(1)}px, 0) rotate(${(strideB + legStretchFront * 0.85 + legCrouchFront).toFixed(1)}deg)`;
        if (legBL) legBL.style.transform = `translate3d(0, ${(crouchY * 0.65).toFixed(1)}px, 0) rotate(${(strideB * 0.9 + legCrouchBack).toFixed(1)}deg)`;
        if (legBR) legBR.style.transform = `translate3d(0, ${(crouchY * 0.65).toFixed(1)}px, 0) rotate(${(strideA * 0.9 + legCrouchBack).toFixed(1)}deg)`;
      }

      if (blinkOn !== prevBlinkOn) {
        prevBlinkOn = blinkOn;
        const vis = blinkOn ? '1' : '0';
        eyelids.forEach(el => { el.style.opacity = vis; });
      }
      if (shadowEl) {
        const shScale = 1 - walkEnergy * Math.abs(Math.sin(walkPhase)) * 0.12;
        shadowEl.style.transform = `scaleX(${shScale.toFixed(2)})`;
      }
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
    if (window.ResizeObserver) {
      let roTimer = 0;
      new ResizeObserver(() => {
        if (roTimer) clearTimeout(roTimer);
        roTimer = setTimeout(refresh, 80);
      }).observe(pageEl);
    }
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
        scratchAnim.active = false;
        scratchAnim.hopUntil = performance.now() + 550;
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
      scratchAnim.active = true;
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
        if (scratchRevealed) {
          scratchAnim.active = false;
          return;
        }
        const nextPt = waypoints[seg + 1];
        if (!nextPt) {
          scratchAnim.active = false;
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
        scratchAnim.nx = cur[0];
        scratchAnim.ny = cur[1];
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

  /* Music & Intro Mantra (all BGM capped at 60% max volume) */
  const BGM_MAX_VOL = 0.6;
  const audio = $('#music');
  const introMantra = $('#introMantra');
  const musicBtn = $('#musicBtn');
  let mantraCompleted = false;
  let userMutedBgm = false;

  audio.src = cfg.music.src;
  audio.volume = BGM_MAX_VOL;
  if (introMantra && cfg.cover.mantraSrc) {
    introMantra.src = cfg.cover.mantraSrc;
    introMantra.volume = BGM_MAX_VOL;
  }

  const isAnyBgmPlaying = () =>
    (!audio.paused && !audio.muted) || (!!introMantra && !mantraCompleted && !introMantra.paused);

  const syncMusicBtn = () => {
    const playing = isAnyBgmPlaying();
    musicBtn.innerHTML = playing ? ICONS.on : ICONS.off;
    musicBtn.setAttribute('aria-label', playing ? cfg.music.pauseAria : cfg.music.playAria);
    musicBtn.classList.toggle('playing', playing);
  };
  audio.addEventListener('play', syncMusicBtn);
  audio.addEventListener('pause', syncMusicBtn);
  audio.addEventListener('volumechange', syncMusicBtn);
  audio.addEventListener('error', () => {
    if (audio.src && !audio.src.endsWith(cfg.music.src.replace(/^\.\//, ''))) {
      audio.src = cfg.music.src;
      audio.load();
    }
  });
  if (introMantra) {
    introMantra.addEventListener('play', syncMusicBtn);
    introMantra.addEventListener('pause', syncMusicBtn);
    introMantra.addEventListener('ended', () => {
      if (!openingStarted && !coverDismissed) {
        // Finished while guest was lingering on slider page; stay primed for video start
        mantraCompleted = false;
        try { introMantra.currentTime = 0; } catch (_) { }
        syncMusicBtn();
        return;
      }
      mantraCompleted = true;
      if (coverDismissed && !userMutedBgm) {
        if (!audio.paused && audio.muted) {
          try { audio.currentTime = 0; } catch (_) { }
          audio.muted = false;
          audio.volume = BGM_MAX_VOL;
        } else {
          startMusic();
        }
      } else if (!audio.paused && audio.muted) {
        audio.pause();
        audio.muted = false;
      }
      syncMusicBtn();
    });
  }
  musicBtn.addEventListener('click', () => {
    if (introMantra && introMantra.src && !mantraCompleted && !introMantra.ended) {
      if (introMantra.paused) {
        userMutedBgm = false;
        introMantra.volume = BGM_MAX_VOL;
        introMantra.play().catch(() => { });
      } else {
        userMutedBgm = true;
        introMantra.pause();
        if (!audio.paused && audio.muted) {
          audio.pause();
          audio.muted = false;
        }
      }
      return;
    }
    if (audio.paused || audio.muted) {
      userMutedBgm = false;
      startMusic();
    } else {
      userMutedBgm = true;
      audio.pause();
    }
  });
  syncMusicBtn();

  /* Opening cover & Ganesha intro */
  const coverEl = $('#cover');
  const openVideo = $('#openVideo');
  $('#coverHint').innerHTML = `<span>${esc(cfg.cover.hint)}</span>`;
  $('#skip').textContent = `${cfg.cover.skip} ›`;

  let openingStarted = false;
  let coverDismissed = false;
  let introVideoEnded = false;
  let introStartedPlaying = false;
  let introDelayTimer = null;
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

  let musicRetryHooked = false;
  function hookMusicGestureRetry() {
    if (musicRetryHooked || !coverDismissed || userMutedBgm) return;
    musicRetryHooked = true;
    const retry = () => {
      ['pointerdown', 'touchend', 'click', 'keydown'].forEach(ev => window.removeEventListener(ev, retry, true));
      musicRetryHooked = false;
      if (coverDismissed && !userMutedBgm && (mantraCompleted || !introMantra || introMantra.ended) && (audio.paused || audio.muted)) {
        audio.muted = false;
        audio.volume = BGM_MAX_VOL;
        audio.play().catch(() => { });
      }
    };
    ['pointerdown', 'touchend', 'click', 'keydown'].forEach(ev => window.addEventListener(ev, retry, { capture: true, once: true, passive: true }));
  }

  function startMusic() {
    audio.muted = false;
    audio.volume = BGM_MAX_VOL;
    if (!audio.src) audio.src = cfg.music.src;
    if (audio.readyState === 0) audio.load();
    const p = audio.play();
    if (p && p.catch) {
      p.catch(() => hookMusicGestureRetry());
    }
  }

  function startMantra() {
    if (!introMantra || !introMantra.src) return;
    mantraCompleted = false;
    userMutedBgm = false;
    introMantra.volume = BGM_MAX_VOL;
    if (!introMantra.paused) return;
    introMantra.play().catch(() => { });
  }

  let sliderAutoplayHooked = false;
  function tryAutoplaySliderMantra() {
    if (!introMantra || !introMantra.src || userMutedBgm || mantraCompleted) return;
    introMantra.volume = BGM_MAX_VOL;
    const p = introMantra.play();
    if (p && p.catch) {
      p.catch(() => {
        if (sliderAutoplayHooked) return;
        sliderAutoplayHooked = true;
        const resumeOnGesture = () => {
          ['pointerdown', 'touchstart', 'keydown'].forEach(ev => window.removeEventListener(ev, resumeOnGesture, true));
          if (!coverDismissed && !userMutedBgm && !mantraCompleted && introMantra.paused) {
            introMantra.volume = BGM_MAX_VOL;
            introMantra.play().catch(() => { });
          }
        };
        ['pointerdown', 'touchstart', 'keydown'].forEach(ev => window.addEventListener(ev, resumeOnGesture, { capture: true, once: true, passive: true }));
      });
    }
  }

  function enterPage(forceSkip = false) {
    if (coverDismissed) return;
    coverDismissed = true;
    if (introDelayTimer) clearTimeout(introDelayTimer);
    if (mantraTimer) clearTimeout(mantraTimer);

    const mantraStillPlaying = !forceSkip && !!introMantra && !!introMantra.src && !introMantra.paused && !introMantra.ended && !mantraCompleted;
    if (mantraStillPlaying) {
      // Keep main BGM silently active inside this tap gesture so iOS/Safari unmutes cleanly once mantra ends
      audio.muted = true;
      audio.volume = BGM_MAX_VOL;
      if (audio.readyState === 0) audio.load();
      const p = audio.play();
      if (p && p.catch) p.catch(() => { });
    } else {
      mantraCompleted = true;
      fadeOutMantra();
      if (!userMutedBgm) startMusic();
    }
    document.documentElement.classList.remove('locked');
    document.documentElement.style.overflow = '';
    document.documentElement.style.height = 'auto';
    document.body.style.overflow = '';
    document.body.style.height = 'auto';
    window.scrollTo(0, 0);
    document.body.classList.add('go');
    coverEl.style.pointerEvents = 'none';
    if (coverAwaitEl) coverAwaitEl.hidden = true;
    coverEl.classList.add('gone');
    musicBtn.hidden = false;
    requestAnimationFrame(() => window.dispatchEvent(new Event('resize')));
    setTimeout(() => window.dispatchEvent(new Event('resize')), 900);
    setTimeout(() => coverEl.remove(), 950);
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

  const coverAwaitEl = $('#coverAwait');
  const coverVideoBar = $('#coverVideoBar');
  const portalRevealEl = $('#portalReveal');
  let awaitingEnter = false;

  function showAwaitTap() {
    if (coverDismissed || awaitingEnter) return;
    awaitingEnter = true;
    introVideoEnded = true;
    if (introDelayTimer) clearTimeout(introDelayTimer);
    if (mantraTimer) clearTimeout(mantraTimer);
    coverEl.classList.add('is-awaiting', 'is-video-ended');
    if (coverAwaitEl) coverAwaitEl.hidden = false;
  }

  function onIntroVideoEnded() {
    if (coverDismissed || awaitingEnter || introVideoEnded) return;
    showAwaitTap();
  }

  function triggerPortalReveal(forceSkip = false) {
    if (coverDismissed) return;
    if (portalRevealEl && !reducedMotion) {
      portalRevealEl.hidden = false;
      void portalRevealEl.offsetWidth;
      portalRevealEl.classList.add('is-active');
      setTimeout(() => portalRevealEl.remove(), 950);
    }
    enterPage(forceSkip);
  }

  function beginDelayedVideoPlayback() {
    if (introDelayTimer) clearTimeout(introDelayTimer);
    if (mantraTimer) clearTimeout(mantraTimer);
    awaitingEnter = false;
    introVideoEnded = false;
    introStartedPlaying = false;
    coverEl.classList.remove('is-awaiting', 'is-pet-tapping', 'is-video-ended');
    if (coverAwaitEl) coverAwaitEl.hidden = true;
    if (coverVideoBar) coverVideoBar.style.transform = 'scaleX(0)';
    openVideo.muted = true;
    openVideo.defaultMuted = true;
    try { openVideo.pause(); } catch (_) { }
    try { openVideo.currentTime = 0; } catch (_) { }
    introDelayTimer = setTimeout(() => {
      introDelayTimer = null;
      if (coverDismissed || awaitingEnter || introVideoEnded) return;
      introStartedPlaying = true;
      try { openVideo.currentTime = 0; } catch (_) { }
      const playPromise = openVideo.play();
      if (playPromise && playPromise.catch) {
        playPromise.catch(() => {
          const retryVideo = () => {
            ['pointerup', 'touchend', 'click'].forEach(ev => window.removeEventListener(ev, retryVideo, true));
            if (coverDismissed || awaitingEnter || introVideoEnded || !introStartedPlaying || !openVideo.paused) return;
            openVideo.muted = true;
            openVideo.play().catch(() => { });
          };
          ['pointerup', 'touchend', 'click'].forEach(ev => window.addEventListener(ev, retryVideo, { capture: true, once: true, passive: true }));
        });
      }
    }, 3000);
    mantraTimer = setTimeout(showAwaitTap, 13500);
  }

  function startOpen() {
    if (openingStarted) return;
    openingStarted = true;
    coverEl.classList.add('opening', 'is-playing');
    beginDelayedVideoPlayback();
    startMantra();
  }

  openVideo.addEventListener('playing', () => {
    if (coverDismissed || awaitingEnter || introVideoEnded || !introStartedPlaying) return;
    if (mantraTimer) clearTimeout(mantraTimer);
    const remMs = openVideo.duration && isFinite(openVideo.duration)
      ? Math.max(800, (openVideo.duration - openVideo.currentTime) * 1000 + 600)
      : 8600;
    mantraTimer = setTimeout(showAwaitTap, remMs);
  });

  openVideo.addEventListener('timeupdate', () => {
    if (coverVideoBar && openVideo.duration && introStartedPlaying) {
      coverVideoBar.style.transform = `scaleX(${Math.min(1, openVideo.currentTime / openVideo.duration).toFixed(3)})`;
    }
  });
  openVideo.addEventListener('ended', onIntroVideoEnded);
  ['waiting', 'stalled', 'suspend'].forEach(ev => {
    openVideo.addEventListener(ev, () => {
      if (openingStarted && introStartedPlaying && !coverDismissed && !awaitingEnter && !introVideoEnded && openVideo.paused) {
        openVideo.muted = true;
        openVideo.play().catch(() => { });
      }
    });
  });

  const coverEnterOrb = $('#coverEnterOrb');
  if (coverEnterOrb) {
    coverEnterOrb.addEventListener('click', e => {
      e.stopPropagation();
      triggerPortalReveal();
    });
  }

  const coverReplayBtn = $('#coverReplay');
  if (coverReplayBtn) {
    coverReplayBtn.addEventListener('click', e => {
      e.stopPropagation();
      beginDelayedVideoPlayback();
      if (introMantra && introMantra.src) {
        try { introMantra.currentTime = 0; } catch (_) { }
        startMantra();
      }
    });
  }

  (() => {
    const track = $('#slideOpen');
    const knob = $('#slideKnob');
    const fill = $('#slideFill');
    const label = $('#slideLabel');
    if (!track || !knob) return;

    let dragging = false;
    let startX = 0;
    let maxTravel = 1;
    let curOffset = 0;
    let pointerId = null;
    let didComplete = false;

    const measure = () => {
      const tw = track.clientWidth;
      const kw = knob.offsetWidth;
      maxTravel = Math.max(1, tw - kw - 10);
    };

    const setPos = (px, animate = false) => {
      curOffset = Math.max(0, Math.min(maxTravel, px));
      const frac = curOffset / maxTravel;
      track.classList.toggle('is-dragging', !animate && dragging);
      knob.style.transform = `translateX(${curOffset.toFixed(1)}px)`;
      if (fill) fill.style.width = `${(knob.offsetWidth + curOffset + 6).toFixed(1)}px`;
      if (label) label.style.opacity = Math.max(0.08, 1 - frac * 1.4).toFixed(2);
      track.setAttribute('aria-valuenow', String(Math.round(frac * 100)));
    };

    const completeSlide = () => {
      if (didComplete) return;
      didComplete = true;
      measure();
      dragging = false;
      setPos(maxTravel, true);
      track.classList.add('is-opened');
      startOpen();
    };

    let pointerDownX = 0;
    const beginDrag = (e, captureEl) => {
      if (openingStarted) return;
      e.stopPropagation();
      measure();
      dragging = true;
      pointerId = e.pointerId;
      pointerDownX = e.clientX;
      startX = e.clientX - curOffset;
      if (captureEl.setPointerCapture) captureEl.setPointerCapture(pointerId);
      // Unlock muted intro video inside pointerdown gesture, then hold at 0.00s for the 4s opening pause
      if (openVideo && openVideo.paused) {
        openVideo.muted = true;
        openVideo.defaultMuted = true;
        if (openVideo.readyState === 0) openVideo.load();
        const primeP = openVideo.play();
        if (primeP && primeP.then) {
          primeP.then(() => {
            if (!introStartedPlaying) {
              openVideo.pause();
              try { openVideo.currentTime = 0; } catch (_) { }
            }
          }).catch(() => { });
        }
      }
      if (introMantra && introMantra.src && !userMutedBgm && !mantraCompleted && introMantra.paused) {
        introMantra.volume = BGM_MAX_VOL;
        introMantra.play().catch(() => { });
      }
    };

    knob.addEventListener('pointerdown', e => beginDrag(e, knob));
    track.addEventListener('pointerdown', e => {
      if (dragging || e.target === knob || knob.contains(e.target)) return;
      beginDrag(e, track);
    });

    window.addEventListener('pointermove', e => {
      if (!dragging || e.pointerId !== pointerId || openingStarted) return;
      setPos(e.clientX - startX, false);
      if (curOffset >= maxTravel * 0.85) {
        completeSlide();
      }
    });

    const endDrag = e => {
      if (didComplete && openingStarted && introStartedPlaying && coverEl.classList.contains('is-playing') && !awaitingEnter && openVideo.paused) {
        openVideo.play().catch(() => { });
      }
      if (!dragging || (e.pointerId != null && e.pointerId !== pointerId)) return;
      dragging = false;
      const movedPx = Math.abs((e.clientX ?? pointerDownX) - pointerDownX);
      if (curOffset >= maxTravel * 0.56 || movedPx < 8) {
        completeSlide();
      } else {
        setPos(0, true);
        if (!openingStarted && openVideo && !openVideo.paused) {
          openVideo.pause();
          try { openVideo.currentTime = 0; } catch (_) { }
        }
      }
    };

    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);
    window.addEventListener('touchend', () => {
      if (openingStarted && introStartedPlaying && coverEl.classList.contains('is-playing') && !awaitingEnter && openVideo.paused) {
        openVideo.play().catch(() => { });
      }
      if (openingStarted && !coverDismissed && !userMutedBgm && !mantraCompleted && introMantra && introMantra.paused) {
        introMantra.volume = BGM_MAX_VOL;
        introMantra.play().catch(() => { });
      }
    }, { passive: true });

    track.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') {
        e.preventDefault();
        completeSlide();
      }
    });
  })();

  coverEl.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      if (awaitingEnter) triggerPortalReveal();
      else startOpen();
    }
  });
  $('#skip').addEventListener('click', e => {
    e.stopPropagation();
    openingStarted = true;
    triggerPortalReveal(true);
  });

  function initWhatsappRsvp() {
    const waLinks = $$('[data-wa-phone]');
    if (!waLinks.length) return;
    const nameEl = $('#waName');
    const guestsEl = $('#waGuests');
    const statusEls = $$('input[name="waStatus"]');

    const syncLinks = () => {
      const guestName = nameEl && nameEl.value.trim();
      const guests = guestsEl ? Math.max(1, parseInt(guestsEl.value, 10) || 1) : 1;
      const selected = statusEls.find(r => r.checked);
      const attending = !selected || selected.value === 'attending';

      waLinks.forEach(link => {
        const phone = link.dataset.waPhone;
        const role = link.dataset.waRole || '';
        const recipient = role.includes('Shivangi') ? 'Shivangi' : (role.includes('Mohit') ? 'Mohit' : 'you');
        const who = guestName ? `I am ${guestName}. ` : '';
        const body = attending
          ? `Hi ${recipient}! ${who}We would love to attend Shivangi & Mohit's wedding on 1-2 Feb 2027 (Guests: ${guests}). Please find our Aadhaar card(s) attached for resort check-in. ${cfg.social?.hashtag || '#TheMohmentShisaidYes'}`
          : `Hi ${recipient}! ${who}Sending warmest wishes for Shivangi & Mohit's wedding on 1-2 Feb 2027, though we won't be able to join in person. ${cfg.social?.hashtag || '#TheMohmentShisaidYes'}`;
        link.href = `https://wa.me/${phone}?text=${encodeURIComponent(body)}`;
      });
    };

    if (nameEl) nameEl.addEventListener('input', syncLinks);
    if (guestsEl) guestsEl.addEventListener('input', syncLinks);
    statusEls.forEach(r => r.addEventListener('change', syncLinks));
    syncLinks();
  }

  const preloaderEl = $('#preloader');
  const preloaderBar = $('#preloaderBar');
  const preloaderStatus = $('#preloaderStatus');

  function runFullPreload() {
    const updateProgress = pct => {
      const clamped = Math.max(0, Math.min(100, Math.round(pct)));
      if (preloaderBar) preloaderBar.style.transform = `scaleX(${(clamped / 100).toFixed(3)})`;
      if (preloaderStatus) preloaderStatus.textContent = `Preparing your invitation · ${clamped}%`;
    };

    const weights = { video: 0.42, audio: 0.18, images: 0.30, fonts: 0.10 };
    const scores = { video: 0, audio: 0, images: 0, fonts: 0 };
    const syncTotal = () => {
      const tot = (
        scores.video * weights.video +
        scores.audio * weights.audio +
        scores.images * weights.images +
        scores.fonts * weights.fonts
      ) * 100;
      updateProgress(tot);
    };

    const fetchAsBlob = async (url, onFrac) => {
      const res = await fetch(url);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const total = Number(res.headers.get('content-length')) || 0;
      if (!res.body || !total) {
        const blob = await res.blob();
        if (onFrac) onFrac(1);
        return blob;
      }
      const reader = res.body.getReader();
      const chunks = [];
      let received = 0;
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        chunks.push(value);
        received += value.length;
        if (onFrac) onFrac(Math.min(1, received / total));
      }
      return new Blob(chunks, {
        type: res.headers.get('content-type') || (url.includes('.webm') ? 'video/webm' : url.includes('.mp4') ? 'video/mp4' : '')
      });
    };

    const preferredIntroUrl = (() => {
      if (!openVideo || typeof openVideo.canPlayType !== 'function') return './assets/video/intro.mp4?v=9';
      const canVp9 = openVideo.canPlayType('video/webm; codecs="vp9"');
      const canWebm = openVideo.canPlayType('video/webm');
      return (canVp9 || canWebm) ? './assets/video/intro.webm?v=9' : './assets/video/intro.mp4?v=9';
    })();

    if (openVideo) {
      openVideo.addEventListener('error', () => {
        if (openVideo.src && openVideo.src.startsWith('blob:')) {
          openVideo.removeAttribute('src');
          openVideo.load();
          if (openingStarted && introStartedPlaying && !awaitingEnter) openVideo.play().catch(() => { });
        }
      });
    }

    const preloadVideo = async () => {
      if (!openVideo) { scores.video = 1; syncTotal(); return; }
      try {
        const blob = await fetchAsBlob(preferredIntroUrl, f => {
          scores.video = f * 0.9;
          syncTotal();
        });
        if (!openingStarted) {
          openVideo.src = URL.createObjectURL(blob);
          await new Promise(resolve => {
            const done = () => resolve();
            openVideo.addEventListener('canplaythrough', done, { once: true });
            openVideo.addEventListener('loadeddata', done, { once: true });
            setTimeout(done, 2500);
            openVideo.load();
          });
        }
      } catch (_) { }
      scores.video = 1;
      syncTotal();
    };

    const preloadAudioFiles = async () => {
      let doneCount = 0;
      const jobs = [];
      if (introMantra && cfg.cover.mantraSrc) {
        jobs.push(fetchAsBlob(cfg.cover.mantraSrc).then(b => {
          if (!openingStarted && introMantra.paused) {
            introMantra.src = URL.createObjectURL(b);
            introMantra.load();
          }
        }).catch(() => { }).finally(() => { doneCount++; scores.audio = doneCount / 2; syncTotal(); }));
      } else { doneCount++; }
      if (audio && cfg.music.src) {
        jobs.push(fetchAsBlob(cfg.music.src).then(() => {
          if (audio.readyState === 0) audio.load();
        }).catch(() => { }).finally(() => { doneCount++; scores.audio = doneCount / 2; syncTotal(); }));
      } else { doneCount++; }
      await Promise.all(jobs);
      scores.audio = 1;
      syncTotal();
    };

    const preloadImages = async () => {
      const memUrls = (cfg.memories?.items || []).map(m => m.src).filter(Boolean);
      const list = [
        './assets/images/intro-poster.jpg?v=9',
        './assets/images/intro-end.webp?v=9',
        './assets/images/jim-corbett-bg.webp',
        './assets/images/ms-monogram.webp',
        './assets/images/paper-v2.webp',
        './assets/images/paper.jpg',
        './assets/images/ganesh-symbol.svg',
        './assets/images/cluster-v2.webp',
        './assets/images/garland-left-v2.webp',
        './assets/images/divider-v2.webp',
        './assets/images/flower-v2.webp',
        './assets/images/sprig-v2.webp',
        './assets/images/extra4-v2.webp',
        './assets/images/timeline-floral.svg',
        './assets/images/truffle-sprites/sit-body.webp',
        './assets/images/truffle-sprites/sit-head.webp',
        './assets/images/truffle-sprites/sit-tail.webp',
        './assets/images/petal0-v2.webp',
        './assets/images/petal1-v2.webp',
        './assets/images/petal2-v2.webp',
        './assets/images/petal3-v2.webp',
        ...memUrls
      ];
      let loaded = 0;
      await Promise.all(list.map(url => new Promise(resolve => {
        const im = new Image();
        const finish = () => {
          loaded++;
          scores.images = loaded / list.length;
          syncTotal();
          resolve();
        };
        im.onload = () => (im.decode ? im.decode().then(finish).catch(finish) : finish());
        im.onerror = finish;
        im.src = url;
      })));
      scores.images = 1;
      syncTotal();
    };

    const preloadFonts = async () => {
      try { if (document.fonts && document.fonts.ready) await document.fonts.ready; } catch (_) { }
      scores.fonts = 1;
      syncTotal();
    };

    let finished = false;
    const finishPreload = () => {
      if (finished) return;
      finished = true;
      updateProgress(100);
      if (preloaderEl) {
        preloaderEl.classList.add('is-done');
        setTimeout(() => preloaderEl.remove(), 600);
      }
      tryAutoplaySliderMantra();
    };

    // Download intro video first with full bandwidth before music/images compete
    (async () => {
      await preloadVideo();
      await Promise.all([preloadAudioFiles(), preloadImages(), preloadFonts()]);
    })().then(finishPreload);
    setTimeout(finishPreload, 25000);
  }

  const onReady = () => {
    initScratch();
    initMemoryVine();
    initLabradorJourney();
    initWhatsappRsvp();
  };
  runFullPreload();
  if (document.readyState === 'complete') onReady();
  else window.addEventListener('load', onReady);
})();
