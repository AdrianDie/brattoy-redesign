/* Brattøy Elektriske AS — interactions
   Content is the customer's real services (from site menu) and real staff. */

/* ---------- Data: services (verbatim categories + descriptions from the site) ---------- */
var SERVICES = {
  privat: [
    {t:"Alarm og sikkerhet", img:"svc-alarm.jpg", d:"Gode sikkerhetsløsninger som ruster hjemmet mot innbrudd, brann og vannlekkasje."},
    {t:"Elbillading", img:"svc-elbillading.jpg", d:"Trygge ladeløsninger hjemme. Vi hjelper deg å velge riktig lader for din elbil."},
    {t:"Elkontroll", img:"svc-elkontroll.jpg", d:"Skal du selge bolig, eller bare være trygg? Vi kontrollerer og dokumenterer det elektriske anlegget."},
    {t:"Solceller", img:"svc-solceller.jpg", d:"Produser din egen, kortreiste strøm. Vi tar deg gjennom alt du trenger å vite om solceller."},
    {t:"Smarthus", img:"svc-smarthus.jpg", d:"Smart teknologi som gir deg mer kontroll på energiforbruket og bedre komfort i hverdagen."},
    {t:"Varme og varmepumpe", img:"svc-varme.jpg", d:"Riktig oppvarming kan utgjøre store forskjeller på strømregningen. Vi hjelper deg å velge."},
    {t:"Belysning", img:"svc-belysning.jpg", d:"Riktig belysning løfter atmosfæren i hjemmet og påvirker både energinivå og trivsel."}
  ],
  naering: [
    {t:"Elkontroll og brannsikkerhet", img:"svc-naering-el.jpg", d:"Som bedriftseier har du ansvar for et trygt elektrisk anlegg. Vi kontrollerer og dokumenterer."},
    {t:"Næringsbygg", img:"svc-naeringsbygg.jpg", d:"Energieffektive løsninger gjennom hele byggets livsfase, med mål om lavere energiforbruk."},
    {t:"Elbillading for næring", img:"svc-elbillading.jpg", d:"Ladeløsninger for arbeidsplass, borettslag og sameie. Vi finner riktig løsning for dere."},
    {t:"Belysning for bedrift", img:"svc-belysning.jpg", d:"Bytt ut gamle armaturer og spar penger. Vi viser hvor mye dere kan spare."},
    {t:"Sikkerhet og alarm", img:"svc-alarm.jpg", d:"Solide og profesjonelle sikkerhetssystem for næringsbygg, sameie og borettslag."},
    {t:"Solceller for bedrift", img:"svc-solceller.jpg", d:"Nye muligheter for miljøet og strømforbruket i næringssektoren."}
  ]
};

/* ---------- Data: real staff (from /ansatte) ---------- */
var TEAM = [
  {navn:"Jon-Einar Brattøy", rolle:"Daglig leder · Installatør", tlf:"915 60 310", tlfRaw:"91560310", epost:"jeb@brattoy.no"},
  {navn:"Hege Kristin Brattøy", rolle:"Kontormedarbeider", tlf:"995 11 819", tlfRaw:"99511819", epost:"hkb@brattoy.no"},
  {navn:"Robert Bjørklund", rolle:"Elektriker", tlf:"480 36 071", tlfRaw:"48036071", epost:"rb@brattoy.no"},
  {navn:"Tommy Rismyhr", rolle:"Elektriker", tlf:"911 33 877", tlfRaw:"91133877", epost:null},
  {navn:"Jens-Hermann Ditlevsen", rolle:"Elektriker", tlf:"472 38 657", tlfRaw:"47238657", epost:null}
];

function esc(s){var d=document.createElement('div');d.textContent=s;return d.innerHTML;}

/* ---------- Render services ---------- */
function renderServices(tab){
  var grid = document.getElementById('serviceGrid');
  var list = SERVICES[tab] || [];
  var tag = tab === 'privat' ? 'Privat' : 'Næring';
  grid.innerHTML = list.map(function(s){
    return '<article class="service-card">'+
      '<div class="service-card-img">'+
        '<span class="service-tag">'+tag+'</span>'+
        '<img src="assets/'+s.img+'" alt="'+esc(s.t)+'" loading="lazy" />'+
      '</div>'+
      '<div class="service-card-body">'+
        '<h3>'+esc(s.t)+'</h3>'+
        '<p>'+esc(s.d)+'</p>'+
      '</div>'+
    '</article>';
  }).join('');
}

/* ---------- Render team ---------- */
function initials(name){
  var p = name.split(' ');
  return (p[0][0] + (p[p.length-1][0]||'')).toUpperCase();
}
function renderTeam(){
  var grid = document.getElementById('teamGrid');
  grid.innerHTML = TEAM.map(function(m){
    var contact = '<a href="tel:'+m.tlfRaw+'"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M6.6 10.8a15.5 15.5 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24 11.4 11.4 0 0 0 3.6.58 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .58 3.6 1 1 0 0 1-.25 1z"/></svg>'+m.tlf+'</a>';
    if (m.epost){
      contact += '<a href="mailto:'+m.epost+'"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2m8 7 8-5H4z"/></svg>'+m.epost+'</a>';
    }
    return '<article class="team-card">'+
      '<div class="team-avatar">'+initials(m.navn)+'</div>'+
      '<h3>'+esc(m.navn)+'</h3>'+
      '<p class="team-role">'+esc(m.rolle)+'</p>'+
      '<div class="team-contact">'+contact+'</div>'+
    '</article>';
  }).join('');
}

/* ---------- Tabs ---------- */
function initTabs(){
  var tabs = document.querySelectorAll('.tab');
  tabs.forEach(function(tab){
    tab.addEventListener('click', function(){
      tabs.forEach(function(t){t.classList.remove('is-active');t.setAttribute('aria-selected','false');});
      tab.classList.add('is-active');tab.setAttribute('aria-selected','true');
      renderServices(tab.dataset.tab);
      revealGroup(document.getElementById('serviceGrid'));
    });
  });
}

/* ---------- Header scroll state ---------- */
function initHeader(){
  var header = document.getElementById('header');
  function onScroll(){
    if (window.scrollY > 20) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  }
  onScroll();
  window.addEventListener('scroll', onScroll, {passive:true});
}

/* ---------- Mobile drawer ---------- */
function initDrawer(){
  var burger = document.getElementById('hamburger');
  var drawer = document.getElementById('drawer');
  var backdrop = document.getElementById('drawerBackdrop');
  function open(){
    drawer.classList.add('open');drawer.setAttribute('aria-hidden','false');
    burger.classList.add('open');burger.setAttribute('aria-expanded','true');
    backdrop.hidden=false; requestAnimationFrame(function(){backdrop.classList.add('show');});
    document.body.style.overflow='hidden';
  }
  function close(){
    drawer.classList.remove('open');drawer.setAttribute('aria-hidden','true');
    burger.classList.remove('open');burger.setAttribute('aria-expanded','false');
    backdrop.classList.remove('show');
    setTimeout(function(){backdrop.hidden=true;},300);
    document.body.style.overflow='';
  }
  burger.addEventListener('click', function(){
    drawer.classList.contains('open') ? close() : open();
  });
  backdrop.addEventListener('click', close);
  drawer.querySelectorAll('a').forEach(function(a){a.addEventListener('click', close);});
  document.addEventListener('keydown', function(e){if(e.key==='Escape') close();});
}

/* ---------- GSAP reveals ---------- */
function revealGroup(scope){
  if (!window.gsap) return;
  var kids = scope.querySelectorAll(':scope > *');
  gsap.fromTo(kids, {opacity:0, y:24}, {opacity:1, y:0, duration:.6, ease:'expo.out', stagger:.08, overwrite:true});
}
function showAll(){
  document.documentElement.classList.add('no-anim');
  document.querySelectorAll('[data-reveal],[data-reveal-group] > *').forEach(function(el){el.style.opacity=1;});
}
function initReveals(){
  var reduce = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  if (!window.gsap || !window.ScrollTrigger || reduce){
    showAll();
    return;
  }
  // Safety net: if anything goes wrong with the reveals, force content visible.
  var safety = setTimeout(showAll, 2500);
  try{
  gsap.registerPlugin(ScrollTrigger);

  document.querySelectorAll('[data-reveal]').forEach(function(el){
    gsap.fromTo(el, {opacity:0, y:28}, {
      opacity:1, y:0, duration:.7, ease:'expo.out',
      scrollTrigger:{trigger:el, start:'top 86%'}
    });
  });
  document.querySelectorAll('[data-reveal-group]').forEach(function(group){
    var kids = group.querySelectorAll(':scope > *');
    gsap.fromTo(kids, {opacity:0, y:24}, {
      opacity:1, y:0, duration:.6, ease:'expo.out', stagger:.08,
      scrollTrigger:{trigger:group, start:'top 85%'}
    });
  });

  // subtle parallax on decor
  document.querySelectorAll('.deco').forEach(function(d){
    gsap.to(d, {y:-40, ease:'none', scrollTrigger:{trigger:'.hero', start:'top top', end:'bottom top', scrub:true}});
  });
  clearTimeout(safety);
  }catch(e){ clearTimeout(safety); showAll(); }
}

/* ---------- Init ---------- */
document.addEventListener('DOMContentLoaded', function(){
  document.getElementById('year').textContent = new Date().getFullYear();
  renderServices('privat');
  renderTeam();
  initTabs();
  initHeader();
  initDrawer();
  initReveals();
});
