(function () {
  const root = document.querySelector("[data-recipe-root]");
  if (!root) return;

  const recipe = window.FoodPrep.getRecipe(window.FoodPrep.queryParam("id"));
  if (!recipe) {
    window.FoodPrep.replaceChildren(root, [
      window.FoodPrep.el("section", { className: "not-found wrap" }, [
        window.FoodPrep.el("h1", { text: "Recipe not found" }),
        window.FoodPrep.el("p", { text: "That recipe is not in the Food Prep collection." }),
        window.FoodPrep.el("p", {}, [
          window.FoodPrep.el("a", {
            className: "btn btn-primary",
            href: "recipes.html",
            text: "Browse recipes",
          }),
        ]),
      ]),
    ]);
    document.title = "Recipe not found · Food Prep";
    return;
  }

  document.title = `${recipe.title} · Food Prep`;
  const storageKey = `food-prep-checked:${recipe.id}`;
  let servings = recipe.servings;
  let checked = new Set();
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) || "[]");
    if (Array.isArray(stored)) {
      checked = new Set(stored.map(Number).filter((value) => Number.isInteger(value)));
    }
  } catch {
    checked = new Set();
  }

  function metaPill(text) {
    return window.FoodPrep.el("span", { className: "meta-pill", text });
  }

  function render() {
    const scale = servings / recipe.servings;
    const total = window.FoodPrep.totalMinutes(recipe);

    const hero = window.FoodPrep.el("section", { className: "detail-hero wrap" }, [
      window.FoodPrep.imageEl(recipe.image, {
        sizes: "(max-width: 960px) 100vw, 50vw",
        width: "960",
        height: "720",
      }),
      window.FoodPrep.el("div", {}, [
        window.FoodPrep.el("p", { className: "eyebrow", text: recipe.eyebrow }),
        window.FoodPrep.el("h1", { text: recipe.title }),
        window.FoodPrep.el("p", { className: "lede", text: recipe.description }),
        window.FoodPrep.el("div", { className: "detail-meta" }, [
          metaPill(`Prep ${window.FoodPrep.formatMinutes(recipe.prepMinutes)}`),
          metaPill(`Cook ${window.FoodPrep.formatMinutes(recipe.cookMinutes)}`),
          metaPill(`Total ${window.FoodPrep.formatMinutes(total)}`),
          metaPill(recipe.skill),
        ]),
        window.FoodPrep.el("div", { className: "detail-actions" }, [
          window.FoodPrep.el("a", {
            className: "btn btn-primary",
            href: window.FoodPrep.recipeHref(recipe.id, "print.html"),
            text: "Print recipe",
          }),
          window.FoodPrep.el("a", {
            className: "btn btn-ghost",
            href: "recipes.html",
            text: "All recipes",
          }),
        ]),
      ]),
    ]);

    const ingredientItems = recipe.ingredients.map((item, index) => {
      const id = `ingredient-${index}`;
      const isChecked = checked.has(index);
      return window.FoodPrep.el(
        "li",
        { className: `ingredient-item${isChecked ? " is-checked" : ""}` },
        [
          window.FoodPrep.el("input", {
            id,
            type: "checkbox",
            dataset: { ingredient: String(index) },
            checked: isChecked,
          }),
          window.FoodPrep.el("label", { for: id }, [
            window.FoodPrep.el("span", {
              text: window.FoodPrep.ingredientLabel(item, scale),
            }),
          ]),
        ]
      );
    });

    const aside = window.FoodPrep.el("aside", { className: "panel" }, [
      window.FoodPrep.el("h2", { text: "Ingredients" }),
      window.FoodPrep.el("div", { className: "servings-control" }, [
        window.FoodPrep.el("button", {
          type: "button",
          dataset: { servings: "-1" },
          "aria-label": "Decrease servings",
          text: "−",
        }),
        window.FoodPrep.el("strong", {
          dataset: { servingsLabel: "" },
          text: `${servings} ${recipe.servingLabel}`,
        }),
        window.FoodPrep.el("button", {
          type: "button",
          dataset: { servings: "1" },
          "aria-label": "Increase servings",
          text: "+",
        }),
      ]),
      window.FoodPrep.el("ul", { className: "ingredient-list" }, ingredientItems),
      window.FoodPrep.el("h3", { text: "Equipment" }),
      window.FoodPrep.el(
        "ul",
        { className: "equipment-list" },
        recipe.equipment.map((item) => window.FoodPrep.el("li", { text: item }))
      ),
    ]);

    const storyChildren = [
      window.FoodPrep.el("h2", { text: "Story" }),
      window.FoodPrep.el("p", { text: recipe.story }),
    ];
    if (recipe.quote) {
      storyChildren.push(
        window.FoodPrep.el("blockquote", {}, [
          window.FoodPrep.el("p", { text: recipe.quote.text }),
          window.FoodPrep.el("footer", { text: `— ${recipe.quote.cite}` }),
        ])
      );
    }

    const steps = recipe.steps.map((step) => {
      const children = [
        window.FoodPrep.el("h3", { text: step.title }),
        window.FoodPrep.el("p", { text: step.body }),
      ];
      if (step.image) {
        children.push(
          window.FoodPrep.imageEl(step.image, {
            sizes: "(max-width: 960px) 100vw, 60vw",
            loading: "lazy",
          })
        );
      }
      if (step.caption) {
        children.push(window.FoodPrep.el("p", { className: "caption", text: step.caption }));
      }
      return window.FoodPrep.el("li", { className: "step-card" }, children);
    });

    const mainChildren = [
      window.FoodPrep.el("section", { className: "panel" }, storyChildren),
      window.FoodPrep.el("section", { className: "stack-gap" }, [
        window.FoodPrep.el("h2", { text: "Method" }),
        window.FoodPrep.el("ol", { className: "step-list" }, steps),
      ]),
    ];

    if (recipe.schedule) {
      const rows = recipe.schedule.map((row) =>
        window.FoodPrep.el("tr", {}, [
          window.FoodPrep.el("td", { text: row.start }),
          window.FoodPrep.el("td", { text: row.duration }),
          window.FoodPrep.el("td", { text: row.task }),
        ])
      );
      mainChildren.push(
        window.FoodPrep.el("section", { className: "panel stack-gap" }, [
          window.FoodPrep.el("h2", { text: "Schedule" }),
          window.FoodPrep.el("table", { className: "schedule-table" }, [
            window.FoodPrep.el("thead", {}, [
              window.FoodPrep.el("tr", {}, [
                window.FoodPrep.el("th", { text: "Start" }),
                window.FoodPrep.el("th", { text: "Duration" }),
                window.FoodPrep.el("th", { text: "Task" }),
              ]),
            ]),
            window.FoodPrep.el("tbody", {}, rows),
          ]),
        ])
      );
    }

    if (recipe.result) {
      mainChildren.push(
        window.FoodPrep.el("section", { className: "result-block" }, [
          window.FoodPrep.el("h2", { text: "Result" }),
          window.FoodPrep.imageEl(recipe.result.image, {
            sizes: "(max-width: 960px) 100vw, 60vw",
            loading: "lazy",
          }),
          window.FoodPrep.el("p", {
            className: "caption",
            text: recipe.result.caption,
          }),
        ])
      );
    }

    window.FoodPrep.replaceChildren(root, [
      window.FoodPrep.el("article", {}, [
        hero,
        window.FoodPrep.el("section", { className: "detail-layout wrap" }, [
          aside,
          window.FoodPrep.el("div", {}, mainChildren),
        ]),
      ]),
    ]);
  }

  root.addEventListener("click", (event) => {
    const servingsButton = event.target.closest("[data-servings]");
    if (servingsButton) {
      const next = servings + Number(servingsButton.dataset.servings);
      servings = Math.min(12, Math.max(1, next));
      render();
    }
  });

  root.addEventListener("change", (event) => {
    const box = event.target.closest("[data-ingredient]");
    if (!box) return;
    const index = Number(box.dataset.ingredient);
    if (box.checked) checked.add(index);
    else checked.delete(index);
    localStorage.setItem(storageKey, JSON.stringify([...checked]));
    box.closest(".ingredient-item").classList.toggle("is-checked", box.checked);
  });

  render();
})();
