/* Open the lab before the native anchor navigation, including on small screens. */
(() => {
  const link = document.querySelector('.hero-lab-invite');
  const toggle = document.getElementById('labCollapse');
  if (!link || !toggle) return;
  link.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (toggle.getAttribute('aria-expanded') === 'false') toggle.click();
  });
})();
