const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const work = document.querySelector('.work-section, .archive-section');
if (work) {
  setupViews(work);
  if ('IntersectionObserver' in window && 'animate' in Element.prototype) setupPreviews(work);
}

function setupViews(section) {
  const buttons = section.querySelectorAll('[data-view]');
  buttons.forEach((button) =>
    button.addEventListener('click', () => {
      if (button.getAttribute('aria-pressed') === 'true') return;
      section.classList.toggle('is-list', button.dataset.view === 'list');
      buttons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
      if (reduced.matches) return;
      section.querySelectorAll('.work-grid:not([hidden])').forEach((grid) => {
        grid.animate?.(
          [
            { opacity: 0.25, transform: 'translateY(10px)' },
            { opacity: 1, transform: 'none' },
          ],
          { duration: 320, easing: 'cubic-bezier(.2,.8,.2,1)' },
        );
      });
    }),
  );
}

// Keep the same artwork as the grid, including Show Up's paired screens.
function artwork(card) {
  const frame = card.querySelector('.work-image').cloneNode(true);
  frame.dataset.project = card.dataset.project;
  frame.classList.remove('enters-view');
  frame.querySelectorAll('.image-arrow,.image-note').forEach((node) => node.remove());
  frame.querySelectorAll('img').forEach((img) => {
    img.alt = '';
    img.loading = 'eager';
  });
  return frame;
}

function setupPreviews(section) {
  const pointer = matchMedia('(min-width: 901px) and (hover: hover) and (pointer: fine)');
  const preview = document.createElement('div');
  preview.className = 'project-preview';
  preview.setAttribute('aria-hidden', 'true');
  // The existing link remains the single click and keyboard target.
  const view = document.createElement('span');
  view.className = 'project-view';
  view.dataset.i18n = 'view.project';
  view.setAttribute('aria-hidden', 'true');
  document.body.append(preview, view);
  // Hidden images in list mode don't trigger native lazy loading. Warm only
  // the rows near the viewport so the first hover has artwork ready.
  const nearby = new IntersectionObserver(
    (entries, observer) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.querySelectorAll('img').forEach((image) => (image.loading = 'eager'));
        observer.unobserve(target);
      }
    },
    { rootMargin: '260px 0px' },
  );
  section.querySelectorAll('.work-item').forEach((card) => nearby.observe(card));
  let current,
    frame,
    hitTest,
    x,
    y,
    tx,
    ty,
    angle = 0,
    mx,
    my;
  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
  let hovered, cursorFrame, cursorTime, cursorX, cursorY;
  function follow(now) {
    cursorFrame = null;
    const half = view.offsetWidth / 2;
    const targetX = clamp(mx, half, innerWidth - half);
    // Keep the pointing hand just below the label.
    const targetY = clamp(my - 20, half, innerHeight - half);
    // Keep the same short trailing motion on standard and high-refresh displays.
    const ease = 1 - Math.exp(-(now - cursorTime) / 55);
    cursorTime = now;
    cursorX += (targetX - cursorX) * ease;
    cursorY += (targetY - cursorY) * ease;
    view.style.translate = `${cursorX - half}px ${cursorY - half}px`;
    if (Math.abs(targetX - cursorX) + Math.abs(targetY - cursorY) > 0.1)
      cursorFrame = requestAnimationFrame(follow);
  }
  function showView(card) {
    if (hovered !== card) {
      hovered?.classList.remove('has-view-cursor');
      if (card && !hovered) {
        cursorX = mx;
        cursorY = my;
        cursorTime = performance.now();
      }
      hovered = card;
      hovered?.classList.add('has-view-cursor');
      view.classList.toggle('is-visible', Boolean(card));
    }
    if (!card) {
      cancelAnimationFrame(cursorFrame);
      cursorFrame = null;
    } else if (!cursorFrame) follow(performance.now());
  }
  function hide() {
    current?.classList.remove('is-previewed');
    preview.classList.remove('is-visible');
    cancelAnimationFrame(frame);
    current = null;
  }
  function tick() {
    const dx = tx - x,
      dy = ty - y;
    x += dx * 0.19;
    y += dy * 0.19;
    angle += (clamp(dx * 0.06 + dy * 0.025, -4, 4) - angle) * 0.2;
    preview.style.translate = `calc(${x}px - 50%) calc(${y}px - 50%)`;
    preview.style.rotate = `${angle}deg`;
    if (Math.abs(dx) + Math.abs(dy) + Math.abs(angle) > 0.05) frame = requestAnimationFrame(tick);
  }
  function show(card, keyboard = false) {
    if (!card || !section.classList.contains('is-list') || !pointer.matches) return hide();
    const rect = card.getBoundingClientRect();
    const w = preview.offsetWidth / 2,
      h = preview.offsetHeight / 2;
    const fixed = keyboard || reduced.matches;
    // Keep the entire screenshot in the open column between title and metadata.
    const ratio = fixed ? 0.5 : clamp((mx - rect.left) / rect.width, 0, 1);
    const home = section.classList.contains('work-section');
    const start = rect.left + rect.width * (home ? 0.404 : 0.35) + w;
    tx = start + (rect.right - rect.width * 0.18 - (home ? 8 : 62) - w - start) * ratio;
    const top = Math.max(100, card.parentElement.getBoundingClientRect().top - 16);
    ty = clamp(fixed ? rect.top + rect.height / 2 : my, top + h, innerHeight - h - 16);
    if (!current || fixed) {
      x = tx;
      y = ty;
      angle = 0;
    }
    cancelAnimationFrame(frame);
    tick();
    if (card === current) return;
    const incoming = artwork(card);
    const previous = preview.lastElementChild;
    const direction = current && rect.top < current.getBoundingClientRect().top ? -1 : 1;
    if (current && !fixed) {
      // Only the latest two frames participate, even during a fast scroll.
      preview.replaceChildren(previous, incoming);
      previous.getAnimations().forEach((animation) => animation.cancel());
      const timing = { duration: 380, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'both' };
      const shift = (sign) => ({ transform: 'translateY(' + sign * direction * 100 + '%)' });
      previous.animate([shift(0), shift(-1)], timing);
      incoming.animate([shift(1), shift(0)], timing);
      angle = direction * 2.8;
      cancelAnimationFrame(frame);
      tick();
    } else preview.replaceChildren(incoming);
    preview.classList.add('is-visible');
    current?.classList.remove('is-previewed');
    current = card;
    card.classList.add('is-previewed');
  }

  function locate() {
    hitTest = null;
    if (mx == null) {
      if (current) {
        const rect = current.getBoundingClientRect();
        if (rect.bottom <= 88 || rect.top >= innerHeight) hide();
        else show(current, true);
      }
      return;
    }
    const card = document.elementFromPoint(mx, my)?.closest('.work-item > a')?.parentElement;
    showView(reduced.matches ? null : card);
    show(card);
  }
  function schedule() {
    if ((mx != null || current) && !hitTest) hitTest = requestAnimationFrame(locate);
  }
  function clear() {
    mx = null;
    showView(null);
    hide();
  }
  document.addEventListener(
    'pointermove',
    (event) => {
      if (!pointer.matches || event.pointerType === 'touch') return;
      mx = event.clientX;
      my = event.clientY;
      schedule();
    },
    { passive: true },
  );
  window.addEventListener('scroll', schedule, { passive: true });
  section.addEventListener('focusin', (event) => {
    if (event.target.matches(':focus-visible')) {
      clear();
      show(event.target.closest('.work-item'), true);
    }
  });
  section.addEventListener('focusout', clear);
  document.documentElement.addEventListener('pointerleave', clear);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') clear();
  });
  section.addEventListener('click', clear);
  window.addEventListener('blur', clear);
  window.addEventListener('resize', clear);
  window.addEventListener('pagehide', clear);
  pointer.addEventListener('change', clear);
  reduced.addEventListener('change', clear);
}
