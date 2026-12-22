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
  // Match the actual visible headings, rather than the section padding.
  const sections=isHome?[...document.querySelectorAll("main > section[id]")].map(section=>({
    section, heading:section.querySelector("h1,h2")||section,
    link:links.find(a=>a.hash==="#"+section.id)||null
  })):[];
  function translate(){
    const ar=root.lang==="ar";
    nav.setAttribute("aria-label",ar?"التنقل الرئيسي":"Main navigation");
    links.forEach(link=>{link.textContent=ar?link.dataset.ajNavAr:link.dataset.ajNavEn});
  }
  function placeAccess(){
    if(!access||isHome)return; // home retains its existing accessibility controller.
    if(media.matches)row.append(access);else document.body.append(access);
  }
  let lastActive;
  function setCurrent(active){
    active=active||null;
    if(lastActive===active)return;
    lastActive=active;
    for(const a of links){
      a.classList.toggle("active",a===active);
      if(a===active)a.setAttribute("aria-current",isHome?"location":"page");
      else a.removeAttribute("aria-current");
    }
  }
  let awaiting=false, locked=null;
  function resumeTracking(){
    if(locked){locked=null;schedule()}
  }
  function selectAnchor(hash){
    if(!isHome)return;
    const item=sections.find(s=>hash==="#"+s.section.id);
    if(!item){resumeTracking();return}
    locked=item;setCurrent(item.link);
  }
  function update(){
    awaiting=false;
    if(!isHome){setCurrent(links.find(a=>a.dataset.ajNav===(isCV?"cv":"work")));return}
    if(locked){setCurrent(locked.link);return}
    if(window.scrollY<=2){setCurrent(null);return}
    // Highlight as soon as a small, readable part of the next heading enters
    // the visible viewport. Keep that section selected until the next heading.
    // Safari's browser toolbars can change visualViewport during scrolling.
    const vv=window.visualViewport;
    const bottom=vv?vv.offsetTop+vv.height:innerHeight;
    const top=header.getBoundingClientRect().bottom;
    const marker=Math.max(top+1,bottom-24);
    let active=null;
    for(const item of sections){
      const rect=item.heading.getBoundingClientRect();
      if(rect.height>0&&rect.width>0&&rect.top<=marker)active=item.link;
    }
    if(innerHeight+window.scrollY>=root.scrollHeight-8&&window.scrollY>0)active=links.find(a=>a.dataset.ajNav==="contact");
    setCurrent(active);
  }
  function schedule(){if(!awaiting){awaiting=true;requestAnimationFrame(update)}}
  translate(); placeAccess();
  selectAnchor(location.hash);
  update();
  if(isHome){
    document.addEventListener("click",e=>{
      const a=e.target.closest?.("a[href]");
      if(!a||e.defaultPrevented||e.button>0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
      if(a.origin===location.origin&&a.pathname===location.pathname&&a.hash)selectAnchor(a.hash);
    });
    window.addEventListener("hashchange",()=>{selectAnchor(location.hash);schedule()});
    window.addEventListener("wheel",resumeTracking,{passive:true});
    window.addEventListener("touchmove",resumeTracking,{passive:true});
    document.addEventListener("pointerdown",e=>{
      if(e.clientX>=root.clientWidth||e.clientX<0)resumeTracking();
    },{passive:true});
    document.addEventListener("click",e=>{
      if(e.target.closest?.("#top,button[data-lab]"))resumeTracking();
    },true);
    window.addEventListener("keydown",e=>{
      if(["ArrowUp","ArrowDown","PageUp","PageDown","Home","End"," "].includes(e.key)&&!e.target.closest?.("input,textarea,select,button,[contenteditable]"))resumeTracking();
    });
  }
  media.addEventListener?.("change",()=>{placeAccess();schedule()});
  window.addEventListener("scroll",schedule,{passive:true});
  window.addEventListener("resize",schedule,{passive:true});
  window.visualViewport?.addEventListener("resize",schedule,{passive:true});
  window.visualViewport?.addEventListener("scroll",schedule,{passive:true});
  window.addEventListener("pageshow",()=>{placeAccess();schedule()});
  if("ResizeObserver" in window)new ResizeObserver(schedule).observe(document.body);
  new MutationObserver(()=>{translate();schedule()}).observe(root,{attributes:true,attributeFilter:["lang","dir"]});
})();
