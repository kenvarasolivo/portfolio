// Content stays visible without JavaScript or animation support.
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const animations = new Set();

const graphic = document.querySelector('.intro-graphic');
if (graphic) {
  const reset = () => {
    graphic.classList.remove('is-active');
    graphic.style.removeProperty('--tilt-x');
    graphic.style.removeProperty('--tilt-y');
  };
  const tilt = (event) => {
    if (reducedMotion.matches) return;
    const { left, top, width, height } = graphic.getBoundingClientRect();
    const x = (event.clientX - left) / width - 0.5;
    const y = (event.clientY - top) / height - 0.5;
    graphic.classList.add('is-active');
    graphic.style.setProperty('--tilt-x', `${-y * 12}deg`);
    graphic.style.setProperty('--tilt-y', `${x * 16}deg`);
  };
  graphic.addEventListener('pointerenter', tilt);
  graphic.addEventListener('pointermove', tilt);
  graphic.addEventListener('pointerleave', reset);
  graphic.addEventListener('pointercancel', reset);
  reducedMotion.addEventListener('change', reset);
}

// Match the band directly beneath the sticky header, including after anchor
// navigation, language changes, and back/forward scroll restoration.
const nav = document.querySelector('.editorial-nav');
if (nav && 'ResizeObserver' in window) {
  const bands = [...document.querySelectorAll('main > section, body > footer')];
  const update = () => {
    const edge = nav.getBoundingClientRect().bottom + 1;
    const active = bands.find((band) => {
      const { top, bottom } = band.getBoundingClientRect();
      return top <= edge && bottom > edge;
    });
    const surface = active ? getComputedStyle(active).getPropertyValue('--nav-surface').trim() : '';
    if (surface !== nav.dataset.surface) nav.dataset.surface = surface;
  };
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('pageshow', update);
  const sizes = new ResizeObserver(() => {
    document.documentElement.style.setProperty('--header-height', nav.offsetHeight + 'px');
    update();
  });
  [nav, ...bands].forEach((element) => sizes.observe(element));
  update();
}

const heroName = document.querySelector('.hero h1');
if (heroName?.animate) {
  const lines = heroName.querySelectorAll('.name-line');
  for (const line of lines) {
    const original = document.createElement('span');
    const alternate = document.createElement('span');
    original.textContent = line.textContent;
    alternate.dataset.name = line.textContent;
    alternate.setAttribute('aria-hidden', 'true');
    line.replaceChildren(original, alternate);
  }
  const shuffle = () => {
    if (reducedMotion.matches || heroName.getAnimations({ subtree: true }).length) return;
    lines.forEach((line, index) => {
      // Roll for 400ms each way and hold the italic line for 1.6s.
      const timing = { duration: 2400, delay: index * 2400 };
      const roll = (from, to) => [
        { transform: from, easing: 'ease-in-out' },
        { transform: to, offset: 1 / 6 },
        { transform: to, offset: 5 / 6, easing: 'ease-in-out' },
        { transform: from },
      ];
      line.firstElementChild.animate(roll('translateY(0)', 'translateY(-100%)'), timing);
      line.lastElementChild.animate(roll('translateY(100%)', 'translateY(0)'), timing);
    });
  };
  heroName.addEventListener('pointerenter', shuffle);
  heroName.addEventListener('pointerdown', shuffle);
  // The hero becomes visible partway through the white wipe.
  document.addEventListener(
    'portfolio:reveal',
    () => {
      if (!location.hash) setTimeout(shuffle, 330);
    },
    { once: true },
  );
}

const signature = document.querySelector('.signature');
if (signature && 'ResizeObserver' in window && 'IntersectionObserver' in window) {
  const track = signature.querySelector('.signature-track');
  const toggle = signature.querySelector('button');
  const unit = track.firstElementChild;
  signature.hidden = false;
  let width = 0,
    offset = 0,
    speed = 42;
  let frame,
    time,
    lastScroll,
    visible = false,
    paused = false;
  function fit() {
    width = unit.getBoundingClientRect().width;
    if (!width) return;
    const count = 1 + Math.ceil(signature.clientWidth / width);
    while (track.childElementCount < count) track.append(unit.cloneNode(true));
    while (track.childElementCount > count) track.lastElementChild.remove();
  }
  function move(now) {
    const dt = Math.max(0.001, Math.min(0.05, (now - time) / 1000));
    const delta = scrollY - lastScroll;
    lastScroll = scrollY;
    time = now;
    const target = 42 + Math.max(-700, Math.min(700, (0.65 * delta) / dt));
    speed += (target - speed) * (1 - Math.exp(-dt * (delta ? 10 : 4)));
    if (width) offset = (offset + speed * dt + width) % width;
    track.style.transform = `translate3d(${-offset}px,0,0)`;
    frame = requestAnimationFrame(move);
  }
  function sync() {
    cancelAnimationFrame(frame);
    if (paused || !visible || document.hidden || reducedMotion.matches) return;
    time = performance.now();
    lastScroll = scrollY;
    speed = 42;
    frame = requestAnimationFrame(move);
  }
  toggle.addEventListener('click', () => {
    paused = !paused;
    signature.classList.toggle('is-paused', paused);
    sync();
  });
  const resize = new ResizeObserver(fit);
  resize.observe(unit);
  resize.observe(signature);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(signature);
  reducedMotion.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  fit();
}

if ('IntersectionObserver' in window && 'animate' in Element.prototype) {
  const observer = new IntersectionObserver(
    (entries) => {
      let stagger = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (reducedMotion.matches) continue;
        entry.target.style.setProperty('--entrance-delay', `${Math.min(stagger++ * 70, 210)}ms`);
        entry.target.classList.add('enters-view');
        const animation = entry.target.getAnimations()[0];
        if (!animation) continue;
        animations.add(animation);
        animation.finished.then(
          () => animations.delete(animation),
          () => animations.delete(animation),
        );
      }
    },
    { threshold: 0, rootMargin: '0px 0px -32px 0px' },
  );

  document
    .querySelectorAll(
      [
        '.section-heading > *',
        '.work-image',
        '.work-caption',
        '.work-description',
        '.personal-photo',
        '.personal-copy > *',
        '.story-copy > *',
        '.childhood-photo',
        '.journey-place',
        '.approach-section h2',
        '.approach-list article > *',
        '.contact-title',
        '.contact-bottom > *',
        '.case-story-grid',
        '.case-decision-grid article',
        '.case-close-grid',
        '.study-contribution-list article',
        '.workflow-controls > button',
        '.workflow-stage',
        '.study-architecture > li',
      ].join(','),
    )
    .forEach((element) => observer.observe(element));

  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) {
      animations.forEach((animation) => animation.cancel());
      animations.clear();
    }
  });
  // Back/forward restoration should show the saved page immediately.
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) animations.forEach((animation) => animation.cancel());
  });
}
