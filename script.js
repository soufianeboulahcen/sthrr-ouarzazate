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
let lastMediaTrigger = null;
const closeModal = () => {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  modalContent.innerHTML = '';
  lastMediaTrigger?.focus();
  lastMediaTrigger = null;
};
modal.querySelector('.modal-close').addEventListener('click', closeModal);
modal.addEventListener('click', event => { if (event.target === modal) closeModal(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeModal(); });

const openMedia = (src, type = 'image', trigger = null) => {
  lastMediaTrigger = trigger;
  modalContent.replaceChildren();
  if (type === 'video') {
    const video = document.createElement('video');
    video.controls = true;
    video.autoplay = true;
    video.playsInline = true;
    video.preload = 'metadata';
    video.src = src;
    modalContent.append(video);
  } else {
    const image = new Image();
    image.src = src;
    image.alt = trigger?.querySelector('img')?.alt || 'Aperçu du média';
    modalContent.append(image);
  }
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  modal.querySelector('.modal-close').focus();
};
document.querySelectorAll('[data-full]').forEach(item => item.addEventListener('click', () => openMedia(item.dataset.full, 'image', item)));
document.querySelectorAll('[data-video]').forEach(item => item.addEventListener('click', () => openMedia(item.dataset.video, 'video', item)));

const programNotes = 'Informations à confirmer : intitulé officiel, niveau, durée, conditions d’admission, documents requis, procédure d’inscription et débouchés professionnels.';
document.querySelectorAll('.program-details[data-program]').forEach(button => button.addEventListener('click', () => {
  modalContent.innerHTML = `<article><p class="eyebrow">Fiche pédagogique</p><h2>Document officiel requis</h2><p>${programNotes}</p><a class="button button-light" href="#contact">Demander les informations <span>→</span></a></article>`;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
}));

const formations = [
  {name:'Gestion et Ingénierie de la Restauration',slug:'gestion-ingenierie-restauration',category:'specialise',level:'Technicien Spécialisé',duration:'À confirmer',description:'Organisation des opérations, gestion des équipes et maîtrise du service de restauration.',image:'img/restaurant-dining.jpeg'},
  {name:'Cuisine Marocaine Traditionnelle',slug:'cuisine-marocaine-traditionnelle',category:'specialise',level:'Technicien Spécialisé',duration:'À confirmer',description:'Techniques culinaires marocaines, valorisation des produits et organisation professionnelle.',image:'img/moroccan-kitchen.jpeg'},
  {name:'Promotion et Commercialisation des Produits du Terroir',slug:'produits-terroir',category:'specialise',level:'Technicien Spécialisé',duration:'À confirmer',description:'Valorisation, présentation et commercialisation des produits issus des territoires marocains.',image:'img/identity-heritage.jpeg'},
  {name:'Cuisine',slug:'cuisine',category:'technicien',level:'Technicien',duration:'À confirmer',description:'Préparation des mets, organisation des postes et respect des techniques professionnelles.',image:'img/cooking-presentation.jpeg'},
  {name:'Service de la Restauration',slug:'service-restauration',category:'technicien',level:'Technicien',duration:'À confirmer',description:'Accueil, dressage, prise en charge de la clientèle et qualité du service en salle.',image:'img/restaurant-service.jpeg'},
  {name:'Agent de Restauration',slug:'agent-restauration',category:'apprentissage',level:'Formation par apprentissage',duration:'À confirmer',description:'Préparation, distribution des repas, hygiène et soutien aux opérations de restauration.',image:'img/cuisine-training.jpeg'},
  {name:'Pâtissier-Boulanger',slug:'patissier-boulanger',category:'apprentissage',level:'Formation par apprentissage',duration:'À confirmer',description:'Préparation des pains, viennoiseries et pâtisseries selon les techniques professionnelles.',image:'img/cooking-presentation.jpeg'},
  {name:'Commis de Cuisine',slug:'commis-cuisine',category:'apprentissage',level:'Formation par apprentissage',duration:'À confirmer',description:'Préparation des ingrédients, assistance des postes et entretien des espaces culinaires.',image:'img/practical-learning.jpeg'}
];

const formationCatalog = document.querySelector('#formationCatalog');

const normalizeText = value => (value || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');

function renderFormations(filter = 'all', search = '') {
  if (!formationCatalog) return;
  const query = normalizeText(search);
  const visible = formations.filter(item =>
    (filter === 'all' || item.category === filter) &&
    (!query || normalizeText(`${item.name} ${item.level} ${item.description}`).includes(query))
  );

  const countLabel = document.querySelector('#formationCount');
  const categoryLabel = document.querySelector('#formationCategoryLabel');
  const categoryNames = { all:'Toutes les spécialités', specialise:'Technicien Spécialisé', technicien:'Technicien', apprentissage:'Apprentissage' };
  if (countLabel) countLabel.textContent = `${visible.length} formation${visible.length > 1 ? 's' : ''}`;
  if (categoryLabel) categoryLabel.textContent = categoryNames[filter] || categoryNames.all;

  formationCatalog.innerHTML = visible.map(item => `
    <article class="program-card reveal visible" data-category="${item.category}" data-name="${normalizeText(item.name)}">
      <img src="${item.image}" alt="${item.name}" loading="lazy">
      <div class="program-body">
        <p class="program-type">${item.level}</p>
        <h3>${item.name}</h3>
        <dl><div><dt>Niveau</dt><dd>${item.level}</dd></div><div><dt>Durée</dt><dd>${item.duration}</dd></div></dl>
        <p>${item.description}</p>
        <a class="program-details" href="formations/${item.slug}/">Découvrir la formation <span>→</span></a>
      </div>
    </article>`).join('') || '<p class="catalog-empty">Aucune formation ne correspond à votre recherche.</p>';
}

renderFormations();

const formationSearch = document.querySelector('#formationSearch');
const catalogFilterButtons = [...document.querySelectorAll('.catalog-filter button')];
let activeFormationFilter = 'all';

formationSearch?.addEventListener('input', event => renderFormations(activeFormationFilter, event.target.value));
catalogFilterButtons.forEach(button => button.addEventListener('click', () => {
  catalogFilterButtons.forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  activeFormationFilter = button.dataset.filter;
  renderFormations(activeFormationFilter, formationSearch?.value || '');
}));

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
  [...nav.querySelectorAll('a[href^="#"]')].forEach((link,index) => {
    if (t.nav[index]) link.textContent = t.nav[index];
  });
  document.querySelector('#hero-eyebrow').textContent = t.eyebrow;
  document.querySelector('#hero-title').innerHTML = t.title;
  document.querySelector('#hero-lead').textContent = t.lead;
  document.querySelector('#programs-label').textContent = t.programs;
  document.querySelector('#video-label').textContent = t.video;
}));

const galleryItems = [...document.querySelectorAll('.gallery-item')];
const galleryFilters = [...document.querySelectorAll('.gallery-filter button')];
galleryFilters.forEach(button => button.addEventListener('click', () => {
  const filter = button.dataset.filter;
  galleryFilters.forEach(filterButton => {
    const selected = filterButton === button;
    filterButton.classList.toggle('active', selected);
    filterButton.setAttribute('aria-pressed', String(selected));
  });
  galleryItems.forEach(item => {
    item.classList.toggle('hidden', filter !== 'all' && !item.classList.contains(filter));
  });
}));

const inscriptionCampaign = {
  status: 'dates_pending',
  statusLabel: 'Dates de candidature à confirmer',
  title: 'Inscription aux concours',
  text: "Consultez les conditions d'accès et déposez votre candidature sur la plateforme officielle du concours.",
  url: 'https://concours-formation.tourisme.gov.ma'
};

const campaignStatus = document.querySelector('.campaign-status');
const inscriptionBanner = document.querySelector('.inscription-banner');

if (campaignStatus && inscriptionBanner) {
  campaignStatus.textContent = inscriptionCampaign.statusLabel;
  campaignStatus.dataset.status = inscriptionCampaign.status;
  inscriptionBanner.querySelector('h3').textContent = inscriptionCampaign.title;
  inscriptionBanner.querySelector('p').textContent = inscriptionCampaign.text;
  inscriptionBanner.querySelector('a').href = inscriptionCampaign.url;
}

const contactCampaignCopy = document.querySelector('.campaign-copy');
if (contactCampaignCopy) {
  contactCampaignCopy.textContent = `${inscriptionCampaign.text} ${inscriptionCampaign.statusLabel}.`;
}
