// Set one favicon explicitly; avoid ambiguous media-filtered icon selection.
(() => {
  const icon = document.getElementById("ajwan-favicon");
  if (!icon || typeof window.matchMedia !== "function") return;
  const preference = window.matchMedia("(prefers-color-scheme: dark)");
  const update = () => {
    const href = preference.matches ? icon.dataset.dark : icon.dataset.light;
    if (icon.getAttribute("href") !== href) icon.setAttribute("href", href);
  };
  update();
  if (preference.addEventListener) preference.addEventListener("change", update);
  else if (preference.addListener) preference.addListener(update);
})();
