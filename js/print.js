(function () {
  const root = document.querySelector("[data-print-root]");
  if (!root) return;

  const recipe = window.FoodPrep.getRecipe(window.FoodPrep.queryParam("id"));
  if (!recipe) {
    root.innerHTML = `<p>Recipe not found. <a href="recipes.html">Back to recipes</a></p>`;
    return;
  }

  document.title = `Print · ${recipe.title}`;
  const total = window.FoodPrep.totalMinutes(recipe);
  root.innerHTML = `
    <div class="print-actions">
      <button class="btn btn-primary" type="button" data-print>Print</button>
      <a class="btn btn-ghost" href="recipe.html?id=${encodeURIComponent(recipe.id)}">Back to recipe</a>
    </div>
    <h1>${window.FoodPrep.escapeHtml(recipe.title)}</h1>
    <p>${window.FoodPrep.escapeHtml(recipe.summary)}</p>
    <p><strong>Prep</strong> ${window.FoodPrep.formatMinutes(recipe.prepMinutes)} · <strong>Cook</strong> ${window.FoodPrep.formatMinutes(recipe.cookMinutes)} · <strong>Total</strong> ${window.FoodPrep.formatMinutes(total)} · <strong>Serves</strong> ${recipe.servings} ${window.FoodPrep.escapeHtml(recipe.servingLabel)}</p>
    <h2>Ingredients</h2>
    <ul>
      ${recipe.ingredients
        .map((item) => {
          return `<li>${window.FoodPrep.escapeHtml(window.FoodPrep.ingredientLabel(item, 1))}</li>`;
        })
        .join("")}
    </ul>
    <h2>Equipment</h2>
    <ul>
      ${recipe.equipment.map((item) => `<li>${window.FoodPrep.escapeHtml(item)}</li>`).join("")}
    </ul>
    <h2>Method</h2>
    <ol>
      ${recipe.steps
        .map((step) => `<li><strong>${window.FoodPrep.escapeHtml(step.title)}.</strong> ${window.FoodPrep.escapeHtml(step.body)}</li>`)
        .join("")}
    </ol>
  `;

  root.querySelector("[data-print]")?.addEventListener("click", () => window.print());
})();
