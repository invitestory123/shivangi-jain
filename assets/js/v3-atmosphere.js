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
      firstDotY = firstEv.offsetTop + 20;
      lastDotY = lastEv.offsetTop + lastEv.offsetHeight - 20;
      distance = Math.max(1, lastDotY - firstDotY);
      evMetrics = Array.from(evList).map(el => ({
        el,
        midY: el.offsetTop + el.offsetHeight * 0.5,
        tol: el.offsetHeight * 0.4
      }));
    }

    measure();
    window.addEventListener('resize', measure, { passive: true });

    const evSec = arch.closest('.evsec') || arch;
    new IntersectionObserver(entries => {
      entries.forEach(entry => {
        inView = entry.isIntersecting;
        cursorEl.classList.toggle('is-active', inView);
        if (inView) onScroll();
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
      const scrollY = window.scrollY;
      const delta = Math.abs(scrollY - lastScrollY);
      lastScrollY = scrollY;
      scrollVelocity = Math.min(scrollVelocity + delta * 0.12, 10);

      const winH = window.innerHeight;
      const rect = arch.getBoundingClientRect();
      const startTrigger = winH * 0.65;
      const endTrigger = winH * 0.35;
      let p = (startTrigger - rect.top) / (rect.height + (startTrigger - endTrigger) * 0.4);
      p = Math.max(0, Math.min(1, p));
      targetY = firstDotY + (p * distance);

      if (!isTicking && inView) {
        isTicking = true;
        requestAnimationFrame(updateFrame);
      }
    }

    function updateFrame() {
      scrollVelocity *= 0.88;
      if (scrollVelocity < 0.01) scrollVelocity = 0;
      currentY += (targetY - currentY) * 0.12;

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
      currentScale += (targetScale - currentScale) * 0.1;
      targetRot = (currentY - firstDotY) * 0.26 + (scrollVelocity * 1.6);
      currentRot += (targetRot - currentRot) * 0.08;

      cursorEl.style.transform = `translate3d(0, ${currentY.toFixed(1)}px, 0)`;
      wrapperEl.style.transform = `scale(${currentScale.toFixed(3)}) rotate(${currentRot.toFixed(2)}deg)`;

      if ((Math.abs(targetY - currentY) > 0.1 || Math.abs(targetScale - currentScale) > 0.005 || scrollVelocity > 0.02) && inView) {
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
