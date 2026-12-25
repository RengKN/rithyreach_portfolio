/* ══════════════════════════════════════
   SETTINGS — fill these in to switch the extras on.
   Nothing below loads or shows while a value is empty.
══════════════════════════════════════ */
const CONFIG = {
  // Visitor statistics: the code you pick at https://www.goatcounter.com (free, no cookies).
  goatcounter: '',
  // Chat assistant and Telegram alerts: the address of the worker in /worker (see worker/README.md).
  workerUrl: ''
};

const LANG = document.documentElement.lang === 'km' ? 'km' : 'en';
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const T = {
  en: {
    sending:'Sending...', send:'Send Message',
    fillRequired:'Please fill in your name, email, and message.',
    invalidEmail:'Please enter a valid email address.',
    success:"Thank you! Your message has been sent. I'll get back to you soon.",
    error:'Sorry, the message could not be sent. Please try again or email me directly.',
    toLight:'Switch to light theme', toDark:'Switch to dark theme',
    openMenu:'Open menu', closeMenu:'Close menu',
    shown:n=>n + (n === 1 ? ' project shown' : ' projects shown'),
    close:'Close',
    chat:'Ask about my work', chatHello:"Hi! Ask me about Rin Rithyreach's projects, services or how to get in touch.",
    chatNote:'AI answers can be wrong. Please do not share private details.',
    chatPh:'Type a question', chatSend:'Send', chatWait:'Thinking...',
    chatError:'Sorry, I could not answer that. Please use the contact form.'
  },
  km: {
    sending:'កំពុងផ្ញើ...', send:'ផ្ញើសារ',
    fillRequired:'សូមបំពេញឈ្មោះ អ៊ីមែល និងសាររបស់អ្នក។',
    invalidEmail:'សូមបញ្ចូលអាសយដ្ឋានអ៊ីមែលត្រឹមត្រូវ។',
    success:'អរគុណ! សាររបស់អ្នកត្រូវបានផ្ញើ។ ខ្ញុំនឹងឆ្លើយតបឆាប់ៗនេះ។',
    error:'សុំទោស សារផ្ញើមិនបាន។ សូមព្យាយាមម្តងទៀត ឬផ្ញើអ៊ីមែលមកខ្ញុំផ្ទាល់។',
    toLight:'ប្ដូរទៅផ្ទៃភ្លឺ', toDark:'ប្ដូរទៅផ្ទៃងងឹត',
    openMenu:'បើកម៉ឺនុយ', closeMenu:'បិទម៉ឺនុយ',
    shown:n=>'បង្ហាញ ' + n + ' គម្រោង',
    close:'បិទ',
    chat:'សួរអំពីស្នាដៃ', chatHello:'សួស្តី! សួរខ្ញុំអំពីគម្រោង សេវាកម្ម ឬរបៀបទាក់ទង Rin Rithyreach។',
    chatNote:'ចម្លើយពី AI អាចខុស។ សូមកុំចែករំលែកព័ត៌មានឯកជន។',
    chatPh:'វាយសំណួរ', chatSend:'ផ្ញើ', chatWait:'កំពុងគិត...',
    chatError:'សុំទោស ខ្ញុំឆ្លើយមិនបានទេ។ សូមប្រើទម្រង់ទំនាក់ទំនង។'
  }
}[LANG];

/* localStorage can be blocked; the page must still work */
const store = {
  get(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } },
  set(k,v){ try{ localStorage.setItem(k,v); }catch(e){} }
};

/* ── STATISTICS ── */
function track(name){
  if(window.goatcounter && window.goatcounter.count) window.goatcounter.count({path:name, title:name, event:true});
}
if(CONFIG.goatcounter){
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.dataset.goatcounter = 'https://' + CONFIG.goatcounter + '.goatcounter.com/count';
  document.head.appendChild(s);
}
document.addEventListener('click', e=>{
  const a = e.target.closest('[data-track]');
  if(a) track(a.dataset.track);
});

/* ── THEME ── */
const themeBtn = document.getElementById('themeToggle');
if(themeBtn){
  const root = document.documentElement;
  const label = ()=>{
    const light = root.dataset.theme === 'light';
    themeBtn.setAttribute('aria-label', light ? T.toDark : T.toLight);
    themeBtn.title = light ? T.toDark : T.toLight;
    const m = document.querySelector('meta[name="theme-color"]');
    if(m) m.content = light ? '#ffffff' : '#0d1117';
  };
  themeBtn.addEventListener('click', ()=>{
    const light = root.dataset.theme !== 'light';
    if(light) root.dataset.theme = 'light'; else delete root.dataset.theme;
    store.set('portfolio-theme', light ? 'light' : 'dark');
    label();
  });
  label();
}

/* ── LANGUAGE ── each language has its own address; remember which one the visitor picked */
document.querySelectorAll('[data-lang-link]').forEach(a=>a.addEventListener('click', ()=>store.set('portfolio-lang', LANG === 'en' ? 'km' : 'en')));

/* ── PARTICLES ── */
(function(){
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const canvas = document.getElementById('particles');
  const heroEl = document.getElementById('home');
  if(!canvas || !heroEl) return; // home page only
  const ctx = canvas.getContext('2d');
  let dots = [], raf = null, heroVisible = true;
  let mouse = { x: null, y: null, active: false };
  function resize(){ canvas.width = innerWidth; canvas.height = innerHeight; }
  resize();
  addEventListener('resize', resize, {passive:true});

  const count = innerWidth < 768 ? 40 : 80;
  for(let i=0;i<count;i++){
    dots.push({
      x: Math.random()*innerWidth, y: Math.random()*innerHeight,
      r: Math.random()*1.5+0.5,
      vx: (Math.random()-.5)*0.3, vy: (Math.random()-.5)*0.3,
      a: Math.random()*0.5+0.1
    });
  }

  function frame(move){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    for(let i=0;i<dots.length;i++){
      for(let j=i+1;j<dots.length;j++){
        const dx=dots[i].x-dots[j].x, dy=dots[i].y-dots[j].y;
        const dist=Math.sqrt(dx*dx+dy*dy);
        if(dist<120){
          ctx.beginPath();
          ctx.strokeStyle=`rgba(74,222,128,${0.06*(1-dist/120)})`;
          ctx.lineWidth=0.6;
          ctx.moveTo(dots[i].x,dots[i].y);
          ctx.lineTo(dots[j].x,dots[j].y);
          ctx.stroke();
        }
      }
    }
    dots.forEach(d=>{
      ctx.beginPath();
      ctx.arc(d.x,d.y,d.r,0,6.283);
      ctx.fillStyle=`rgba(74,222,128,${d.a})`;
      ctx.fill();
      if(move){
        d.x+=d.vx; d.y+=d.vy;
        if(d.x<0||d.x>canvas.width) d.vx*=-1;
        if(d.y<0||d.y>canvas.height) d.vy*=-1;
      }
    });

    /* Mouse reactivity — particles reach toward and gently part around the cursor */
    if(mouse.active){
      for(let i=0;i<dots.length;i++){
        const d=dots[i];
        const dx=d.x-mouse.x, dy=d.y-mouse.y;
        const dist=Math.sqrt(dx*dx+dy*dy);
        if(dist<170){
          ctx.beginPath();
          ctx.strokeStyle=`rgba(74,222,128,${0.18*(1-dist/170)})`;
          ctx.lineWidth=0.8;
          ctx.moveTo(d.x,d.y); ctx.lineTo(mouse.x,mouse.y); ctx.stroke();
          if(move && dist>0.01){
            const f=(1-dist/170)*0.6;
            d.x+=(dx/dist)*f; d.y+=(dy/dist)*f;
          }
        }
      }
    }
  }

  function loop(){ frame(true); raf = requestAnimationFrame(loop); }
  function start(){ if(!raf) loop(); }
  function stop(){ if(raf){ cancelAnimationFrame(raf); raf = null; } }

  /* Static single frame for reduced-motion users — no animation loop */
  if(reduce){ frame(false); return; }

  if(fine){
    // pointer events, so a tap (which also fires mouse events) is never taken for the cursor
    addEventListener('pointermove', e=>{
      if(e.pointerType!=='mouse'){ mouse.active=false; return; }
      mouse.x=e.clientX; mouse.y=e.clientY; mouse.active=true;
    }, {passive:true});
    addEventListener('pointerdown', e=>{ if(e.pointerType!=='mouse') mouse.active=false; }, {passive:true});
    addEventListener('mouseout', e=>{ if(!e.relatedTarget) mouse.active=false; }, {passive:true});
  }

  /* Run only while the hero (canvas area) is on screen and the tab is visible */
  function sync(){ (heroVisible && !document.hidden) ? start() : stop(); }
  new IntersectionObserver(es=>{ heroVisible = es[0].isIntersecting; sync(); },{threshold:0})
    .observe(heroEl);
  document.addEventListener('visibilitychange', sync);
  start();
})();

/* ── NAV ── */
const navbar = document.getElementById('navbar');
const scrollTopBtn = document.getElementById('scrollTop');
const scrollProgress = document.getElementById('scrollProgress');
window.addEventListener('scroll',()=>{
  navbar.classList.toggle('scrolled', scrollY>10);
  scrollTopBtn.classList.toggle('visible', scrollY>400);
  const max = document.documentElement.scrollHeight - innerHeight;
  scrollProgress.style.width = (max>0 ? scrollY/max*100 : 0) + '%';
},{passive:true});

scrollTopBtn.addEventListener('click', ()=>{
  scrollTo({top:0, behavior: REDUCED ? 'auto' : 'smooth'});
  document.querySelector('.logo').focus({preventScroll:true}); // the button hides at the top; do not strand the keyboard on it
});

/* ── SCROLLSPY — highlight the nav link of the section at the top of the screen ── */
const spyLinks = document.querySelectorAll('.nav-links a[href^="#"]');
const spySections = [...document.querySelectorAll('section[id]')].filter(s=>[...spyLinks].some(a=>a.getAttribute('href')==='#'+s.id));
const SPY_LINE = 180; // px from the top; nav links scroll a section to 80px, so it is always past this line
let spyQueued = false;
function spy(){
  spyQueued = false;
  if(!spySections.length) return;
  // the last section whose top has passed the line — works however short the section is
  let current = spySections[0];
  spySections.forEach(s=>{ if(s.getBoundingClientRect().top <= SPY_LINE) current = s; });
  // at the very bottom the last section wins, even if it is too short to reach the line
  if(innerHeight + scrollY >= document.documentElement.scrollHeight - 2) current = spySections[spySections.length-1];
  spyLinks.forEach(a=>a.classList.toggle('active', a.getAttribute('href')==='#'+current.id));
}
function queueSpy(){ if(!spyQueued){ spyQueued = true; requestAnimationFrame(spy); } }
addEventListener('scroll', queueSpy, {passive:true});
addEventListener('resize', queueSpy, {passive:true});
spy();

/* ── MOBILE MENU ── */
const toggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
if(toggle && navLinks){
  const setMenu = open=>{
    toggle.classList.toggle('active', open);
    navLinks.classList.toggle('active', open);
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? T.closeMenu : T.openMenu);
    document.body.style.overflow = open ? 'hidden' : ''; // no page scroll behind the open menu
  };
  setMenu(false);
  toggle.addEventListener('click', ()=>setMenu(!navLinks.classList.contains('active')));
  navLinks.querySelectorAll('a').forEach(a=>a.addEventListener('click', ()=>setMenu(false)));
  document.addEventListener('click', e=>{
    if(navLinks.classList.contains('active') && !navLinks.contains(e.target) && !toggle.contains(e.target)) setMenu(false);
  });
  document.addEventListener('keydown', e=>{
    if(e.key === 'Escape' && navLinks.classList.contains('active') && !document.querySelector('.nav-drop.open')){ setMenu(false); toggle.focus(); }
  });
}

/* ── PROJECTS DROPDOWN ── */
if(document.getElementById('projDrop')){
const projDrop = document.getElementById('projDrop');
const projBtn = document.getElementById('projBtn');
const navNarrow = matchMedia('(max-width: 768px)');
let projTimer, projPointer = '';
function setProj(open){
  clearTimeout(projTimer);
  projDrop.classList.toggle('open', open);
  projBtn.setAttribute('aria-expanded', open);
}
// a mouse opens it by hovering; leaving closes it after a short grace period
const projHover = e => e.pointerType === 'mouse' && !navNarrow.matches;
projDrop.addEventListener('pointerenter', e=>{ if(projHover(e)) setProj(true); });
projDrop.addEventListener('pointerleave', e=>{ if(projHover(e)){ clearTimeout(projTimer); projTimer = setTimeout(()=>setProj(false), 150); } });
projBtn.addEventListener('pointerdown', e=>{ projPointer = e.pointerType; });
// taps and the keyboard toggle it; a mouse click keeps the hovered list open instead of shutting it
projBtn.addEventListener('click', e=>{
  const mouseClick = e.detail > 0 && projPointer === 'mouse' && !navNarrow.matches;
  setProj(mouseClick || !projDrop.classList.contains('open'));
});
document.addEventListener('click', e=>{ if(!projDrop.contains(e.target)) setProj(false); });
document.addEventListener('keydown', e=>{
  if(e.key === 'Escape' && projDrop.classList.contains('open')){ setProj(false); projBtn.focus(); }
});
projDrop.addEventListener('focusout', e=>{ if(!projDrop.contains(e.relatedTarget)) setProj(false); });

}

/* ── REVEAL ON SCROLL ── */
const io = new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting) e.target.classList.add('in');
  });
},{threshold:0.1,rootMargin:'0px 0px -30px 0px'});

document.querySelectorAll('.reveal,.reveal-left,.reveal-right').forEach(el=>io.observe(el));

/* ── COUNT UP ── */
function countUp(el){
  const target=+el.dataset.target;
  const dur=1800;
  const start=performance.now();
  function update(now){
    const t=Math.min((now-start)/dur,1);
    const ease=1-Math.pow(1-t,3);
    el.textContent=Math.round(ease*target);
    if(t<1) requestAnimationFrame(update);
    else el.textContent=target;
  }
  requestAnimationFrame(update);
}
const countIO=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.querySelectorAll('.count-up').forEach(countUp);
      countIO.unobserve(e.target);
    }
  });
},{threshold:0.3});
if(!REDUCED) document.querySelectorAll('.stats-row').forEach(el=>{
  // the real numbers are in the HTML; start from 0 only when the animation will run
  el.querySelectorAll('.count-up').forEach(n=>{ n.textContent = '0'; });
  countIO.observe(el);
});

/* ── FOOTER YEAR ── */
document.getElementById('footerYear').textContent = new Date().getFullYear();

/* ── PORTFOLIO FILTER ── */
const filterBtns = [...document.querySelectorAll('.filter')];
if(filterBtns.length){
  const cards = [...document.querySelectorAll('.port-link')];
  const status = document.getElementById('filterStatus');
  filterBtns.forEach(btn=>btn.addEventListener('click', ()=>{
    const cat = btn.dataset.filter;
    filterBtns.forEach(b=>b.setAttribute('aria-pressed', b === btn));
    let n = 0;
    cards.forEach(c=>{
      const show = cat === 'all' || c.dataset.cat === cat;
      c.hidden = !show;
      if(show){ n++; const card = c.querySelector('.reveal'); card.style.transitionDelay = '0s'; card.classList.add('in'); }
    });
    status.textContent = T.shown(n);
    track('filter-' + cat);
  }));
}

/* ── DESIGN LIGHTBOX ── the links open the plain image when this script is not running */
const lightboxLinks = document.querySelectorAll('[data-lightbox]');
if(lightboxLinks.length && window.HTMLDialogElement){
  const dlg = document.createElement('dialog');
  dlg.className = 'lightbox';
  dlg.innerHTML = '<img alt=""><div class="lightbox-bar"><span></span><button type="button" class="btn-small"></button></div>';
  const [img, cap, close] = [dlg.querySelector('img'), dlg.querySelector('span'), dlg.querySelector('button')];
  close.textContent = T.close;
  close.addEventListener('click', ()=>dlg.close());
  dlg.addEventListener('click', e=>{ if(e.target === dlg) dlg.close(); });
  document.body.appendChild(dlg);
  lightboxLinks.forEach(a=>a.addEventListener('click', e=>{
    if(e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    img.src = a.href;
    img.alt = a.querySelector('img').alt;
    cap.textContent = a.querySelector('h3').textContent;
    dlg.setAttribute('aria-label', cap.textContent);
    dlg.showModal();
  }));
}

/* ══════════════════════════════════════
   CONTACT FORM — Web3Forms
   The form also works without JavaScript: it posts straight to Web3Forms.
══════════════════════════════════════ */
const form = document.getElementById('contactForm');
if(form){
  const status = document.getElementById('formStatus');
  const btn = document.getElementById('submitBtn');
  const label = document.getElementById('submitLabel');
  form.noValidate = true; // our own messages, in the page's language
  const say = (text, kind)=>{ status.className = 'form-status ' + kind; status.textContent = text; };

  form.addEventListener('submit', async e=>{
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    ['name','email','message'].forEach(k=>{ data[k] = data[k].trim(); });
    status.className = 'form-status'; status.textContent = '';
    ['name','email','message'].forEach(k=>form.elements[k].removeAttribute('aria-invalid'));

    const missing = ['name','email','message'].find(k=>!data[k]);
    const badEmail = !missing && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email);
    if(missing || badEmail){
      const field = form.elements[missing || 'email'];
      field.setAttribute('aria-invalid', 'true');
      say(missing ? T.fillRequired : T.invalidEmail, 'err');
      field.focus();
      return;
    }
    data.subject = 'Portfolio enquiry: ' + data.project_type + ' (' + data.name + ')';

    btn.disabled = true;
    label.textContent = T.sending;
    try{
      const res = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(data)
      });
      const out = await res.json();
      if(!out.success) throw new Error('rejected');
      say(T.success, 'ok');
      track('contact-sent');
      if(CONFIG.workerUrl){ // Telegram alert; the email has already gone, so a failure here is harmless
        fetch(CONFIG.workerUrl + '/notify', {
          method: 'POST', headers: {'Content-Type':'application/json'},
          body: JSON.stringify({name:data.name, email:data.email, type:data.project_type, message:data.message})
        }).catch(()=>{});
      }
      form.reset();
    }catch(err){
      say(T.error, 'err');
    }finally{
      btn.disabled = false;
      label.textContent = T.send;
    }
  });
}

/* ══════════════════════════════════════
   CHAT ASSISTANT — only when CONFIG.workerUrl is set
══════════════════════════════════════ */
if(CONFIG.workerUrl){
  const el = (tag, cls, text)=>{ const n = document.createElement(tag); if(cls) n.className = cls; if(text) n.textContent = text; return n; };
  const open = el('button', 'chat-open', T.chat);
  open.type = 'button'; open.setAttribute('aria-expanded', 'false'); open.setAttribute('aria-controls', 'chatBox');
  const box = el('section', 'chat-box'); box.id = 'chatBox'; box.hidden = true; box.setAttribute('aria-label', T.chat);
  const top = el('div', 'chat-head'); const close = el('button', 'btn-small', T.close); close.type = 'button';
  top.append(el('span', '', T.chat), close);
  const log = el('div', 'chat-log'); log.setAttribute('role', 'log'); log.tabIndex = 0; log.setAttribute('aria-label', T.chat);
  const f = el('form', 'chat-form'); const input = el('input'); const send = el('button', '', T.chatSend);
  input.placeholder = T.chatPh; input.setAttribute('aria-label', T.chatPh); input.maxLength = 500; input.required = true;
  f.append(input, send);
  box.append(top, log, f, el('p', 'chat-note', T.chatNote));
  document.body.append(open, box);
  const history = [];
  const add = (text, me)=>{ const m = el('div', 'chat-msg' + (me ? ' me' : ''), text); log.append(m); log.scrollTop = log.scrollHeight; return m; };
  add(T.chatHello);
  const show = on=>{ box.hidden = !on; open.setAttribute('aria-expanded', on); (on ? input : open).focus(); };
  open.addEventListener('click', ()=>{ show(box.hidden); track('chat-open'); });
  close.addEventListener('click', ()=>show(false));
  box.addEventListener('keydown', e=>{ if(e.key === 'Escape') show(false); });
  f.addEventListener('submit', async e=>{
    e.preventDefault();
    const text = input.value.trim();
    if(!text || send.disabled) return;
    add(text, true); input.value = ''; send.disabled = true;
    const wait = add(T.chatWait);
    try{
      const res = await fetch(CONFIG.workerUrl + '/chat', {
        method: 'POST', headers: {'Content-Type':'application/json'},
        body: JSON.stringify({lang: LANG, messages: [...history, {role:'user', content:text}].slice(-9)})
      });
      const out = await res.json();
      if(!res.ok || !out.reply) throw new Error('no reply');
      wait.textContent = out.reply;
      history.push({role:'user', content:text}, {role:'assistant', content:out.reply});
    }catch(err){
      wait.textContent = T.chatError; // the failed question is not kept, so the turns still alternate
    }finally{
      send.disabled = false; log.scrollTop = log.scrollHeight; input.focus();
    }
  });
}

/* ── OFFLINE SUPPORT ── */
if('serviceWorker' in navigator && location.protocol === 'https:'){
  const base = document.querySelector('link[rel="manifest"]');
  if(base) addEventListener('load', ()=>navigator.serviceWorker.register(new URL('sw.js', base.href)).catch(()=>{}));
}

/* ══════════════════════════════════════
   MOUSE-RELATIVE INTERACTIONS
   (a real mouse on a desktop-width screen only, and skipped for reduced-motion)
══════════════════════════════════════ */
(function(){
  const FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!FINE || REDUCE) return;

  // The check above runs once at load, and a tap also fires mouse events — so everything below
  // listens to pointer events and ignores whatever is not a mouse on a desktop-width screen.
  const narrow = matchMedia('(max-width: 768px)');
  const byMouse = e => e.pointerType === 'mouse' && !narrow.matches;

  /* 1 — Hero spotlight follows the cursor */
  const hero = document.getElementById('home');
  if(hero){
    hero.addEventListener('pointermove', e=>{
      if(!byMouse(e)) return;
      const r = hero.getBoundingClientRect();
      hero.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
      hero.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
      hero.classList.add('spot');
    }, {passive:true});
    hero.addEventListener('pointerleave', ()=> hero.classList.remove('spot'));
  }

  /* 2 — 3D tilt + inner light sheen on cards */
  const TILT = 8; // max degrees
  document.querySelectorAll('.svc-card, .port-card').forEach(card=>{
    card.classList.add('tilt');
    const glow = document.createElement('span');
    glow.className = 'card-glow';
    card.appendChild(glow);

    card.addEventListener('pointerenter', e=>{
      if(!byMouse(e)) return;
      card.style.transition = 'transform .08s linear, border-color .3s ease, box-shadow .3s ease';
    });
    card.addEventListener('pointermove', e=>{
      if(!byMouse(e)) return;
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;   // 0 → 1
      const py = (e.clientY - r.top) / r.height;   // 0 → 1
      card.style.transform =
        `perspective(900px) rotateX(${((0.5 - py) * TILT).toFixed(2)}deg) ` +
        `rotateY(${((px - 0.5) * TILT).toFixed(2)}deg) translateY(-6px)`;
      glow.style.setProperty('--gx', (px * 100).toFixed(1) + '%');
      glow.style.setProperty('--gy', (py * 100).toFixed(1) + '%');
    });
    card.addEventListener('pointerleave', ()=>{
      if(!card.style.transform) return; // never tilted (touch, or a narrow screen)
      card.style.transition = 'transform .6s cubic-bezier(.22,1,.36,1), border-color .3s ease, box-shadow .3s ease';
      card.style.transform = '';
    });
  });

  /* 3 — Magnetic primary buttons */
  document.querySelectorAll('.btn-green-lg, nav .btn-green').forEach(btn=>{
    const S = 0.3; // pull strength
    btn.addEventListener('pointermove', e=>{
      if(!byMouse(e)) return;
      const r = btn.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) * S;
      const y = (e.clientY - (r.top + r.height / 2)) * S;
      btn.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    });
    btn.addEventListener('pointerleave', ()=> btn.style.transform = '');
  });

  /* 4 — Trailing cursor glow ring (lerp follow) */
  const cg = document.getElementById('cursorGlow');
  if(cg){
    let cx = 0, cy = 0, tx = 0, ty = 0, shown = false, raf = null;
    const follow = ()=>{
      cx += (tx - cx) * 0.18;
      cy += (ty - cy) * 0.18;
      cg.style.transform = `translate(${cx.toFixed(1)}px, ${cy.toFixed(1)}px) translate(-50%, -50%)`;
      raf = requestAnimationFrame(follow);
    };
    const hide = ()=>{
      if(!shown) return;
      shown = false;
      cg.classList.remove('show', 'grow');
      cancelAnimationFrame(raf);
    };
    addEventListener('pointermove', e=>{
      if(!byMouse(e)) return hide();
      tx = e.clientX; ty = e.clientY;
      if(shown) return;
      shown = true;
      cx = tx; cy = ty; // appear at the cursor instead of flying in from elsewhere
      cg.classList.add('show');
      follow();
    }, {passive:true});
    addEventListener('pointerdown', e=>{ if(!byMouse(e)) hide(); }, {passive:true}); // a tap or pen takes over
    addEventListener('mouseout', e=>{ if(!e.relatedTarget) hide(); });
    document.querySelectorAll('a, button, input, textarea, .svc-card, .port-card, .exp-card, .social-btn, .menu-toggle')
      .forEach(el=>{
        el.addEventListener('pointerenter', e=>{ if(byMouse(e)) cg.classList.add('grow'); });
        el.addEventListener('pointerleave', ()=> cg.classList.remove('grow'));
      });
  }
})();
