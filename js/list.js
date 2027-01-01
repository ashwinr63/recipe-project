(function () {
  const recipes = window.FOOD_PREP_RECIPES || [];
  const grid = document.querySelector("[data-recipe-grid]");
  const search = document.querySelector("#recipe-search");
  const chips = document.querySelector("[data-tag-filters]");
  const count = document.querySelector("[data-results-count]");
  const empty = document.querySelector("[data-empty-state]");
  if (!grid || !search || !chips) return;

  const tags = [...new Set(recipes.flatMap((recipe) => recipe.tags))].sort();
  const params = new URLSearchParams(window.location.search);
  let activeTag = params.get("tag") || "all";
  search.value = params.get("q") || "";

  const chipButtons = [
    window.FoodPrep.el("button", {
      className: "chip",
      type: "button",
      text: "All",
      dataset: { tag: "all" },
    }),
    ...tags.map((tag) =>
      window.FoodPrep.el("button", {
        className: "chip",
        type: "button",
        text: tag,
        dataset: { tag },
      })
    ),
  ];
  window.FoodPrep.replaceChildren(chips, chipButtons);

  function matches(recipe, query, tag) {
    const haystack = [
      recipe.title,
      recipe.summary,
      recipe.description,
      recipe.tags.join(" "),
      recipe.ingredients.map((item) => item.name).join(" "),
    ]
      .join(" ")
      .toLowerCase()
      .replace(/[\u2010-\u2015]/g, "-");
    const normalizedQuery = query.replace(/[\u2010-\u2015]/g, "-");
    const queryOk = !normalizedQuery || haystack.includes(normalizedQuery);
    const tagOk = tag === "all" || recipe.tags.includes(tag);
    return queryOk && tagOk;
  }

  function syncUrl(query, tag) {
    const next = new URLSearchParams();
    if (query) next.set("q", query);
    if (tag && tag !== "all") next.set("tag", tag);
    const suffix = next.toString() ? `?${next.toString()}` : "";
    history.replaceState(null, "", `recipes.html${suffix}`);
  }

  function render() {
    const query = search.value.trim().toLowerCase();
    const visible = recipes.filter((recipe) => matches(recipe, query, activeTag));
    chips.querySelectorAll(".chip").forEach((chip) => {
      chip.setAttribute("aria-pressed", String(chip.dataset.tag === activeTag));
    });
    window.FoodPrep.replaceChildren(
      grid,
      visible.map((recipe) => window.FoodPrep.cardElement(recipe))
    );
    count.textContent = `${visible.length} recipe${visible.length === 1 ? "" : "s"}`;
    empty.hidden = visible.length > 0;
    grid.hidden = visible.length === 0;
    syncUrl(search.value.trim(), activeTag);
  }

  chips.addEventListener("click", (event) => {
    const button = event.target.closest("[data-tag]");
    if (!button) return;
    activeTag = button.dataset.tag;
    render();
  });

  search.addEventListener("input", render);
  render();
})();
