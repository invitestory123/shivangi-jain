'use strict';

(() => {
  const rand = (min, max) => min + Math.random() * (max - min);
  const petalNames = ['petal0', 'petal1', 'petal2', 'petal3', 'petal4', 'petal5', 'petal6'];
  const featured = { petal3: 1 };
  const reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const images = [];
  let heroPetal = null;

  petalNames.forEach(name => {
    const img = new Image();
    img.src = `./assets/images/${name}-v2.webp`;
    if (featured[name]) heroPetal = img;
    else images.push(img);
  });

  let canvas;
  let ctx;
  let w = 0;
  let h = 0;
  let dpr = 1;
  let pageLeft = 0;
  let pageWidth = 0;
  let running = false;
  let lastTs = 0;
  let ambientOn = false;
  let nextAmbient = 0;
  const particles = [];

  function ensureCanvas() {
    if (canvas) return;
    canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:90';
    document.body.appendChild(canvas);
    ctx = canvas.getContext('2d');
    resize();
    addEventListener('resize', resize, { passive: true });
  }

  function resize() {
    dpr = Math.min(1.5, devicePixelRatio || 1);
    w = innerWidth;
    h = innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    const pageEl = document.getElementById('page');
    if (pageEl) {
      const rect = pageEl.getBoundingClientRect();
      pageLeft = rect.left;
      pageWidth = rect.width;
    } else {
      pageLeft = 0;
      pageWidth = w;
    }
  }

  function spawn(props) {
    const img = Math.random() < 0.08 && heroPetal && heroPetal.complete
      ? heroPetal
      : images[(Math.random() * images.length) | 0];
    if (!img || !img.complete || !img.naturalWidth) return;
    const size = (props.size || rand(16, 28)) * (img === heroPetal ? 1.5 : 1);
    particles.push(Object.assign({
      im: img,
      w: size,
      h: (size * img.naturalHeight) / img.naturalWidth,
      t: 0,
      phase: rand(0, 6.28),
      flip: rand(1.1, 2.6),
      rot: rand(0, 6.28),
      spin: rand(-1.6, 1.6),
      alpha: 0,
      life: rand(5, 8),
      delay: 0,
      fall: rand(55, 95)
    }, props));
  }

  function start() {
    if (running) return;
    running = true;
    lastTs = performance.now();
    requestAnimationFrame(tick);
  }

  function tick(ts) {
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    if (ambientOn && ts > nextAmbient && !document.hidden) {
      nextAmbient = ts + rand(850, 1650);
      spawn({
        x: pageLeft + rand(0, pageWidth || w),
        y: -30,
        vx: rand(-10, 20),
        vy: rand(20, 40),
        life: rand(8, 12),
        size: rand(13, 22),
        peak: 0.8
      });
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      if (p.delay > 0) {
        p.delay -= dt;
        continue;
      }
      p.t += dt;
      if (p.t > p.life || p.y > h + 60) {
        particles.splice(i, 1);
        continue;
      }
      p.vx += (-p.vx * 1.6 + Math.sin(p.t * 1.5 + p.phase) * 60) * dt;
      p.vy += (p.fall - p.vy) * 2.2 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.rot += p.spin * dt;
      p.alpha = Math.max(0, Math.min(1, p.t / 0.35, (p.life - p.t) / 1.2)) * (p.peak || 1);

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.scale(Math.cos(p.t * p.flip + p.phase) * 0.5 + 0.55, 1);
      ctx.globalAlpha = p.alpha;
      ctx.drawImage(p.im, -p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }

    if (particles.length || ambientOn) requestAnimationFrame(tick);
    else {
      running = false;
      ctx.clearRect(0, 0, w, h);
    }
  }

  function burst(opts = {}) {
    if (reduced) return;
    ensureCanvas();
    const rect = opts.from && opts.from.getBoundingClientRect
      ? opts.from.getBoundingClientRect()
      : { left: w / 2, top: h / 2, width: 0, height: 0 };
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const count = opts.count || 44;

    for (let i = 0; i < count; i++) {
      if (i < count * 0.4) {
        const ang = rand(-Math.PI * 0.95, -Math.PI * 0.05);
        const spd = rand(160, 380);
        spawn({
          x: cx + rand(-rect.width / 2, rect.width / 2),
          y: cy + rand(-rect.height / 3, rect.height / 3),
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd
        });
      } else {
        spawn({
          x: rand(0, w),
          y: rand(-h * 0.25, -20),
          vx: rand(-15, 15),
          vy: rand(30, 70),
          delay: rand(0, 2.4)
        });
      }
    }
    start();
  }

  function puff(x, y, count) {
    if (reduced) return;
    ensureCanvas();
    for (let i = 0; i < (count || 6); i++) {
      const ang = rand(-Math.PI * 0.9, -Math.PI * 0.1);
      const spd = rand(60, 170);
      spawn({
        x: x + rand(-10, 10),
        y: y + rand(-10, 10),
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: rand(3.5, 5.5),
        size: rand(14, 24)
      });
    }
    start();
  }

  function ambient(on) {
    if (reduced) return;
    ensureCanvas();
    ambientOn = !!on;
    if (ambientOn) {
      nextAmbient = 0;
      start();
    }
  }

  window.WedPetals = { burst, puff, ambient };
})();
