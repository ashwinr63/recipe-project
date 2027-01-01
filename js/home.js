(function () {
  const grid = document.querySelector("[data-featured-grid]");
  if (!grid || !window.FOOD_PREP_RECIPES) return;
  const featured = window.FOOD_PREP_RECIPES.filter((recipe) => recipe.featured);
  grid.innerHTML = featured.map(window.FoodPrep.cardMarkup).join("");
})();
