document.querySelectorAll('[data-hotspots]').forEach(container => {
  const points = [...container.querySelectorAll('.hotspot-point')];
  const panel = container.querySelector('.hotspot-panel');

  const closePanel = () => {
    points.forEach(point => point.classList.remove('active'));
    if (panel) {
      panel.classList.remove('open');
      panel.setAttribute('aria-hidden', 'true');
    }
  };

  const openPoint = point => {
    points.forEach(item => item.classList.toggle('active', item === point));
    if (!panel) return;
    panel.style.setProperty('--panel-x', point.dataset.panelX || '50%');
    panel.style.setProperty('--panel-y', point.dataset.panelY || '20%');
    panel.querySelector('.hotspot-panel-title').textContent = point.dataset.title;
    panel.querySelector('.hotspot-panel-text').textContent = point.dataset.text;
    panel.classList.add('open');
    panel.setAttribute('aria-hidden', 'false');
  };

  points.forEach(point => {
    point.addEventListener('click', event => {
      event.stopPropagation();
      openPoint(point);
    });

    if (window.matchMedia('(hover:hover)').matches) {
      point.addEventListener('mouseenter', () => openPoint(point));
    }

    point.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openPoint(point);
      }
      if (event.key === 'Escape') closePanel();
    });
  });

  panel?.querySelector('.hotspot-close')?.addEventListener('click', closePanel);
  container.addEventListener('click', event => {
    if (!event.target.closest('.hotspot-point') && !event.target.closest('.hotspot-panel')) closePanel();
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closePanel();
  });
});
