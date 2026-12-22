/* Cloudflare Web Analytics — published hostname only; no Google Analytics. */
(() => {
  "use strict";
  if (location.protocol !== "https:" || location.hostname !== "ajwanturki.github.io") return;
  const legacy = "ajwan-analytics-consent-v1";
  const pref = "ajwan-cloudflare-optout-v1";
  function optedOut() {
    try {
      const choice = localStorage.getItem(pref);
      return choice === "yes" || (choice !== "no" && localStorage.getItem(legacy) === "declined");
    } catch { return false; }
  }
  // Remove cookies left by this site's old Google Analytics integration.
  for (const name of ["_ga","_ga_83YQQF754Y"]) {
    document.cookie = name + "=; Max-Age=0; path=/; SameSite=Lax; Secure";
    document.cookie = name + "=; Max-Age=0; path=/; domain=" + location.hostname + "; SameSite=Lax; Secure";
  }
  if (!optedOut()) {
    const beacon = document.createElement("script");
    beacon.type = "module";
    beacon.src = "https://static.cloudflareinsights.com/beacon.min.js";
    beacon.setAttribute("data-cf-beacon", JSON.stringify({token:"7f2cf87476f243679e1a8c061a760d28"}));
    document.head.append(beacon);
  }
  function footer() {
    const target = document.querySelector("footer");
    if (!target || target.querySelector("[data-analytics-privacy]")) return;
    const link = document.createElement("a");
    link.href = "/analytics-privacy.html";
    link.setAttribute("data-analytics-privacy","");
    link.className = "text-btn";
    link.style.cssText = "font:inherit;font-size:12px;color:inherit;text-decoration:underline;white-space:nowrap";
    const labels = () => { link.textContent = document.documentElement.lang === "ar" ? "الخصوصية" : "Privacy"; };
    labels();
    target.append(link);
    new MutationObserver(labels).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded",footer,{once:true});
  else footer();
})();
