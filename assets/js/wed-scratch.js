'use strict';

(() => {
  function mount(host, opts = {}) {
    const foil = opts.foil || ['#d9c6a5', '#efe3cc', '#c9ae7e', '#e8d8bb'];
    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-label', opts.aria || 'Scratch to reveal the date');
    canvas.setAttribute('role', 'button');
    canvas.tabIndex = 0;
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;z-index:5;cursor:crosshair;touch-action:pan-y;border-radius:inherit;transition:opacity .8s cubic-bezier(.22,1,.36,1), transform .8s cubic-bezier(.22,1,.36,1)';
    host.appendChild(canvas);

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    let revealed = false;
    let drawing = false;
    let lastPt = null;
    let width = 0;
    let height = 0;

    function paint() {
      if (revealed) return;
      const rect = host.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      if (width && height && Math.abs(rect.width - width) < 2 && Math.abs(rect.height - height) < 2) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = 'source-over';

      const grad = ctx.createLinearGradient(0, 0, width, height);
      foil.forEach((c, i) => grad.addColorStop(i / (foil.length - 1), c));
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      const sheen = ctx.createLinearGradient(0, 0, width, 0);
      sheen.addColorStop(0, 'rgba(255,255,255,0)');
      sheen.addColorStop(0.5, 'rgba(255,255,255,0.22)');
      sheen.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = sheen;
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = opts.sparkle || 'rgba(255,255,255,0.55)';
      for (let i = 0; i < Math.round((width * height) / 900); i++) {
        ctx.globalAlpha = Math.random() * 0.6;
        ctx.beginPath();
        ctx.arc(Math.random() * width, Math.random() * height, Math.random() * 1.1 + 0.3, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      ctx.fillStyle = opts.ink || 'rgba(60,45,30,.75)';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const font = opts.font || 'Georgia, serif';
      ctx.font = `500 ${Math.max(11, Math.min(15, width / 26))}px ${font}`;
      if ('letterSpacing' in ctx) ctx.letterSpacing = '4px';
      ctx.fillText((opts.title || 'Scratch to reveal').toUpperCase(), width / 2, opts.subtitle === '' ? height / 2 : height / 2 - 10);

      if ('letterSpacing' in ctx) ctx.letterSpacing = '1px';
      ctx.font = `italic 400 ${Math.max(12, Math.min(16, width / 24))}px ${font}`;
      if (opts.subtitle !== '') ctx.fillText(opts.subtitle || 'the date awaits', width / 2, height / 2 + 16);
    }

    const pointFrom = e => {
      const rect = canvas.getBoundingClientRect();
      const pt = e.touches ? e.touches[0] : e;
      return { x: pt.clientX - rect.left, y: pt.clientY - rect.top };
    };

    function scratch(a, b) {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineCap = ctx.lineJoin = 'round';
      ctx.lineWidth = Math.max(30, Math.min(52, width / 8));
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(b.x, b.y, ctx.lineWidth / 2, 0, Math.PI * 2);
      ctx.fill();
    }

    function clearedRatio() {
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let cleared = 0;
      let total = 0;
      for (let i = 3; i < data.length; i += 64) {
        total++;
        if (data[i] < 40) cleared++;
      }
      return cleared / total;
    }

    function reveal() {
      if (revealed) return;
      revealed = true;
      canvas.style.opacity = '0';
      canvas.style.transform = 'scale(1.03)';
      canvas.style.pointerEvents = 'none';
      setTimeout(() => canvas.remove(), 900);
      if (opts.onReveal) opts.onReveal();
    }

    let scratchLocked = false;
    let startPt = null;
    let hasPainted = false;
    const onStart = e => {
      if (e.pointerType === 'mouse') e.preventDefault();
      drawing = true;
      hasPainted = false;
      scratchLocked = (e.pointerType === 'mouse');
      lastPt = pointFrom(e);
      startPt = lastPt;
      if (scratchLocked) {
        hasPainted = true;
        scratch(lastPt, lastPt);
      }
    };

    const onMove = e => {
      if (!drawing || revealed) return;
      const pt = pointFrom(e);
      if (!scratchLocked && startPt) {
        const dx = Math.abs(pt.x - startPt.x);
        const dy = Math.abs(pt.y - startPt.y);
        if (dx + dy < 7) return;
        if (dy >= dx * 0.85) {
          drawing = false;
          scratchLocked = false;
          startPt = null;
          return;
        }
        scratchLocked = true;
        hasPainted = true;
        scratch(startPt, pt);
      } else {
        hasPainted = true;
        scratch(lastPt, pt);
      }
      if (e.pointerType === 'mouse' && e.cancelable) e.preventDefault();
      lastPt = pt;
    };

    const onEnd = () => {
      if (!drawing && !hasPainted) return;
      const paintedNow = hasPainted;
      drawing = false;
      scratchLocked = false;
      hasPainted = false;
      startPt = null;
      if (paintedNow && !revealed) {
        requestAnimationFrame(() => {
          if (!revealed && clearedRatio() >= (opts.threshold || 0.5)) reveal();
        });
      }
    };

    if (window.PointerEvent) {
      canvas.addEventListener('pointerdown', onStart, { passive: false });
      canvas.addEventListener('pointermove', onMove, { passive: true });
      window.addEventListener('pointerup', onEnd, { passive: true });
      window.addEventListener('pointercancel', () => { drawing = false; scratchLocked = false; hasPainted = false; startPt = null; }, { passive: true });
    } else {
      canvas.addEventListener('touchstart', onStart, { passive: true });
      canvas.addEventListener('touchmove', onMove, { passive: true });
      window.addEventListener('touchend', onEnd, { passive: true });
    }
    canvas.addEventListener('keydown', e => (e.key === 'Enter' || e.key === ' ') && reveal());

    new ResizeObserver(paint).observe(host);
    paint();

    function scratchNormalized(nx0, ny0, nx1, ny1) {
      if (revealed) return;
      scratch({ x: nx0 * width, y: ny0 * height }, { x: nx1 * width, y: ny1 * height });
    }

    function checkReveal() {
      if (!revealed && clearedRatio() >= (opts.threshold || 0.5)) reveal();
    }

    return { reveal, scratchNormalized, checkReveal };
  }

  window.WedScratch = { mount };
})();
