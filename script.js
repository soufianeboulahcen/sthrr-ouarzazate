const header = document.querySelector('.site-header');
const navLinks = [...document.querySelectorAll('.main-nav a')];

window.addEventListener('scroll', () => header?.classList.toggle('scrolled', window.scrollY > 28), { passive: true });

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
}, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

const prepareReveals = (root = document) => {
  const items = [...root.querySelectorAll('.reveal:not([data-reveal-ready])')];
  items.forEach((el) => {
    el.dataset.revealReady = 'true';
    const parent = el.parentElement;
    if (parent) {
      const revealSiblings = [...parent.children].filter(c => c.classList && c.classList.contains('reveal'));
      if (revealSiblings.length > 1) {
        parent.classList.add('stagger-children');
        const index = revealSiblings.indexOf(el);
        if (!el.style.getPropertyValue('--reveal-delay')) el.style.setProperty('--reveal-delay', `${Math.min(index, 8) * 70}ms`);
      }
    }
    revealObserver.observe(el);
  });
};
prepareReveals(document);

window.refreshReveals = (root = document) => prepareReveals(root);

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

const programNotes = '<strong>À confirmer :</strong> intitulé officiel, niveau, durée, conditions d’admission, documents requis, procédure d’inscription et débouchés.';
document.querySelectorAll('.program-details[data-program]').forEach(button => button.addEventListener('click', () => {
  modalContent.innerHTML = `<article><p class="eyebrow">Fiche pédagogique</p><h2>Document officiel requis</h2><p>${programNotes}</p><a class="button button-light" href="#contact">Demander les informations <span>→</span></a></article>`;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
}));

const formations = [
  {name:'Gestion et Ingénierie de la Restauration',slug:'gestion-ingenierie-restauration',category:'service',level:'À confirmer',duration:'À confirmer',description:"Présentation générale de la filière. Les détails officiels sont à confirmer auprès de l’Institut.",image:'/img/opt/restaurant-dining-480.webp',srcset:'/img/opt/restaurant-dining-480.webp 480w, /img/opt/restaurant-dining-960.webp 960w',w:960,h:720},
  {name:'Cuisine Marocaine Traditionnelle',slug:'cuisine-marocaine-traditionnelle',category:'cuisine',level:'À confirmer',duration:'À confirmer',description:"Présentation générale de la filière. Les détails officiels sont à confirmer auprès de l’Institut.",image:'/img/opt/moroccan-kitchen-480.webp',srcset:'/img/opt/moroccan-kitchen-480.webp 480w, /img/opt/moroccan-kitchen-960.webp 960w',w:960,h:720},
  {name:'Promotion et Commercialisation des Produits du Terroir',slug:'produits-terroir',category:'terroir',level:'À confirmer',duration:'À confirmer',description:"Présentation générale de la filière. Les détails officiels sont à confirmer auprès de l’Institut.",image:'/img/opt/identity-heritage-480.webp',srcset:'/img/opt/identity-heritage-480.webp 480w, /img/opt/identity-heritage-960.webp 960w',w:960,h:640},
  {name:'Cuisine',slug:'cuisine',category:'cuisine',level:'À confirmer',duration:'À confirmer',description:"Présentation générale de la filière. Les détails officiels sont à confirmer auprès de l’Institut.",image:'/img/opt/cooking-presentation-480.webp',srcset:'/img/opt/cooking-presentation-480.webp 480w, /img/opt/cooking-presentation-960.webp 960w',w:960,h:640},
  {name:'Service de la Restauration',slug:'service-restauration',category:'service',level:'À confirmer',duration:'À confirmer',description:"Présentation générale de la filière. Les détails officiels sont à confirmer auprès de l’Institut.",image:'/img/opt/restaurant-service-480.webp',srcset:'/img/opt/restaurant-service-480.webp 480w, /img/opt/restaurant-service-600.webp 600w',w:600,h:660},
  {name:'Agent de Restauration',slug:'agent-restauration',category:'service',level:'À confirmer',duration:'À confirmer',description:"Présentation générale de la filière. Les détails officiels sont à confirmer auprès de l’Institut.",image:'/img/opt/cuisine-training-480.webp',srcset:'/img/opt/cuisine-training-480.webp 480w, /img/opt/cuisine-training-960.webp 960w',w:960,h:540},
  {name:'Pâtissier-Boulanger',slug:'patissier-boulanger',category:'cuisine',level:'À confirmer',duration:'À confirmer',description:"Présentation générale de la filière. Les détails officiels sont à confirmer auprès de l’Institut.",image:'/img/opt/cooking-presentation-480.webp',srcset:'/img/opt/cooking-presentation-480.webp 480w, /img/opt/cooking-presentation-960.webp 960w',w:960,h:640},
  {name:'Commis de Cuisine',slug:'commis-cuisine',category:'cuisine',level:'À confirmer',duration:'À confirmer',description:"Présentation générale de la filière. Les détails officiels sont à confirmer auprès de l’Institut.",image:'/img/opt/practical-learning-480.webp',srcset:'/img/opt/practical-learning-480.webp 480w, /img/opt/practical-learning-960.webp 960w',w:960,h:640}
];

const formationCatalog = document.querySelector('#formationCatalog');

const normalizeText = value => (value || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');

function renderFormations(filter = 'all', search = '', retranslate = true) {
  if (!formationCatalog) return;
  const query = normalizeText(search);
  const visible = formations.filter(item =>
    (filter === 'all' || item.category === filter) &&
    (!query || normalizeText(`${item.name} ${item.level} ${item.description}`).includes(query))
  );

  const countLabel = document.querySelector('#formationCount');
  const categoryLabel = document.querySelector('#formationCategoryLabel');
  const categoryNames = { all:'Toutes les spécialités', cuisine:'Cuisine & production', service:'Service & restauration', terroir:'Produits du terroir' };
  if (countLabel) {
    countLabel.dataset.count = visible.length;
    countLabel.textContent = `${visible.length} formation${visible.length > 1 ? 's' : ''}`;
  }
  if (categoryLabel) categoryLabel.textContent = categoryNames[filter] || categoryNames.all;

  formationCatalog.innerHTML = visible.map(item => `
    <article class="program-card reveal" data-category="${item.category}" data-name="${normalizeText(item.name)}">
      <img src="${item.image}" srcset="${item.srcset}" sizes="(max-width: 760px) 100vw, (max-width: 1120px) 50vw, 33vw" alt="${item.name}" width="${item.w}" height="${item.h}" loading="lazy" decoding="async">
      <div class="program-body">
        <p class="program-type">Informations à confirmer</p>
        <h3>${item.name}</h3>
        <dl><div><dt>Niveau</dt><dd>${item.level}</dd></div><div><dt>Durée</dt><dd>${item.duration}</dd></div></dl>
        <p>${item.description}</p>
        <a class="program-details" href="formations/${item.slug}/">Voir la fiche <span>→</span></a>
      </div>
    </article>`).join('') || '<p class="catalog-empty">Aucune formation ne correspond à votre recherche. Essayez un autre mot-clé.</p>';
  window.refreshReveals?.(formationCatalog);
  if (retranslate) window.applyIstahtLanguage?.(document.documentElement.lang || 'fr');
}

renderFormations('all', '', false);

const formationSearch = document.querySelector('#formationSearch');
const catalogFilterButtons = [...document.querySelectorAll('.catalog-filter button')];
let activeFormationFilter = 'all';

formationSearch?.addEventListener('input', event => renderFormations(activeFormationFilter, event.target.value));
catalogFilterButtons.forEach(button => button.addEventListener('click', () => {
  catalogFilterButtons.forEach(item => {
    item.classList.remove('active');
    item.setAttribute('aria-pressed', 'false');
  });
  button.classList.add('active');
  button.setAttribute('aria-pressed', 'true');
  activeFormationFilter = button.dataset.filter;
  renderFormations(activeFormationFilter, formationSearch?.value || '');
}));

const phraseRows = [
  ['Aller au contenu','Skip to content','Zum Inhalt','انتقل إلى المحتوى'],['Accueil','Home','Startseite','الرئيسية'],['L’Institut','The Institute','Das Institut','المعهد'],['Explorer les formations','Explore programs','Ausbildungen entdecken','اكتشف التكوينات'],['Vie à l’Institut','Life at the Institute','Leben am Institut','الحياة في المعهد'],['Concours 2026–2027','Competition 2026–2027','Wettbewerb 2026–2027','مسابقة 2026–2027'],['Actualités','News','Aktuelles','الأخبار'],['Contact','Contact','Kontakt','اتصل بنا'],['INSCRIPTION EN LIGNE','ONLINE REGISTRATION','ONLINE-ANMELDUNG','التسجيل عبر الإنترنت'],['Institut spécialisé · Ouarzazate','Specialized institute · Ouarzazate','Fachinstitut · Ouarzazate','معهد متخصص · ورزازات'],['Former les professionnels','Training professionals','Fachkräfte ausbilden','تكوين المهنيين'],['de l’hospitalité','in hospitality','für Gastfreundschaft','في قطاع الضيافة'],
  ['Formez-vous aux métiers de l’hôtellerie, de la restauration et du tourisme grâce à un apprentissage pratique à Ouarzazate.','Train for hospitality, food service and tourism careers through hands-on learning in Ouarzazate.','Lernen Sie Hotellerie-, Gastronomie- und Tourismusberufe durch praxisnahe Ausbildung in Ouarzazate.','تكوّن في مهن الفندقة والمطاعم والسياحة من خلال تعلم عملي في ورزازات.'],['Découvrir les formations','Explore programs','Ausbildungen entdecken','اكتشف التكوينات'],['Découvrir l’Institut','Discover the institute','Das Institut entdecken','اكتشف المعهد'],['Voir la vidéo de présentation','Watch the presentation video','Präsentationsvideo ansehen','شاهد فيديو التعريف'],['Présentation','Overview','Überblick','تقديم'],['À propos de l’Institut','About the institute','Über das Institut','عن المعهد'],['Une formation professionnelle tournée vers la pratique','Professional training focused on practice','Berufsausbildung mit Praxisfokus','تكوين مهني موجّه نحو التطبيق'],['Voir les formations','View programs','Ausbildungen ansehen','اطلع على التكوينات'],['Découvrir la vie à l’Institut','Discover institute life','Das Institutsleben entdecken','اكتشف الحياة في المعهد'],['Région Drâa-Tafilalet','Drâa-Tafilalet region','Region Drâa-Tafilalet','جهة درعة تافيلالت'],['Mission','Mission','Auftrag','المهمة'],['Former aux métiers','Train for careers','Für Berufe ausbilden','التكوين من أجل المهن'],['Approche','Approach','Ansatz','المنهج'],['Apprendre en pratiquant','Learn by doing','Lernen durch Praxis','التعلم بالممارسة'],['Perspective','Outlook','Perspektive','الآفاق'],['Préparer l’avenir','Prepare for the future','Die Zukunft vorbereiten','الاستعداد للمستقبل'],['Nos formations','Our programs','Unsere Ausbildungen','تكويناتنا'],['Choisissez votre parcours','Choose your path','Wählen Sie Ihren Weg','اختر مسارك'],['Rechercher une formation','Search programs','Ausbildung suchen','ابحث عن تكوين'],['Nom de la filière','Program name','Name der Ausbildung','اسم التخصص'],['Toutes','All','Alle','الكل'],['Cuisine & production','Cuisine & production','Küche & Produktion','المطبخ والإنتاج'],['Service & restauration','Service & food service','Service & Gastronomie','الخدمة والمطاعم'],['Produits du terroir','Local products','Regionale Produkte','منتجات محلية'],['Toutes les spécialités','All specialties','Alle Fachrichtungen','جميع التخصصات'],['Dates de candidature à confirmer','Application dates to be confirmed','Bewerbungsfristen noch zu bestätigen','تواريخ الترشيح قيد التأكيد'],['Inscription aux concours','Competition registration','Anmeldung zum Auswahlverfahren','التسجيل في المباريات'],['S’inscrire en ligne','Apply online','Online anmelden','سجّل عبر الإنترنت'],['Approche pédagogique','Teaching approach','Pädagogischer Ansatz','المنهج التربوي'],['Apprendre les bons gestes dès la formation','Learn the right skills from day one','Die richtigen Fähigkeiten von Anfang an lernen','اكتساب المهارات الصحيحة منذ بداية التكوين'],['Ateliers pratiques','Practical workshops','Praktische Workshops','ورشات تطبيقية'],['Travail en équipe','Teamwork','Teamarbeit','العمل الجماعي'],['Esprit professionnel','Professional mindset','Berufliche Haltung','الروح المهنية'],['La formation en images','Training in pictures','Ausbildung in Bildern','التكوين بالصور'],['Cuisine professionnelle','Professional kitchen','Profiküche','مطبخ مهني'],['Gestes & présentation','Skills & presentation','Handwerk & Präsentation','المهارات والتقديم'],['Ateliers métiers','Skills workshops','Fachworkshops','ورشات مهنية'],['Apprentissage pratique','Practical learning','Praktisches Lernen','تعلم تطبيقي'],['Service en salle','Restaurant service','Restaurantservice','خدمة المطعم'],['Accueil & service client','Guest welcome & service','Empfang & Gästeservice','الاستقبال وخدمة الزبائن'],['Pratique collective','Collaborative practice','Gemeinsame Praxis','تطبيق جماعي'],['Cadre régional','The region','Region','الجهة'],['Apprendre au cœur d’Ouarzazate','Learn in the heart of Ouarzazate','Lernen im Herzen von Ouarzazate','التعلم في قلب ورزازات'],['Découvrir les destinations','Explore destinations','Reiseziele entdecken','اكتشف الوجهات'],['Des lieux à découvrir dans la région','Places to discover in the region','Orte zum Entdecken in der Region','أماكن لاكتشافها في الجهة'],['Concours officiel · 2026–2027','Official competition · 2026–2027','Offizieller Wettbewerb · 2026–2027','المسابقة الرسمية · 2026–2027'],['CONCOURS DU MEILLEUR SPOT PROMOTIONNEL 2026–2027','BEST PROMOTIONAL VIDEO COMPETITION 2026–2027','WETTBEWERB FÜR DEN BESTEN WERBECLIP 2026–2027','مسابقة أفضل ومضة ترويجية 2026–2027'],['Un site touristique de la région','A tourist site in the region','Ein touristischer Ort der Region','موقع سياحي بالجهة'],['Un produit du terroir','A local product','Ein regionales Produkt','منتج محلي'],['Un plat traditionnel','A traditional dish','Ein traditionelles Gericht','طبق تقليدي'],['Un circuit touristique de trois jours','A three-day tourist itinerary','Eine dreitägige Reiseroute','مسار سياحي لمدة ثلاثة أيام'],['Conditions de participation','Entry requirements','Teilnahmebedingungen','شروط المشاركة'],['Un spot de 1 à 3 minutes','A 1–3 minute video','Ein Video von 1 bis 3 Minuten','فيديو من دقيقة إلى ثلاث دقائق'],['Critères d’évaluation · 100 points','Judging criteria · 100 points','Bewertungskriterien · 100 Punkte','معايير التقييم · 100 نقطة'],['Créativité et originalité','Creativity and originality','Kreativität und Originalität','الإبداع والأصالة'],['Qualité et exactitude du contenu','Content quality and accuracy','Qualität und Richtigkeit des Inhalts','جودة المحتوى ودقته'],['Pertinence du message promotionnel','Relevance of the promotional message','Relevanz der Werbebotschaft','ملاءمة الرسالة الترويجية'],['Qualité technique et montage','Technical quality and editing','Technische Qualität und Schnitt','الجودة التقنية والمونتاج'],['Respect du format et de la durée','Compliance with format and duration','Einhaltung von Format und Dauer','احترام الصيغة والمدة'],['Lancement','Launch','Auftakt','الإطلاق'],['Date limite de remise','Submission deadline','Abgabefrist','آخر أجل للتسليم'],['Délibération du jury','Jury deliberation','Beratung der Jury','مداولة لجنة التحكيم'],['Résultats et cérémonie de remise des prix','Results and award ceremony','Ergebnisse und Preisverleihung','إعلان النتائج وحفل توزيع الجوائز'],['Envoyer votre production','Submit your entry','Beitrag einreichen','أرسل مشاركتك'],['Informations utiles','Useful information','Nützliche Informationen','معلومات مفيدة'],['Institut','Institute','Institut','المعهد'],['Présentation générale','About the institute','Allgemeine Vorstellung','تقديم عام'],['Formations','Programs','Ausbildungen','التكوينات'],['Informations à confirmer','Information to be confirmed','Angaben noch zu bestätigen','معلومات قيد التأكيد'],['Médiathèque','Media library','Mediathek','المكتبة الإعلامية'],['Galerie ISTAHT','ISTAHT gallery','ISTAHT-Galerie','معرض المعهد'],['Tout','All','Alle','الكل'],['Photos','Photos','Fotos','صور'],['Vidéos','Videos','Videos','فيديوهات'],['Voir l’image','View image','Bild ansehen','عرض الصورة'],['Contactez l’Institut','Contact the institute','Kontaktieren Sie das Institut','تواصل مع المعهد'],['Adresse','Address','Adresse','العنوان'],['Téléphone','Phone','Telefon','الهاتف'],['Courriel du concours','Competition email','Wettbewerbs-E-Mail','بريد المسابقة'],['Nom complet','Full name','Vollständiger Name','الاسم الكامل'],['Adresse électronique','Email address','E-Mail-Adresse','البريد الإلكتروني'],['Objet','Subject','Betreff','الموضوع'],['Sélectionner une demande','Select a topic','Thema auswählen','اختر موضوعاً'],['Informations sur les formations','Program information','Informationen zu Ausbildungen','معلومات عن التكوينات'],['Conditions d’admission','Admission requirements','Zulassungsvoraussetzungen','شروط القبول'],['Modalités d’inscription','Registration process','Anmeldeverfahren','إجراءات التسجيل'],['Demande générale','General inquiry','Allgemeine Anfrage','استفسار عام'],['Message','Message','Nachricht','الرسالة'],['Envoyer le message','Send message','Nachricht senden','إرسال الرسالة'],['Retour en haut ↑','Back to top ↑','Nach oben ↑','العودة إلى الأعلى ↑'],['À confirmer','To be confirmed','Noch zu bestätigen','قيد التأكيد'],['À confirmer · Intitulé repris des contenus existants','To be confirmed · title from existing site content','Noch zu bestätigen · Titel aus bestehenden Inhalten','قيد التأكيد · الاسم من المحتوى الحالي'],['Description officielle, niveau et ouverture de la filière à confirmer auprès de l’Institut.','Official description, level and availability to be confirmed by the institute.','Offizielle Beschreibung, Niveau und Verfügbarkeit vom Institut zu bestätigen.','الوصف الرسمي والمستوى وفتح المسار قيد التأكيد لدى المعهد.'],['Fiche de la formation','Program details','Ausbildungsdetails','تفاصيل التكوين'],['Voir la fiche','View details','Details ansehen','اطلع على الصفحة']
];
phraseRows.push(
  ['Niveau','Level','Niveau','المستوى'],['Durée','Duration','Dauer','المدة'],['Fiche descriptive et programme officiel à confirmer auprès de l’Institut.','Program description and official curriculum to be confirmed by the institute.','Beschreibung und offizieller Lehrplan sind vom Institut zu bestätigen.','الوصف والبرنامج الرسمي قيد التأكيد لدى المعهد.'],['Filière à confirmer','Program to be confirmed','Ausbildung noch zu bestätigen','مسار قيد التأكيد'],['Intitulé repris des contenus existants','Title from existing site content','Titel aus bestehenden Inhalten','الاسم من المحتوى الحالي'],['Aucune formation ne correspond à votre recherche.','No programs match your search.','Keine Ausbildung entspricht Ihrer Suche.','لا توجد تكوينات مطابقة لبحثك.'],['Photographie authentique à fournir','Authentic photograph to be provided','Authentisches Foto erforderlich','صورة حقيقية مطلوبة'],['Tout','All','Alle','الكل'],['Photos','Photos','Fotos','صور'],['Vidéos','Videos','Videos','فيديوهات'],['Voir l’image','View image','Bild ansehen','عرض الصورة'],['Visite en images','View photos and videos','Fotos und Videos ansehen','شاهد الصور والفيديو'],['Informations à confirmer','Information to be confirmed','Angaben noch zu bestätigen','معلومات قيد التأكيد'],['S’inscrire','Register','Anmelden','التسجيل'],['Aucune formation ne correspond à votre recherche.','No program matches your search.','Keine Ausbildung entspricht Ihrer Suche.','لا يوجد تكوين مطابق لبحثك.'],
  ['Développer les compétences professionnelles nécessaires à l’accueil, aux services et aux activités touristiques.','Develop professional skills for reception, service and tourism activities.','Berufliche Kompetenzen für Empfang, Service und Tourismus entwickeln.','تنمية المهارات المهنية اللازمة للاستقبال والخدمات والأنشطة السياحية.'],
  ['Associer les enseignements théoriques aux ateliers, démonstrations et mises en situation professionnelle.','Combine classroom learning with workshops, demonstrations and practical workplace situations.','Theorie mit Workshops, Vorführungen und beruflichen Praxissituationen verbinden.','الجمع بين الدروس النظرية والورشات والعروض والتطبيقات المهنية.'],
  ['Accompagner les étudiants vers les métiers de l’hôtellerie, de la restauration et du tourisme.','Support students as they enter hospitality, food service and tourism careers.','Studierende auf Berufe in Hotellerie, Gastronomie und Tourismus vorbereiten.','مواكبة المتدربين نحو مهن الفندقة والمطاعم والسياحة.'],
  ['Circuit touristique','Tourist circuit','Touristische Route','المسار السياحي'],['Explorer le circuit touristique','Explore the tourist circuit','Touristische Route entdecken','اكتشف المسار السياحي'],['Voir le circuit interactif','View the interactive circuit','Interaktive Route ansehen','شاهد المسار التفاعلي'],
  ['Explorez les spécialités proposées et consultez les informations actuellement disponibles. Chaque filière ouvre une fiche dédiée.','Explore the listed specialties and the information currently available. Each program has its own page.','Entdecken Sie die Fachrichtungen und derzeit verfügbaren Angaben. Jede Ausbildung hat eine eigene Seite.','اكتشف التخصصات والمعلومات المتاحة حالياً. لكل مسار صفحة خاصة.'],
  ['Consultez les conditions d’accès et déposez votre candidature sur la plateforme officielle du concours.','Check the requirements and apply on the official competition platform.','Prüfen Sie die Voraussetzungen und bewerben Sie sich über die offizielle Plattform.','اطلع على شروط الولوج وقدّم طلبك عبر المنصة الرسمية للمباراة.'],
  ['La pratique accompagne les enseignements afin que les étudiants apprennent à organiser leur travail, respecter les exigences du secteur et développer les compétences attendues en situation professionnelle.','Practical work complements teaching, helping students organize tasks, meet industry expectations and build workplace skills.','Praxis ergänzt den Unterricht. Studierende lernen, Aufgaben zu organisieren, Branchenanforderungen einzuhalten und berufliche Kompetenzen zu entwickeln.','ترافق التطبيقات الدروس لمساعدة المتدربين على تنظيم العمل واحترام متطلبات القطاع وتنمية المهارات المهنية.'],
  ['Mises en situation et exercices techniques encadrés.','Supervised practice and technical exercises.','Betreute Praxissituationen und technische Übungen.','تطبيقات وتمارين تقنية مؤطرة.'],
  ['Organisation collective et communication professionnelle.','Team coordination and professional communication.','Zusammenarbeit und berufliche Kommunikation.','التنظيم الجماعي والتواصل المهني.'],
  ['Apprentissage des usages propres à l’hôtellerie et au tourisme.','Learning professional practices in hospitality and tourism.','Berufspraktiken in Hotellerie und Tourismus kennenlernen.','التعرف على ممارسات الفندقة والسياحة.'],
  ['Photographies authentiques fournies par l’établissement et ses étudiants.','Authentic photographs provided by the institute and its students.','Authentische Fotos des Instituts und seiner Studierenden.','صور حقيقية قدمها المعهد ومتدربوه.'],
  ['Ouarzazate se trouve dans une région riche en paysages, traditions et activités touristiques. Cet environnement constitue un contexte pertinent pour découvrir les métiers du tourisme et de l’accueil.','Ouarzazate is surrounded by landscapes, traditions and tourism activities that provide a setting for exploring tourism and guest services.','Ouarzazate liegt in einer Region mit vielfältigen Landschaften, Traditionen und touristischen Aktivitäten. Das Umfeld bietet Einblicke in Tourismus und Gästebetreuung.','تقع ورزازات في جهة غنية بالمناظر الطبيعية والتقاليد والأنشطة السياحية، وتتيح التعرف على مهن السياحة والاستقبال.'],
  ['Un format court pour faire découvrir le tourisme, les savoir-faire et les formations de la région.','A short video format to showcase regional tourism, local know-how and training.','Ein Kurzvideo zur Vorstellung von Tourismus, lokalem Know-how und Ausbildung in der Region.','فيديو قصير للتعريف بالسياحة والمهارات والتكوينات في الجهة.'],
  ['Format vidéo MP4 · ratio 16:9','MP4 video · 16:9 aspect ratio','MP4-Video · Seitenverhältnis 16:9','صيغة MP4 · أبعاد 16:9'],
  ['Participation individuelle ou en équipe de trois personnes maximum','Individual entry or a team of up to three people','Einzelteilnahme oder Teams mit höchstens drei Personen','مشاركة فردية أو ضمن فريق من ثلاثة أشخاص كحد أقصى'],
  ['Une production par catégorie · plusieurs catégories possibles','One video per category · multiple categories allowed','Ein Beitrag pro Kategorie · mehrere Kategorien möglich','إنتاج واحد لكل فئة · يمكن المشاركة في عدة فئات'],
  ['Les modalités de cession et de réutilisation des droits sont à confirmer auprès des organisateurs. Pensez à indiquer les auteurs de la production.','Copyright and reuse terms must be confirmed with the organizers. Remember to identify the creators.','Nutzungs- und Weitergaberechte sind mit den Veranstaltern zu klären. Nennen Sie die Urheber des Beitrags.','يجب تأكيد شروط نقل الحقوق وإعادة الاستخدام مع المنظمين. يرجى ذكر أصحاب الإنتاج.'],
  ['Lancement','Launch','Auftakt','الإطلاق'],['Date limite de remise','Submission deadline','Abgabefrist','آخر أجل للتسليم'],['Délibération du jury','Jury deliberation','Beratung der Jury','مداولة لجنة التحكيم'],['Résultats et cérémonie de remise des prix','Results and award ceremony','Ergebnisse und Preisverleihung','إعلان النتائج وحفل توزيع الجوائز'],
  ['Envoyez votre spot à l’adresse officielle du concours ou remettez-le directement à la Direction des études.','Send your video to the official competition email or deliver it directly to the Directorate of Studies.','Senden Sie Ihr Video an die offizielle Wettbewerbsadresse oder geben Sie es direkt bei der Studienleitung ab.','أرسل الفيديو إلى البريد الرسمي للمسابقة أو سلمه مباشرة إلى مديرية الدراسات.'],
  ['Parcours de formation, enseignements professionnels et actualités mises à jour par l’administration.','Programs, professional learning and news published by the administration.','Ausbildungswege, Fachunterricht und Neuigkeiten der Verwaltung.','مسارات التكوين والدروس المهنية والأخبار التي تنشرها الإدارة.'],
  ['Les informations officielles relatives aux formations sont centralisées sur cette page dès leur validation.','Official program information will be published here once confirmed.','Offizielle Angaben zu den Ausbildungen werden nach Bestätigung hier veröffentlicht.','ستُنشر المعلومات الرسمية للتكوينات هنا بعد تأكيدها.'],
  ['Adresse, téléphone, courriel, calendrier universitaire et procédures d’inscription restent à confirmer auprès de l’Institut.','Address, phone, email, academic calendar and registration procedures must be confirmed by the institute.','Adresse, Telefon, E-Mail, Studienkalender und Anmeldeverfahren müssen vom Institut bestätigt werden.','العنوان والهاتف والبريد والجدول الجامعي وإجراءات التسجيل تحتاج إلى تأكيد المعهد.'],
  ['Pour toute demande relative aux formations, à l’inscription ou aux activités de l’établissement.','For questions about programs, registration or institute activities.','Bei Fragen zu Ausbildungen, Anmeldung oder Aktivitäten des Instituts.','للاستفسار عن التكوينات والتسجيل وأنشطة المعهد.'],
  ['Ouarzazate, Maroc — adresse précise à confirmer','Ouarzazate, Morocco — exact address to be confirmed','Ouarzazate, Marokko — genaue Adresse noch zu bestätigen','ورزازات، المغرب — العنوان الدقيق قيد التأكيد'],
  ['À confirmer auprès de l’administration','To be confirmed by the administration','Von der Verwaltung zu bestätigen','يُرجى التأكيد لدى الإدارة'],
  ['Institut spécialisé de Ouarzazate pour les métiers de l’hôtellerie, de la restauration et du tourisme.','ISTAHT Ouarzazate specializes in hospitality, food service and tourism.','Fachinstitut in Ouarzazate für Hotellerie, Gastronomie und Tourismus.','معهد متخصص بورزازات لمهن الفندقة والمطاعم والسياحة.'],
  ['Votre logiciel de messagerie va s’ouvrir pour préparer votre demande.','Your email app will open with your message.','Ihr E-Mail-Programm öffnet sich mit Ihrer Nachricht.','سيفتح تطبيق البريد الإلكتروني لتحضير رسالتك.']
);
phraseRows.push(
  ['Présentation de l’ISTAHT de Ouarzazate','Introducing ISTAHT Ouarzazate','Vorstellung des ISTAHT Ouarzazate','التعريف بمعهد ورزازات'],['Présentation d’une filière de formation de l’ISTAHT','Introducing an ISTAHT training program','Vorstellung eines Ausbildungsgangs am ISTAHT','التعريف بأحد مسارات التكوين بالمعهد'],
  ['CONCOURS DU MEILLEUR SPOT PROMOTIONNEL 2026–2027','BEST PROMOTIONAL VIDEO COMPETITION 2026–2027','WETTBEWERB FÜR DEN BESTEN WERBECLIP 2026–2027','مسابقة أفضل ومضة ترويجية 2026–2027'],['Créativité et originalité','Creativity and originality','Kreativität und Originalität','الإبداع والأصالة'],['Qualité et exactitude du contenu','Content quality and accuracy','Qualität und Richtigkeit des Inhalts','جودة المحتوى ودقته'],['Pertinence du message promotionnel','Relevance of the promotional message','Relevanz der Werbebotschaft','ملاءمة الرسالة الترويجية'],['Qualité technique et montage','Technical quality and editing','Technische Qualität und Schnitt','الجودة التقنية والمونتاج'],['Respect du format et de la durée','Compliance with format and duration','Einhaltung von Format und Dauer','احترام الصيغة والمدة'],['01 décembre 2026','1 December 2026','1. Dezember 2026','1 دجنبر 2026'],['15 mars 2027','15 March 2027','15. März 2027','15 مارس 2027'],['20 mars 2027','20 March 2027','20. März 2027','20 مارس 2027'],['Avril 2027','April 2027','April 2027','أبريل 2027'],
  ['Découvrir Drâa-Tafilalet','Discover Drâa-Tafilalet','Drâa-Tafilalet entdecken','اكتشف درعة تافيلالت'],['Des fiches éditoriales consacrées à des lieux présentés par l’Office National Marocain du Tourisme. Les photographies de destination restent à fournir.','Editorial guides to places featured by the Moroccan National Tourist Office. Destination photographs are still to be provided.','Redaktionelle Porträts von Orten, die vom marokkanischen Fremdenverkehrsamt vorgestellt werden. Zielfotos müssen noch bereitgestellt werden.','تعريفات تحريرية لأماكن يقدمها المكتب الوطني المغربي للسياحة. صور الوجهات ستُضاف لاحقاً.'],['Ksar d’Aït-Ben-Haddou','Ksar of Aït-Ben-Haddou','Ksar von Aït-Ben-Haddou','قصر آيت بن حدو'],['Oasis de Fint','Fint Oasis','Oase Fint','واحة فينت'],['Lire la fiche ↗','Read the guide ↗','Zum Porträt ↗','اقرأ الصفحة ↗'],['Sources :','Sources:','Quellen:','المصادر:'],
  ['Administration','Administration','Verwaltung','الإدارة'],['Offres pédagogiques','Training offer','Ausbildungsangebot','العروض التكوينية'],['Consulter la présentation →','View the overview →','Überblick ansehen →','اطلع على التقديم ←'],['Voir les formations →','View programs →','Ausbildungen ansehen →','شاهد التكوينات ←'],['Accéder au contact →','Contact the institute →','Kontakt öffnen →','انتقل إلى التواصل ←'],['Découvrir','Discover','Entdecken','اكتشف'],['Nous contacter','Contact us','Kontakt aufnehmen','اتصل بنا'],['Portrait professionnel','Professional profile','Berufsprofil','مسار مهني'],['Conférence de presse','Press conference','Pressekonferenz','ندوة صحفية'],['Arts d’Ahwach','Ahwach arts','Ahwach-Kunst','فن أحواش'],['Guides des espaces naturels','Nature guides','Naturführer','مرشدو المناطق الطبيعية'],['Tourisme durable','Sustainable tourism','Nachhaltiger Tourismus','السياحة المستدامة'],['Portrait de guide','Guide profile','Porträt eines Guides','تعريف بمرشد سياحي'],['Patrimoine naturel','Natural heritage','Naturerbe','التراث الطبيعي'],['Équipe en cuisine','Kitchen team','Küchenteam','فريق المطبخ'],['Cuisine & production','Cuisine & production','Küche & Produktion','المطبخ والإنتاج'],['Service & restauration','Service & food service','Service & Gastronomie','الخدمة والمطاعم'],['Produits du terroir','Local products','Regionale Produkte','منتجات محلية'],['8 formations','8 programs','8 Ausbildungen','8 تكوينات'],['Dates de candidature à confirmer','Application dates to be confirmed','Bewerbungsfristen noch zu bestätigen','تواريخ الترشيح قيد التأكيد'],['Toutes les spécialités','All specialties','Alle Fachrichtungen','جميع التخصصات'],['Ouvrir le menu','Open menu','Menü öffnen','افتح القائمة'],['Fermer le menu','Close menu','Menü schließen','أغلق القائمة'],['Choisir la langue','Choose language','Sprache wählen','اختر اللغة']
);
phraseRows.push(
  [`Consultez les conditions d'accès et déposez votre candidature sur la plateforme officielle du concours.`,'Check the requirements and apply on the official competition platform.','Prüfen Sie die Voraussetzungen und bewerben Sie sich über die offizielle Plattform.','اطلع على شروط الولوج وقدّم طلبك عبر المنصة الرسمية للمباراة.'],
  [`Consultez les conditions d'accès et déposez votre candidature sur la plateforme officielle du concours. Dates de candidature à confirmer.`,'Check the requirements and apply on the official competition platform. Application dates to be confirmed.','Prüfen Sie die Voraussetzungen und bewerben Sie sich über die offizielle Plattform. Bewerbungsfristen noch zu bestätigen.','اطلع على شروط الولوج وقدّم طلبك عبر المنصة الرسمية. تواريخ الترشيح قيد التأكيد.'],
  ['Dates de candidature à confirmer.','Application dates to be confirmed.','Bewerbungsfristen noch zu bestätigen.','تواريخ الترشيح قيد التأكيد.'],
  ['Drâa-Tafilalet · Vallée','Drâa-Tafilalet · Valley','Drâa-Tafilalet · Tal','درعة تافيلالت · الوادي'],
  ['Ensemble de constructions en terre inscrit au patrimoine mondial de l’UNESCO.','A group of earthen buildings inscribed on the UNESCO World Heritage List.','Eine Gruppe von Lehmbauten auf der UNESCO-Welterbeliste.','مجموعة مبانٍ من التراب مدرجة في قائمة التراث العالمي لليونسكو.'],
  ['L’ISTAHT Ouarzazate prépare les étudiants aux métiers de l’hôtellerie, de la restauration et du tourisme. Les enseignements articulent les connaissances professionnelles, les ateliers pratiques et les situations de travail.','ISTAHT Ouarzazate prepares students for careers in hospitality, food service and tourism through professional learning, practical workshops and workplace situations.','Das ISTAHT Ouarzazate bereitet auf Berufe in Hotellerie, Gastronomie und Tourismus vor. Der Unterricht verbindet Fachwissen, praktische Workshops und berufliche Situationen.','يُعِدّ معهد ورزازات المتدربين لمهن الفندقة والمطاعم والسياحة، من خلال المعارف المهنية والورشات التطبيقية ووضعيات العمل.'],
  ['Palmeraie et kasbahs signalées parmi les étapes de découverte de la région.','A palm grove and kasbahs featured among regional places to discover.','Palmenhain und Kasbahs zählen zu den vorgestellten regionalen Ausflugszielen.','واحة نخيل وقصبات ضمن محطات اكتشاف الجهة.'],
  ['Un site naturel cité par l’Office National Marocain du Tourisme dans sa présentation de la région.','A natural site mentioned by the Moroccan National Tourist Office in its regional overview.','Ein Naturgebiet, das vom marokkanischen Fremdenverkehrsamt in der Regionsübersicht erwähnt wird.','موقع طبيعي يذكره المكتب الوطني المغربي للسياحة ضمن تقديم الجهة.'],
  ['Vallée et paysages de la région présentés dans les ressources touristiques officielles.','A valley and regional landscapes featured in official tourism resources.','Ein Tal und regionale Landschaften, die in offiziellen Tourismusquellen vorgestellt werden.','وادي ومناظر طبيعية في الجهة تقدمها المصادر السياحية الرسمية.'],
  ['S’inscrire','Register','Anmelden','التسجيل'],['S\'inscrire','Register','Anmelden','التسجيل'],
  ['Vidéo institutionnelle','Institute video','Institutsvideo','فيديو المعهد'],['Galerie','Gallery','Galerie','المعرض']
);
phraseRows.push(
  ['Logo officiel ISTAHT','Official ISTAHT logo','Offizielles ISTAHT-Logo','الشعار الرسمي للمعهد'],['Logo ISTAHT','ISTAHT logo','ISTAHT-Logo','شعار المعهد'],['Façade et entrée de l’ISTAHT Ouarzazate','ISTAHT Ouarzazate entrance','Eingang des ISTAHT Ouarzazate','واجهة ومدخل معهد ورزازات'],['Étudiants en tenue de cuisine lors d’un atelier de présentation','Students in chef uniforms during a presentation workshop','Studierende in Kochkleidung bei einem Präsentationsworkshop','متدربون بزي المطبخ خلال ورشة تقديم'],['Étudiants présentant des préparations en cuisine','Students presenting prepared dishes','Studierende präsentieren zubereitete Speisen','متدربون يقدمون أطباقاً محضرة'],['Apprentissage des métiers de cuisine','Learning culinary professions','Ausbildung in Küchenberufen','تعلم مهن الطبخ'],['Préparation d’une salle de restaurant','Preparing a restaurant dining room','Vorbereitung eines Gastraums','تحضير قاعة مطعم'],['Préparation collective d’un plat','Preparing a dish as a team','Gemeinsame Zubereitung eines Gerichts','تحضير طبق بشكل جماعي'],['Savoir-faire traditionnel et patrimoine marocain','Traditional know-how and Moroccan heritage','Traditionelles Handwerk und marokkanisches Erbe','المهارات التقليدية والتراث المغربي'],['Activité professionnelle ISTAHT','ISTAHT professional activity','Berufliche Aktivität am ISTAHT','نشاط مهني بالمعهد'],['Cérémonie de fin de formation','End-of-training ceremony','Abschlussfeier','حفل نهاية التكوين'],['Vidéo institutionnelle ISTAHT','ISTAHT institutional video','Institutsvideo des ISTAHT','فيديو مؤسساتي للمعهد'],['Découverte touristique','Tourism discovery','Touristische Entdeckung','اكتشاف سياحي'],['Portrait professionnel','Professional profile','Berufsprofil','مسار مهني'],['Conférence de presse','Press conference','Pressekonferenz','ندوة صحفية'],['Arts d’Ahwach','Ahwach arts','Ahwach-Kunst','فن أحواش'],['Guides des espaces naturels','Nature guides','Naturführer','مرشدو المناطق الطبيعية'],['Tourisme durable','Sustainable tourism','Nachhaltiger Tourismus','السياحة المستدامة'],['Portrait de guide touristique','Tour guide profile','Porträt eines Reiseführers','تعريف بمرشد سياحي'],['Patrimoine naturel','Natural heritage','Naturerbe','التراث الطبيعي'],['Cérémonie de remise de fin de formation','Graduation ceremony','Abschlussfeier','حفل التخرج'],['Formation professionnelle en cuisine','Professional culinary training','Berufsausbildung in der Küche','تكوين مهني في الطبخ'],['Patrimoine marocain et identité culturelle','Moroccan heritage and cultural identity','Marokkanisches Erbe und kulturelle Identität','التراث المغربي والهوية الثقافية'],['Préparation du service en salle','Preparing restaurant service','Vorbereitung des Restaurantservice','التحضير للخدمة في القاعة'],['Formation aux arts du service en restaurant','Training in restaurant service','Ausbildung im Restaurantservice','التكوين في فنون خدمة المطاعم'],['Étudiants et avenir professionnel','Students and professional future','Studierende und berufliche Zukunft','المتدربون والمستقبل المهني'],
  ['Aller au contenu','Skip to content','Zum Inhalt','انتقل إلى المحتوى'],['Choisir la langue','Choose language','Sprache wählen','اختر اللغة'],['Ouvrir le menu','Open menu','Menü öffnen','افتح القائمة'],['INSCRIPTION EN LIGNE — ouvre la plateforme officielle','ONLINE REGISTRATION — opens the official platform','ONLINE-ANMELDUNG — öffnet die offizielle Plattform','التسجيل عبر الإنترنت — يفتح المنصة الرسمية']
);
phraseRows.push(['Explorez les fiches destination et le circuit de trois jours dans la province de Ouarzazate. Les crédits et autorisations des photographies fournies restent à vérifier.','Explore the destination guides and the three-day circuit in Ouarzazate Province. Credits and publication permissions for supplied photos still need review.','Entdecken Sie die Zielporträts und die dreitägige Route in der Provinz Ouarzazate. Urheberangaben und Nutzungsrechte der gelieferten Fotos sind noch zu prüfen.','اكتشف صفحات الوجهات والمسار لثلاثة أيام في إقليم ورزازات. يجب التحقق من اعتمادات الصور المقدمة وأذونات نشرها.']);
phraseRows.push(['Explorez les fiches destination et le circuit de trois jours dans la province de Ouarzazate. Les images du circuit sont créditées et publiées sous licence documentée.','Explore the destination guides and three-day circuit in Ouarzazate Province. Circuit images have documented credits and reuse licenses.','Entdecken Sie die Zielporträts und die dreitägige Route in der Provinz Ouarzazate. Die Circuit-Bilder haben dokumentierte Urheberangaben und Lizenzen.','اكتشف صفحات الوجهات والمسار لثلاثة أيام في إقليم ورزازات. صور المسار موثقة المصدر والترخيص.']);
phraseRows.push(['Guides pédagogiques','Learning guides','Lern- und Themenführer','أدلة تعليمية'],['(optionnel)','(optional)','(optional)','(اختياري)']);
phraseRows.push(
  ['S’INSCRIRE EN LIGNE','APPLY ONLINE','ONLINE ANMELDEN','سجّل عبر الإنترنت'],
  ['S’inscrire en ligne','Apply online','Online anmelden','سجّل عبر الإنترنت'],
  ['Voir la vidéo de présentation','Watch the presentation video','Präsentationsvideo ansehen','شاهد فيديو التعريف'],
  ['Découvrir l’Institut','Discover the institute','Das Institut entdecken','اكتشف المعهد'],
  ['Voir les formations','View programs','Ausbildungen ansehen','اطلع على التكوينات'],
  ['Une formation professionnelle tournée vers la pratique','Professional training focused on practice','Berufsausbildung mit Praxisfokus','تكوين مهني موجّه نحو التطبيق'],
  ['Former aux métiers','Train for careers','Für Berufe ausbilden','التكوين للمهن'],
  ['Apprendre en pratiquant','Learn by doing','Durch Praxis lernen','التعلم بالممارسة'],
  ['Préparer l’avenir','Prepare for the future','Die Zukunft vorbereiten','الاستعداد للمستقبل'],
  ['Nos formations','Our programs','Unsere Ausbildungen','تكويناتنا'],
  ['Choisissez votre parcours','Choose your path','Wählen Sie Ihren Weg','اختر مسارك'],
  ['Voir le circuit interactif','View the interactive circuit','Interaktive Route ansehen','شاهد المسار التفاعلي'],
  ['Apprendre les bons gestes dès la formation','Learn the right skills from day one','Die richtigen Fähigkeiten von Anfang an lernen','اكتساب المهارات الصحيحة منذ البداية'],
  ['Esprit professionnel','Professional mindset','Berufliche Haltung','روح مهنية'],
  ['Apprendre au cœur d’Ouarzazate','Learn in the heart of Ouarzazate','Lernen im Herzen von Ouarzazate','التعلم في قلب ورزازات'],
  ['Découvrir les destinations','Explore destinations','Reiseziele entdecken','اكتشف الوجهات'],
  ['Des lieux à découvrir dans la région','Places to discover in the region','Orte zum Entdecken in der Region','أماكن تستحق الاكتشاف في الجهة'],
  ['Conditions de participation','Entry requirements','Teilnahmebedingungen','شروط المشاركة'],
  ['Envoyer votre production','Submit your entry','Beitrag einreichen','أرسل مشاركتك'],
  ['Envoyer par e-mail','Send by email','Per E-Mail senden','إرسال بالبريد'],
  ['Informations utiles','Useful information','Nützliche Informationen','معلومات مفيدة'],
  ['Contactez l’Institut','Contact the institute','Kontaktieren Sie das Institut','تواصل مع المعهد'],
  ['Envoyer le message','Send message','Nachricht senden','إرسال الرسالة'],
  ['Voir la fiche','View details','Details ansehen','عرض التفاصيل'],
  ['Présentation de l’ISTAHT','About ISTAHT','Über ISTAHT','تعريف بالمعهد'],
  ['Parcours disponibles','Available programs','Verfügbare Ausbildungen','المسارات المتاحة'],
  ['Voir la présentation →','View overview →','Überblick ansehen →','عرض التعريف ←'],
  ['Nous contacter →','Contact us →','Kontakt →','تواصل معنا ←'],
  ['E-mail du concours','Competition email','Wettbewerbs-E-Mail','البريد الإلكتروني للمسابقة'],
  ['S’inscrire en ligne — ouvre la plateforme officielle','Apply online — opens the official platform','Online anmelden — öffnet die offizielle Plattform','التسجيل عبر الإنترنت — يفتح المنصة الرسمية'],
  ['Demander des informations','Request information','Informationen anfragen','طلب معلومات'],
  ['Fiche formation','Program details','Ausbildungsdetails','صفحة التكوين'],
  ['Informations officielles à confirmer','Official information to be confirmed','Offizielle Angaben noch zu bestätigen','معلومات رسمية قيد التأكيد']
);
phraseRows.push(
  ['Formez-vous aux métiers de l’hôtellerie, de la restauration et du tourisme grâce à un apprentissage pratique à Ouarzazate.','Train for hospitality, food service and tourism careers through hands-on learning in Ouarzazate.','Lernen Sie Hotellerie-, Gastronomie- und Tourismusberufe durch praxisnahe Ausbildung in Ouarzazate.','تكوّن في مهن الفندقة والمطاعم والسياحة من خلال تعلم عملي في ورزازات.'],
  ['L’ISTAHT Ouarzazate prépare les étudiants aux métiers de l’hôtellerie, de la restauration et du tourisme. La formation associe cours professionnels, ateliers pratiques et mises en situation réelles.','ISTAHT Ouarzazate prepares students for hospitality, food service and tourism careers. Training combines professional courses, workshops and real-life practice.','Das ISTAHT Ouarzazate bereitet Studierende auf Berufe in Hotellerie, Gastronomie und Tourismus vor. Die Ausbildung verbindet Fachunterricht, Workshops und Praxis.','يُعدّ معهد ISTAHT ورزازات الطلبة لمهن الفندقة والمطاعم والسياحة. يجمع التكوين بين الدروس المهنية والورشات التطبيقية والوضعيات العملية.'],
  ['Développer les compétences utiles à l’accueil, au service et aux activités touristiques.','Build the skills needed for reception, service and tourism activities.','Kompetenzen für Empfang, Service und touristische Aktivitäten entwickeln.','تنمية المهارات اللازمة للاستقبال والخدمة والأنشطة السياحية.'],
  ['Allier théorie, ateliers et mises en situation professionnelle.','Combine theory, workshops and real professional practice.','Theorie, Workshops und berufliche Praxis verbinden.','الجمع بين النظرية والورشات والوضعيات المهنية.'],
  ['Accompagner chaque étudiant vers une insertion professionnelle dans le secteur du tourisme.','Support each student toward a career in the tourism sector.','Jede/n Studierende/n auf den Einstieg in den Tourismussektor vorbereiten.','مواكبة كل متدرب نحو الاندماج المهني في قطاع السياحة.'],
  ['Découvrez les spécialités proposées à l’ISTAHT. Chaque filière dispose d’une fiche dédiée avec les informations disponibles.','Explore the programs offered at ISTAHT. Each program has a dedicated page with the available information.','Entdecken Sie die Angebote des ISTAHT. Jede Ausbildung hat eine eigene Seite mit den verfügbaren Informationen.','اكتشفوا التخصصات المتاحة بمعهد ISTAHT. لكل مسار صفحة خاصة بالمعلومات المتوفرة.'],
  ['Consultez les conditions d’accès et déposez votre candidature sur la plateforme officielle.','Check the entry requirements and apply on the official platform.','Prüfen Sie die Zugangsvoraussetzungen und bewerben Sie sich auf der offiziellen Plattform.','اطلعوا على شروط الولوج وقدّموا ترشيحكم عبر المنصة الرسمية.'],
  ['Les étudiants apprennent par la pratique. Ils développent des compétences techniques, le sens de l’organisation et les bonnes habitudes du métier.','Students learn by doing. They build technical skills, organization and good professional habits.','Studierende lernen durch Praxis. Sie entwickeln technische Fähigkeiten, Organisation und gute Berufsgewohnheiten.','يتعلم المتدربون بالممارسة. يكتسبون مهارات تقنية وحس التنظيم وعادات مهنية سليمة.'],
  ['Des exercices concrets, encadrés par des formateurs.','Hands-on exercises guided by trainers.','Konkrete Übungen unter Anleitung von Ausbildern.','تمارين عملية بتأطير من المكوّنين.'],
  ['Une organisation claire et une communication professionnelle.','Clear organization and professional communication.','Klare Organisation und professionelle Kommunikation.','تنظيم واضح وتواصل مهني.'],
  ['Les règles et les usages de l’hôtellerie et du tourisme.','The standards and practices of hospitality and tourism.','Regeln und Gepflogenheiten von Hotellerie und Tourismus.','قواعد وممارسات الفندقة والسياحة.'],
  ['Découvrez des moments réels de formation, partagés par l’établissement et ses étudiants.','Discover real training moments shared by the institute and its students.','Entdecken Sie echte Ausbildungsmomente aus dem Institut und von Studierenden.','اكتشفوا لحظات حقيقية من التكوين يشاركها المعهد ومتدربوه.'],
  ['Ouarzazate offre un cadre unique : patrimoine, paysages et forte activité touristique. Un environnement idéal pour se former aux métiers de l’accueil et du tourisme.','Ouarzazate offers a unique setting: heritage, landscapes and vibrant tourism. An ideal place to train for hospitality and tourism careers.','Ouarzazate bietet ein einzigartiges Umfeld: Kulturerbe, Landschaften und aktiver Tourismus. Ideal für eine Ausbildung in Empfang und Tourismus.','توفر ورزازات إطاراً فريداً: تراث ومناظر طبيعية ونشاط سياحي مهم. بيئة مثالية للتكوين في مهن الاستقبال والسياحة.'],
  ['Explorez les fiches destination et le circuit de trois jours dans la province de Ouarzazate. Les images du circuit sont créditées et publiées sous licence documentée.','Explore the destination pages and the three-day circuit in Ouarzazate Province. Circuit images are credited and published under documented licenses.','Entdecken Sie die Zielseiten und die Dreitagesroute in der Provinz Ouarzazate. Die Bilder sind mit Quellenangaben und dokumentierter Lizenz veröffentlicht.','اكتشفوا صفحات الوجهات ومسار الثلاثة أيام بإقليم ورزازات. صور المسار موثقة المصدر ومنشورة برخصة موثقة.'],
  ['Créez une vidéo courte pour valoriser le tourisme, les savoir-faire et les formations de la région.','Create a short video to showcase tourism, local know-how and training in the region.','Erstellen Sie ein kurzes Video, um Tourismus, Know-how und Ausbildungen der Region zu präsentieren.','أنجزوا فيديو قصيراً لإبراز السياحة والمهارات والتكوينات في الجهة.'],
  ['Envoyez votre vidéo à l’adresse officielle du concours ou remettez-la directement à la Direction des études.','Send your video to the official competition email address or deliver it directly to the Studies Department.','Senden Sie Ihr Video an die offizielle Wettbewerbsadresse oder geben Sie es direkt bei der Studienleitung ab.','أرسلوا الفيديو إلى البريد الرسمي للمسابقة أو قدّموه مباشرة لمديرية الدراسات.'],
  ['Découvrez la mission de l’Institut, son approche pédagogique et son environnement de formation.','Discover the institute’s mission, teaching approach and training environment.','Entdecken Sie Auftrag, pädagogischen Ansatz und Ausbildungsumfeld des Instituts.','اكتشفوا رسالة المعهد ومنهجه البيداغوجي وبيئة التكوين فيه.'],
  ['Les informations officielles sur les formations sont publiées ici dès leur validation.','Official program information is published here as soon as it is confirmed.','Offizielle Informationen zu den Ausbildungen werden hier nach Bestätigung veröffentlicht.','تُنشر المعلومات الرسمية المتعلقة بالتكوينات هنا فور تأكيدها.'],
  ['Une question sur les formations, l’inscription ou la vie de l’établissement ? Écrivez-nous.','Have a question about programs, registration or institute life? Write to us.','Haben Sie eine Frage zu Ausbildungen, Anmeldung oder dem Institutsleben? Schreiben Sie uns.','هل لديكم سؤال حول التكوينات أو التسجيل أو حياة المؤسسة؟ راسلونا.'],
  ['Consultez les conditions d’accès et déposez votre candidature sur la plateforme officielle. Dates de candidature à confirmer.','Check the entry requirements and apply on the official platform. Application dates to be confirmed.','Prüfen Sie die Zugangsvoraussetzungen und bewerben Sie sich auf der offiziellen Plattform. Bewerbungstermine noch zu bestätigen.','اطلعوا على شروط الولوج وقدّموا ترشيحكم عبر المنصة الرسمية. تواريخ الترشيح قيد التأكيد.'],
  ['Institut spécialisé à Ouarzazate pour les métiers de l’hôtellerie, de la restauration et du tourisme.','A specialized institute in Ouarzazate for hospitality, food service and tourism careers.','Ein Fachinstitut in Ouarzazate für Berufe in Hotellerie, Gastronomie und Tourismus.','معهد متخصص بورزازات لمهن الفندقة والمطاعم والسياحة.'],
  ['Au cœur de Ouarzazate, la Kasbah Taourirt est un repère majeur de l’architecture de terre.','In the heart of Ouarzazate, Kasbah Taourirt is a major landmark of earthen architecture.','Im Herzen von Ouarzazate ist die Kasbah Taourirt ein wichtiges Wahrzeichen der Lehmbauarchitektur.','في قلب ورزازات، تُعد قصبة تاوريرت معلماً بارزاً لعمارة الطين.'],
  ['Découvrez des décors et objets liés à l’histoire du cinéma à Ouarzazate.','Discover sets and objects linked to Ouarzazate’s cinema history.','Entdecken Sie Kulissen und Objekte aus der Filmgeschichte von Ouarzazate.','اكتشفوا ديكورات ومقتنيات مرتبطة بتاريخ السينما بورزازات.'],
  ['Un lieu emblématique de la production cinématographique à Ouarzazate.','An iconic film production site in Ouarzazate.','Ein ikonischer Ort der Filmproduktion in Ouarzazate.','موقع بارز للإنتاج السينمائي بورزازات.'],
  ['Une kasbah à l’ouest de Ouarzazate, avec une vue sur l’oued et les reliefs.','A kasbah west of Ouarzazate, overlooking the river and surrounding hills.','Eine Kasbah westlich von Ouarzazate mit Blick auf Fluss und Hügel.','قصبة غرب ورزازات تطل على الوادي والتلال.'],
  ['Un ksar classé au patrimoine mondial de l’UNESCO depuis 1987.','A ksar listed as a UNESCO World Heritage Site since 1987.','Ein Ksar, seit 1987 UNESCO-Welterbe.','قصر مُدرج ضمن التراث العالمي لليونسكو منذ 1987.'],
  ['Une vallée de montagne qui relie Aït-Ben-Haddou à Telouet.','A mountain valley linking Aït-Ben-Haddou to Telouet.','Ein Gebirgstal, das Aït-Ben-Haddou mit Telouet verbindet.','وادٍ جبلي يربط آيت بن حدو بتيلويت.'],
  ['Une kasbah historique du Haut Atlas, sur l’axe de la vallée de l’Ounila.','A historic High Atlas kasbah on the Ounila Valley route.','Eine historische Kasbah im Hohen Atlas an der Route des Ounila-Tals.','قصبة تاريخية بالأطلس الكبير على محور وادي أونيلة.'],
  ['Une oasis vivante, citée par l’ONMT parmi les espaces naturels de la région.','A living oasis, listed by the ONMT among the region’s natural sites.','Eine lebendige Oase, vom ONMT unter den Naturorten der Region genannt.','واحة نابضة بالحياة، يذكرها المكتب الوطني المغربي للسياحة ضمن المواقع الطبيعية بالجهة.'],
  ['Une palmeraie vivante où cultures, canaux et habitat traditionnel se rencontrent.','A living palm grove where crops, canals and traditional homes meet.','Eine lebendige Palmenoase, in der Felder, Kanäle und traditionelle Häuser zusammenkommen.','واحة نخيل حية تلتقي فيها الزراعات والقنوات والسكن التقليدي.'],
  ['Une kasbah emblématique de Skoura, au cœur de la palmeraie.','An iconic kasbah in Skoura, at the heart of the palm grove.','Eine ikonische Kasbah in Skoura, im Herzen der Palmenoase.','قصبة مميزة بسكورة، في قلب واحة النخيل.']
);
const localeMaps = Object.fromEntries(['fr','en','de','ar'].map((lang,index) => [lang, Object.fromEntries(phraseRows.map(row => [row[0], row[index]]))]));
let currentLanguage = 'fr';
const optDestCards = {
  '/img/destinations/contributed/ait-ben-haddou/homepage-card.webp': { src: '/img/opt/ait-card-480.webp', srcset: '' },
  '/img/destinations/contributed/kasbah-amridil/homepage-card.webp': { src: '/img/opt/amridil-card-480.webp', srcset: '' },
  '/img/destinations/tifoultoute.webp': { src: '/img/opt/tifoultoute-480.webp', srcset: '/img/opt/tifoultoute-480.webp 480w, /img/opt/tifoultoute-960.webp 960w' },
  '/img/destinations/ounila.webp': { src: '/img/opt/ounila-480.webp', srcset: '/img/opt/ounila-480.webp 480w, /img/opt/ounila-960.webp 960w' },
  '/img/destinations/telouet.webp': { src: '/img/opt/telouet-480.webp', srcset: '/img/opt/telouet-480.webp 480w, /img/opt/telouet-960.webp 960w' },
  '/img/destinations/skoura.webp': { src: '/img/opt/skoura-480.webp', srcset: '/img/opt/skoura-480.webp 480w, /img/opt/skoura-960.webp 960w' }
};
function renderDestinationCards(lang) {
  const grid = document.querySelector('.destination-grid');
  const data = window.CIRCUIT_DATA;
  if (!grid || !data) return;
  const labels = {fr:'Lire la fiche ↗',en:'Open destination ↗',de:'Ziel ansehen ↗',ar:'اكتشف الوجهة ↗'};
  const makeLink = (href, text, external=false) => {
    const a = document.createElement('a'); a.href = href; a.textContent = text;
    if (external) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
    return a;
  };
  grid.replaceChildren(...data.destinations.map((d) => {
    const credit = data.photoCredits[d.id], photoCredit = d.imageCredit?.[lang], card = document.createElement('article');
    card.className = 'destination-card';
    const imageLink = makeLink(`/destinations/${d.id}/`, ''); imageLink.className = 'destination-card-photo-link'; imageLink.setAttribute('aria-label', d.name[lang]);
    const rawImg = d.cardImage || d.image;
    const opt = optDestCards[rawImg];
    const img = document.createElement('img'); img.className='destination-photo'; img.src = opt ? opt.src : rawImg;
    if (opt?.srcset) { img.srcset = opt.srcset; img.sizes = '(max-width: 460px) 100vw, (max-width: 1120px) 50vw, 25vw'; }
    img.alt=d.cardAlt?.[lang]||d.name[lang];
    img.loading='lazy'; img.decoding='async';
    imageLink.append(img); card.append(imageLink);
    const byline = document.createElement('small'); byline.className='photo-credit';
    if (photoCredit) byline.textContent=photoCredit; else byline.append(makeLink(credit.source, `© ${credit.author}`, true), document.createTextNode(' · '), makeLink(credit.licenseUrl, credit.license, true)); card.append(byline);
    const meta=document.createElement('span'); meta.className='destination-meta'; meta.textContent=d.kind[lang]; card.append(meta);
    const heading=document.createElement('h3'); heading.append(makeLink(`/destinations/${d.id}/`, d.name[lang])); card.append(heading);
    const paragraph=document.createElement('p'); paragraph.textContent=d.desc[lang].split(/(?<=[.!?])\s+/)[0]; card.append(paragraph);
    const footer=document.createElement('b'); footer.append(makeLink(`/destinations/${d.id}/`,labels[lang])); card.append(footer);
    return card;
  }));
}
function applyLanguage(lang) {
  currentLanguage = localeMaps[lang] ? lang : 'fr';
  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = currentLanguage === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('.language-switcher button').forEach(button => {
    const active = button.dataset.lang === currentLanguage;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.parentElement.closest('script,style')) continue;
    if (node.__frenchSource === undefined) node.__frenchSource = node.nodeValue;
    const source = node.__frenchSource;
    const key = source.trim();
    const translation = localeMaps[currentLanguage][key];
    if (!translation) { node.nodeValue = source; continue; }
    const before = source.match(/^\s*/)?.[0] || '';
    const after = source.match(/\s*$/)?.[0] || '';
    node.nodeValue = `${before}${translation}${after}`;
  }
  const countLabel = document.querySelector('#formationCount');
  if (countLabel?.dataset.count !== undefined) {
    const count = Number(countLabel.dataset.count);
    countLabel.textContent = ({
      fr: `${count} formation${count > 1 ? 's' : ''}`,
      en: `${count} program${count === 1 ? '' : 's'}`,
      de: `${count} Ausbildung${count === 1 ? '' : 'en'}`,
      ar: `${count} تكوينات`
    })[currentLanguage];
  }
  for (const el of document.querySelectorAll('[placeholder],[aria-label],[alt],[title]')) {
    for (const attr of ['placeholder','aria-label','alt','title']) {
      if (!el.hasAttribute(attr)) continue;
      const sourceKey = `_${attr}French`;
      if (!el[sourceKey]) el[sourceKey] = el.getAttribute(attr);
      el.setAttribute(attr, localeMaps[currentLanguage][el[sourceKey]] || el[sourceKey]);
    }
  }
  const pageMetadata = {
    fr: ['ISTAHT Ouarzazate | Formation hôtelière, restauration et tourisme','Institut spécialisé ISTAHT Ouarzazate : présentation, formations, vie professionnelle, tourisme et galerie institutionnelle.'],
    en: ['ISTAHT Ouarzazate | Hospitality, food service and tourism training','Discover ISTAHT Ouarzazate, its programs, student life, regional tourism and institutional media.'],
    de: ['ISTAHT Ouarzazate | Ausbildung in Hotellerie, Gastronomie und Tourismus','Entdecken Sie das ISTAHT Ouarzazate, seine Ausbildungen, das Institutsleben und den regionalen Tourismus.'],
    ar: ['معهد ورزازات | تكوين في الفندقة والمطاعم والسياحة','اكتشف معهد ورزازات وتكويناته والحياة الطلابية والسياحة الجهوية.']
  }[currentLanguage];
  document.title = pageMetadata[0];
  const description = document.querySelector('meta[name="description"]');
  if (description) description.content = pageMetadata[1];
  const ogTitle = document.querySelector('meta[property="og:title"]');
  const ogDescription = document.querySelector('meta[property="og:description"]');
  if (ogTitle) ogTitle.content = pageMetadata[0];
  if (ogDescription) ogDescription.content = pageMetadata[1];
  renderDestinationCards(currentLanguage);
  try { localStorage.setItem('istaht-language', currentLanguage); } catch {}
}
window.applyIstahtLanguage = applyLanguage;
document.querySelectorAll('.language-switcher button').forEach(button => button.addEventListener('click', () => applyLanguage(button.dataset.lang)));
let savedLanguage = 'fr';
try { savedLanguage = localStorage.getItem('istaht-language') || 'fr'; } catch {}

const formMessages = {
  fr: {
    name: 'Veuillez saisir votre nom complet (au moins 2 caractères).',
    email: 'Veuillez saisir une adresse électronique valide.',
    subject: 'Veuillez sélectionner un objet pour votre demande.',
    message: 'Veuillez rédiger un message d’au moins 10 caractères.',
    ready: 'Votre logiciel de messagerie va s’ouvrir pour préparer votre demande.',
    fallback: 'Si rien ne s’ouvre, envoyez votre message directement à'
  },
  en: {
    name: 'Please enter your full name (at least 2 characters).',
    email: 'Please enter a valid email address.',
    subject: 'Please select a subject for your inquiry.',
    message: 'Please write a message of at least 10 characters.',
    ready: 'Your email app will open with your message.',
    fallback: 'If nothing opens, write directly to'
  },
  de: {
    name: 'Bitte geben Sie Ihren vollständigen Namen ein (mindestens 2 Zeichen).',
    email: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
    subject: 'Bitte wählen Sie einen Betreff aus.',
    message: 'Bitte schreiben Sie eine Nachricht mit mindestens 10 Zeichen.',
    ready: 'Ihr E-Mail-Programm öffnet sich mit Ihrer Nachricht.',
    fallback: 'Falls sich nichts öffnet, schreiben Sie direkt an'
  },
  ar: {
    name: 'يرجى إدخال اسمك الكامل (حرفان على الأقل).',
    email: 'يرجى إدخال بريد إلكتروني صحيح.',
    subject: 'يرجى اختيار موضوع الطلب.',
    message: 'يرجى كتابة رسالة لا تقل عن 10 أحرف.',
    ready: 'سيفتح تطبيق البريد الإلكتروني لتحضير رسالتك.',
    fallback: 'إذا لم يفتح التطبيق، أرسل رسالتك مباشرة إلى'
  }
};

const contactForm = document.querySelector('#contactForm');
const setFieldError = (field, errId, msg) => {
  const errEl = document.getElementById(errId);
  if (errEl) errEl.textContent = msg || '';
  field?.setAttribute('aria-invalid', msg ? 'true' : 'false');
};

contactForm?.querySelectorAll('input, select, textarea').forEach(field => {
  const evt = field.tagName === 'SELECT' ? 'change' : 'input';
  field.addEventListener(evt, () => {
    const errId = field.getAttribute('aria-describedby');
    if (errId) setFieldError(field, errId, '');
  });
});

contactForm?.addEventListener('submit', event => {
  event.preventDefault();
  const msg = formMessages[currentLanguage] || formMessages.fr;
  const nameEl = contactForm.elements.namedItem('name');
  const emailEl = contactForm.elements.namedItem('email');
  const subjectEl = contactForm.elements.namedItem('subject');
  const messageEl = contactForm.elements.namedItem('message');
  const phoneEl = contactForm.elements.namedItem('phone');

  const nameVal = (nameEl?.value || '').trim();
  const emailVal = (emailEl?.value || '').trim();
  const subjectVal = (subjectEl?.value || '').trim();
  const messageVal = (messageEl?.value || '').trim();
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);

  let firstInvalid = null;
  if (nameVal.length < 2) { setFieldError(nameEl, 'err-name', msg.name); firstInvalid ||= nameEl; } else setFieldError(nameEl, 'err-name', '');
  if (!emailOk) { setFieldError(emailEl, 'err-email', msg.email); firstInvalid ||= emailEl; } else setFieldError(emailEl, 'err-email', '');
  if (!subjectVal) { setFieldError(subjectEl, 'err-subject', msg.subject); firstInvalid ||= subjectEl; } else setFieldError(subjectEl, 'err-subject', '');
  if (messageVal.length < 10) { setFieldError(messageEl, 'err-message', msg.message); firstInvalid ||= messageEl; } else setFieldError(messageEl, 'err-message', '');

  const statusEl = contactForm.querySelector('.form-status');
  if (firstInvalid) {
    firstInvalid.focus();
    if (statusEl) statusEl.textContent = '';
    return;
  }

  const phrases = localeMaps[currentLanguage];
  const subjectLabel = phrases[subjectVal] || subjectVal;
  const body = encodeURIComponent(`${phrases['Nom complet'] || 'Nom'} : ${nameVal}\n${phrases['Adresse électronique'] || 'E-mail'} : ${emailVal}\n${phrases['Téléphone'] || 'Téléphone'} : ${(phoneEl?.value || '').trim() || '—'}\n\n${messageVal}`);
  const subject = encodeURIComponent(`[ISTAHT] ${subjectLabel}`);
  const mailtoUrl = `mailto:istahto@gmail.com?subject=${subject}&body=${body}`;
  if (statusEl) {
    statusEl.innerHTML = `${msg.ready} ${msg.fallback} <a href="${mailtoUrl}">istahto@gmail.com</a>.`;
  }
  window.location.href = mailtoUrl;
});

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
applyLanguage(savedLanguage);
