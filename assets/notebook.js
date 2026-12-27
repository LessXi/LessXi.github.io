(()=>{
'use strict';
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s));
const story=$('article'), toc=$('#toc');
const mode=$('#mode');
function theme(){mode.setAttribute('aria-pressed',document.documentElement.dataset.mode==='dark'?'true':'false')}
mode.onclick=()=>{const root=document.documentElement;root.dataset.mode=root.dataset.mode==='dark'?'light':'dark';theme();try{localStorage.setItem('ft-mode',root.dataset.mode)}catch(e){}};
theme();
const query=$('#query');
function search(){let found=0;const s=query.value.trim().toLowerCase();
all('#find .results a').forEach(a=>{a.hidden=!(a.textContent+' '+a.dataset.info).toLowerCase().includes(s);if(!a.hidden)found++});$('#none').hidden=!!found}
query.oninput=search;
query.onkeydown=e=>{if(e.key==='Enter')$('#find a:not([hidden])')?.click()};
all('[data-popup]').forEach(b=>b.onclick=()=>{const d=document.getElementById(b.dataset.popup);d.showModal();if(d.id==='find'){query.value='';search();query.focus()}});
all('dialog').forEach(d=>{d.querySelector('.close').onclick=()=>d.close();
d.addEventListener('click',e=>{if(e.target.closest('a'))d.close();if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}})});
const heads=all('article h2');
heads.forEach((h,i)=>{h.id='chapter-'+(i+1);const a=document.createElement('a');a.textContent=h.textContent;a.href='#'+h.id;toc.append(a)});
all('article a[href^="https:"]').forEach(a=>{a.target='_blank';a.rel='noreferrer noopener'});
function scrollStatus(){
 const isRead=story&&story.getClientRects().length;
 const max=document.documentElement.scrollHeight-innerHeight;
 $('#progress').style.width=(isRead && max>0?Math.min(100,Math.max(0,100*scrollY/max)):0)+'%';
 if(!isRead)return;
 let i=-1;heads.forEach((h,n)=>{if(h.getBoundingClientRect().top<=146)i=n});
 if(scrollY>=max-2)i=heads.length-1;
 all('#toc a').forEach((a,j)=>a.classList.toggle('active',j===i));
}
function route(){
 const dest=location.hash.slice(1);
 const pos=document.getElementById(dest);
 if(dest==='top')window.scrollTo(0,0);
 else if(pos)pos.scrollIntoView({block:'start'});
 scrollStatus();
}
$('#toTop').onclick=e=>{e.preventDefault();window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})};
window.addEventListener('scroll',scrollStatus,{passive:true});
window.addEventListener('hashchange',route);window.addEventListener('resize',scrollStatus);
document.addEventListener('click',e=>{let a=e.target.closest('a[href^="#"]');if(a&&a.hash===location.hash&&a.id!=='toTop')setTimeout(route,0)});
route();
})();
