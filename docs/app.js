"use strict";
(() => {
  const root = document.documentElement;
  const theme = document.getElementById("theme-toggle");
  const preferred = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  let chosen = preferred;
  try {
    const value = localStorage.getItem("portfolio-theme");
    if (value === "dark" || value === "light") chosen = value;
  } catch (_) {}
  function setTheme(value) {
    root.dataset.theme = value;
    theme.textContent = value === "dark" ? "Light" : "Dark";
    theme.setAttribute("aria-label", value === "dark" ? "Switch to light theme" : "Switch to dark theme");
  }
  setTheme(chosen);
  theme.hidden = false;
  theme.addEventListener("click", () => {
    const value = root.dataset.theme === "dark" ? "light" : "dark";
    setTheme(value);
    try { localStorage.setItem("portfolio-theme", value); } catch (_) {}
  });
  const search = document.getElementById("credential-search");
  const issuer = document.getElementById("credential-issuer");
  const cards = Array.from(document.querySelectorAll(".credential-card"));
  const count = document.getElementById("credential-count");
  const empty = document.getElementById("no-results");
  const clear = document.getElementById("clear-filters");
  const normalize = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  function filter() {
    const query = normalize(search.value);
    let visible = 0;
    for (const card of cards) {
      const matches = (!issuer.value || card.dataset.issuer === issuer.value)
        && (!query || normalize(card.textContent).includes(query));
      card.hidden = !matches;
      if (matches) visible += 1;
    }
    count.textContent = visible + " of " + cards.length + " credentials";
    empty.hidden = visible !== 0;
  }
  document.getElementById("filters").hidden = cards.length === 0;
  search.addEventListener("input", filter);
  issuer.addEventListener("change", filter);
  clear.addEventListener("click", () => {
    search.value = "";
    issuer.value = "";
    filter();
    search.focus();
  });
  filter();
})();
