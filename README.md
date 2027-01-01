# Food Prep

Food Prep is a static recipe site built around the original no-knead baguette bake. The old single-page demo is now a small collection: a home page with featured recipes, a searchable list, data-driven recipe pages, and a print-friendly view.

Live demo: [https://ashwinr63-recipe-project.netlify.app/](https://ashwinr63-recipe-project.netlify.app/)

## Features

- Home page with the original baguette story and featured recipes
- Recipe list with search and tag filters
- Recipe detail pages with prep/cook time, servings, ingredient checkboxes, equipment, and method
- Servings scaler that updates ingredient quantities
- Print-friendly recipe view
- Bundled local recipe data, so the site works with no backend and no API keys
- Responsive layout for desktop, tablet, and mobile

## Stack

- HTML, CSS, and vanilla JavaScript
- Local JSON-style recipe data in `js/recipes-data.js`
- Original Food Prep photos in `img/`
- Netlify static hosting from the repo root

## Run locally

```bash
npm run build
python3 -m http.server 4173
```

Then open [http://127.0.0.1:4173](http://127.0.0.1:4173).

You can also open the source files directly after `npm run build` by serving the repo root. The production build writes the same static files to `dist/`.

## Deploy

Netlify settings are in `netlify.toml`:

- Base directory: `/`
- Build command: `npm run build`
- Publish directory: `dist`

The site is public. There is no login or password gate.

## Screenshots

### Home

![Food Prep home page on desktop](screenshots/home-desktop.jpg)

![Food Prep home page on mobile](screenshots/home-mobile.jpg)

### Recipes

![Recipe list on desktop](screenshots/recipes-desktop.jpg)

![Recipe list on mobile](screenshots/recipes-mobile.jpg)

### Recipe detail

![No-knead baguette recipe on desktop](screenshots/recipe-desktop.jpg)

![No-knead baguette recipe on mobile](screenshots/recipe-mobile.jpg)

## What changed from the original demo

The original site was a single baguette page with placeholder copy, a broken Twitter icon path, mismatched HTML, and a desktop layout locked to a narrow column. This version keeps the baguette recipe, schedule, folding method, and photos, and rebuilds the surrounding site so every page works on small and large screens.
