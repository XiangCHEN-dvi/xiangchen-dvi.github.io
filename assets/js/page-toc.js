// Build navigation from the currently visible language without changing existing anchors.
const main = document.querySelector('#main');
const content = main?.querySelector('.page__content, .archive');

if (content) {
  const toc = document.createElement('aside');
  toc.className = 'page-toc';
  toc.hidden = true;
  const details = document.createElement('details');
  const desktop = matchMedia('(min-width: 1200px)');
  details.open = desktop.matches;
  desktop.addEventListener('change', () => { details.open = desktop.matches; });
  const summary = document.createElement('summary');
  summary.addEventListener('click', event => {
    if (desktop.matches) event.preventDefault();
  });
  const nav = document.createElement('nav');
  details.append(summary, nav);
  toc.append(details);
  main.insertBefore(toc, main.querySelector('.page, .archive'));
  let entries = [];
  let frame = 0;
  let offset = 90;

  function updateActive() {
    frame = 0;
    if (!entries.length) return;
    let current = entries[0];
    for (const entry of entries) {
      if (entry.heading.getBoundingClientRect().top <= offset + 16) current = entry;
    }
    // Short final sections cannot always reach the top of the viewport.
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2) {
      const target = entries.find(entry => entry.link.hash === location.hash &&
        entry.heading.getBoundingClientRect().top >= offset - 2);
      current = target || (scrollY > 0 ? entries[entries.length - 1] : current);
    }
    for (const entry of entries) {
      if (entry === current) entry.link.setAttribute('aria-current', 'location');
      else entry.link.removeAttribute('aria-current');
    }
  }

  function scheduleUpdate() {
    if (!frame) frame = requestAnimationFrame(updateActive);
  }

  function updateOffset() {
    offset = Math.ceil(document.querySelector('.masthead')?.getBoundingClientRect().height || 70) + 20;
    main.style.setProperty('--toc-offset', `${offset}px`);
    scheduleUpdate();
  }

  function build() {
    const label = document.documentElement.lang === 'zh-CN' ? '目录' : 'On this page';
    summary.textContent = label;
    nav.setAttribute('aria-label', label);
    const headings = [...content.querySelectorAll('h1, h2, h3, h4, h5, h6')].filter(heading =>
      !heading.matches('.page__title, .archive__item-title') &&
      !heading.closest('.toc, .sidebar__right, [data-toc-exclude]') &&
      heading.getClientRects().length && heading.textContent.trim()
    );
    entries = [];
    nav.replaceChildren();
    toc.hidden = !headings.length;
    main.classList.toggle('has-page-toc', !!headings.length);
    // Replace legacy inline directories only when the automatic directory is available.
    content.querySelectorAll('.sidebar__right').forEach(aside => {
      if (aside.querySelector('.toc')) aside.hidden = !!headings.length;
    });
    const root = document.createElement('ul');
    const stack = [{ level: 0, list: root, last: null }];
    headings.forEach((heading, index) => {
      if (!heading.id) {
        const base = `section-${index + 1}`;
        let id = base;
        let suffix = 1;
        while (document.getElementById(id)) id = `${base}-${suffix++}`;
        heading.id = id;
      }
      const level = Number(heading.tagName.slice(1));
      while (stack.length > 1 && level < stack[stack.length - 1].level) stack.pop();
      let parent = stack[stack.length - 1];
      if (level < parent.level) parent.level = level;
      if (level > parent.level && parent.last) {
        const list = document.createElement('ul');
        parent.last.append(list);
        parent = { level, list, last: null };
        stack.push(parent);
      }
      if (!parent.last) parent.level = level;
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = `#${encodeURIComponent(heading.id)}`;
      link.textContent = heading.textContent.trim();
      item.append(link);
      parent.list.append(item);
      parent.last = item;
      entries.push({ heading, link });
    });
    nav.append(root);
    updateOffset();
  }

  // Capture clicks before the theme's global jQuery smooth-scroll handler.
  nav.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const entry = entries.find(item => item.link === link);
    if (!entry) return;
    event.preventDefault();
    event.stopPropagation();
    if (!desktop.matches) details.open = false;
    history.pushState(null, '', link.hash);
    entry.heading.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    if (!entry.heading.hasAttribute('tabindex')) entry.heading.setAttribute('tabindex', '-1');
    entry.heading.focus({ preventScroll: true });
    scheduleUpdate();
  }, true);

  const masthead = document.querySelector('.masthead');
  if (masthead) new ResizeObserver(updateOffset).observe(masthead);
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', updateOffset);
  window.addEventListener('load', updateOffset);
  build();
}
