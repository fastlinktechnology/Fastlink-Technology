/* Runs before the page shows, so the saved dark or light look appears at once */
try {
  if (localStorage.getItem("fl-theme") === "dark") document.documentElement.dataset.theme = "dark";
} catch (e) {}
/* names the page's own address as the official one, wherever the site is hosted */ {
  const l = document.createElement("link");
  l.rel = "canonical";
  l.href = location.origin + location.pathname.replace(/index\.html$/, "");
  document.head.append(l);
}
