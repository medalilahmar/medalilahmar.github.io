/* Moteur des pages projet : lit window.PROJECT (data.js du dossier) et construit la page. */
const UI={
en:{back:"← Projects",repo:"View repository",demo:"Live demo",report:"Read the report",role:"My role",period:"Period",overview:"Overview",objectives:"Objectives",architecture:"Architecture",steps:"How it works",results:"Results",learnings:"What I learned",shots:"Screenshots",prev:"Previous project",next:"Next project",rights:"Built with care."},
fr:{back:"← Projets",repo:"Voir le dépôt",demo:"Démo en ligne",report:"Lire le rapport",role:"Mon rôle",period:"Période",overview:"Présentation",objectives:"Objectifs",architecture:"Architecture",steps:"Fonctionnement",results:"Résultats",learnings:"Ce que j’ai appris",shots:"Captures d’écran",prev:"Projet précédent",next:"Projet suivant",rights:"Réalisé avec soin."}};
const ORDER=[["invisithreat","InvisiThreat DevSecOps-IA"],["cloudguard-siem","CloudGuard SIEM on AWS"],["private-cloud-openstack","Private Cloud — OpenStack"],["devops-automation","DevOps Automation"]];
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement,P=window.PROJECT||{};
let lang="en";
const tx=v=>v&&typeof v==="object"&&!Array.isArray(v)?(v[lang]||v.en||""):(v||"");
const list=(a,ord)=>a&&a.length?`<${ord?"ol":"ul"} class="list">${a.map(i=>`<li>${tx(i)}</li>`).join("")}</${ord?"ol":"ul"}>`:"";
const sec=(h,body)=>body?`<section class="p-section container rv"><h2>${h}</h2>${body}</section>`:"";
const fig=(s,alt)=>`<figure class="shot"><img src="${s.src||s}" alt="${tx(s.caption)||alt||P.title}" loading="lazy" data-zoom>${s.caption?`<figcaption>${tx(s.caption)}</figcaption>`:""}</figure>`;
function render(){
  const u=UI[lang],L=P.links||{},A=P.architecture||{},i=ORDER.findIndex(o=>o[1]===P.title);
  const btn=(h,l,c)=>h?`<a class="btn ${c||""}" href="${h}" target="_blank" rel="noopener noreferrer">${l} ↗</a>`:"";
  const facts=[[u.role,tx(P.role)],[u.period,tx(P.period)]].filter(f=>f[1]).map(f=>`<div><small>${f[0]}</small>${f[1]}</div>`).join("");
  const pn=i<0?"":(()=>{const p=ORDER[(i+3)%4],n=ORDER[(i+1)%4];return `<nav class="pn container rv"><a href="../${p[0]}/"><small>← ${u.prev}</small><strong>${p[1]}</strong></a><a class="next" href="../${n[0]}/"><small>${u.next} →</small><strong>${n[1]}</strong></a></nav>`})();
  $("#app").innerHTML=
   `<section class="p-hero container"><p class="crumb"><a href="../../#projects">${u.back}</a> / ${P.title}</p><p class="eyebrow">${tx(P.category)}</p><h1>${P.title}</h1><p class="lead">${tx(P.summary)}</p><div class="tags">${(P.tags||[]).map(x=>`<span>${x}</span>`).join("")}</div><div class="actions">${btn(L.repo,u.repo,"primary")}${btn(L.demo,u.demo)}${btn(L.report,u.report)}</div>${facts?`<div class="facts-row">${facts}</div>`:""}</section>`+
   sec(u.overview,tx(P.overview).split("\n\n").filter(Boolean).map(x=>`<p>${x}</p>`).join(""))+
   sec(u.objectives,list(P.objectives))+
   sec(u.architecture,(tx(A.text)?`<p>${tx(A.text)}</p>`:"")+(A.image?fig({src:A.image},tx(A.alt)):""))+
   sec(u.steps,list(P.steps,true))+
   sec(u.results,list(P.results))+
   sec(u.shots,P.screenshots&&P.screenshots.length?`<div class="gallery">${P.screenshots.map(s=>fig(s)).join("")}</div>`:"")+
   sec(u.learnings,list(P.learnings))+pn;
  $$(".rv").forEach((el,k)=>{el.style.setProperty("--d",(k%3)*.08+"s");io.observe(el)});
  $("#back").textContent=u.back;$("#rights").textContent=u.rights;
  document.title=P.title+" | Mohamed Ali Lahmar";
}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.1});
function setLanguage(l){lang=l;root.lang=l;try{localStorage.setItem("lang",l)}catch(e){}
  const b=$("#lang-toggle");b.textContent=l==="en"?"FR":"EN";b.setAttribute("aria-label",l==="en"?"Passer en français":"Switch to English");render()}
$("#lang-toggle").addEventListener("click",()=>setLanguage(lang==="en"?"fr":"en"));
const tb=$("#theme-toggle"),paint=()=>tb.textContent=root.dataset.theme==="light"?"☀":"☾";
tb.addEventListener("click",()=>{const x=root.dataset.theme==="light"?"dark":"light";root.dataset.theme=x;try{localStorage.setItem("theme",x)}catch(e){}paint()});paint();
$("#year").textContent=new Date().getFullYear();
// Agrandir une capture au clic
document.addEventListener("click",e=>{
  const im=e.target.closest("img[data-zoom]");
  if(im){const d=document.createElement("div");d.className="lightbox";d.innerHTML=`<img src="${im.src}" alt="${im.alt}">`;d.onclick=()=>d.remove();document.body.append(d)}
});
addEventListener("keydown",e=>{if(e.key==="Escape")$$(".lightbox").forEach(d=>d.remove())});
const hd=$(".site-header"),pg=$("#progress");
addEventListener("scroll",()=>{pg.style.width=(root.scrollTop/(root.scrollHeight-root.clientHeight)*100)+"%";hd.classList.toggle("scrolled",root.scrollTop>10)},{passive:true});
let saved=null;try{saved=localStorage.getItem("lang")}catch(e){}
setLanguage(saved||((navigator.language||"").toLowerCase().startsWith("fr")?"fr":"en"));