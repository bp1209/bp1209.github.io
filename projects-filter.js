(() => {
  const search = document.getElementById('search');
  const type = document.getElementById('type');
  const cards = [...document.querySelectorAll('.project-card')];
  if (!search || !type) return;

  let count = document.getElementById('count');
  if (!count) {
    count = document.createElement('p');
    count.id = 'count';
    count.setAttribute('aria-live', 'polite');
    count.style.color = '#afc1d7';
    type.closest('.filters')?.insertAdjacentElement('afterend', count);
  }

  function filterProjects() {
    const query = search.value.trim().toLowerCase();
    const category = type.value.toLowerCase();
    let visible = 0;
    cards.forEach(card => {
      const text = card.textContent.toLowerCase();
      const tool = (card.querySelector('.eyebrow')?.textContent || '').toLowerCase();
      const matchesSearch = text.includes(query);
      const matchesCategory = category === 'all' ||
        (category === 'power bi' && tool.includes('power bi')) ||
        (category === 'linkedin post' && text.includes('linkedin post')) ||
        (category === 'awaiting post' && text.includes('awaiting post'));
      const show = matchesSearch && matchesCategory;
      card.hidden = !show;
      card.style.display = show ? '' : 'none';
      if (show) visible++;
    });
    count.textContent = `${visible} of ${cards.length} projects shown`;
  }
  search.addEventListener('input', filterProjects);
  type.addEventListener('change', filterProjects);
  filterProjects();
})();
