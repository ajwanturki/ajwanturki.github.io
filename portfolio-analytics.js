/* Cloudflare Web Analytics — published hostname only; no Google Analytics. */
(() => {
  "use strict";
  const published = location.protocol === "https:" && location.hostname === "ajwanturki.github.io";
  const legacy = "ajwan-analytics-consent-v1";
  const pref = "ajwan-cloudflare-optout-v1";
  function optedOut() {
    try {
      const choice = localStorage.getItem(pref);
      return choice === "yes" || (choice !== "no" && localStorage.getItem(legacy) === "declined");
    } catch { return false; }
  }
  // Remove cookies left by this site's old Google Analytics integration.
  if (published) for (const name of ["_ga","_ga_83YQQF754Y"]) {
    document.cookie = name + "=; Max-Age=0; path=/; SameSite=Lax; Secure";
    document.cookie = name + "=; Max-Age=0; path=/; domain=" + location.hostname + "; SameSite=Lax; Secure";
  }
  if (published && !optedOut()) {
    const beacon = document.createElement("script");
    beacon.type = "module";
    beacon.src = "https://static.cloudflareinsights.com/beacon.min.js";
    beacon.setAttribute("data-cf-beacon", JSON.stringify({token:"7f2cf87476f243679e1a8c061a760d28"}));
    document.head.append(beacon);
  }
  function footer() {
    const target = document.querySelector("footer");
    if (!target || target.querySelector("[data-analytics-privacy]")) return;
    target.classList.add("ajwan-footer-v46");
    const link = document.createElement("a");
    link.href = "/analytics-privacy.html";
    link.setAttribute("data-analytics-privacy","");
    link.className = "text-btn";
    const labels = () => { link.textContent = document.documentElement.lang === "ar" ? "الخصوصية" : "Privacy"; };
    labels();
    target.append(link);
    new MutationObserver(labels).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded",footer,{once:true});
  else footer();
})();
