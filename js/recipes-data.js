window.FOOD_PREP_RECIPES = [
  {
    id: "no-knead-baguettes",
    title: "No-Knead Baguettes",
    eyebrow: "Baking",
    summary:
      "Three fluffy baguettes made with a simple folding technique instead of labor-intensive kneading.",
    description:
      "This is the original Food Prep bake: a wet dough, a few folds, and a hot oven. The crust shatters, the crumb stays open, and the whole loaf is built around time rather than muscle.",
    story:
      "A good baguette does not need a stand mixer or an afternoon of kneading. Mix the dough until it looks shaggy, then fold it a few times so the gluten can organize itself. Rest between folds, shape gently, and bake until the crust is deep gold. The schedule below is the same one from the original recipe page, rewritten so you can actually cook from it.",
    quote: {
      text: "Poetry is an act of Peace. Peace goes into the making of a poem as flour goes into the making of the bread.",
      cite: "Pablo Neruda",
    },
    tags: ["bread", "baking", "vegetarian", "weekend"],
    featured: true,
    skill: "Medium",
    servings: 3,
    servingLabel: "loaves",
    prepMinutes: 40,
    cookMinutes: 30,
    restMinutes: 140,
    calories: 1670,
    image: {
      src: "img/gallery-a-960w.jpg",
      srcset:
        "img/gallery-a-480w.jpg 480w, img/gallery-a-960w.jpg 960w, img/gallery-a-1600w.jpg 1600w",
      alt: "Sliced no-knead baguettes on a wooden board, showing an open crumb",
    },
    ingredients: [
      { amount: 500, unit: "g", name: "bread flour" },
      { amount: 400, unit: "g", name: "cool water" },
      { amount: 10, unit: "g", name: "salt" },
      { amount: 7.5, unit: "g", name: "instant yeast" },
      { amount: null, unit: "", name: "extra flour, for dusting" },
    ],
    equipment: [
      "Large bowl",
      "Plastic wrap",
      "Baking sheet",
      "Bench scraper",
      "Thermometer",
    ],
    steps: [
      {
        title: "Mixing",
        body: "Stir the flour, water, salt, and yeast in a large bowl until no dry flour remains. The dough will look shaggy and sticky. Cover and rest for 20 minutes so the flour can hydrate.",
        image: {
          src: "img/mixing-ingredients-960w.jpg",
          srcset:
            "img/mixing-ingredients-480w.jpg 480w, img/mixing-ingredients-960w.jpg 960w, img/mixing-ingredients-1920w.jpg 1920w",
          alt: "Shaggy bread dough resting on a floured steel counter",
        },
        caption: "All the ingredients mixed to form a shaggy dough.",
      },
      {
        title: "Folding",
        body: "Wet your hands, lift one side of the dough, and fold it over itself. Turn the bowl and repeat until you have folded all the way around. Cover and rest 20 to 30 minutes, then fold again. The rest gives the gluten time to develop before you disturb it.",
        image: {
          src: "img/folding-dough-960w.jpg",
          srcset:
            "img/folding-dough-480w.jpg 480w, img/folding-dough-960w.jpg 960w, img/folding-dough-1920w.jpg 1920w",
          alt: "Hands folding bread dough on a floured wooden board",
        },
        caption: "Fold, rest, and fold again instead of kneading.",
      },
      {
        title: "Proofing",
        body: "Turn the dough onto a lightly floured surface and divide it into three pieces. Shape each piece into a loose log, cover, and proof until the dough looks puffy and holds a gentle dent.",
        image: {
          src: "img/proofing-960w.jpg",
          srcset:
            "img/proofing-480w.jpg 480w, img/proofing-960w.jpg 960w, img/proofing-1920w.jpg 1920w",
          alt: "A round of proofed dough dusted with flour on a wooden table",
        },
        caption: "Proof until the dough looks airy and relaxed.",
      },
      {
        title: "Baking",
        body: "Heat the oven to 230°C / 450°F with a baking sheet inside. Dust the loaves, score them, and bake for about 25 to 30 minutes until the crust is deep gold and the internal temperature is around 96°C / 205°F. Cool on a rack before slicing.",
        image: {
          src: "img/baked-baguettes-960w.jpg",
          srcset:
            "img/baked-baguettes-480w.jpg 480w, img/baked-baguettes-960w.jpg 960w, img/baked-baguettes-1920w.jpg 1920w",
          alt: "Stacked slices of baked baguette showing crust and crumb",
        },
        caption: "Delicious cut and stacked baguettes.",
      },
    ],
    schedule: [
      { start: "0:00", duration: "20 min", task: "Mix ingredients" },
      { start: "0:20", duration: "100 min", task: "Bulk rise" },
      { start: "2:00", duration: "30 min", task: "Fold and rest" },
      { start: "2:30", duration: "30 min", task: "Fold and rest" },
      { start: "3:00", duration: "30 min", task: "Proof" },
      { start: "3:30", duration: "30 min", task: "Bake" },
    ],
    result: {
      image: {
        src: "img/ready-to-eat-960w.jpg",
        srcset:
          "img/ready-to-eat-480w.jpg 480w, img/ready-to-eat-960w.jpg 960w, img/ready-to-eat-1920w.jpg 1920w",
        alt: "Two baguettes wrapped in paper and twine on a dark tray",
      },
      caption: "Two baguettes, wrapped up and ready to share.",
    },
  },
  {
    id: "baguette-sandwich",
    title: "Garden Baguette Sandwich",
    eyebrow: "Lunch",
    summary:
      "A crisp baguette packed with cheese, leaves, tomatoes, and a sharp mustard dressing.",
    description:
      "Use a leftover loaf from the no-knead bake, or any baguette with a crackly crust. The filling is simple on purpose so the bread stays the star.",
    story:
      "A sandwich is the fastest way to turn yesterday's baguette into lunch. Split the loaf, swipe on mustard, and layer cheese and vegetables so every bite has crunch.",
    tags: ["lunch", "sandwich", "quick"],
    featured: true,
    skill: "Easy",
    servings: 2,
    servingLabel: "sandwiches",
    prepMinutes: 15,
    cookMinutes: 0,
    restMinutes: 0,
    calories: 540,
    image: {
      src: "img/gallery-c-960w.jpg",
      srcset:
        "img/gallery-c-480w.jpg 480w, img/gallery-c-960w.jpg 960w, img/gallery-c-1600w.jpg 1600w",
      alt: "A baguette sandwich filled with cheese, lettuce, and cherry tomatoes",
    },
    ingredients: [
      { amount: 1, unit: "", name: "day-old baguette", plural: "day-old baguettes" },
      { amount: 80, unit: "g", name: "sliced cheese" },
      { amount: 2, unit: "cups", name: "lettuce or mixed leaves" },
      { amount: 8, unit: "", name: "cherry tomato, halved", plural: "cherry tomatoes, halved" },
      { amount: 2, unit: "tbsp", name: "Dijon mustard" },
      { amount: 1, unit: "tbsp", name: "olive oil" },
      { amount: null, unit: "", name: "salt and pepper, to taste" },
    ],
    equipment: ["Serrated knife", "Cutting board", "Small bowl"],
    steps: [
      {
        title: "Split the loaf",
        body: "Cut the baguette in half crosswise, then split each piece lengthwise without cutting all the way through.",
      },
      {
        title: "Dress the bread",
        body: "Stir the mustard and olive oil together. Spread a thin layer on both cut sides of the bread.",
      },
      {
        title: "Layer the filling",
        body: "Add cheese, leaves, and tomatoes. Season with salt and pepper, close the sandwich, and press gently so the filling holds.",
        image: {
          src: "img/gallery-c-960w.jpg",
          srcset:
            "img/gallery-c-480w.jpg 480w, img/gallery-c-960w.jpg 960w, img/gallery-c-1600w.jpg 1600w",
          alt: "Finished baguette sandwich on a wooden board",
        },
        caption: "Serve immediately while the crust is still crisp.",
      },
    ],
  },
  {
    id: "cheese-baguette-board",
    title: "Cheese and Baguette Board",
    eyebrow: "Sharing",
    summary:
      "Torn baguette, two cheeses, and a handful of blossoms for a board that takes ten minutes.",
    description:
      "This is a no-cook plate built around the same bread as the original bake. Choose one firm cheese and one soft cheese, then let people tear the loaf at the table.",
    story:
      "A board is less about cooking and more about contrast: crackly crust, creamy cheese, and something fresh on the side. It is the easiest recipe on the site and still feels like hosting.",
    tags: ["sharing", "appetizer", "quick"],
    featured: true,
    skill: "Easy",
    servings: 4,
    servingLabel: "people",
    prepMinutes: 10,
    cookMinutes: 0,
    restMinutes: 0,
    calories: 420,
    image: {
      src: "img/gallery-b-960w.jpg",
      srcset:
        "img/gallery-b-480w.jpg 480w, img/gallery-b-960w.jpg 960w, img/gallery-b-1600w.jpg 1600w",
      alt: "Torn baguette beside two wedges of cheese and white blossoms",
    },
    ingredients: [
      { amount: 1, unit: "", name: "baguette, torn into pieces" },
      { amount: 120, unit: "g", name: "firm cheese, such as aged cheddar" },
      { amount: 120, unit: "g", name: "soft cheese, such as bloomy rind" },
      { amount: 1, unit: "tbsp", name: "honey or jam, optional" },
      { amount: null, unit: "", name: "fresh herbs or blossoms, to garnish" },
    ],
    equipment: ["Cheese knife", "Serving board"],
    steps: [
      {
        title: "Bring the cheese up",
        body: "Take the cheese out of the fridge 20 minutes before serving if you have time. Cold cheese tastes muted.",
      },
      {
        title: "Tear the bread",
        body: "Tear the baguette into irregular pieces so the crust and crumb both show. Arrange them on one side of the board.",
      },
      {
        title: "Finish the board",
        body: "Add the cheeses, a small spoon of honey if you like, and a few herbs. Serve with a knife and let people help themselves.",
        image: {
          src: "img/gallery-b-960w.jpg",
          srcset:
            "img/gallery-b-480w.jpg 480w, img/gallery-b-960w.jpg 960w, img/gallery-b-1600w.jpg 1600w",
          alt: "Cheese and baguette arranged on a stone surface",
        },
        caption: "Keep the board loose so it looks abundant, not crowded.",
      },
    ],
  },
  {
    id: "garlic-butter-baguette",
    title: "Garlic Butter Baguette",
    eyebrow: "Side",
    summary:
      "A split baguette brushed with garlic butter and baked until the edges turn crisp.",
    description:
      "This is the weeknight version of the original loaf: start with a baked baguette, add garlic butter, and return it to the oven just long enough to toast.",
    story:
      "Garlic bread should taste like bread first. Use real butter, fresh garlic, and a hot oven so the cut faces crisp while the middle stays tender.",
    tags: ["side", "baking", "quick"],
    featured: false,
    skill: "Easy",
    servings: 4,
    servingLabel: "people",
    prepMinutes: 10,
    cookMinutes: 12,
    restMinutes: 0,
    calories: 310,
    image: {
      src: "img/baked-baguettes-960w.jpg",
      srcset:
        "img/baked-baguettes-480w.jpg 480w, img/baked-baguettes-960w.jpg 960w, img/baked-baguettes-1920w.jpg 1920w",
      alt: "Stacked slices of crusty baguette ready for garlic butter",
    },
    ingredients: [
      { amount: 1, unit: "", name: "baguette" },
      { amount: 60, unit: "g", name: "soft butter" },
      { amount: 2, unit: "", name: "garlic clove, grated", plural: "garlic cloves, grated" },
      { amount: 1, unit: "tbsp", name: "chopped parsley" },
      { amount: null, unit: "", name: "pinch of salt" },
    ],
    equipment: ["Small bowl", "Pastry brush", "Baking sheet"],
    steps: [
      {
        title: "Make the butter",
        body: "Mash the butter with garlic, parsley, and salt until evenly mixed.",
      },
      {
        title: "Split and spread",
        body: "Heat the oven to 200°C / 400°F. Split the baguette lengthwise and spread the garlic butter over both cut sides.",
      },
      {
        title: "Toast until golden",
        body: "Bake for 10 to 12 minutes until the edges are crisp and the butter has soaked in. Slice and serve warm.",
        image: {
          src: "img/baked-baguettes-960w.jpg",
          srcset:
            "img/baked-baguettes-480w.jpg 480w, img/baked-baguettes-960w.jpg 960w, img/baked-baguettes-1920w.jpg 1920w",
          alt: "Toasted baguette slices stacked on a board",
        },
        caption: "Serve while the crust still crackles.",
      },
    ],
  },
  {
    id: "overnight-bread-dough",
    title: "Overnight Bread Dough",
    eyebrow: "Baking",
    summary:
      "A slow, cool rise that uses the same flour, water, salt, and yeast as the baguettes.",
    description:
      "If you want baguette flavor without a same-day schedule, mix this dough at night and bake the next day. The long rest builds flavor and makes shaping easier.",
    story:
      "The original recipe is a same-day bake. This version keeps the same pantry ingredients and trades afternoon folds for an overnight rest in the fridge.",
    tags: ["bread", "baking", "vegetarian", "make-ahead"],
    featured: false,
    skill: "Medium",
    servings: 2,
    servingLabel: "loaves",
    prepMinutes: 20,
    cookMinutes: 30,
    restMinutes: 720,
    calories: 980,
    image: {
      src: "img/proofing-960w.jpg",
      srcset:
        "img/proofing-480w.jpg 480w, img/proofing-960w.jpg 960w, img/proofing-1920w.jpg 1920w",
      alt: "Proofed dough on a floured wooden table",
    },
    ingredients: [
      { amount: 500, unit: "g", name: "bread flour" },
      { amount: 380, unit: "g", name: "cool water" },
      { amount: 10, unit: "g", name: "salt" },
      { amount: 3, unit: "g", name: "instant yeast" },
      { amount: null, unit: "", name: "extra flour, for dusting" },
    ],
    equipment: ["Large bowl", "Plastic wrap", "Dutch oven or baking sheet"],
    steps: [
      {
        title: "Mix at night",
        body: "Stir flour, water, salt, and yeast into a shaggy dough. Cover and leave at room temperature for 30 minutes.",
        image: {
          src: "img/ingredients-960w.jpg",
          srcset:
            "img/ingredients-480w.jpg 480w, img/ingredients-960w.jpg 960w, img/ingredients-1920w.jpg 1920w",
          alt: "Flour, yeast, salt, and water measured for bread dough",
        },
        caption: "The same pantry ingredients as the original baguettes.",
      },
      {
        title: "Fold once, then chill",
        body: "Fold the dough over itself a few times, cover tightly, and refrigerate overnight, 8 to 12 hours.",
        image: {
          src: "img/folding-dough-960w.jpg",
          srcset:
            "img/folding-dough-480w.jpg 480w, img/folding-dough-960w.jpg 960w, img/folding-dough-1920w.jpg 1920w",
          alt: "Hands folding bread dough",
        },
      },
      {
        title: "Shape and bake",
        body: "The next day, let the dough sit at room temperature for an hour. Shape two loaves, proof until puffy, and bake at 230°C / 450°F for about 30 minutes.",
        image: {
          src: "img/proofing-960w.jpg",
          srcset:
            "img/proofing-480w.jpg 480w, img/proofing-960w.jpg 960w, img/proofing-1920w.jpg 1920w",
          alt: "Dough dusted with flour before baking",
        },
        caption: "Bake when the dough looks relaxed and airy.",
      },
    ],
  },
  {
    id: "wrapped-baguettes",
    title: "Wrapped Baguettes to Share",
    eyebrow: "Gift",
    summary:
      "Cool the loaves, wrap them in paper, and send them home with whoever came to dinner.",
    description:
      "This is less a new bake and more the last step of the original recipe: two baguettes, wrapped and ready to share. A little paper and twine turns leftovers into a gift.",
    story:
      "The original result photo is two wrapped loaves on a dark tray. If you bake three baguettes, keep one for dinner and wrap the others while they are fully cool so the crust stays crisp.",
    tags: ["bread", "sharing", "make-ahead"],
    featured: false,
    skill: "Easy",
    servings: 2,
    servingLabel: "loaves",
    prepMinutes: 10,
    cookMinutes: 0,
    restMinutes: 60,
    calories: 0,
    image: {
      src: "img/ready-to-eat-960w.jpg",
      srcset:
        "img/ready-to-eat-480w.jpg 480w, img/ready-to-eat-960w.jpg 960w, img/ready-to-eat-1920w.jpg 1920w",
      alt: "Two baguettes wrapped in paper and tied with twine",
    },
    ingredients: [
      { amount: 2, unit: "", name: "fully cooled baguette", plural: "fully cooled baguettes" },
      { amount: 2, unit: "", name: "sheet of parchment or baking paper", plural: "sheets of parchment or baking paper" },
      { amount: 2, unit: "", name: "length of kitchen twine", plural: "lengths of kitchen twine" },
    ],
    equipment: ["Cooling rack", "Scissors"],
    steps: [
      {
        title: "Cool completely",
        body: "Leave the baked baguettes on a rack for at least an hour. Wrapping warm bread traps steam and softens the crust.",
      },
      {
        title: "Wrap and tie",
        body: "Lay each loaf on a sheet of paper, fold the ends in, and roll it closed. Tie with twine and tuck in a short note if you are giving them away.",
        image: {
          src: "img/ready-to-eat-960w.jpg",
          srcset:
            "img/ready-to-eat-480w.jpg 480w, img/ready-to-eat-960w.jpg 960w, img/ready-to-eat-1920w.jpg 1920w",
          alt: "Wrapped baguettes ready to share",
        },
        caption: "Two baguettes, wrapped up and ready to share.",
      },
    ],
  },
];
