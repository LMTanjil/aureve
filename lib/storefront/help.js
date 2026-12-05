// Help pages: shipping, returns and the size guide, rendered by
// components/storefront/document-page.js (same block format as legal.js: a string
// is a paragraph, { list } a bullet list, { table: { head, rows } } a table).
//
// PLACEHOLDER COPY: generic, written to match what the site already promises
// (complimentary shipping in 2–4 business days, free returns within 30 days).
// Replace rates, carriers, regions and measurements with your real data;
// values in [square brackets] are facts you must fill in.

export const HELP = {
  shipping: {
    slug: "shipping",
    eyebrow: "Client care",
    title: "Shipping",
    description: "Delivery options, times and costs for Aureve orders.",
    intro:
      "Standard shipping is complimentary on every order. Every piece is packed by hand in recyclable packaging and sent with tracking.",
    sections: [
      {
        id: "options",
        title: "Delivery options",
        body: [
          {
            table: {
              head: ["Service", "Delivery time", "Cost"],
              rows: [
                ["Standard", "2–4 business days", "Complimentary"],
                ["Express", "1–2 business days", "[Price]"],
                ["Next day", "Next business day when ordered before [time]", "[Price]"],
                ["International", "[X–Y] business days", "[Price or complimentary over amount]"],
              ],
            },
          },
          "Delivery times start when your order ships, not when it is placed. Orders placed on weekends or public holidays ship the next business day.",
        ],
      },
      {
        id: "processing",
        title: "Processing time",
        body: [
          "Most orders leave our studio within one business day. Made-to-order pieces and pre-orders show their own dispatch date on the product page.",
        ],
      },
      {
        id: "tracking",
        title: "Tracking your order",
        body: [
          "When your order ships we email you a tracking link. You can also follow it from your account under Orders.",
        ],
      },
      {
        id: "where-we-ship",
        title: "Where we ship",
        body: [
          "We currently ship to [list of countries or regions]. If your country is not listed at checkout, contact Client Care and we will see what we can do.",
        ],
      },
      {
        id: "duties-taxes",
        title: "Duties and taxes",
        body: [
          "For orders shipped to [regions], all duties and taxes are included in the price you pay at checkout. For other destinations, local duties and taxes may be collected by the carrier on delivery.",
        ],
      },
      {
        id: "delivery-issues",
        title: "Missing or damaged parcels",
        body: [
          "If your parcel arrives damaged, or tracking shows it as delivered but you have not received it, contact Client Care within [X] days with your order number and we will put it right.",
        ],
      },
      {
        id: "gift-orders",
        title: "Gift orders",
        body: [
          "Every order can be gift wrapped and sent with a handwritten note. Prices are never included in gift parcels.",
        ],
      },
    ],
  },

  returns: {
    slug: "returns",
    eyebrow: "Client care",
    title: "Returns and exchanges",
    description: "How to return or exchange an Aureve order within 30 days.",
    intro:
      "Returns and exchanges are free within 30 days of delivery. If something isn’t right, we’ll make it easy to send it back.",
    sections: [
      {
        id: "policy",
        title: "Our returns policy",
        body: [
          "You can return or exchange any unworn, unwashed item in its original condition, with its tags and packaging, within 30 days of delivery.",
          {
            list: [
              "Altered, monogrammed or made-to-measure pieces cannot be returned.",
              "For hygiene reasons, [category, e.g. earrings] can only be returned unopened.",
              "Gift card purchases are non-refundable.",
            ],
          },
        ],
      },
      {
        id: "how-to-return",
        title: "How to return",
        body: [
          {
            list: [
              "Sign in to your account, open the order and choose Return or exchange. Guests can use the link in their shipping confirmation email.",
              "Select the items and a reason, and print the prepaid label.",
              "Pack the items in their original packaging, attach the label and drop the parcel at any [carrier] point.",
            ],
          },
        ],
      },
      {
        id: "exchanges",
        title: "Exchanges",
        body: [
          "Need a different size or colour? Choose Exchange when you start your return and we will reserve the new item and send it as soon as your return is scanned by the carrier.",
        ],
      },
      {
        id: "refunds",
        title: "Refunds",
        body: [
          "We refund to your original payment method within [5] business days of receiving your return. Your bank may take a few more days to show it. Original shipping charges for express services are not refunded.",
        ],
      },
      {
        id: "in-store",
        title: "Returning in store",
        body: [
          "Online orders can also be returned or exchanged at any Aureve store. Bring the items and your order number.",
        ],
      },
      {
        id: "faulty",
        title: "Faulty items",
        body: [
          "If a piece develops a fault, contact Client Care. Outside the 30-day window we will repair it where we can, and replace or refund it where we can’t. This does not affect your statutory rights.",
        ],
      },
    ],
  },

  sizeGuide: {
    slug: "size-guide",
    eyebrow: "Client care",
    title: "Size guide",
    description: "Body measurements for Aureve clothing and shoe sizes.",
    intro:
      "Our pieces are cut for an easy, relaxed fit. The tables below show body measurements, not garment measurements; each product page also notes how that piece fits.",
    sections: [
      {
        id: "how-to-measure",
        title: "How to measure",
        body: [
          {
            list: [
              "Chest: around the fullest part of your chest, under the arms.",
              "Waist: around your natural waistline, the narrowest part of your torso.",
              "Hips: around the fullest part of your hips, feet together.",
              "Inside leg: from the top of your inner thigh to the floor, without shoes.",
            ],
          },
          "Measure over light clothing and keep the tape snug but not tight. If you are between sizes, choose the larger size for a relaxed fit.",
        ],
      },
      {
        id: "clothing",
        title: "Clothing (cm)",
        body: [
          {
            table: {
              head: ["Size", "Chest", "Waist", "Hips", "Inside leg"],
              rows: [
                ["XS", "80–84", "64–68", "86–90", "78"],
                ["S", "85–89", "69–73", "91–95", "79"],
                ["M", "90–96", "74–80", "96–102", "80"],
                ["L", "97–103", "81–87", "103–109", "81"],
                ["XL", "104–110", "88–94", "110–116", "82"],
              ],
            },
          },
        ],
      },
      {
        id: "clothing-inches",
        title: "Clothing (inches)",
        body: [
          {
            table: {
              head: ["Size", "Chest", "Waist", "Hips", "Inside leg"],
              rows: [
                ["XS", "31½–33", "25–26¾", "34–35½", "30¾"],
                ["S", "33½–35", "27¼–28¾", "35¾–37½", "31"],
                ["M", "35½–37¾", "29¼–31½", "37¾–40¼", "31½"],
                ["L", "38¼–40½", "32–34¼", "40½–43", "32"],
                ["XL", "41–43¼", "34¾–37", "43¼–45¾", "32¼"],
              ],
            },
          },
        ],
      },
      {
        id: "shoes",
        title: "Shoes",
        body: [
          "Our shoes are made on European lasts. If you have wide feet, we recommend going up half a size.",
          {
            table: {
              head: ["EU", "UK", "US", "Foot length (cm)"],
              rows: [
                ["39", "6", "7", "24.6"],
                ["40", "6½", "7½", "25.3"],
                ["41", "7½", "8½", "26.0"],
                ["42", "8", "9", "26.7"],
                ["43", "9", "10", "27.3"],
                ["44", "9½", "10½", "28.0"],
                ["45", "10½", "11½", "28.7"],
              ],
            },
          },
        ],
      },
      {
        id: "one-size",
        title: "Accessories",
        body: [
          "Bags, scarves and most accessories come in one size. Dimensions are listed on each product page.",
        ],
      },
      {
        id: "fit-advice",
        title: "Still unsure?",
        body: [
          "Our Client Care team can advise on fit for any piece, and exchanges are free within 30 days, so you can try a size at home.",
        ],
      },
    ],
  },
};

const HELP_DOCS = [HELP.shipping, HELP.returns, HELP.sizeGuide];

/** "More help" links for a help page's footer. */
export function helpRelated(slug) {
  return {
    title: "More help",
    links: [
      ...HELP_DOCS.filter((d) => d.slug !== slug).map((d) => ({ label: d.title, href: `/help/${d.slug}` })),
      { label: "Contact us", href: "/help/contact" },
    ],
  };
}
