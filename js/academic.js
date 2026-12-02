(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('#main-nav');
  if (!menuButton || !navigation) return;

  document.documentElement.classList.add('js');
  menuButton.hidden = false;

  const setMenu = (open) => {
    navigation.classList.toggle('is-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? '收起导航' : '展开导航');
  };

  menuButton.addEventListener('click', () => {
    setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
  });
  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menuButton.focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (!event.target.closest('.site-header')) setMenu(false);
  });
  matchMedia('(min-width: 761px)').addEventListener('change', () => setMenu(false));

  const filters = document.querySelector('.research-filters');
  const papers = [...document.querySelectorAll('.paper')];
  const status = document.querySelector('.filter-status');
  if (filters) {
    filters.hidden = false;
    filters.addEventListener('change', (event) => {
      const selected = event.target.value;
      let visible = 0;
      papers.forEach((paper) => {
        paper.hidden = selected !== 'all' && paper.dataset.category !== selected;
        if (!paper.hidden) visible += 1;
      });
      if (status) status.textContent = `${visible} 篇论文`;
    });
    document.querySelector('#news')?.addEventListener('click', (event) => {
      if (!event.target.closest('a[data-publication]')) return;
      const all = filters.querySelector('input[value="all"]');
      all.checked = true;
      all.dispatchEvent(new Event('change', { bubbles: true }));
    });
  }

  const links = [...navigation.querySelectorAll('[data-section]')];
  const sections = links.map((link) => document.getElementById(link.dataset.section));
  let scheduled = false;
  const updateCurrentSection = () => {
    scheduled = false;
    const offset = document.querySelector('.site-header').offsetHeight + 80;
    const active = sections.filter((section) => section.getBoundingClientRect().top <= offset).at(-1);
    links.forEach((link) => {
      if (link.dataset.section === active?.id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };
  document.addEventListener('scroll', () => {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(updateCurrentSection);
    }
  }, { passive: true });
  updateCurrentSection();
})();