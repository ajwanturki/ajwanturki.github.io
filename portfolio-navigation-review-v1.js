/* Local portfolio refinement; original project animations, lab, access and analytics remain in place. */
(() => {
  "use strict";
  const root=document.documentElement;
  const header=document.querySelector("body>.site-header");
  const row=header?.querySelector(".nav"), nav=row?.querySelector("nav");
  if(!row || !nav)return;
  const isHome=document.body.classList.contains("portfolio-home");
  const isCV=/\/cv\.html$/.test(location.pathname);
  const media=matchMedia("(max-width:730px)");
  const access=document.querySelector(".a11y-open");
  const links=[...nav.querySelectorAll("a[data-aj-nav]")];
  const sections=isHome?links.map(link=>[link,link.hash?document.getElementById(link.hash.slice(1)):null]).filter(pair=>pair[1]):[];
  function translate(){
    const ar=root.lang==="ar";
    nav.setAttribute("aria-label",ar?"التنقل الرئيسي":"Main navigation");
    links.forEach(link=>{link.textContent=ar?link.dataset.ajNavAr:link.dataset.ajNavEn});
  }
  function placeAccess(){
    if(!access||isHome)return; // home retains its existing accessibility controller.
    if(media.matches)row.append(access);else document.body.append(access);
  }
  function setCurrent(active){
    for(const a of links){
      a.classList.toggle("active",a===active);
      if(a===active)a.setAttribute("aria-current",isHome?"location":"page");
      else a.removeAttribute("aria-current");
    }
  }
  let awaiting=false;
  function update(){
    awaiting=false;
    if(!isHome){setCurrent(links.find(a=>a.dataset.ajNav===(isCV?"cv":"work")));return}
    const marker=header.getBoundingClientRect().bottom+Math.min(112,innerHeight*.14);
    // Highlight the actual section, including professional experience.
    const containing=[...document.querySelectorAll("main section[id]")].filter(e=>e.getBoundingClientRect().top<=marker&&e.getBoundingClientRect().bottom>marker).at(-1);
    let active=sections.find(([,s])=>s===containing)?.[0];
    if(innerHeight+window.scrollY>=root.scrollHeight-8&&window.scrollY>0)active=links.find(a=>a.dataset.ajNav==="contact");
    setCurrent(active);
  }
  function schedule(){if(!awaiting){awaiting=true;requestAnimationFrame(update)}}
  translate(); placeAccess();update();
  media.addEventListener?.("change",()=>{placeAccess();schedule()});
  window.addEventListener("scroll",schedule,{passive:true});
  window.addEventListener("resize",schedule,{passive:true});
  window.addEventListener("pageshow",()=>{placeAccess();schedule()});
  if("ResizeObserver" in window)new ResizeObserver(schedule).observe(document.body);
  new MutationObserver(()=>{translate();schedule()}).observe(root,{attributes:true,attributeFilter:["lang","dir"]});
})();
