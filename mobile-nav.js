(() => {
  document.documentElement.classList.add('js');
  const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const menuToggle = document.querySelector('.menu-toggle');
  const navId = menuToggle?.getAttribute('aria-controls');
  const nav = navId ? document.getElementById(navId) : document.querySelector('.main-nav, .circuit-nav, .learning-nav, .formation-nav, .destination-nav');
  const langToggle = document.querySelector('.lang-toggle');
  const langSwitcher = document.querySelector('.language-switcher');

  const closeMenu = () => {
    if (!nav || !menuToggle) return;
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  };

  const closeLang = () => {
    if (!langSwitcher || !langToggle) return;
    langSwitcher.classList.remove('open');
    langToggle.setAttribute('aria-expanded', 'false');
  };

  const syncLangBadge = (code) => {
    if (!langToggle) return;
    const langCode = (code || document.documentElement.lang || 'fr').slice(0, 2).toUpperCase();
    langToggle.textContent = `${langCode} ▾`;
  };

  menuToggle?.addEventListener('click', (event) => {
    event.stopPropagation();
    closeLang();
    if (!nav) return;
    const isOpen = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  nav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  langToggle?.addEventListener('click', (event) => {
    event.stopPropagation();
    closeMenu();
    if (!langSwitcher) return;
    const isOpen = langSwitcher.classList.toggle('open');
    langToggle.setAttribute('aria-expanded', String(isOpen));
  });

  langSwitcher?.querySelectorAll('button[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      syncLangBadge(btn.dataset.lang);
      closeLang();
    });
  });

  document.addEventListener('click', (event) => {
    if (nav?.classList.contains('open') && !nav.contains(event.target) && !menuToggle?.contains(event.target)) {
      closeMenu();
    }
    if (langSwitcher?.classList.contains('open') && !langSwitcher.contains(event.target) && !langToggle?.contains(event.target)) {
      closeLang();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMenu();
      closeLang();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 980) {
      nav?.classList.remove('open');
      menuToggle?.setAttribute('aria-expanded', 'false');
      langSwitcher?.classList.remove('open');
      langToggle?.setAttribute('aria-expanded', 'false');
    }
  });

  // Global reveal animations (works across all pages; safe when script.js also runs).
  const revealObserver = ('IntersectionObserver' in window) ? new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }) : null;

  const revealSelector = [
    '.reveal',
    '.circuit-card',
    '.destination-card',
    '.program-card',
    '.news-grid > article',
    '.identity-grid > article',
    '.approach-list > article',
    '.competition-categories > article',
    '.competition-timeline > article',
    '.competition-details > *',
    '.competition-submit',
    '.destination-directory .section-heading',
    '.circuit-trust .section-shell > *',
    '.detail-article > *',
    '.detail-hero-copy > *',
    '.learning-article',
    '.learning-closing',
    '.formation-section',
    '.formation-meta > div',
    '.contact-details > div'
  ].join(',');

  const prepareReveals = (root = document) => {
    if (!revealObserver) {
      root.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'));
      return;
    }
    const items = [...root.querySelectorAll(revealSelector)];
    items.forEach((el) => {
      if (!el.classList.contains('reveal')) el.classList.add('reveal');
      if (el.dataset.revealReady) { revealObserver.observe(el); return; }
      el.dataset.revealReady = 'true';
      const parent = el.parentElement;
      if (parent) {
        const siblings = [...parent.children].filter((c) => c.classList && c.classList.contains('reveal'));
        if (siblings.length > 1) {
          parent.classList.add('stagger-children');
          const index = siblings.indexOf(el);
          if (!el.style.getPropertyValue('--reveal-delay')) el.style.setProperty('--reveal-delay', `${Math.min(index, 8) * 70}ms`);
        }
      }
      revealObserver.observe(el);
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => prepareReveals(document));
  } else {
    prepareReveals(document);
  }

  // Re-run for dynamically rendered content (cards/routes).
  window.refreshReveals = (root = document) => prepareReveals(root);
  const mo = new MutationObserver((mutations) => {
    for (const m of mutations) {
      for (const node of m.addedNodes) {
        if (!(node instanceof Element)) continue;
        if (node.matches?.(revealSelector) || node.querySelector?.(revealSelector)) prepareReveals(node.parentElement || node);
      }
    }
  });
  mo.observe(document.body, { childList: true, subtree: true });

  syncLangBadge();
  const observer = new MutationObserver(() => syncLangBadge());
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
