const header = document.querySelector('.site-header');
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
const navLinks = [...document.querySelectorAll('.main-nav a')];

window.addEventListener('load', () => document.querySelector('.page-loader')?.classList.add('loaded'));
window.addEventListener('scroll', () => header.classList.toggle('scrolled', window.scrollY > 28), { passive: true });

menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
});

navLinks.forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
  });
}, { rootMargin: '-35% 0px -55%', threshold: 0 });
document.querySelectorAll('main section[id]').forEach(section => sectionObserver.observe(section));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));

const modal = document.querySelector('#mediaModal');
const modalContent = modal.querySelector('.modal-content');
const closeModal = () => {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  modalContent.innerHTML = '';
};
modal.querySelector('.modal-close').addEventListener('click', closeModal);
modal.addEventListener('click', event => { if (event.target === modal) closeModal(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeModal(); });

const openMedia = (src, type = 'image') => {
  modalContent.innerHTML = type === 'video'
    ? `<video controls autoplay playsinline preload="metadata" src="${src}"></video>`
    : `<img src="${src}" alt="Aperçu du média">`;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  modal.querySelector('.modal-close').focus();
};
document.querySelectorAll('[data-full]').forEach(item => item.addEventListener('click', () => openMedia(item.dataset.full)));
document.querySelectorAll('[data-video]').forEach(item => item.addEventListener('click', () => openMedia(item.dataset.video, 'video')));

const programNotes = 'Informations à confirmer : intitulé officiel, niveau, durée, conditions d’admission, documents requis, procédure d’inscription et débouchés professionnels.';
document.querySelectorAll('.program-details').forEach(button => button.addEventListener('click', () => {
  modalContent.innerHTML = `<article><p class="eyebrow">Fiche pédagogique</p><h2>Document officiel requis</h2><p>${programNotes}</p><a class="button button-light" href="#contact">Demander les informations <span>→</span></a></article>`;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
}));

const filterButtons = document.querySelectorAll('.gallery-filter button');
filterButtons.forEach(button => button.addEventListener('click', () => {
  filterButtons.forEach(other => other.classList.remove('active'));
  button.classList.add('active');
  const filter = button.dataset.filter;
  document.querySelectorAll('.gallery-item').forEach(item => {
    item.classList.toggle('hidden', filter !== 'all' && !item.classList.contains(filter));
  });
}));

const contactForm = document.querySelector('#contactForm');
contactForm.addEventListener('submit', event => {
  event.preventDefault();
  const button = contactForm.querySelector('button');
  const status = contactForm.querySelector('.form-status');
  const original = button.innerHTML;
  button.disabled = true;
  button.innerHTML = 'Demande enregistrée <span>✓</span>';
  status.textContent = 'La transmission en ligne doit être connectée aux services officiels de l’Institut.';
  contactForm.reset();
  setTimeout(() => { button.disabled = false; button.innerHTML = original; }, 3500);
});

const translations = {
  ar:{nav:['الرئيسية','المعهد','التكوينات','الحياة في المعهد','ورزازات','الأخبار','اتصل بنا'],eyebrow:'معهد متخصص · ورزازات',title:'تكوين محترفين في<br><em>قطاع الضيافة</em>',lead:'تكوين عملي في مهن الفندقة والمطعم والسياحة، في قلب جهة ورزازات.',programs:'اكتشف التكوينات',video:'عرض تقديمي بالفيديو'},
  en:{nav:['Home','The Institute','Programs','Student Life','Ouarzazate','News','Contact'],eyebrow:'Specialized Institute · Ouarzazate',title:'Training professionals<br><em>in hospitality</em>',lead:'Practical training in hospitality, food service and tourism in the Ouarzazate region.',programs:'Discover the programs',video:'Watch the presentation'},
  fr:{nav:['Accueil','L’Institut','Formations','Vie à l’Institut','Ouarzazate','Actualités','Contact'],eyebrow:'Institut spécialisé · Ouarzazate',title:'Former les professionnels<br><em>de l’hospitalité</em>',lead:'Une formation pratique aux métiers de l’hôtellerie, de la restauration et du tourisme, au cœur de la région de Ouarzazate.',programs:'Découvrir les formations',video:'Présentation en vidéo'},
  de:{nav:['Startseite','Das Institut','Ausbildung','Studentenleben','Ouarzazate','Neuigkeiten','Kontakt'],eyebrow:'Fachinstitut · Ouarzazate',title:'Fachkräfte für die<br><em>Hotellerie ausbilden</em>',lead:'Praxisorientierte Ausbildung in Hotellerie, Gastronomie und Tourismus in der Region Ouarzazate.',programs:'Ausbildungen entdecken',video:'Präsentation ansehen'}
};

document.querySelectorAll('.language-switcher button').forEach(button => button.addEventListener('click', () => {
  const lang = button.dataset.lang;
  const t = translations[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('.language-switcher button').forEach(item => item.classList.toggle('active', item === button));
  [...nav.querySelectorAll('a')].forEach((link,index) => link.textContent = t.nav[index]);
  document.querySelector('#hero-eyebrow').textContent = t.eyebrow;
  document.querySelector('#hero-title').innerHTML = t.title;
  document.querySelector('#hero-lead').textContent = t.lead;
  document.querySelector('#programs-label').textContent = t.programs;
  document.querySelector('#video-label').textContent = t.video;
}));
