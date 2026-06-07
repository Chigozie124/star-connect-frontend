(function () {
  const grid = document.getElementById("grid");
  const search = document.getElementById("search");

  function t(key, fallback = "") {
    return window.SC_APP?.t?.(key, fallback) || fallback || key;
  }

  function esc(s) {
    return String(s || "").replace(/[&<>"']/g, m => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[m]));
  }

  function getLocalized(value) {
    const lang = window.SC_APP?.getLanguage?.() || "en";
    if (value && typeof value === "object" && !Array.isArray(value)) {
      return value[lang] || value.en || Object.values(value)[0] || "";
    }
    return value || "";
  }

  function setPageTitle() {
    document.title = t("celebsPageTitle", "Celebrities — Star Connect");
  }

  function render(list) {
    if (!grid) return;

    if (!list.length) {
      grid.innerHTML = `
        <div class="sc-cta">
          <h3>${esc(t("celebsNoResultsTitle", "No results"))}</h3>
          <p>${esc(t("celebsNoResultsLead", "Try another name or category."))}</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = list.map(c => `
      <a class="celeb-card" href="./celeb.html?id=${encodeURIComponent(c.id)}">
        ${c.image
          ? `<div class="celeb-img" style="background-image:url('${esc(c.image)}')"></div>`
          : `<div class="celeb-img celeb-avatar-fallback"><span>${esc(c.initials || "SC")}</span></div>`
        }
        <div class="celeb-info">
          <div class="celeb-name">${esc(c.name)}</div>
          <div class="celeb-cat">${esc(getLocalized(c.category))}</div>
          <div class="celeb-bio">${esc(getLocalized(c.bio))}</div>
          <div class="celeb-cta">${esc(t("celebsViewProfile", "View profile →"))}</div>
        </div>
      </a>
    `).join("");
  }

  function filter() {
    const q = (search?.value || "").trim().toLowerCase();
    const all = window.SC_DATA?.celebs || [];

    const list = !q ? all : all.filter(c =>
      String(c.name || "").toLowerCase().includes(q) ||
      String(getLocalized(c.category) || "").toLowerCase().includes(q) ||
      String(getLocalized(c.bio) || "").toLowerCase().includes(q)
    );

    render(list);
  }

  function init() {
    setPageTitle();
    render(window.SC_DATA?.celebs || []);
    search?.addEventListener("input", filter);

    window.addEventListener("sc:language-changed", () => {
      setPageTitle();
      filter();
    });
  }

  init();
})();