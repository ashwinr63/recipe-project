(function () {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");
  if (!toggle || !nav) return;

  const setOpen = (open) => {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  };

  toggle.addEventListener("click", () => {
    setOpen(!nav.classList.contains("is-open"));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setOpen(false);
  });
})();

window.FoodPrep = window.FoodPrep || {};

window.FoodPrep.formatMinutes = function formatMinutes(total) {
  if (!total) return "0 min";
  const hours = Math.floor(total / 60);
  const minutes = total % 60;
  if (hours && minutes) return `${hours} hr ${minutes} min`;
  if (hours) return `${hours} hr`;
  return `${minutes} min`;
};

window.FoodPrep.totalMinutes = function totalMinutes(recipe) {
  return (recipe.prepMinutes || 0) + (recipe.cookMinutes || 0) + (recipe.restMinutes || 0);
};

window.FoodPrep.getRecipe = function getRecipe(id) {
  return (window.FOOD_PREP_RECIPES || []).find((recipe) => recipe.id === id);
};

window.FoodPrep.queryParam = function queryParam(name) {
  return new URLSearchParams(window.location.search).get(name);
};

window.FoodPrep.escapeHtml = function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
};

window.FoodPrep.formatAmount = function formatAmount(amount, scale) {
  if (amount == null) return "";
  const value = amount * scale;
  const rounded = Math.round(value * 100) / 100;
  const whole = Math.trunc(rounded);
  const fraction = Math.round((rounded - whole) * 100) / 100;
  const glyphs = { 0.25: "¼", 0.5: "½", 0.75: "¾" };
  if (glyphs[fraction]) return whole ? `${whole}${glyphs[fraction]}` : glyphs[fraction];
  if (Number.isInteger(rounded)) return String(rounded);
  return String(Math.round(rounded * 10) / 10);
};

window.FoodPrep.ingredientLabel = function ingredientLabel(item, scale) {
  const amount = window.FoodPrep.formatAmount(item.amount, scale);
  const scaled = item.amount == null ? null : item.amount * scale;
  const name = scaled != null && scaled !== 1 && item.plural ? item.plural : item.name;
  return [amount, item.unit, name].filter(Boolean).join(" ");
};

window.FoodPrep.cardMarkup = function cardMarkup(recipe) {
  const total = window.FoodPrep.totalMinutes(recipe);
  return `
    <a class="recipe-card" href="recipe.html?id=${encodeURIComponent(recipe.id)}">
      <div class="card-media">
        <img src="${recipe.image.src}" srcset="${recipe.image.srcset}" sizes="(max-width: 760px) 100vw, 33vw" alt="${window.FoodPrep.escapeHtml(recipe.image.alt)}" width="960" height="720" loading="lazy">
      </div>
      <div class="card-body">
        <p class="eyebrow">${window.FoodPrep.escapeHtml(recipe.eyebrow)}</p>
        <h3>${window.FoodPrep.escapeHtml(recipe.title)}</h3>
        <p>${window.FoodPrep.escapeHtml(recipe.summary)}</p>
        <div class="card-meta">
          <span class="meta-pill">${window.FoodPrep.formatMinutes(total)}</span>
          <span class="meta-pill">${recipe.servings} ${window.FoodPrep.escapeHtml(recipe.servingLabel)}</span>
          <span class="meta-pill">${window.FoodPrep.escapeHtml(recipe.skill)}</span>
        </div>
      </div>
    </a>
  `;
};
