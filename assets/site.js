/* 碧丽化工 · shared layout + motion */
(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const S=window.SERIES||[],P=window.PRODUCTS||[];
const page=document.body.dataset.page||'';
const G=window.gsap,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const TEL='029-88519821',MOB='133 1927 0772';
const icoPhone='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>';
window.BILI={$,$$,esc,S,P,TEL,MOB,
  sName:k=>(S.find(s=>s.k===k)||{}).n||'',
  img:id=>`img/p/${id}.webp`,
  card:p=>`<a class="pcard" href="product.html#${p.id}" data-rv><div class="ph"><img src="img/p/${p.id}.webp" alt="${esc(p.n)}" loading="lazy" width="640" height="760"></div><div class="tx"><span class="sr">${esc((S.find(s=>s.k===p.s)||{}).n||'')}</span><h3>${esc(p.n)}</h3><span class="en">${esc(p.e)}</span></div></a>`,
  toast(t){let el=$('.toast');if(!el){el=document.createElement('div');el.className='toast';document.body.appendChild(el)}el.textContent=t;el.classList.add('on');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('on'),2600)},
  async copy(text,msg){try{await navigator.clipboard.writeText(text);BILI.toast(msg||'已复制')}catch(e){BILI.toast(text)}}
};

/* ---------- header / footer ---------- */
const navItems=[['index.html','首页','home'],['products.html','产品中心','products'],['solutions.html','解决方案','solutions'],['about.html','关于碧丽','about'],['contact.html','联系我们','contact']];
const drop=`<div class="drop">${S.map(s=>`<a href="products.html#${s.k}"><b>${s.n}</b><span>${s.e}</span></a>`).join('')}</div>`;
const sol=[['hotel','酒店宾馆'],['hospital','医院医疗'],['laundry','专业洗衣厂'],['kitchen','餐饮后厨']];
const drop2=`<div class="drop" style="width:380px">${sol.map(s=>`<a href="solutions.html#${s[0]}"><b>${s[1]}</b><span>Solutions</span></a>`).join('')}</div>`;
const hdr=document.createElement('header');hdr.className='hdr';
hdr.innerHTML=`<div class="wrap"><a class="logo" href="index.html" aria-label="碧丽化工首页"><img src="img/logo_blue.png" alt="碧丽化工" width="300" height="66"></a>
<nav class="nav" aria-label="主导航">${navItems.map(n=>`<div><a href="${n[0]}"${n[2]===page?' aria-current="page"':''}>${n[1]}</a>${n[2]==='products'?drop:n[2]==='solutions'?drop2:''}</div>`).join('')}</nav>
<a class="hcall" href="tel:02988519821">${icoPhone}${TEL}</a><a class="btn" href="contact.html">获取报价</a>
<button class="burger" aria-label="打开菜单" aria-expanded="false"><i></i><i></i><i></i></button></div>`;
document.body.prepend(hdr);
const mnav=document.createElement('div');mnav.className='mnav';
mnav.innerHTML=navItems.map(n=>`<a href="${n[0]}">${n[1]}<span>›</span></a>${n[2]==='products'?`<div class="sub">${S.map(s=>`<a href="products.html#${s.k}">${s.n}</a>`).join('')}</div>`:''}`).join('')+`<div class="call"><a class="btn" href="tel:02988519821">${icoPhone}电话咨询 ${TEL}</a><a class="btn line" href="contact.html">获取报价</a></div>`;
hdr.after(mnav);
const burger=$('.burger');burger.addEventListener('click',()=>{const o=document.body.classList.toggle('menu-open');burger.setAttribute('aria-expanded',o)});
$$('.mnav a').forEach(a=>a.addEventListener('click',()=>document.body.classList.remove('menu-open')));

const ftr=document.createElement('footer');ftr.className='ftr';
ftr.innerHTML=`<div class="wrap"><div class="top">
<div><a class="logo" href="index.html"><img src="img/logo_white.png" alt="碧丽化工" width="300" height="66"></a><p class="about">西安碧丽化工科技有限公司成立于 2006 年，集科研、生产、销售、技术支援为一体的专业清洁用品制造企业。</p></div>
<div><h4>产品中心</h4><ul>${S.map(s=>`<li><a href="products.html#${s.k}">${s.n}</a></li>`).join('')}</ul></div>
<div><h4>解决方案</h4><ul>${sol.map(s=>`<li><a href="solutions.html#${s[0]}">${s[1]}</a></li>`).join('')}<li><a href="about.html">关于碧丽</a></li></ul></div>
<div><h4>联系我们</h4><div class="tel">${TEL}</div><ul><li>手机：${MOB}</li><li>地址：西安市高新区鱼化工业园</li><li>网址：www.xa-bl08.com</li></ul></div>
</div><div class="bot"><span>© 西安碧丽化工科技有限公司 Beauty Chemical</span><span>专业清洁化学品 · 洗涤解决方案</span></div></div>`;
document.body.appendChild(ftr);

/* ---------- curtain page transitions ---------- */
const cur=document.createElement('div');cur.className='curtain';cur.innerHTML='<img src="img/fly_white.png" alt="">';document.body.appendChild(cur);
const internal=a=>{const h=a.getAttribute('href')||'';return h&&!h.startsWith('#')&&!h.startsWith('tel:')&&!h.startsWith('mailto:')&&!/^https?:/.test(h)&&!a.target};
function leave(href){if(!G||reduce){location.href=href;return}
  G.set(cur,{yPercent:100,display:'grid'});G.to(cur,{yPercent:0,duration:.55,ease:'power3.inOut',onComplete:()=>{location.href=href}})}
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;
  if(!internal(a))return;const url=new URL(a.href,location.href);
  if(url.pathname===location.pathname){if(url.hash){e.preventDefault();history.pushState(null,'',url.hash);dispatchEvent(new HashChangeEvent('hashchange'))}return}
  e.preventDefault();leave(a.getAttribute('href'))});
addEventListener('pageshow',e=>{if(e.persisted&&G)G.set(cur,{yPercent:-100})});

/* ---------- header behaviour ---------- */
let lastY=0;
function onScroll(){const y=scrollY;hdr.classList.toggle('scrolled',y>10);
  if(!document.body.classList.contains('menu-open'))hdr.classList.toggle('hide',y>lastY&&y>400);lastY=y}
addEventListener('scroll',onScroll,{passive:true});onScroll();

/* ---------- motion ---------- */
document.documentElement.classList.add('js');
function start(){
  if(!G||reduce){cur.style.display='none';document.documentElement.classList.remove('js');return}
  G.registerPlugin(ScrollTrigger);
  // smooth scroll on desktop pointers only
  if(window.Lenis&&matchMedia('(pointer:fine)').matches){const lenis=new Lenis({lerp:.1});window.BILI.lenis=lenis;lenis.on('scroll',ScrollTrigger.update);G.ticker.add(t=>lenis.raf(t*1000));G.ticker.lagSmoothing(0)}
  // curtain out
  G.to(cur,{yPercent:-100,duration:.8,ease:'power3.inOut',delay:.05,onComplete:()=>G.set(cur,{display:'none'})});
  G.from(hdr,{y:-20,opacity:0,duration:.8,delay:.35,ease:'power2.out'});
  // banners
  $$('.banner').forEach(b=>{const img=$('.bg img',b);G.from($$('.wrap>*',b),{y:30,opacity:0,duration:.9,stagger:.1,delay:.45,ease:'power3.out'});
    if(img)G.to(img,{yPercent:12,ease:'none',scrollTrigger:{trigger:b,start:'top top',end:'bottom top',scrub:true}})});
  window.BILI.reveal=root=>{
    const els=$$('[data-rv]',root||document).filter(el=>!el._rv);els.forEach(el=>el._rv=1);
    ScrollTrigger.batch(els,{start:'top 90%',once:true,onEnter:b=>G.fromTo(b,{y:32,opacity:0},{y:0,opacity:1,duration:.9,stagger:.08,ease:'power3.out',overwrite:true})});
  };
  window.BILI.reveal();
  // clip-reveal photos
  $$('[data-clip]').forEach(el=>{G.fromTo(el,{clipPath:'inset(18% 0 0 0)'},{clipPath:'inset(0% 0 0 0)',duration:1.2,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%'}});
    const im=$('img',el);if(im)G.fromTo(im,{scale:1.15},{scale:1,ease:'none',scrollTrigger:{trigger:el,start:'top bottom',end:'bottom top',scrub:true}})});
  // counters
  $$('[data-count]').forEach(el=>{const n=+el.dataset.count,o={v:n>1000?1990:0};el.textContent=o.v;G.to(o,{v:n,duration:1.8,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 92%'},onUpdate:()=>el.textContent=Math.round(o.v)})});
  if(window.BILI.onMotion)window.BILI.onMotion(G);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
