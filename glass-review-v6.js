/* Official Cal.com element-click embed; direct booking is a fallback. */
(() => {
  const trigger = document.getElementById("portfolioBooking");
  const fallback = document.getElementById("bookingFallback");
  if (!trigger || !fallback) return;
  let ready = false;
  const fail = () => { fallback.hidden = false; };
  const timer = setTimeout(() => { if (!ready) fail(); }, 12000);
  // Before the SDK is available, offer the real booking link rather than
  // letting a visitor press a button that silently does nothing.
  trigger.addEventListener("click", (event) => {
    if (!ready) {
      event.preventDefault();
      event.stopImmediatePropagation();
      fail();
      fallback.focus();
    }
  }, true);
  (function (C, A, L) {
    let p = function (a, ar) { a.q.push(ar); };
    let d = C.document;
    C.Cal = C.Cal || function () {
      let cal = C.Cal; let ar = arguments;
      if (!cal.loaded) {
        cal.ns = {}; cal.q = cal.q || [];
        const script = d.createElement("script");
        script.src = A;
        script.addEventListener("load", () => {
          ready = true; clearTimeout(timer); fallback.hidden = true;
        }, {once: true});
        script.addEventListener("error", () => { clearTimeout(timer); fail(); }, {once: true});
        d.head.appendChild(script); cal.loaded = true;
      }
      if (ar[0] === L) {
        const api = function () { p(api, arguments); };
        const namespace = ar[1]; api.q = api.q || [];
        if (typeof namespace === "string") {
          cal.ns[namespace] = cal.ns[namespace] || api;
          p(cal.ns[namespace], ar); p(cal, ["initNamespace", namespace]);
        } else p(cal, ar);
        return;
      }
      p(cal, ar);
    };
  })(window, "https://app.cal.com/embed/embed.js", "init");
  Cal("init", "30min", {origin:"https://app.cal.com"});
  // No forwarding of arbitrary portfolio URL parameters to the provider.
  Cal.ns["30min"]("ui", {"theme":"light","cssVarsPerTheme":{"light":{"cal-brand":"#902B3B"}},"hideEventTypeDetails":true,"layout":"month_view"});
  // Start warming the booking embed before the visitor clicks.
  let warmed = false;
  let observer;
  const warm = () => {
    if (warmed) return;
    try {
      const link = trigger.getAttribute("data-cal-link");
      const config = JSON.parse(trigger.getAttribute("data-cal-config") || "{}");
      const api = window.Cal?.ns?.[trigger.getAttribute("data-cal-namespace")];
      if (!link || typeof api !== "function") return;
      api("preload", {calLink: link, config});
      warmed = true;
      observer?.disconnect();
    } catch (_) { /* Existing click and fallback remain available. */ }
  };
  if ("IntersectionObserver" in window) {
    observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) warm();
    }, {rootMargin: "700px 0px"});
    observer.observe(trigger);
  }
  trigger.addEventListener("pointerenter", warm, {once:true});
  trigger.addEventListener("focus", warm, {once:true});
  const schedule = () => ("requestIdleCallback" in window)
    ? requestIdleCallback(warm, {timeout:1800}) : setTimeout(warm, 650);
  if (document.readyState === "complete") schedule();
  else window.addEventListener("load", schedule, {once:true});

})();
