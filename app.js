(function(){
  const $ = (s,r=document)=>r.querySelector(s);
  const $$ = (s,r=document)=>Array.from(r.querySelectorAll(s));
  function setYear(){ $$('#year').forEach(el=>el.textContent=new Date().getFullYear()); }
  async function loadConfig(){ const r=await fetch('config.json'); return r.json(); }
  function buildMenu(menu){
    const nav=$('.nav'); if(!nav) return;
    nav.innerHTML = (menu||[]).map(i=>`<a href="${i.url}">${i.label}</a>`).join('');
    const path=location.pathname.split('/').pop()||'index.html';
    $$('.nav a').forEach(a=>{ if(a.getAttribute('href')===path) a.classList.add('active'); });
  }
  function applyPromo(p){ const bar=$('.promo-bar'); if(!bar) return;
    if(p&&p.enabled){ bar.classList.add('show'); bar.textContent=p.text||''; if(p.bg) bar.style.background=p.bg; if(p.color) bar.style.color=p.color; }
    else { bar.classList.remove('show'); }
  }
  function applyHeader(name){ $$('.logo-text').forEach(el=>el.textContent=name||'Chapeaux Line'); }
  function applyHero(name,slogan){ const t=$('#heroTitle'); const s=$('#heroSlogan'); if(t) t.innerHTML=`<span class="grad">${name||'Chapeaux Line'}</span><br>${slogan||''}`; if(s&&slogan) s.textContent=slogan; }
  async function init(){
    setYear();
    try{ const cfg=await loadConfig(); applyHeader(cfg.siteName); buildMenu(cfg.menu); applyPromo(cfg.promo); applyHero(cfg.siteName,cfg.slogan);
      if($('#contactIntro')){ $('#contactIntro').textContent=(cfg.contact&&cfg.contact.intro)||''; $('#contactEmail').textContent=(cfg.contact&&cfg.contact.email)||''; }
    }catch(e){ console.warn('Config not loaded', e); }
  }
  init();
})();