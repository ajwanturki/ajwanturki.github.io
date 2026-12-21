/* On an explicit reload, start the homepage from the top.
   Preserve normal fragment links, fresh navigation, and Back/Forward. */
(() => {
  const nav = performance.getEntriesByType?.('navigation')?.[0];
  const isReload = nav ? nav.type === 'reload' : performance.navigation?.type === 1;
  if (!isReload) return;
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  if (location.hash) {
    history.replaceState(history.state, '', location.pathname + location.search);
  }
  const root = document.documentElement;
  const oldBehavior = root.style.scrollBehavior;
  root.style.scrollBehavior = 'auto';
  window.scrollTo(0, 0);
  window.addEventListener('pageshow', () => {
    window.scrollTo(0, 0);
    requestAnimationFrame(() => {
      window.scrollTo(0, 0);
      root.style.scrollBehavior = oldBehavior;
      if ('scrollRestoration' in history) history.scrollRestoration = 'auto';
    });
  }, { once: true });
})();
