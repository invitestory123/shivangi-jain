'use strict';

(() => {
  const styles = `
  .wc-back { position: fixed; inset: 0; z-index: 2147483001; display: flex; align-items: center; justify-content: center;
    padding: 20px; background: rgba(20, 16, 12, .45); -webkit-backdrop-filter: blur(3px); backdrop-filter: blur(3px);
    opacity: 0; transition: opacity .25s ease; }
  .wc-back.wc-on { opacity: 1; }
  .wc-card { position: relative; width: 100%; max-width: 21rem; max-height: 85svh; overflow-y: auto;
    padding: 2rem 1.5rem 1.4rem; border-radius: 22px; background: var(--wc-bg, #fffdf9); color: var(--wc-ink, #3a2f24);
    border: 1px solid var(--wc-line, rgba(0,0,0,.12)); box-shadow: 0 30px 70px -30px rgba(0,0,0,.55);
    font-family: var(--wc-font, inherit); text-align: center;
    transform: translateY(16px) scale(.97); transition: transform .3s cubic-bezier(.22,1,.36,1); }
  .wc-on .wc-card { transform: none; }
  .wc-card h3 { margin: 0; font-size: .72rem; font-weight: 500; letter-spacing: .3em; text-transform: uppercase; color: var(--wc-accent, #b08d57); }
  .wc-card p.wc-note { margin: .6rem 0 1.2rem; font-size: .85rem; line-height: 1.5; opacity: .75; }
  .wc-group { margin: 1rem 0 .4rem; font-size: .62rem; letter-spacing: .24em; text-transform: uppercase; opacity: .6; }
  .wc-opt { display: flex; align-items: center; gap: .8rem; width: 100%; margin: .45rem 0 0; padding: .8rem 1rem;
    border: 1px solid var(--wc-line, rgba(0,0,0,.12)); border-radius: 14px; background: transparent; color: inherit;
    font: inherit; font-size: .8rem; letter-spacing: .06em; text-align: left; text-decoration: none; cursor: pointer;
    transition: background-color .2s, border-color .2s; }
  .wc-opt:hover { background: rgba(0,0,0,.035); border-color: var(--wc-accent, #b08d57); }
  .wc-opt small { display: block; font-size: .68rem; opacity: .6; letter-spacing: .02em; }
  .wc-opt svg { flex: none; width: 18px; height: 18px; color: var(--wc-accent, #b08d57); }
  .wc-close { position: absolute; top: .6rem; right: .7rem; width: 2rem; height: 2rem; border: 0; border-radius: 50%;
    background: transparent; color: inherit; font-size: 1.3rem; line-height: 1; cursor: pointer; opacity: .6; }
  .wc-close:hover { opacity: 1; }
  `;

  const styleEl = document.createElement('style');
  styleEl.textContent = styles;
  document.head.appendChild(styleEl);

  const ICONS = {
    google: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 12h-9"/></svg>',
    apple: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M12 13v5M9.5 15.5h5"/></svg>',
    outlook: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>'
  };

  const toCalTime = iso => new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const qs = obj => Object.entries(obj).map(([k, v]) => `${k}=${encodeURIComponent(v || '')}`).join('&');

  const googleUrl = ev => 'https://calendar.google.com/calendar/render?' + qs({
    action: 'TEMPLATE',
    text: ev.title,
    dates: `${toCalTime(ev.start)}/${toCalTime(ev.end || ev.start)}`,
    details: ev.details,
    location: ev.location
  });

  const outlookUrl = ev => 'https://outlook.live.com/calendar/0/deeplink/compose?' + qs({
    path: '/calendar/action/compose',
    rru: 'addevent',
    subject: ev.title,
    startdt: new Date(ev.start).toISOString(),
    enddt: new Date(ev.end || ev.start).toISOString(),
    body: ev.details,
    location: ev.location
  });

  function buildIcs(events) {
    const clean = s => String(s || '').replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Wedding Invitation//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH'
    ];
    events.forEach((ev, idx) => {
      lines.push(
        'BEGIN:VEVENT',
        `UID:${toCalTime(ev.start)}-${idx}@invitation`,
        `DTSTAMP:${toCalTime(new Date().toISOString())}`,
        `DTSTART:${toCalTime(ev.start)}`,
        `DTEND:${toCalTime(ev.end || ev.start)}`,
        `SUMMARY:${clean(ev.title)}`,
        `LOCATION:${clean(ev.location)}`,
        `DESCRIPTION:${clean(ev.details)}`,
        'BEGIN:VALARM',
        'TRIGGER:-P1D',
        'ACTION:DISPLAY',
        `DESCRIPTION:${clean(ev.title)}`,
        'END:VALARM',
        'END:VEVENT'
      );
    });
    lines.push('END:VCALENDAR');
    return lines.join('\r\n');
  }

  function downloadIcs(events, fileName) {
    const url = URL.createObjectURL(new Blob([buildIcs(events)], { type: 'text/calendar;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName || 'invitation.ics';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function openModal(events, opts = {}) {
    if (!events || !events.length) return;
    const multi = events.length > 1;
    const fmtDate = ev => new Date(ev.start).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' });
    const modal = document.createElement('div');
    modal.className = 'wc-back';
    modal.innerHTML = `
      <div class="wc-card" role="dialog" aria-modal="true" aria-label="${esc(opts.heading || 'Add to calendar')}">
        <button type="button" class="wc-close" aria-label="Close">×</button>
        <h3>${esc(opts.heading || (multi ? 'Add all dates' : 'Add to calendar'))}</h3>
        <p class="wc-note">${esc(opts.note || (multi ? 'Save every date of the celebrations.' : 'Save the date to your calendar.'))}</p>
        <button type="button" class="wc-opt" data-ics>${ICONS.apple}<span>Apple / Outlook${multi ? `<small>All ${events.length} dates in one file</small>` : '<small>.ics file</small>'}</span></button>
        ${multi ? '<div class="wc-group">Google Calendar</div>' : ''}
        ${events.map(ev => `<a class="wc-opt" target="_blank" rel="noopener noreferrer" href="${esc(googleUrl(ev))}">${ICONS.google}<span>${multi ? `${esc(ev.title)}<small>${esc(fmtDate(ev))}</small>` : 'Google Calendar'}</span></a>`).join('')}
        ${multi ? '' : `<a class="wc-opt" target="_blank" rel="noopener noreferrer" href="${esc(outlookUrl(events[0]))}">${ICONS.outlook}<span>Outlook.com</span></a>`}
      </div>`;

    document.body.appendChild(modal);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const close = () => {
      modal.classList.remove('wc-on');
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      setTimeout(() => modal.remove(), 260);
      if (opts.returnFocus && opts.returnFocus.focus) opts.returnFocus.focus();
    };
    const onKey = e => e.key === 'Escape' && close();
    document.addEventListener('keydown', onKey);

    modal.addEventListener('click', e => {
      if (e.target === modal || e.target.closest('.wc-close')) return close();
      if (e.target.closest('[data-ics]')) {
        downloadIcs(events, opts.fileName);
        close();
        return;
      }
      if (e.target.closest('a.wc-opt')) setTimeout(close, 50);
    });

    requestAnimationFrame(() => modal.classList.add('wc-on'));
  }

  function attach(el, getEvents, opts = {}) {
    if (!el) return;
    el.addEventListener('click', e => {
      e.preventDefault();
      openModal(typeof getEvents === 'function' ? getEvents() : getEvents, { ...opts, returnFocus: el });
    });
  }

  window.WedCal = { open: openModal, attach, ics: buildIcs, google: googleUrl, outlook: outlookUrl };
})();
