// Initial catalogue, moved from lib/storefront/catalog.js. Prices are whole
// dollars here; the seed converts them to cents. `sizes` become product_stock rows.
//
// Photography is from Unsplash (https://unsplash.com/license). Each product has
// one photograph; the gallery adds close-up crops of it (`zoom` scales the image
// about `origin`, `position` is the object-position of the 4:5 cover crop).

// Same URL as lib/storefront/unsplash.js (no `@/` alias outside Next). It must
// match `images.remotePatterns` in next.config.mjs exactly.
const unsplash = (id) => `https://images.unsplash.com/photo-${id}?fm=jpg&fit=max&w=2400&q=80`;

export const CATEGORIES = [
  { slug: "coats", name: "Coats" },
  { slug: "shirts", name: "Shirts" },
  { slug: "trousers", name: "Trousers" },
  { slug: "shoes", name: "Shoes" },
  { slug: "knitwear", name: "Knitwear" },
  { slug: "bags", name: "Bags" },
  { slug: "tailoring", name: "Tailoring" },
  { slug: "accessories", name: "Accessories" },
];

const clothingSizes = (stock) => ["XS", "S", "M", "L", "XL"].map((label, i) => ({ label, stock: stock[i] }));
const shoeSizes = (stock) => ["39", "40", "41", "42", "43", "44", "45"].map((label, i) => ({ label, stock: stock[i] }));
const oneSize = (stock) => [{ label: "One size", stock }];

// Newest first: the seed staggers created_at so "New arrivals" keeps this order.
export const PRODUCTS = [
  {
    slug: "brushed-wool-overcoat",
    name: "Brushed wool overcoat",
    category: "coats",
    price: 1450,
    badge: "New",
    description:
      "A single-breasted overcoat cut long and easy through the body, in a brushed virgin wool that is dense enough to keep out the cold and soft enough to wear over knitwear.",
    details: ["Relaxed fit, falls below the knee", "Notch lapels, three-button front", "Welt pockets, single back vent", "Half-lined in cupro"],
    composition: "Shell: 90% virgin wool, 10% cashmere. Lining: 100% cupro.",
    care: "Dry clean only. Brush after wear and hang on a shaped hanger.",
    origin: "Made in Italy",
    colors: [
      { name: "Camel", swatch: "#b08865" },
      { name: "Charcoal", swatch: "#3b3b3b" },
      { name: "Black", swatch: "#111111" },
    ],
    sizes: clothingSizes([2, 6, 0, 4, 1]),
    images: [
      { src: unsplash("1619603364904-c0498317e145"), alt: "Model wearing the camel brushed wool overcoat over a turtleneck", position: "50% 35%" },
      { src: unsplash("1619603364904-c0498317e145"), alt: "Close-up of the overcoat's horn buttons", zoom: 2.6, origin: "40% 62%" },
      { src: unsplash("1619603364904-c0498317e145"), alt: "Close-up of the notch lapel", zoom: 2.4, origin: "34% 40%" },
    ],
  },
  {
    slug: "cotton-poplin-shirt",
    name: "Cotton poplin shirt",
    category: "shirts",
    price: 372,
    compareAt: 620,
    description:
      "A crisp shirt in a fine two-ply cotton poplin with a soft semi-spread collar. Clean enough for tailoring, easy enough to wear open over a T-shirt.",
    details: ["Regular fit", "Semi-spread collar", "Mother-of-pearl buttons", "Single-button barrel cuffs"],
    composition: "100% cotton.",
    care: "Machine wash at 30°C. Iron while slightly damp.",
    origin: "Made in Portugal",
    colors: [
      { name: "White", swatch: "#f4f4f2" },
      { name: "Pale blue", swatch: "#c9d8e6" },
    ],
    sizes: clothingSizes([0, 3, 8, 7, 2]),
    images: [
      { src: unsplash("1603252109303-2751441dd157"), alt: "White and pale blue cotton poplin shirts on wooden hangers" },
      { src: unsplash("1603252109303-2751441dd157"), alt: "Close-up of the button placket", zoom: 3, origin: "40% 100%" },
      { src: unsplash("1603252109303-2751441dd157"), alt: "Close-up of the pale blue shirt beneath", zoom: 2, origin: "85% 65%" },
    ],
  },
  {
    slug: "cotton-twill-trousers",
    name: "Cotton twill trousers",
    category: "trousers",
    price: 690,
    badge: "Online only",
    description:
      "A slim, tapered trouser in a garment-dyed cotton twill that softens and fades gently with wear. Finished with a cropped length that sits cleanly above the ankle.",
    details: ["Slim, tapered fit", "Mid rise", "Slant side pockets, back welt pockets", "Cropped length; inside leg 72 cm in M"],
    composition: "98% cotton, 2% elastane.",
    care: "Machine wash at 30°C inside out. Do not tumble dry.",
    origin: "Made in Portugal",
    colors: [
      { name: "Khaki", swatch: "#a8956b" },
      { name: "Navy", swatch: "#1f2a3d" },
    ],
    sizes: clothingSizes([1, 2, 2, 1, 0]),
    images: [
      { src: unsplash("1473966968600-fa801b869a1a"), alt: "Model wearing khaki cotton twill trousers", position: "50% 50%" },
      { src: unsplash("1473966968600-fa801b869a1a"), alt: "Close-up of the cotton twill at the knee", zoom: 2.4, origin: "40% 50%" },
      { src: unsplash("1473966968600-fa801b869a1a"), alt: "Close-up of the waistband and pocket", zoom: 2.4, origin: "35% 30%" },
    ],
  },
  {
    slug: "leather-monk-strap-shoes",
    name: "Leather monk-strap shoes",
    category: "shoes",
    price: 850,
    description:
      "Double monk-strap shoes built on a refined almond last, in a hand-burnished calf leather that deepens in colour with polish and wear.",
    details: ["Double monk strap with brushed buckles", "Goodyear-welted leather sole", "Leather lining", "True to size"],
    composition: "Upper and lining: 100% calf leather. Sole: leather.",
    care: "Polish with a neutral cream. Use cedar shoe trees between wears.",
    origin: "Made in Spain",
    colors: [{ name: "Tan", swatch: "#8a5232" }],
    sizes: shoeSizes([0, 0, 0, 0, 0, 0, 0]),
    images: [
      { src: unsplash("1533867617858-e7b97e060509"), alt: "Tan leather double monk-strap shoes on a wooden floor", position: "70% 50%", zoom: 1.7, origin: "70% 40%" },
      { src: unsplash("1533867617858-e7b97e060509"), alt: "Close-up of the brushed buckles", zoom: 3.2, origin: "85% 38%" },
      { src: unsplash("1533867617858-e7b97e060509"), alt: "Close-up of the burnished toe", zoom: 3, origin: "55% 40%" },
    ],
  },
  {
    slug: "wool-intarsia-sweater",
    name: "Wool intarsia sweater",
    category: "knitwear",
    price: 980,
    badge: "New",
    description:
      "A cropped crewneck knitted with a bold chevron intarsia in undyed ecru and cognac wool. Slightly boxy, with dropped shoulders and deep ribbed cuffs.",
    details: ["Relaxed, cropped fit", "Crew neck, dropped shoulders", "Intarsia knit by hand-operated machines", "Ribbed hem and cuffs"],
    composition: "100% merino wool.",
    care: "Hand wash cold or dry clean. Dry flat.",
    origin: "Made in Scotland",
    colors: [
      { name: "Ecru / Cognac", swatch: "#c9874a" },
      { name: "Ecru / Black", swatch: "#2a2a2a" },
      { name: "Ecru / Navy", swatch: "#24304a" },
      { name: "Ecru / Moss", swatch: "#5d6247" },
    ],
    sizes: clothingSizes([3, 5, 9, 6, 4]),
    images: [
      { src: unsplash("1475180098004-ca77a66827be"), alt: "Model wearing the ecru and cognac intarsia sweater by a lake" },
      { src: unsplash("1475180098004-ca77a66827be"), alt: "Close-up of the chevron intarsia", zoom: 2.6, origin: "40% 40%" },
      { src: unsplash("1475180098004-ca77a66827be"), alt: "Close-up of the ribbed cuff", zoom: 2.6, origin: "42% 58%" },
    ],
  },
  {
    slug: "leather-satchel",
    name: "Leather satchel",
    category: "bags",
    price: 840,
    compareAt: 1200,
    description:
      "A compact satchel in pebbled calf leather with twin buckle straps and a rolled top handle. Carries the essentials by hand or across the body.",
    details: ["Twin buckle closure", "Rolled top handle and detachable shoulder strap", "Interior slip pocket", "W 26 × H 19 × D 9 cm"],
    composition: "Pebbled calf leather. Lining: cotton.",
    care: "Wipe with a soft dry cloth. Store stuffed, in its dust bag.",
    origin: "Made in Italy",
    colors: [{ name: "Dove grey", swatch: "#8f8c8a" }],
    sizes: oneSize(2),
    images: [
      { src: unsplash("1605733513597-a8f8341084e6"), alt: "Dove grey pebbled leather satchel" },
      { src: unsplash("1605733513597-a8f8341084e6"), alt: "Close-up of the brass buckles", zoom: 3, origin: "62% 60%" },
      { src: unsplash("1605733513597-a8f8341084e6"), alt: "Close-up of the rolled top handle", zoom: 3, origin: "50% 24%" },
    ],
  },
  {
    slug: "linen-blend-blazer",
    name: "Linen blend blazer",
    category: "tailoring",
    price: 1150,
    description:
      "A softly constructed blazer in a cool linen and wool blend, with a wide peak lapel and a long, relaxed line. Wear it as a suit with the matching trouser or on its own.",
    details: ["Relaxed fit", "Peak lapels, single-button front", "Patch pockets", "Unlined for a soft drape"],
    composition: "55% linen, 45% virgin wool.",
    care: "Dry clean only. Steam to release creases.",
    origin: "Made in Italy",
    colors: [
      { name: "Ivory", swatch: "#ece6d8" },
      { name: "Sand", swatch: "#cdb994" },
    ],
    sizes: clothingSizes([2, 4, 3, 0, 0]),
    images: [
      { src: unsplash("1571513722275-4b41940f54b8"), alt: "Model wearing the ivory linen blend blazer", position: "50% 40%" },
      { src: unsplash("1571513722275-4b41940f54b8"), alt: "Close-up of the peak lapel", zoom: 2.4, origin: "62% 45%" },
      { src: unsplash("1571513722275-4b41940f54b8"), alt: "Close-up of the sleeve and cuff", zoom: 2.4, origin: "55% 72%" },
    ],
  },
  {
    slug: "checked-wool-scarf",
    name: "Checked wool scarf",
    category: "accessories",
    price: 290,
    description:
      "A generous scarf in a lightweight lambswool, woven with a tonal check and finished with hand-twisted fringing.",
    details: ["200 × 70 cm", "Hand-twisted fringe", "Brushed for a soft hand"],
    composition: "100% lambswool.",
    care: "Hand wash cold or dry clean. Dry flat.",
    origin: "Made in Scotland",
    colors: [
      { name: "Brown check", swatch: "#5a4636" },
      { name: "Grey check", swatch: "#77777a" },
      { name: "Navy check", swatch: "#263048" },
      { name: "Camel check", swatch: "#b28d66" },
      { name: "Black check", swatch: "#1c1c1c" },
    ],
    sizes: oneSize(14),
    images: [
      { src: unsplash("1520903920243-00d872a2d1c9"), alt: "Checked wool scarf worn loosely over a dark coat" },
      { src: unsplash("1520903920243-00d872a2d1c9"), alt: "Close-up of the woven check", zoom: 2.4, origin: "60% 22%" },
      { src: unsplash("1520903920243-00d872a2d1c9"), alt: "Close-up of the scarf's drape", zoom: 2.2, origin: "25% 10%" },
    ],
  },
];
