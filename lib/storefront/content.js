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
    category: "Lookbook",
    title: "The quiet season",
    href: "/journal/the-quiet-season",
    image: unsplash("1485968579580-b6d095142e6e"),
  },
  {
    category: "Stores",
    title: "Our first store, one year on",
    href: "/journal/first-store",
    image: unsplash("1441984904996-e0b6ba687e04"),
  },
  {
    category: "Care",
    title: "How to keep wool for a lifetime",
    href: "/journal/wool-care",
    image: unsplash("1434389677669-e08b4cac3105"),
  },
];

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
