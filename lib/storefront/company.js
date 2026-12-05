// About, stores and careers content.
//
// PLACEHOLDER COPY: written to match the brand voice of the journal and makers
// pages, but invented. Replace the story, store details and open roles with real
// data; values in [square brackets] are facts you must fill in. Images reuse the
// Unsplash photos already in content.js; swap them for your own photography.

import { unsplash } from "@/lib/storefront/unsplash";

export const ABOUT = {
  eyebrow: "About Aureve",
  title: "Fewer, better things",
  lead: "Aureve makes quiet, well-cut clothing in natural materials, in small runs, with makers we know by name. Pieces meant to be worn for years and mended when they need it.",
  image: unsplash("1445205170230-053b83016050"),
  story: [
    "Aureve began in [year] with a single coat: a brushed wool overcoat we couldn’t find anywhere else, cut generously, finished by hand and built to be repaired. We made forty of them. They sold out, and the people who bought them still wear them.",
    "We still work that way. Each season we design a short collection, cut only what we expect to sell, and make it with a handful of mills and workshops in Italy and Portugal that we visit every season.",
    "We would rather you buy one piece you wear for ten years than ten pieces you wear for one. So we design for the long term: generous seam allowances, spare buttons sewn into every coat, and a repair service in every store.",
  ],
  values: [
    { title: "Natural materials", body: "Wool, cotton, linen and leather, chosen for how they wear and how they age." },
    { title: "Small runs", body: "We cut only what we expect to sell, which keeps quality high and waste low." },
    { title: "Made to be mended", body: "Spare trims, generous seams and free repairs for the life of the piece." },
  ],
  facts: [
    { value: "[2019]", label: "Founded" },
    { value: "[4]", label: "Partner workshops" },
    { value: "[3]", label: "Stores" },
    { value: "[100%]", label: "Natural fibres" },
  ],
  links: [
    { label: "Meet our makers", href: "/journal/our-makers" },
    { label: "Visit a store", href: "/stores" },
    { label: "Read the journal", href: "/journal" },
  ],
};

export const STORES = {
  eyebrow: "Stores",
  title: "Visit us",
  lead: "Each store is a place to try, alter and repair as much as to shop. Book a fitting or simply drop in.",
  services: ["Personal fittings", "Alterations", "Repairs", "Click and collect", "Online returns"],
  locations: [
    {
      slug: "london",
      city: "London",
      name: "Aureve Marylebone",
      address: ["[Street address]", "London [Postcode]", "United Kingdom"],
      phone: "+44 20 0000 0000",
      phoneHref: "tel:+442000000000",
      hours: [
        ["Mon–Sat", "10:00–19:00"],
        ["Sun", "12:00–18:00"],
      ],
      image: unsplash("1441984904996-e0b6ba687e04"),
    },
    {
      slug: "milan",
      city: "Milan",
      name: "Aureve Brera",
      address: ["[Street address]", "[Postcode] Milano", "Italy"],
      phone: "+39 02 0000 0000",
      phoneHref: "tel:+390200000000",
      hours: [
        ["Tue–Sat", "10:00–19:30"],
        ["Sun–Mon", "Closed"],
      ],
      image: unsplash("1490481651871-ab68de25d43d"),
    },
    {
      slug: "lisbon",
      city: "Lisbon",
      name: "Aureve Príncipe Real",
      address: ["[Street address]", "[Postcode] Lisboa", "Portugal"],
      phone: "+351 21 000 0000",
      phoneHref: "tel:+351210000000",
      hours: [
        ["Mon–Sat", "10:00–20:00"],
        ["Sun", "Closed"],
      ],
      image: unsplash("1558171813-4c088753af8f"),
    },
  ],
};

export const CAREERS = {
  eyebrow: "Careers",
  title: "Work with us",
  lead: "We are a small team of designers, makers, writers and store staff who care about doing a few things well. If that sounds like you, we would like to hear from you.",
  image: unsplash("1485968579580-b6d095142e6e"),
  email: "careers@example.com",
  benefits: [
    { title: "Time to do it well", body: "Realistic timelines, a four-season calendar and no overnight rushes." },
    { title: "Learn the craft", body: "Every new starter spends time at our mills and workshops in their first year." },
    { title: "Wardrobe allowance", body: "An annual clothing allowance and a generous staff discount." },
    { title: "Looking after you", body: "[Holiday allowance], private healthcare and paid volunteering days." },
  ],
  roles: [
    { title: "Senior womenswear designer", team: "Design", location: "London", type: "Full time" },
    { title: "Production coordinator", team: "Production", location: "Porto", type: "Full time" },
    { title: "Store associate", team: "Retail", location: "Milan", type: "Part time" },
    { title: "Client care specialist", team: "Client care", location: "Remote, [region]", type: "Full time" },
    { title: "Frontend engineer", team: "Digital", location: "London or remote", type: "Full time" },
  ],
};
