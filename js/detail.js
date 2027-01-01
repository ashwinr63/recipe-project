(function () {
  const root = document.querySelector("[data-recipe-root]");
  if (!root) return;

  const recipe = window.FoodPrep.getRecipe(window.FoodPrep.queryParam("id"));
  if (!recipe) {
    root.innerHTML = `
      <section class="not-found wrap">
        <h1>Recipe not found</h1>
        <p>That recipe is not in the Food Prep collection.</p>
        <p><a class="btn btn-primary" href="recipes.html">Browse recipes</a></p>
      </section>
    `;
    document.title = "Recipe not found · Food Prep";
    return;
  }

  document.title = `${recipe.title} · Food Prep`;
  const storageKey = `food-prep-checked:${recipe.id}`;
  let servings = recipe.servings;
  let checked = new Set(JSON.parse(localStorage.getItem(storageKey) || "[]"));

  function ingredientText(item, scale) {
    return window.FoodPrep.ingredientLabel(item, scale);
  }

  function render() {
    const scale = servings / recipe.servings;
    const total = window.FoodPrep.totalMinutes(recipe);
    root.innerHTML = `
      <article>
        <section class="detail-hero wrap">
          <img src="${recipe.image.src}" srcset="${recipe.image.srcset}" sizes="(max-width: 960px) 100vw, 50vw" alt="${window.FoodPrep.escapeHtml(recipe.image.alt)}" width="960" height="720">
          <div>
            <p class="eyebrow">${window.FoodPrep.escapeHtml(recipe.eyebrow)}</p>
            <h1>${window.FoodPrep.escapeHtml(recipe.title)}</h1>
            <p class="lede">${window.FoodPrep.escapeHtml(recipe.description)}</p>
            <div class="detail-meta">
              <span class="meta-pill">Prep ${window.FoodPrep.formatMinutes(recipe.prepMinutes)}</span>
              <span class="meta-pill">Cook ${window.FoodPrep.formatMinutes(recipe.cookMinutes)}</span>
              <span class="meta-pill">Total ${window.FoodPrep.formatMinutes(total)}</span>
              <span class="meta-pill">${window.FoodPrep.escapeHtml(recipe.skill)}</span>
            </div>
            <div class="detail-actions">
              <a class="btn btn-primary" href="print.html?id=${encodeURIComponent(recipe.id)}">Print recipe</a>
              <a class="btn btn-ghost" href="recipes.html">All recipes</a>
            </div>
          </div>
        </section>
        <section class="detail-layout wrap">
          <aside class="panel">
            <h2>Ingredients</h2>
            <div class="servings-control">
              <button type="button" data-servings="-1" aria-label="Decrease servings">−</button>
              <strong data-servings-label>${servings} ${window.FoodPrep.escapeHtml(recipe.servingLabel)}</strong>
              <button type="button" data-servings="1" aria-label="Increase servings">+</button>
            </div>
            <ul class="ingredient-list">
              ${recipe.ingredients
                .map((item, index) => {
                  const id = `ingredient-${index}`;
                  const isChecked = checked.has(index);
                  return `
                    <li class="ingredient-item${isChecked ? " is-checked" : ""}">
                      <input id="${id}" type="checkbox" data-ingredient="${index}" ${isChecked ? "checked" : ""}>
                      <label for="${id}"><span>${window.FoodPrep.escapeHtml(ingredientText(item, scale))}</span></label>
                    </li>
                  `;
                })
                .join("")}
            </ul>
            <h3>Equipment</h3>
            <ul class="equipment-list">
              ${recipe.equipment.map((item) => `<li>${window.FoodPrep.escapeHtml(item)}</li>`).join("")}
            </ul>
          </aside>
          <div>
            <section class="panel">
              <h2>Story</h2>
              <p>${window.FoodPrep.escapeHtml(recipe.story)}</p>
              ${
                recipe.quote
                  ? `<blockquote><p>${window.FoodPrep.escapeHtml(recipe.quote.text)}</p><footer>— ${window.FoodPrep.escapeHtml(recipe.quote.cite)}</footer></blockquote>`
                  : ""
              }
            </section>
            <section style="margin-top:1.2rem">
              <h2>Method</h2>
              <ol class="step-list">
                ${recipe.steps
                  .map(
                    (step) => `
                      <li class="step-card">
                        <h3>${window.FoodPrep.escapeHtml(step.title)}</h3>
                        <p>${window.FoodPrep.escapeHtml(step.body)}</p>
                        ${
                          step.image
                            ? `<img src="${step.image.src}" srcset="${step.image.srcset}" sizes="(max-width: 960px) 100vw, 60vw" alt="${window.FoodPrep.escapeHtml(step.image.alt)}" loading="lazy">`
                            : ""
                        }
                        ${step.caption ? `<p class="caption">${window.FoodPrep.escapeHtml(step.caption)}</p>` : ""}
                      </li>
                    `
                  )
                  .join("")}
              </ol>
            </section>
            ${
              recipe.schedule
                ? `<section class="panel" style="margin-top:1.2rem">
                    <h2>Schedule</h2>
                    <table class="schedule-table">
                      <thead>
                        <tr><th>Start</th><th>Duration</th><th>Task</th></tr>
                      </thead>
                      <tbody>
                        ${recipe.schedule
                          .map(
                            (row) =>
                              `<tr><td>${row.start}</td><td>${row.duration}</td><td>${window.FoodPrep.escapeHtml(row.task)}</td></tr>`
                          )
                          .join("")}
                      </tbody>
                    </table>
                  </section>`
                : ""
            }
            ${
              recipe.result
                ? `<section class="result-block">
                    <h2>Result</h2>
                    <img src="${recipe.result.image.src}" srcset="${recipe.result.image.srcset}" sizes="(max-width: 960px) 100vw, 60vw" alt="${window.FoodPrep.escapeHtml(recipe.result.image.alt)}" loading="lazy">
                    <p class="caption">${window.FoodPrep.escapeHtml(recipe.result.caption)}</p>
                  </section>`
                : ""
            }
          </div>
        </section>
      </article>
    `;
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
