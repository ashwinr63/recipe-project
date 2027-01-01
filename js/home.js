(function () {
  const grid = document.querySelector("[data-featured-grid]");
  if (!grid || !window.FOOD_PREP_RECIPES) return;
  const featured = window.FOOD_PREP_RECIPES.filter((recipe) => recipe.featured);
  window.FoodPrep.replaceChildren(
    grid,
    featured.map((recipe) => window.FoodPrep.cardElement(recipe))
  );
})();
