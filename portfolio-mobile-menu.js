/* Narrow screen navigation only. No handlers in the portfolio app, lab,
   analytics, dashboards or accessibility scripts are replaced. */
(() => {
  "use strict";
  const root = document.documentElement;
  const header = document.querySelector("body > .site-header");
  const row = header?.querySelector(".nav");
  const nav = row?.querySelector("nav");
  if (!row || !nav) return;
  const media = matchMedia("(max-width:730px)");
  const access = document.querySelector(".a11y-open");
  const home = document.body.classList.contains("portfolio-home");
  const button = document.createElement("button");
  button.type = "button";
  button.className = "aj-mobile-menu-button";
  const label = document.createElement("span");
  const symbol = document.createElement("span");
  symbol.className = "aj-mobile-menu-symbol";
  symbol.setAttribute("aria-hidden","true");
  button.append(label,symbol);
  nav.id ||= "aj-mobile-navigation";
  button.setAttribute("aria-controls",nav.id);
  button.setAttribute("aria-expanded","false");
  row.append(button);
  function translate() {
    const ar = root.lang === "ar";
    const open = button.getAttribute("aria-expanded") === "true";
    label.textContent = open ? (ar ? "إغلاق" : "Close") : (ar ? "القائمة" : "Menu");
    button.setAttribute("aria-label",open?(ar?"إغلاق القائمة":"Close menu"):(ar?"فتح القائمة":"Open menu"));
    nav.querySelectorAll("[data-mobile-en]").forEach(link => {
      link.textContent = ar ? link.dataset.mobileAr : link.dataset.mobileEn;
    });
  }
  function setOpen(open,restoreFocus=false) {
    const actual = Boolean(open && media.matches);
    button.setAttribute("aria-expanded",String(actual));
    root.classList.toggle("aj-mobile-menu-open",actual);
    translate();
    if (restoreFocus && media.matches) button.focus({preventScroll:true});
  }
  button.addEventListener("click",() => {
    const next = button.getAttribute("aria-expanded") !== "true";
    setOpen(next);
    if(next) nav.querySelector("a")?.focus({preventScroll:true});
  });
  header.addEventListener("click",e => {
    if (root.classList.contains("aj-mobile-menu-open") && e.target.closest("a,.a11y-open")) setOpen(false);
  });
  document.addEventListener("pointerdown",e => {
    if (root.classList.contains("aj-mobile-menu-open") && !header.contains(e.target)) setOpen(false);
  });
  document.addEventListener("keydown",e => {
    if (e.key === "Escape" && root.classList.contains("aj-mobile-menu-open")) {
      e.preventDefault();setOpen(false,true);
    }
  });
  const reset = () => {
    setOpen(false);
    // Home already manages the same control. For the other pages, place
    // the unchanged accessibility button in the header on small screens.
    if(!home && access) {
      if(media.matches) row.append(access);
      else document.body.append(access);
    }
  };
  if(media.addEventListener) media.addEventListener("change",reset);
  else media.addListener(reset);
  window.addEventListener("pageshow",reset);
  new MutationObserver(translate).observe(root,{attributes:true,attributeFilter:["lang","dir"]});
  translate();
  root.classList.add("aj-mobile-ready");
  reset();
})();
