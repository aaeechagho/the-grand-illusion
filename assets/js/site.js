(() => {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('#site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('is-open', !open);
    });
  }

  const search = document.querySelector('#archive-search');
  const list = document.querySelector('#archive-list');
  const empty = document.querySelector('#no-results');
  if (search && list) {
    search.addEventListener('input', () => {
      const query = search.value.trim().toLocaleLowerCase();
      const items = [...list.querySelectorAll('.searchable')];
      let visible = 0;
      for (const item of items) {
        const haystack = (item.dataset.search || item.textContent).toLocaleLowerCase();
        const show = haystack.includes(query);
        item.hidden = !show;
        if (show) visible += 1;
      }
      if (empty) empty.hidden = visible !== 0;
    });
  }
})();
