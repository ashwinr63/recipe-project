(function () {
  const root = document.querySelector("[data-print-root]");
  if (!root) return;

  const recipe = window.FoodPrep.getRecipe(window.FoodPrep.queryParam("id"));
  if (!recipe) {
    window.FoodPrep.replaceChildren(root, [
      window.FoodPrep.el("p", {}, [
        "Recipe not found. ",
        window.FoodPrep.el("a", { href: "recipes.html", text: "Back to recipes" }),
      ]),
    ]);
    return;
  }

  document.title = `Print · ${recipe.title}`;
  const total = window.FoodPrep.totalMinutes(recipe);
  const printButton = window.FoodPrep.el("button", {
    className: "btn btn-primary",
    type: "button",
    dataset: { print: "" },
    text: "Print",
  });

  window.FoodPrep.replaceChildren(root, [
    window.FoodPrep.el("div", { className: "print-actions" }, [
      printButton,
      window.FoodPrep.el("a", {
        className: "btn btn-ghost",
        href: window.FoodPrep.recipeHref(recipe.id, "recipe.html"),
        text: "Back to recipe",
      }),
    ]),
    window.FoodPrep.el("h1", { text: recipe.title }),
    window.FoodPrep.el("p", { text: recipe.summary }),
    window.FoodPrep.el("p", {}, [
      window.FoodPrep.el("strong", { text: "Prep" }),
      ` ${window.FoodPrep.formatMinutes(recipe.prepMinutes)} · `,
      window.FoodPrep.el("strong", { text: "Cook" }),
      ` ${window.FoodPrep.formatMinutes(recipe.cookMinutes)} · `,
      window.FoodPrep.el("strong", { text: "Total" }),
      ` ${window.FoodPrep.formatMinutes(total)} · `,
      window.FoodPrep.el("strong", { text: "Serves" }),
      ` ${recipe.servings} ${recipe.servingLabel}`,
    ]),
    window.FoodPrep.el("h2", { text: "Ingredients" }),
    window.FoodPrep.el(
      "ul",
      {},
      recipe.ingredients.map((item) =>
        window.FoodPrep.el("li", {
          text: window.FoodPrep.ingredientLabel(item, 1),
        })
      )
    ),
    window.FoodPrep.el("h2", { text: "Equipment" }),
    window.FoodPrep.el(
      "ul",
      {},
      recipe.equipment.map((item) => window.FoodPrep.el("li", { text: item }))
    ),
    window.FoodPrep.el("h2", { text: "Method" }),
    window.FoodPrep.el(
      "ol",
      {},
      recipe.steps.map((step) =>
        window.FoodPrep.el("li", {}, [
          window.FoodPrep.el("strong", { text: `${step.title}.` }),
          ` ${step.body}`,
        ])
      )
    ),
  ]);

  printButton.addEventListener("click", () => window.print());
})();
