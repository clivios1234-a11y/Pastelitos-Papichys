(() => {
  'use strict';
  const dictionary = {
    en: {
      skip: 'Skip to content', navStory:'Our story',navMenu:'Menu',navLove:'Reviews',navVisit:'Visit',callNow:'Call us ↗',
      heroKicker:'Venezuelan comfort food · Lutz, Florida',heroH1a:'A little crunch.',heroH1b:'A lot of sabor.',heroText:'Golden pastelitos, generously filled empanadas, and little bites worth slowing down for.',exploreMenu:'Explore the menu',findUs:'Find us in Lutz',heroFoot:'GOOD FOOD, GOOD COMPANY',scroll:'SCROLL TO DISCOVER',
      storyEyebrow:'THE GOOD STUFF',storyTitlea:'A little piece',storyTitleb:'of Venezuela.',storyIntro:"Some foods are made for sharing. Others are too good not to keep to yourself. Around here, there's room for both.",storyBody:'From the first crispy bite of a pastelito to the sweet-and-savory comfort of a pabellón empanada, discover the flavors that make Venezuelan snacks so easy to love.',storySign:'For the love of a good bite.',bilingualLine:'Come hungry, leave happy.',storyImageCaption:'CRISPY. SAVORY. SO GOOD.',flavorStamp:'Puro sabor',
      menuEyebrow:"WHAT'S COOKING",menuTitlea:'Find your',menuTitleb:'favorite.',menuIntro:"There's a little something for every craving. Here are a few favorites from the menu.",filterAll:'All favorites',filterBites:'Savory bites',filterDrinks:'Drinks',filterCatering:'For the crowd',menuItems:'menu items',priceNote:'Selected menu items and listed prices; availability and prices may change.',fullMenu:'View online ordering',
      tagClassic:'THE CLASSIC',tagFavorite:'FAN FAVORITE',tagCheesy:'CHEESY GOODNESS',tagSweetSavory:'SWEET & SAVORY',tagBaked:'BAKERY BITE',tagSnack:'A LITTLE SOMETHING',tagSip:'SIP SOMETHING',tagFresh:'REFRESHING',tagShare:'SHARE THE LOVE',tagParty:'PARTY READY',
      dish1:'Pastelitos',dish1d:'Golden fried wheat-flour pastries with a choice of filling.',dish2:'Pabellón Empanada',dish2d:'Shredded beef, black beans, sweet plantains and cheese.',dish3:'Tequeño',dish3d:'Venezuelan white cheese rolled in fried wheat-flour dough.',dish4:'Mandoca',dish4d:'Sweet cornmeal mixed with cheese, served with a cheese stick.',dish5:'Cachito',dish5d:'A Venezuelan-style baked roll from the menu.',dish6:'Yuca Ball',dish6d:'Cassava ball filled with cheese or ground beef.',dish7:'Papelón',dish7d:'A refreshing Venezuelan drink with papelón syrup.',dish8:'Jugo',dish8d:'A refreshing juice to enjoy with your order.',dish9:'25 Mini Empanadas',dish9d:'Bite-sized empanadas made for sharing with a group.',dish10:'25 Mini Tequeños',dish10d:'Bite-sized Venezuelan cheese sticks for sharing.',categoryBites:'Savory bites',categoryDrink:'Drinks',categoryCatering:'Catering',
      loveEyebrow:'FROM THE PEOPLE',loveTitlea:'Good words.',loveTitleb:'Great bites.',loveIntro:'A few kind words from people who came hungry and left a review.',reviewsOriginal:'Review excerpts are shown in their original language.',readMoreReviews:'See review source ↗',
      visitEyebrow:'PULL UP A CHAIR',visitTitlea:'Your next bite',visitTitleb:'is waiting.',visitIntro:"We're in Lutz, just off Wesley Chapel Boulevard. Come find your favorite.",getDirections:'Get directions',visitLabel:'COME SAY HELLO',addressLabel:'Find us at',hoursTitle:'Opening hours',hoursWeekdays:'Monday — Friday',hoursSat:'Saturday',hoursSun:'Sunday',hoursNote:"Hours may change on holidays. Call ahead if you're unsure.",phoneLabel:'Give us a call',footerTitlea:'See you at',footerNote:'Good things are better shared.\nNos vemos pronto.',backTop:'Back to top ↑',directionsFooter:'Directions ↗',photoNote:'Food visuals are editorial illustrations, not documentary photographs of restaurant dishes.',menuOpen:'Open menu',menuClose:'Close menu',
      pageTitle:"Pastelitos Papichy's | Venezuelan Restaurant in Lutz, FL",pageDescription:"Pastelitos Papichy's brings Venezuelan pastelitos, empanadas, tequeños and more to Lutz, Florida. Explore the menu, see hours and get directions."
    },
    es: {
      skip:'Saltar al contenido',navStory:'Nosotros',navMenu:'Menú',navLove:'Opiniones',navVisit:'Visítanos',callNow:'Llámanos ↗',
      heroKicker:'Sabor venezolano · Lutz, Florida',heroH1a:'Algo crujiente.',heroH1b:'Mucho sabor.',heroText:'Pastelitos doraditos, empanadas bien rellenas y antojitos que merecen disfrutarse con calma.',exploreMenu:'Explora el menú',findUs:'Encuéntranos en Lutz',heroFoot:'BUENA COMIDA, BUENA COMPAÑÍA',scroll:'SIGUE EXPLORANDO',
      storyEyebrow:'LO BUENO DE VERDAD',storyTitlea:'Un pedacito',storyTitleb:'de Venezuela.',storyIntro:'Hay comidas que se hicieron para compartir. Otras están tan buenas que quieres guardártelas. Aquí hay espacio para las dos.',storyBody:'Desde el primer mordisco crujiente de un pastelito hasta la mezcla dulce y salada de una empanada de pabellón, descubre los sabores que hacen tan especiales a los antojitos venezolanos.',storySign:'Por amor a un buen bocado.',bilingualLine:'Ven con hambre, sal contento.',storyImageCaption:'CRUJIENTE. SABROSO. BUENÍSIMO.',flavorStamp:'Puro sabor',
      menuEyebrow:'¿QUÉ SE TE ANTOJA?',menuTitlea:'Encuentra tu',menuTitleb:'favorito.',menuIntro:'Hay algo rico para cada antojo. Estos son algunos de los favoritos del menú.',filterAll:'Todos',filterBites:'Saladitos',filterDrinks:'Bebidas',filterCatering:'Para compartir',menuItems:'opciones',priceNote:'Productos y precios seleccionados; pueden cambiar según disponibilidad.',fullMenu:'Ver pedidos en línea',
      tagClassic:'EL CLÁSICO',tagFavorite:'EL FAVORITO',tagCheesy:'CON QUESITO',tagSweetSavory:'DULCE Y SALADO',tagBaked:'RECIÉN HORNEADO',tagSnack:'UN ANTOJITO',tagSip:'PARA TOMAR',tagFresh:'REFRESCANTE',tagShare:'PARA COMPARTIR',tagParty:'PARA LA FIESTA',
      dish1:'Pastelitos',dish1d:'Masa de trigo frita y doradita con rellenos para escoger.',dish2:'Empanada de Pabellón',dish2d:'Carne mechada, caraotas, tajadas dulces y queso.',dish3:'Tequeño',dish3d:'Queso blanco venezolano envuelto en masa de trigo frita.',dish4:'Mandoca',dish4d:'Masa dulce de maíz con queso, acompañada de un palito de queso.',dish5:'Cachito',dish5d:'Un clásico horneado venezolano del menú.',dish6:'Bola de Yuca',dish6d:'Bola de yuca rellena de queso o carne molida.',dish7:'Papelón',dish7d:'Bebida venezolana refrescante preparada con papelón.',dish8:'Jugo',dish8d:'Un jugo refrescante para acompañar tu pedido.',dish9:'25 Mini Empanadas',dish9d:'Mini empanadas para compartir en grupo.',dish10:'25 Mini Tequeños',dish10d:'Tequeñitos venezolanos para compartir.',categoryBites:'Saladitos',categoryDrink:'Bebidas',categoryCatering:'Catering',
      loveEyebrow:'LO QUE DICE LA GENTE',loveTitlea:'Buenas palabras.',loveTitleb:'Mejores bocados.',loveIntro:'Algunas palabras de quienes nos dejaron una reseña después de probar.',reviewsOriginal:'Las reseñas aparecen en su idioma original.',readMoreReviews:'Ver reseñas originales ↗',
      visitEyebrow:'VEN A VISITARNOS',visitTitlea:'Tu próximo antojo',visitTitleb:'te espera.',visitIntro:'Estamos en Lutz, sobre Wesley Chapel Boulevard. Ven a buscar tu favorito.',getDirections:'Cómo llegar',visitLabel:'TE ESPERAMOS',addressLabel:'Encuéntranos en',hoursTitle:'Horario',hoursWeekdays:'Lunes — Viernes',hoursSat:'Sábado',hoursSun:'Domingo',hoursNote:'El horario puede cambiar en días festivos. Llámanos para confirmar.',phoneLabel:'Llámanos',footerTitlea:'Nos vemos en',footerNote:'Lo bueno se comparte.\n¡Nos vemos pronto!',backTop:'Volver arriba ↑',directionsFooter:'Cómo llegar ↗',photoNote:'Las imágenes de comida son ilustraciones editoriales, no fotografías documentales de los platos del restaurante.',menuOpen:'Abrir menú',menuClose:'Cerrar menú',
      pageTitle:"Pastelitos Papichy's | Restaurante Venezolano en Lutz, FL",pageDescription:"Pastelitos, empanadas, tequeños y antojitos venezolanos en Lutz, Florida. Explora el menú, los horarios y cómo llegar."
    }
  };

  let currentLang = 'en';
  const menuButton = document.querySelector('.menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const filters = [...document.querySelectorAll('.filter')];
  const dishes = [...document.querySelectorAll('.dish-card')];
  let activeFilter = 'all';
  function setMenuOpen(open){
    menuButton.setAttribute('aria-expanded',String(open));
    menuButton.setAttribute('aria-label',dictionary[currentLang][open?'menuClose':'menuOpen']);
    mobileNav.hidden = !open;
    document.body.classList.toggle('menu-open',open);
  }
  menuButton.addEventListener('click',()=>setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true'));
  mobileNav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenuOpen(false)));
  document.addEventListener('keydown',event=>{if(event.key==='Escape')setMenuOpen(false)});

  function updateMenu(){
    let count=0;
    for(const dish of dishes){const show=activeFilter==='all'||dish.dataset.category===activeFilter;dish.hidden=!show;if(show)count++;}
    filters.forEach(filter=>{const active=filter.dataset.filter===activeFilter;filter.classList.toggle('active',active);filter.setAttribute('aria-pressed',String(active));});
    const el=document.getElementById('menu-count');
    el.textContent=`${count} ${dictionary[currentLang].menuItems}`;
  }
  filters.forEach(filter=>filter.addEventListener('click',()=>{activeFilter=filter.dataset.filter;updateMenu();}));

  function setLanguage(lang){
    if(!dictionary[lang])return;
    currentLang=lang;
    document.documentElement.lang=lang;
    document.title=dictionary[lang].pageTitle;
    document.querySelector('meta[name="description"]').content=dictionary[lang].pageDescription;
    document.querySelectorAll('[data-i18n]').forEach(node=>{
      const value=dictionary[lang][node.dataset.i18n];
      if(value!==undefined)node.textContent=value;
    });
    document.querySelectorAll('.lang-button').forEach(button=>{
      const selected=button.dataset.lang===lang;
      button.classList.toggle('active',selected);
      button.setAttribute('aria-pressed',String(selected));
    });
    const foot=document.querySelector('[data-i18n="footerNote"]');
    foot.innerHTML=dictionary[lang].footerNote.split('\n').map(s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;')).join('<br>');
    menuButton.setAttribute('aria-label',dictionary[lang][menuButton.getAttribute('aria-expanded')==='true'?'menuClose':'menuOpen']);
    updateMenu();
    try{localStorage.setItem('papichys-lang',lang)}catch(e){}
  }
  document.querySelectorAll('.lang-button').forEach(button=>button.addEventListener('click',()=>setLanguage(button.dataset.lang)));
  let startingLang='en';
  try{if(['en','es'].includes(localStorage.getItem('papichys-lang')))startingLang=localStorage.getItem('papichys-lang');else if(navigator.language.toLowerCase().startsWith('es'))startingLang='es';}catch(e){}
  setLanguage(startingLang);
  document.getElementById('copyright-year').textContent=String(new Date().getFullYear());

  const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
  const heroVideo=document.querySelector('.hero-video');
  function syncMotion(){
    if(reducedMotion.matches){heroVideo.pause();heroVideo.setAttribute('preload','none');}
    else{heroVideo.play().catch(()=>{});}
  }
  syncMotion();
  reducedMotion.addEventListener?.('change',syncMotion);
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries){
        if(entry.isIntersecting){
          const delay=Number(entry.target.dataset.delay||0);
          if(!reducedMotion.matches&&delay){entry.target.style.transitionDelay=`${delay}ms`;}
          entry.target.classList.add('visible');observer.unobserve(entry.target);
        }
      }
    },{threshold:.10,rootMargin:'0px 0px 60px 0px'});
    document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
    const videoObserver=new IntersectionObserver(entries=>{
      if(reducedMotion.matches)return;
      if(entries[0].isIntersecting)heroVideo.play().catch(()=>{});else heroVideo.pause();
    },{threshold:.01});
    videoObserver.observe(document.querySelector('.hero'));
  }else document.querySelectorAll('.reveal').forEach(el=>el.classList.add('visible'));

  const header=document.querySelector('.site-header');
  let raf=null;
  function renderScroll(){
    raf=null;
    const scrollY=window.scrollY||0;
    header.classList.toggle('scrolled',scrollY>30);
    if(reducedMotion.matches)return;
    const cap=Math.min(scrollY,1200);
    const heroMedia=document.querySelector('.hero-media');
    const heroGrain=document.querySelector('.hero-grain');
    const heroCopy=document.querySelector('.hero-copy');
    const heroStamp=document.querySelector('.hero-stamp');
    heroMedia.style.transform=`translate3d(0,${(cap*.12).toFixed(1)}px,0) scale(1.06)`;
    heroGrain.style.transform=`translate3d(0,${(cap*.24).toFixed(1)}px,0)`;
    heroCopy.style.transform=`translate3d(0,${(-cap*.035).toFixed(1)}px,0)`;
    heroStamp.style.transform=`translate3d(0,${(-cap*.29).toFixed(1)}px,0) rotate(12deg)`;
    const tag=document.querySelector('.story-side-tag');
    const rect=tag.parentElement.getBoundingClientRect();
    if(rect.top<window.innerHeight+300&&rect.bottom>-300){
      const shift=Math.max(-70,Math.min(70,(window.innerHeight/2-rect.top-rect.height/2)*.14));
      tag.style.transform=`translate3d(0,${shift.toFixed(1)}px,0) rotate(-15deg)`;
    }
  }
  window.addEventListener('scroll',()=>{if(raf===null)raf=requestAnimationFrame(renderScroll)},{passive:true});
  window.addEventListener('resize',()=>{if(raf===null)raf=requestAnimationFrame(renderScroll)},{passive:true});
  renderScroll();
})();
