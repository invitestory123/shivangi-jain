/* One-shot heading emphasis; never hides content or replaces Bloom's petal system. */
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const seen = new WeakSet();
  const observer = new IntersectionObserver(entries => {
    entries.forEach(({target, isIntersecting}) => {
      if (!isIntersecting) return;
      target.classList.add('v3-entered');
      if (!reduced.matches) target.querySelector('h2')?.animate(
        [{ opacity: .75, translate: '0 5px' }, { opacity: 1, translate: '0 0' }],
        { duration: 950, easing: 'cubic-bezier(.22,1,.36,1)' }
      );
      observer.unobserve(target);
    });
  }, { threshold: .12 });
  function connect() {
    document.querySelectorAll('#sections > section').forEach(section => {
      if (seen.has(section)) return;
      seen.add(section); section.classList.add('v3-section'); observer.observe(section);
    });
    initTimelineFloral();
  }

  /* --- Celebrations Glowing Flower Cursor --- */
  let timelineFloralInitialized = false;
  function initTimelineFloral() {
    if (timelineFloralInitialized) return;
    const arch = document.querySelector('.evsec .arch') || document.querySelector('.arch');
    if (!arch) return;

    const events = arch.querySelectorAll('.ev');
    if (!events || events.length === 0) return;
    if (arch.querySelector('.timeline-floral-cursor')) return;
    timelineFloralInitialized = true;

    const trackEl = document.createElement('div');
    trackEl.className = 'timeline-floral-track';
    trackEl.setAttribute('aria-hidden', 'true');
    arch.prepend(trackEl);

    const progressEl = document.createElement('div');
    progressEl.className = 'timeline-floral-progress';
    progressEl.setAttribute('aria-hidden', 'true');
    arch.prepend(progressEl);

    const cursorEl = document.createElement('div');
    cursorEl.className = 'timeline-floral-cursor';
    cursorEl.setAttribute('aria-hidden', 'true');
    cursorEl.innerHTML = `
      <div class="timeline-floral-aura"></div>
      <div class="timeline-floral-wrapper">
        <img src="assets/images/timeline-floral.svg" alt="" class="timeline-floral-img" />
      </div>
    `;
    arch.appendChild(cursorEl);

    const wrapperEl = cursorEl.querySelector('.timeline-floral-wrapper');
    let lineX = 28;
    let firstDotY = 100;
    let lastDotY = 100;
    let distance = 1;
    let inView = false;
    let evMetrics = [];

    function measure() {
      const evList = arch.querySelectorAll('.ev');
      if (!evList.length) return;
      const firstEv = evList[0];
      const lastEv = evList[evList.length - 1];
      lineX = window.innerWidth <= 480 ? 20 : 28;
      cursorEl.style.left = lineX + 'px';
      trackEl.style.left = lineX + 'px';
      progressEl.style.left = lineX + 'px';

      firstDotY = firstEv.offsetTop + firstEv.offsetHeight * 0.45;
      lastDotY = lastEv.offsetTop + lastEv.offsetHeight * 0.55;
      distance = Math.max(1, lastDotY - firstDotY);

      trackEl.style.top = firstDotY + 'px';
      trackEl.style.height = distance + 'px';
      progressEl.style.top = firstDotY + 'px';
      progressEl.style.height = distance + 'px';

      evMetrics = Array.from(evList).map(el => ({
        el,
        midY: el.offsetTop + el.offsetHeight * 0.5,
        tol: el.offsetHeight * 0.42
      }));
    }

    measure();
    window.addEventListener('resize', measure, { passive: true });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
    setTimeout(measure, 750);

    const evSec = arch.closest('.evsec') || arch;
    new IntersectionObserver(entries => {
      entries.forEach(entry => {
        inView = entry.isIntersecting;
        cursorEl.classList.toggle('is-active', inView);
        trackEl.classList.toggle('is-active', inView);
        progressEl.classList.toggle('is-active', inView);
        if (inView) {
          measure();
          onScroll();
        }
      });
    }, { rootMargin: '120px 0px 120px 0px', threshold: 0.01 }).observe(evSec);

    let currentY = firstDotY;
    let targetY = firstDotY;
    let currentScale = 0.8;
    let targetScale = 0.8;
    let currentRot = 0;
    let targetRot = 0;
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;
    let isTicking = false;

    function onScroll() {
      if (!inView) return;
      const scrollY = window.scrollY;
      const delta = Math.abs(scrollY - lastScrollY);
      lastScrollY = scrollY;
      scrollVelocity = Math.min(scrollVelocity + delta * 0.12, 10);

      const winH = window.innerHeight;
      const rect = arch.getBoundingClientRect();
      // Sync 1:1 with the reading band (~44% down viewport) so the flower aligns with every event equally
      const readY = (winH * 0.44) - rect.top;
      targetY = Math.max(firstDotY, Math.min(lastDotY, readY));

      if (!isTicking && inView) {
        isTicking = true;
        requestAnimationFrame(updateFrame);
      }
    }

    function updateFrame() {
      scrollVelocity *= 0.88;
      if (scrollVelocity < 0.01) scrollVelocity = 0;
      currentY += (targetY - currentY) * 0.18;

      const fillFrac = Math.max(0, Math.min(1, (currentY - firstDotY) / distance));
      progressEl.style.transform = `translateX(-50%) scaleY(${fillFrac.toFixed(4)})`;

      let nearMilestone = false;
      for (let i = 0; i < evMetrics.length; i++) {
        const m = evMetrics[i];
        const hit = Math.abs(currentY - m.midY) < m.tol;
        if (hit) nearMilestone = true;
        if (m.el.classList.contains('is-bloomed') !== hit) {
          m.el.classList.toggle('is-bloomed', hit);
        }
      }

      targetScale = 0.78 + Math.min(0.45, scrollVelocity * 0.05) + (nearMilestone ? 0.35 : 0);
      currentScale += (targetScale - currentScale) * 0.12;
      targetRot = (currentY - firstDotY) * 0.26 + (scrollVelocity * 1.6);
      currentRot += (targetRot - currentRot) * 0.1;

      cursorEl.style.transform = `translate3d(0, ${currentY.toFixed(1)}px, 0)`;
      wrapperEl.style.transform = `scale(${currentScale.toFixed(3)}) rotate(${currentRot.toFixed(2)}deg)`;

      if ((Math.abs(targetY - currentY) > 0.15 || Math.abs(targetScale - currentScale) > 0.005 || scrollVelocity > 0.02) && inView) {
        requestAnimationFrame(updateFrame);
      } else {
        isTicking = false;
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
  connect();
  const root = document.querySelector('#sections');
  if (root) new MutationObserver(connect).observe(root, { childList: true });
})();
