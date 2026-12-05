// Sample storefront content for the homepage. It stands in for the catalogue and
// CMS until those exist. Photography is from Unsplash (free under the Unsplash
// License, https://unsplash.com/license); swap any `image` for a path under
// /public or another allowed remote URL. With no image, the slot shows a
// labelled placeholder at the correct crop.

import { unsplash } from "@/lib/storefront/unsplash";

export const ANNOUNCEMENT = "Complimentary shipping and returns on every order";

export const PRIMARY_NAV = [
  { label: "New in", href: "/shop/new-in" },
  { label: "Clothing", href: "/shop/clothing" },
  { label: "Shoes", href: "/shop/shoes" },
  { label: "Bags", href: "/shop/bags" },
  { label: "Accessories", href: "/shop/accessories" },
  { label: "Journal", href: "/journal" },
];

// Art-directed: a portrait shot below 768px, a landscape one above.
// width/height are the 2400px-capped source sizes.
export const HERO = {
  eyebrow: "Autumn / Winter",
  title: "The quiet season",
  body: "Brushed wools, soft tailoring and leather made to soften with wear.",
  cta: { label: "Shop the collection", href: "/shop/new-in" },
  secondary: { label: "View the lookbook", href: "/journal/the-quiet-season" },
  mobile: { src: unsplash("1584273143981-41c073dfe8f8"), width: 2400, height: 3600 },
  desktop: { src: unsplash("1445205170230-053b83016050"), width: 2400, height: 1600 },
};

export const CATEGORIES = [
  { label: "Coats", href: "/shop/coats", image: unsplash("1525450824786-227cbef70703") },
  { label: "Knitwear", href: "/shop/knitwear", image: unsplash("1558769132-cb1aea458c5e") },
  { label: "Trousers", href: "/shop/trousers", image: unsplash("1506629082955-511b1aa562c8") },
  { label: "Shoes", href: "/shop/shoes", image: unsplash("1608256246200-53e635b5b65f") },
  { label: "Bags", href: "/shop/bags", image: unsplash("1622560480605-d83c853bc5c3") },
];

// Products live in lib/storefront/catalog.js.

export const CAMPAIGNS = [
  {
    eyebrow: "Knitwear",
    title: "Soft structure",
    cta: { label: "Shop knitwear", href: "/shop/knitwear" },
    image: unsplash("1523381210434-271e8be1f52b"),
  },
  {
    eyebrow: "Footwear",
    title: "Made to be worn in",
    cta: { label: "Shop shoes", href: "/shop/shoes" },
    image: unsplash("1614252235316-8c857d38b5f4"),
  },
];

export const STORY = {
  eyebrow: "Our approach",
  title: "Fewer pieces, made slowly",
  body: "Every Aureve piece starts with the cloth. We work with a small group of mills and workshops in Italy and Portugal, cut in limited runs, and finish by hand where it matters. The result is clothing that holds its shape and earns its place.",
  cta: { label: "Read about our makers", href: "/journal/our-makers" },
  images: [
    { src: unsplash("1490481651871-ab68de25d43d"), alt: "Linen and cotton pieces hanging on wooden hangers" },
    { src: unsplash("1558171813-4c088753af8f"), alt: "A pale blue shirt draped over a chair" },
  ],
};

export const JOURNAL = [
  {
    slug: "the-quiet-season",
    category: "Lookbook",
    title: "The quiet season",
    href: "/journal/the-quiet-season",
    date: "2026-10-02",
    image: unsplash("1485968579580-b6d095142e6e"),
    excerpt: "Brushed wools, soft tailoring and leather, photographed in the low light of early autumn.",
    body: [
      "Autumn / Winter begins with restraint. We cut fewer styles this season and spent the extra time on the cloth: brushed wools that hold their shape, linen blends washed until they drape, and leather tanned slowly enough to soften from the first wear.",
      "The palette stays close to the ground. Camel, oat, bark and ink, with the occasional wash of pale blue. Every piece is meant to sit with the others, so a coat bought this year still works with a shirt bought three years ago.",
      "We photographed the collection over two grey mornings, in daylight only. Nothing was retouched beyond what the camera saw, because the point of the season is what the cloth does in ordinary light.",
    ],
  },
  {
    slug: "first-store",
    category: "Stores",
    title: "Our first store, one year on",
    href: "/journal/first-store",
    date: "2026-09-11",
    image: unsplash("1441984904996-e0b6ba687e04"),
    excerpt: "A year of fittings, repairs and long conversations about cloth.",
    body: [
      "When we opened the store we expected a place to sell clothes. What we got was a place to look after them. Most weeks, as many people come in to have a hem taken up or a button replaced as to buy something new.",
      "That changed how we think about the collection. We now cut with repair in mind: extra seam allowance in the coats, spare buttons sewn inside the lining, and trims that can be replaced without unpicking the garment.",
      "The next year is about the same small things. A longer fitting room, a quieter rail, and the same instruction to the team: take your time with whoever walks in.",
    ],
  },
  {
    slug: "wool-care",
    category: "Care",
    title: "How to keep wool for a lifetime",
    href: "/journal/wool-care",
    date: "2026-08-20",
    image: unsplash("1434389677669-e08b4cac3105"),
    excerpt: "Brush it, rest it, air it. Wool asks for very little, and rewards it.",
    body: [
      "Wool is a self-cleaning fibre. Most of what it needs is time: hang a coat after wearing it and let it breathe for a day before it goes back in the wardrobe. Odours and light creases leave on their own.",
      "Use a soft clothes brush along the grain to lift dust and keep the surface even. Knitwear should be folded, never hung, and rested between wears so the fibres can recover their shape.",
      "When it does need washing, wash it rarely and by hand, in cool water with a wool detergent. Press the water out in a towel, never wring, and dry flat. Treated this way, a good wool piece will outlast most things you own.",
    ],
  },
];

export const MAKERS = {
  eyebrow: "Our makers",
  title: "The people behind the cloth",
  lead: "Every Aureve piece passes through a small number of hands. We work with the same mills and workshops year after year, visit them each season, and cut in limited runs so nothing is made twice over what is needed.",
  image: unsplash("1490481651871-ab68de25d43d"),
  workshops: [
    { name: "Biella wool mill", place: "Piedmont, Italy", craft: "Brushed and felted wools", body: "A family mill that has woven wool in the Biella valley for four generations, using soft mountain water for finishing." },
    { name: "Porto tailoring atelier", place: "Porto, Portugal", craft: "Coats and tailoring", body: "A workshop of twenty cutters and finishers who still set sleeves and canvas collars by hand." },
    { name: "Marche shoemakers", place: "Marche, Italy", craft: "Leather shoes and bags", body: "Goodyear-welted shoes and small leather goods made from vegetable-tanned hides, resoleable for years." },
    { name: "Guimarães knit house", place: "Guimarães, Portugal", craft: "Knitwear", body: "Fully fashioned knitwear, linked rather than cut and sewn, so every seam lies flat against the skin." },
  ],
  principles: [
    { title: "Small runs", body: "We cut only what we expect to sell, which keeps quality high and waste low." },
    { title: "Known makers", body: "We know the people at every stage and visit each workshop at least once a season." },
    { title: "Made to be mended", body: "Spare trims and generous seams mean pieces can be repaired instead of replaced." },
  ],
};

export const SERVICES = [
  { title: "Complimentary shipping", body: "On every order, delivered in recyclable packaging." },
  { title: "Free returns", body: "Return or exchange within 30 days of delivery." },
  { title: "Gift wrapping", body: "Each order can be wrapped and sent with a note." },
  { title: "Client care", body: "Styling and sizing advice, seven days a week." },
];

export const FOOTER_NAV = [
  {
    title: "Shop",
    links: [
      { label: "New in", href: "/shop/new-in" },
      { label: "Clothing", href: "/shop/clothing" },
      { label: "Shoes", href: "/shop/shoes" },
      { label: "Bags", href: "/shop/bags" },
      { label: "Accessories", href: "/shop/accessories" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Shipping", href: "/help/shipping" },
      { label: "Returns", href: "/help/returns" },
      { label: "Size guide", href: "/help/size-guide" },
      { label: "Contact us", href: "/help/contact" },
    ],
  },
  {
    title: "Aureve",
    links: [
      { label: "About", href: "/about" },
      { label: "Journal", href: "/journal" },
      { label: "Stores", href: "/stores" },
      { label: "Careers", href: "/careers" },
    ],
  },
];

export const LEGAL_NAV = [
  { label: "Privacy", href: "/legal/privacy" },
  { label: "Terms", href: "/legal/terms" },
  { label: "Cookies", href: "/legal/cookies" },
];
