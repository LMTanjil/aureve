// Legal pages and contact details.
//
// PLACEHOLDER COPY: everything here is generic, structured the way storefront
// policies usually are, and has NOT been reviewed by a lawyer. Replace it with
// your real policies before launch. Values in [square brackets] are the facts
// you must fill in (legal entity, addresses, jurisdiction, dates).
//
// Section body items: a string is a paragraph, { list: [...] } is a bullet list,
// { table: { head: [...], rows: [[...]] } } is a table.

const ENTITY = "[Aureve legal entity name]";
const ADDRESS = "[Registered address, City, Postcode, Country]";
const PRIVACY_EMAIL = "privacy@example.com";
const UPDATED = "2026-12-01";

export const CONTACT = {
  email: "care@example.com",
  phone: "+1 (555) 010-0100",
  phoneHref: "tel:+15550100100",
  hours: ["Monday to Friday, 9:00–18:00", "Saturday, 10:00–16:00", "[Time zone]"],
  address: ["Aureve Client Care", "[Street address]", "[City, Postcode]", "[Country]"],
  responseTime: "We reply to every message within one business day.",
  topics: ["An order", "Returns and exchanges", "Sizing and fit", "Product care", "Press", "Something else"],
};

export const LEGAL = {
  privacy: {
    slug: "privacy",
    title: "Privacy policy",
    description: "How Aureve collects, uses and protects your personal information.",
    updated: UPDATED,
    intro: `This policy explains what personal information ${ENTITY} (“Aureve”, “we”, “us”) collects when you visit our website, shop with us or contact us, how we use it, and the choices you have.`,
    sections: [
      {
        id: "who-we-are",
        title: "Who we are",
        body: [
          `${ENTITY}, ${ADDRESS}, is the controller of the personal information described in this policy.`,
          `For any privacy question, write to ${PRIVACY_EMAIL}.`,
        ],
      },
      {
        id: "information-we-collect",
        title: "Information we collect",
        body: [
          "We collect information you give us, information created when you use our services, and a limited amount from third parties.",
          {
            list: [
              "Account details: your name, email address and password (stored only as a secure hash).",
              "Order details: delivery and billing addresses, phone number, items purchased and order history. Payment card details are handled by our payment provider and never stored by us.",
              "Communications: messages you send to Client Care and your newsletter preferences.",
              "Device and usage data: IP address, browser type, pages viewed and the referring site, collected through cookies (see our Cookie policy).",
            ],
          },
        ],
      },
      {
        id: "how-we-use",
        title: "How we use your information",
        body: [
          {
            list: [
              "To process, deliver and support your orders, returns and exchanges.",
              "To run your account and keep it secure.",
              "To answer your questions and requests.",
              "To send newsletters and offers, only where you have agreed to receive them.",
              "To understand how the site is used and improve it.",
              "To prevent fraud and meet our legal and tax obligations.",
            ],
          },
        ],
      },
      {
        id: "legal-bases",
        title: "Legal bases",
        body: [
          "Where data protection law requires a legal basis, we rely on: performing our contract with you (orders and accounts); your consent (marketing emails and non-essential cookies, which you can withdraw at any time); our legitimate interests (security, fraud prevention and improving our service); and legal obligations (tax and accounting records).",
        ],
      },
      {
        id: "sharing",
        title: "Sharing your information",
        body: [
          "We do not sell your personal information. We share it only with service providers who act on our instructions, such as:",
          {
            list: [
              "payment processors, to take payment securely;",
              "carriers and logistics partners, to deliver your order;",
              "hosting, database and email providers, to run the website and send messages;",
              "analytics providers, where you have allowed analytics cookies.",
            ],
          },
          "We may also disclose information where the law requires it or to protect our rights, customers or business.",
        ],
      },
      {
        id: "international-transfers",
        title: "International transfers",
        body: [
          "Some of our providers process data outside the country where you live. Where this happens, we use appropriate safeguards such as standard contractual clauses.",
        ],
      },
      {
        id: "retention",
        title: "How long we keep it",
        body: [
          "We keep account information while your account is open, order records for as long as tax and accounting law requires ([X] years), and marketing preferences until you unsubscribe. We then delete or anonymise the data.",
        ],
      },
      {
        id: "your-rights",
        title: "Your rights",
        body: [
          "Depending on where you live, you may have the right to:",
          {
            list: [
              "access the personal information we hold about you;",
              "correct information that is inaccurate;",
              "ask us to delete your information;",
              "object to or restrict certain processing;",
              "receive your information in a portable format;",
              "withdraw consent at any time, without affecting earlier processing.",
            ],
          },
          `To use any of these rights, email ${PRIVACY_EMAIL}. You may also complain to your local data protection authority.`,
        ],
      },
      {
        id: "security",
        title: "Security",
        body: [
          "We use encryption in transit, hashed passwords and restricted access to protect your information. No online service is completely secure, so please use a unique password for your account.",
        ],
      },
      {
        id: "children",
        title: "Children",
        body: ["Our services are not directed to children under 16, and we do not knowingly collect their information."],
      },
      {
        id: "changes",
        title: "Changes to this policy",
        body: [
          "We may update this policy from time to time. We will post the new version here with a new date and, for significant changes, let you know by email.",
        ],
      },
    ],
  },

  terms: {
    slug: "terms",
    title: "Terms and conditions",
    description: "The terms that apply when you use the Aureve website and buy from us.",
    updated: UPDATED,
    intro: `These terms apply to your use of this website and to every order you place with ${ENTITY}. Please read them before ordering. By placing an order you agree to them.`,
    sections: [
      {
        id: "about-us",
        title: "About us",
        body: [`This website is operated by ${ENTITY}, registered at ${ADDRESS}. Company number [number]; VAT number [number].`],
      },
      {
        id: "accounts",
        title: "Your account",
        body: [
          "You are responsible for keeping your login details confidential and for activity on your account. Tell us straight away if you think someone else has used it.",
        ],
      },
      {
        id: "orders",
        title: "Orders",
        body: [
          "Your order is an offer to buy. A contract forms only when we email you to confirm that your order has shipped. We may decline or cancel an order, for example if an item is out of stock or a price was clearly wrong; if we do, we will refund any payment in full.",
        ],
      },
      {
        id: "prices-payment",
        title: "Prices and payment",
        body: [
          "Prices are shown in [currency] and include [applicable taxes] unless stated otherwise. Delivery charges are shown at checkout. We take payment when your order is placed, through our payment provider.",
        ],
      },
      {
        id: "delivery",
        title: "Delivery",
        body: [
          "Delivery times shown at checkout are estimates. Risk in the goods passes to you on delivery. If your order arrives damaged or incomplete, contact Client Care within [X] days.",
        ],
      },
      {
        id: "returns",
        title: "Returns and refunds",
        body: [
          "You may return unworn items in their original condition and packaging within 30 days of delivery for a refund to your original payment method. Some items, such as altered or personalised pieces, cannot be returned. This does not affect your statutory rights.",
        ],
      },
      {
        id: "products",
        title: "Products",
        body: [
          "We describe and photograph our products as accurately as we can, but colours may vary between screens, and natural materials vary from piece to piece.",
        ],
      },
      {
        id: "intellectual-property",
        title: "Intellectual property",
        body: [
          "All content on this website, including text, images, logos and designs, belongs to Aureve or its licensors. You may not copy or use it commercially without our written permission.",
        ],
      },
      {
        id: "acceptable-use",
        title: "Use of the website",
        body: [
          {
            list: [
              "Do not use the website for anything unlawful or fraudulent.",
              "Do not try to gain unauthorised access to the website, its servers or other accounts.",
              "Do not buy products for resale without our written agreement.",
            ],
          },
        ],
      },
      {
        id: "liability",
        title: "Liability",
        body: [
          "Nothing in these terms limits our liability for death or personal injury caused by negligence, for fraud, or for anything else that cannot be limited by law. Otherwise, our total liability for any order is limited to the price you paid for it, and we are not liable for losses that were not foreseeable.",
        ],
      },
      {
        id: "governing-law",
        title: "Governing law",
        body: [
          "These terms are governed by the laws of [jurisdiction], and its courts have jurisdiction over any dispute. If you are a consumer, you also keep the protection of the mandatory laws of the country where you live.",
        ],
      },
      {
        id: "changes",
        title: "Changes to these terms",
        body: ["We may update these terms. The version published when you place an order applies to that order."],
      },
    ],
  },

  cookies: {
    slug: "cookies",
    title: "Cookie policy",
    description: "Which cookies the Aureve website uses and how to control them.",
    updated: UPDATED,
    intro:
      "Cookies are small text files that a website stores in your browser. This policy explains which cookies we use, why, and how you can control them.",
    sections: [
      {
        id: "types",
        title: "Types of cookies we use",
        body: [
          {
            list: [
              "Strictly necessary: needed for the site to work, for example to keep you signed in and remember your bag. They cannot be switched off.",
              "Preferences: remember choices such as your region and currency.",
              "Analytics: help us understand how visitors use the site, so we can improve it. Used only with your consent.",
              "Marketing: measure our campaigns and show relevant advertising on other sites. Used only with your consent.",
            ],
          },
        ],
      },
      {
        id: "cookies-list",
        title: "Cookies on this site",
        body: [
          {
            table: {
              head: ["Name", "Purpose", "Type", "Duration"],
              rows: [
                ["access_token", "Keeps you signed in during your visit", "Strictly necessary", "15 minutes"],
                ["refresh_token", "Renews your sign-in securely", "Strictly necessary", "7 days"],
                ["[analytics cookie]", "[Measures site usage]", "Analytics", "[Duration]"],
                ["[marketing cookie]", "[Measures campaign performance]", "Marketing", "[Duration]"],
              ],
            },
          },
        ],
      },
      {
        id: "third-party",
        title: "Third-party cookies",
        body: [
          "Some cookies are set by services we use, such as analytics and payment providers. Those providers handle the data under their own privacy policies.",
        ],
      },
      {
        id: "managing",
        title: "Managing cookies",
        body: [
          "You can change your cookie choices at any time through our cookie settings [link to consent banner]. You can also block or delete cookies in your browser settings. Blocking strictly necessary cookies will stop parts of the site, such as sign-in and checkout, from working.",
        ],
      },
      {
        id: "changes",
        title: "Changes to this policy",
        body: ["We will update this page when the cookies we use change. The date at the top shows the latest version."],
      },
    ],
  },
};

export const LEGAL_DOCS = [LEGAL.privacy, LEGAL.terms, LEGAL.cookies];

/** "Other policies" links for a legal page's footer. */
export function legalRelated(slug) {
  return {
    title: "Other policies",
    links: LEGAL_DOCS.filter((d) => d.slug !== slug).map((d) => ({ label: d.title, href: `/legal/${d.slug}` })),
  };
}
