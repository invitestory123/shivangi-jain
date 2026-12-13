'use strict';

(() => {
  function mount(host, opts = {}) {
    const foil = opts.foil || ['#d9c6a5', '#efe3cc', '#c9ae7e', '#e8d8bb'];
    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-label', opts.aria || 'Scratch to reveal the date');
    canvas.setAttribute('role', 'button');
    canvas.tabIndex = 0;
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;z-index:5;cursor:crosshair;touch-action:none;border-radius:inherit;transition:opacity .8s cubic-bezier(.22,1,.36,1), transform .8s cubic-bezier(.22,1,.36,1)';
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

    const onStart = e => {
      e.preventDefault();
      drawing = true;
      lastPt = pointFrom(e);
      scratch(lastPt, lastPt);
    };

    const onMove = e => {
      if (!drawing || revealed) return;
      e.preventDefault();
      const pt = pointFrom(e);
      scratch(lastPt, pt);
      lastPt = pt;
    };

    const onEnd = () => {
      if (!drawing || revealed) return;
      drawing = false;
      if (clearedRatio() >= (opts.threshold || 0.5)) reveal();
    };

    canvas.addEventListener('pointerdown', onStart);
    canvas.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onEnd);
    canvas.addEventListener('touchstart', onStart, { passive: false });
    canvas.addEventListener('touchmove', onMove, { passive: false });
    window.addEventListener('touchend', onEnd);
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
