// Persisted theme (light by default)
(function initTheme(){
  const saved = localStorage.getItem('themeMode') || 'light';
  if(saved==='dark') document.documentElement.setAttribute('data-theme','dark');
})();
const themeToggle = document.getElementById('themeToggle');
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
    localStorage.setItem('themeMode', isDark ? 'light' : 'dark');
  });
}

// Mobile nav
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
}

// Active link on scroll
const sections = [...document.querySelectorAll('main section[id]')];
const links = [...document.querySelectorAll('.nav-links a')];
function setActive(){
  const y = window.scrollY + 120;
  let current = sections[0]?.id;
  sections.forEach(s => { if (y >= s.offsetTop) current = s.id; });
  links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${current}`));
}
window.addEventListener('scroll', setActive); setActive();

// i18n (EN/FR/AR + RTL)
const dict = {
  en:{heroTitle:"I'm Web Developer\nRachid Bakkass",heroSub:"I craft fast, accessible websites and apps. Multilingual (Arabic, English, French).",servicesTitle:"What Services I'm Providing",servicesSub:"Focused on clean UI, performance, and clear communication.",expTitle:"Work Experience",expSub:"Projects and roles demonstrating my skills and growth.",projectsTitle:"Selected Projects",projectsSub:"From my GitHub profile.",contactTitle:"Contact",contactSub:"Open to junior roles, freelance, and collaborations."},
  fr:{heroTitle:"Je suis Développeur Web\nRachid Bakkass",heroSub:"Je crée des sites et applis rapides et accessibles. Multilingue (arabe, anglais, français).",servicesTitle:"Mes Services",servicesSub:"UI propre, performance et communication claire.",expTitle:"Expérience",expSub:"Projets et missions démontrant mes compétences.",projectsTitle:"Projets Sélectionnés",projectsSub:"Depuis mon profil GitHub.",contactTitle:"Contact",contactSub:"Ouvert aux postes junior, missions freelance et collaborations."},
  ar:{heroTitle:"أنا مطوّر ويب\nرشيد بكّاس",heroSub:"أصمّم مواقع وتطبيقات سريعة وسهلة الوصول. أتحدّث العربية والإنجليزية والفرنسية.",servicesTitle:"الخدمات التي أقدّمها",servicesSub:"واجهات نظيفة، أداء عالٍ، وتواصل واضح.",expTitle:"الخبرة العملية",expSub:"مشاريع وأدوار تُظهر مهاراتي وتطوّري.",projectsTitle:"مشاريع مختارة",projectsSub:"من حسابي على GitHub.",contactTitle:"تواصل",contactSub:"متاح لفرص جونيور، أعمال حرّة، وتعاون."}
};
const langSelect = document.getElementById('langSelect');
function applyLang(l){
  const t = dict[l] || dict.en;
  document.getElementById('heroTitle').innerHTML = t.heroTitle.replace('\n','<br>');
  document.getElementById('heroSub').textContent = t.heroSub;
  document.querySelector('#services .section-title').textContent = t.servicesTitle;
  document.querySelector('#services .section-sub').textContent = t.servicesSub;
  document.querySelector('#experience .section-title').textContent = t.expTitle;
  document.querySelector('#experience .section-sub').textContent = t.expSub;
  document.querySelector('#projects .section-title').textContent = t.projectsTitle;
  document.querySelector('#projects .section-sub').textContent = t.projectsSub;
  document.querySelector('#contact .section-title').textContent = t.contactTitle;
  document.querySelector('#contact .section-sub').textContent = t.contactSub;
  document.documentElement.setAttribute('dir', l === 'ar' ? 'rtl' : 'ltr');
  localStorage.setItem('lang', l);
}
if (langSelect){
  const saved = localStorage.getItem('lang') || 'en';
  langSelect.value = saved; applyLang(saved);
  langSelect.addEventListener('change', e => applyLang(e.target.value));
}

// Year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Simple project filter
const search = document.getElementById('projectSearch');
const cards = document.querySelectorAll('#projectGrid .proj-card');
if (search) {
  search.addEventListener('input', () => {
    const q = search.value.toLowerCase();
    cards.forEach(card => {
      const tech = (card.dataset.tech || '').toLowerCase();
      card.style.display = tech.includes(q) ? '' : 'none';
    });
  });
}

// Reveal on scroll
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){ e.target.classList.add('visible'); observer.unobserve(e.target);}
  });
},{threshold:0.08});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

// Copy buttons (email/phone)
document.querySelectorAll('.btn-copy').forEach(btn => {
  btn.addEventListener('click', async () => {
    const text = btn.getAttribute('data-copy');
    try { await navigator.clipboard.writeText(text); }
    catch {
      const ta = document.createElement('textarea');
      ta.value = text; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta);
    }
    btn.classList.add('copied'); btn.textContent = 'Copied';
    setTimeout(()=>{ btn.classList.remove('copied'); btn.textContent = 'Copy'; }, 1500);
  });
});

// Simple theme customizer
const customizeBtn = document.getElementById('customizeBtn');
const panel = document.getElementById('panel');
const primary = document.getElementById('colorPrimary');
const accent = document.getElementById('colorAccent');
const light = document.getElementById('colorLight');
const reset = document.getElementById('resetTheme');
function setVar(k,v){ document.documentElement.style.setProperty(k,v); localStorage.setItem(k,v); }
['--primary','--accent','--light'].forEach(k=>{
  const v = localStorage.getItem(k); if(v) document.documentElement.style.setProperty(k,v);
});
if(customizeBtn && panel){ customizeBtn.addEventListener('click', ()=> panel.hidden = !panel.hidden); }
if(primary){ primary.addEventListener('input', e=> setVar('--primary', e.target.value)); }
if(accent){ accent.addEventListener('input', e=> setVar('--accent', e.target.value)); }
if(light){ light.addEventListener('input', e=> setVar('--light', e.target.value)); }
if(reset){ reset.addEventListener('click', ()=>{ ['--primary','--accent','--light'].forEach(k=> localStorage.removeItem(k)); location.reload(); }); }
