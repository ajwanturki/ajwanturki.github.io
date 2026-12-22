/* Portfolio audience measurement: official hostname only, opt-in via footer privacy control, no automatic prompt, no advertising. */
(() => {
  "use strict";
  if (location.protocol !== "https:" || location.hostname !== "ajwanturki.github.io") return;
  const ID = "G-83YQQF754Y", KEY = "ajwan-analytics-consent-v1";
  const denied = {analytics_storage:"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"};
  const read = () => {try {return localStorage.getItem(KEY)} catch {return null}};
  const save = value => {try {localStorage.setItem(KEY,value)} catch {}};
  let choice = read(), started = false, blocked = false;
  window["ga-disable-" + ID] = choice !== "accepted";
  const once = new Set();
  const lang = () => document.documentElement.lang === "ar" ? "ar" : "en";
  const copy = (en,ar) => lang() === "ar" ? ar : en;
  const canonicalPath = () => location.pathname.replace(/\/index\.html$/, "/");
  const safeReferrer = () => {try {return document.referrer ? new URL(document.referrer).origin + "/" : ""}catch {return ""}};
  const safePage = () => location.origin + canonicalPath();
  function start(){
    if (started || blocked || choice !== "accepted") return;
    started = true; window["ga-disable-" + ID] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function(){window.dataLayer.push(arguments)};
    gtag("consent","default",denied);
    gtag("consent","update",{...denied,analytics_storage:"granted"});
    gtag("js",new Date());
    gtag("config",ID,{allow_google_signals:false,allow_ad_personalization_signals:false,
      send_page_view:false,page_location:safePage(),page_referrer:safeReferrer()});
    gtag("event","page_view",{page_location:safePage(),page_referrer:safeReferrer(),page_title:document.title});
    const tag=document.createElement("script"); tag.async=true;tag.src="https://www.googletagmanager.com/gtag/js?id="+ID;
    tag.referrerPolicy="origin";document.head.append(tag);
  }
  function event(name,params={},unique=false){
    if (!started || blocked || choice!=="accepted" || typeof window.gtag!=="function") return;
    const key=name+JSON.stringify(params);
    if(unique && once.has(key)) return;
    if(unique) once.add(key);
    gtag("event",name,{...params,language:lang(),page_location:safePage()});
  }
  // Use fixed event labels, never field values, clipboard contents, names, or contact URLs.
  const project = () => /^\/projects\/([a-z0-9-]+)\.html$/.exec(location.pathname)?.[1] || "";
  document.addEventListener("click",e=>{
    const target=e.target instanceof Element ? e.target.closest("a,button,[role=button]") : null;
    if(!target || target.closest("[data-analytics-ui]")) return;
    if (target.matches("#portfolioBooking,.booking-card,#bookingFallback,[data-cal-link]")) {event("meeting_click");return;}
    if (target.matches("#labCollapse,.hero-lab-invite")) {if(!target.matches("#labCollapse")||target.getAttribute("aria-expanded")==="true")event("lab_open",{},true);return;}
    if (target.closest("#labPanel,#labMenu") || target.matches("[data-labselect],[data-labchoice]")) {event("lab_interaction",{},true);return;}
    const slug=project();
    if(slug && target.closest(".ms-panel,.hr-live-panel,.muhayya-demo-gallery")) {event("dashboard_interaction",{project:slug},true);return;}
    if(target.matches("#lang,.language-switch")) {event("language_switch");return;}
    if(target.tagName!=="A") return;
    let url;try{url=new URL(target.getAttribute("href")||"",location.href)}catch{return}
    if(url.origin===location.origin){
      if(/\/cv\.html$/.test(url.pathname)) event("cv_view_click");
      else if(/\/Ajwan-Turki-CV\.pdf$/i.test(url.pathname)) event("cv_pdf_click");
      else if(/^\/projects\/[a-z0-9-]+\.html$/.test(url.pathname)&&!url.pathname.endsWith("/index.html")) event("project_open_click",{project:url.pathname.split("/").pop().replace(/\.html$/,"")});
    }else if(url.hostname==="github.com")event("github_click");
    else if(url.hostname==="www.linkedin.com"||url.hostname==="linkedin.com")event("linkedin_click");
  });
  document.addEventListener("change",e=>{
    const target=e.target;
    if(project()&&target instanceof Element&&target.closest(".ms-panel,.hr-live-panel,.muhayya-demo-gallery"))event("dashboard_interaction",{project:project()},true);
  });
  function clearCookies(){
    document.cookie.split(";").map(x=>x.split("=")[0].trim()).filter(x=>x==="_ga"||x.startsWith("_ga_")).forEach(name=>{
      document.cookie=name+"=; Max-Age=0; path=/; SameSite=Lax; Secure";
      document.cookie=name+"=; Max-Age=0; path=/; domain="+location.hostname+"; SameSite=Lax; Secure";
    });
  }
  function init(){
    const style=document.createElement("style");
    style.textContent=`
    .ajwan-analytics-box{position:fixed;inset-inline:16px;bottom:max(68px,calc(env(safe-area-inset-bottom) + 56px));z-index:1050;max-width:385px;margin-inline:auto;background:#fff;color:#202938;border:1px solid #d7dbe1;border-radius:16px;box-shadow:0 8px 30px #20293818;padding:15px;font-family:inherit;font-size:14px;line-height:1.6;text-align:start}
    .ajwan-analytics-box[hidden]{display:none!important}.ajwan-analytics-box h2{font:inherit!important;font-size:16px!important;font-weight:600!important;margin:0 0 6px!important;color:inherit!important}.ajwan-analytics-box p{font:inherit!important;margin:0 0 12px!important;color:#525c68!important}
    .ajwan-analytics-actions{display:flex;gap:8px}.ajwan-analytics-actions button{flex:1;min-height:44px;padding:8px 12px;border:1px solid #cfd4dc;border-radius:9px;font:inherit;cursor:pointer;background:#fff;color:#202938!important}
    .ajwan-analytics-actions button:first-child{background:#202938;color:white!important;border-color:#202938}.ajwan-analytics-box a{color:inherit;text-decoration:underline}.ajwan-analytics-setting{display:inline-block;margin:0;background:transparent;border:0;color:inherit;cursor:pointer;font:inherit;font-size:12px;text-decoration:underline;min-height:44px;white-space:nowrap}
    .ajwan-analytics-close{display:block;margin:10px 0 0 auto;background:transparent;border:0;color:#525c68!important;cursor:pointer;min-height:44px;font:inherit;text-decoration:underline}
    @media(min-width:750px){.ajwan-analytics-box{inset-inline-start:24px;inset-inline-end:auto;margin:0;width:385px;bottom:24px}}
    `;
    document.head.append(style);
    const box=document.createElement("section");box.className="ajwan-analytics-box";box.dataset.analyticsUi="";box.setAttribute("role","region");box.setAttribute("aria-labelledby","ajwan-analytics-title");box.id="ajwan-analytics-privacy";box.hidden=true;
    const h=document.createElement("h2");h.id="ajwan-analytics-title";
    const p=document.createElement("p"), info=document.createElement("a");info.href="https://policies.google.com/privacy";info.target="_blank";info.rel="noopener noreferrer";
    const actions=document.createElement("div");actions.className="ajwan-analytics-actions";
    const accept=document.createElement("button"), decline=document.createElement("button");accept.type=decline.type="button";actions.append(accept,decline);box.append(h,p,actions);document.body.append(box);
    const link=document.createElement("button");link.type="button";link.className="ajwan-analytics-setting";link.dataset.analyticsUi="";link.setAttribute("aria-controls",box.id);link.setAttribute("aria-expanded","false");(document.querySelector("footer")||document.body).append(link);
    const setOpen=open=>{box.hidden=!open;link.setAttribute("aria-expanded",String(open));};
    link.addEventListener("click",()=>{setOpen(box.hidden);if(!box.hidden)accept.focus()});
    const close=document.createElement("button");close.type="button";close.className="ajwan-analytics-close";box.append(close);close.addEventListener("click",()=>{setOpen(false);link.focus()});
    box.addEventListener("keydown",e=>{if(e.key==="Escape"){setOpen(false);link.focus()}});
    const labels=()=>{h.textContent=copy("Optional analytics","تحليلات اختيارية");p.textContent=copy("Help improve this portfolio by allowing Google Analytics to measure visits and interactions. No advertising; you can change your choice anytime. ","ساعدني في تحسين الموقع بالسماح لخدمة Google Analytics بقياس الزيارات والتفاعل. دون إعلانات، ويمكنك تغيير اختيارك في أي وقت. ");info.textContent=copy("Google privacy","خصوصية Google");p.append(info);accept.textContent=copy("Allow analytics","السماح");decline.textContent=copy("Decline","رفض");link.textContent=copy("Privacy","الخصوصية");close.textContent=copy("Close","إغلاق");};
    labels();new MutationObserver(labels).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
    accept.addEventListener("click",()=>{choice="accepted";blocked=false;save(choice);setOpen(false);link.focus();start()});
    decline.addEventListener("click",()=>{const reload=started;choice="declined";save(choice);blocked=true;window["ga-disable-"+ID]=true;clearCookies();setOpen(false);link.focus();if(reload)location.reload()});
    if(choice==="accepted")start();
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();
