(function () {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");
  if (toggle && nav) {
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
  }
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

window.FoodPrep.el = function el(tag, attrs, children) {
  const node = document.createElement(tag);
  if (attrs) {
    Object.entries(attrs).forEach(([key, value]) => {
      if (value == null || value === false) return;
      if (key === "className") {
        node.className = value;
        return;
      }
      if (key === "text") {
        node.textContent = value;
        return;
      }
      if (key === "dataset" && typeof value === "object") {
        Object.entries(value).forEach(([dataKey, dataValue]) => {
          node.dataset[dataKey] = String(dataValue);
        });
        return;
      }
      if (value === true) {
        node.setAttribute(key, "");
        return;
      }
      node.setAttribute(key, String(value));
    });
  }
  const list = children == null ? [] : Array.isArray(children) ? children : [children];
  list.forEach((child) => {
    if (child == null || child === false) return;
    node.append(child.nodeType ? child : document.createTextNode(String(child)));
  });
  return node;
};

window.FoodPrep.safeAssetUrl = function safeAssetUrl(url) {
  const value = String(url || "").trim();
  if (!value || value.includes(":") || value.startsWith("//") || value.includes("..")) {
    return "";
  }
  return value;
};

window.FoodPrep.safeSrcset = function safeSrcset(srcset) {
  const value = String(srcset || "").trim();
  if (!value) return "";
  const parts = value.split(",").map((part) => part.trim()).filter(Boolean);
  const safe = parts.every((part) => {
    const [url] = part.split(/\s+/);
    return Boolean(window.FoodPrep.safeAssetUrl(url));
  });
  return safe ? value : "";
};

window.FoodPrep.imageEl = function imageEl(image, extra) {
  if (!image) return null;
  const src = window.FoodPrep.safeAssetUrl(image.src);
  if (!src) return null;
  const attrs = {
    src,
    alt: image.alt || "",
    ...(extra || {}),
  };
  const srcset = window.FoodPrep.safeSrcset(image.srcset);
  if (srcset) attrs.srcset = srcset;
  return window.FoodPrep.el("img", attrs);
};

window.FoodPrep.recipeHref = function recipeHref(id, page) {
  return `${page}?id=${encodeURIComponent(id)}`;
};

window.FoodPrep.cardElement = function cardElement(recipe) {
  const total = window.FoodPrep.totalMinutes(recipe);
  const media = window.FoodPrep.el("div", { className: "card-media" }, [
    window.FoodPrep.imageEl(recipe.image, {
      sizes: "(max-width: 760px) 100vw, 33vw",
      width: "960",
      height: "720",
      loading: "lazy",
    }),
  ]);
  const body = window.FoodPrep.el("div", { className: "card-body" }, [
    window.FoodPrep.el("p", { className: "eyebrow", text: recipe.eyebrow }),
    window.FoodPrep.el("h3", { text: recipe.title }),
    window.FoodPrep.el("p", { text: recipe.summary }),
    window.FoodPrep.el("div", { className: "card-meta" }, [
      window.FoodPrep.el("span", {
        className: "meta-pill",
        text: window.FoodPrep.formatMinutes(total),
      }),
      window.FoodPrep.el("span", {
        className: "meta-pill",
        text: `${recipe.servings} ${recipe.servingLabel}`,
      }),
      window.FoodPrep.el("span", { className: "meta-pill", text: recipe.skill }),
    ]),
  ]);
  return window.FoodPrep.el(
    "a",
    {
      className: "recipe-card",
      href: window.FoodPrep.recipeHref(recipe.id, "recipe.html"),
    },
    [media, body]
  );
};

window.FoodPrep.replaceChildren = function replaceChildren(node, children) {
  node.replaceChildren(...(children || []).filter(Boolean));
};
