import { ThemeToggle } from "@/components/design-system/theme-toggle";
import { BagIcon, HeartIcon, SearchIcon } from "@/components/icons";
import { ProductCard } from "@/components/product-card";
import { StockStatus } from "@/components/product/stock-status";

export const metadata = {
  title: "Design system",
  robots: { index: false, follow: false },
};

const SECTIONS = [
  ["colors", "Colors"],
  ["typography", "Typography"],
  ["spacing", "Spacing"],
  ["layout", "Layout"],
  ["buttons", "Buttons"],
  ["links", "Links"],
  ["forms", "Forms"],
  ["borders", "Borders"],
  ["commerce", "Commerce"],
  ["motion", "Motion"],
];

export default function DesignSystemPage() {
  return (
    <>
      <header className="header-bar">
        <div className="container-page flex h-full items-center justify-between gap-6">
          <span className="type-eyebrow">Aureve · Design system</span>
          <nav aria-label="Sections" className="no-scrollbar hidden gap-5 overflow-x-auto lg:flex">
            {SECTIONS.map(([id, label]) => (
              <a key={id} href={`#${id}`} className="link-muted whitespace-nowrap">
                {label}
              </a>
            ))}
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <main className="flex-1">
        <div className="container-page pt-section">
          <p className="type-eyebrow text-ink-muted">Reference</p>
          <h1 className="type-display mt-2">Design system</h1>
          <p className="type-body-lg mt-4 max-w-narrow text-ink-muted">
            Every token and primitive defined in <Code>app/globals.css</Code>. Resize the window to check responsive
            behaviour, and use the theme switch to check dark mode.
          </p>
        </div>

        <Colors />
        <Typography />
        <Spacing />
        <Layout />
        <Buttons />
        <Links />
        <Forms />
        <Borders />
        <Commerce />
        <Motion />
      </main>
    </>
  );
}

/* -------------------------------------------------------------------------- */

function Section({ id, title, intro, children }) {
  return (
    <section id={id} className="container-page section border-b border-line-soft">
      <div className="grid-layout">
        <div className="col-span-12 lg:col-span-3">
          <h2 className="type-h3">{title}</h2>
          {intro && <p className="mt-2 max-w-sm text-ink-muted">{intro}</p>}
        </div>
        <div className="col-span-12 lg:col-span-9">{children}</div>
      </div>
    </section>
  );
}

function Code({ children }) {
  return <code className="bg-surface-strong px-1 py-0.5 font-mono type-caption">{children}</code>;
}

function Label({ children, className = "" }) {
  return <p className={`type-caption mb-3 text-ink-muted ${className}`}>{children}</p>;
}

function Placeholder({ label, className = "" }) {
  return (
    <div className={`media flex items-center justify-center ${className}`}>
      <span className="type-micro text-ink-subtle">{label}</span>
    </div>
  );
}

/* -------------------------------------------------------------------------- */

const COLORS = [
  ["canvas", "#ffffff", "#000000", "Page background"],
  ["surface", "#fbfbfb", "#0d0d0d", "Listing / panel background"],
  ["surface-strong", "#f2f2f2", "#1a1a1a", "Chips, image placeholders"],
  ["ink", "#000000", "#ffffff", "Primary text, primary button"],
  ["ink-muted", "#6b6b6b", "#a3a3a3", "Secondary text"],
  ["ink-subtle", "#999999", "#6b6b6b", "Disabled, struck prices"],
  ["line", "#d9d9d9", "#3a3a3a", "Default hairline"],
  ["line-soft", "#ebebeb", "#262626", "Dividers"],
  ["line-strong", "#000000", "#ffffff", "Hover / focus stroke"],
  ["danger", "#b3261e", "#f2b8b5", "Errors only"],
];

function Colors() {
  return (
    <Section id="colors" title="Colors" intro="Monochrome. The default Tailwind palette is removed; only these exist.">
      <div className="grid grid-cols-2 gap-grid md:grid-cols-3 xl:grid-cols-5">
        {COLORS.map(([name, light, dark, use]) => (
          <div key={name}>
            <div className="aspect-square border" style={{ background: `var(--${name})` }} />
            <p className="mt-2">{name}</p>
            <p className="type-caption text-ink-muted">{use}</p>
            <p className="type-micro text-ink-subtle">
              {light} / {dark}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* -------------------------------------------------------------------------- */

const ROLES = [
  ["type-display", "40 → 80px · 300", "Quiet confidence"],
  ["type-h1", "32 → 64px · 300", "Autumn edit"],
  ["type-h2", "28 → 40px · 300", "New arrivals"],
  ["type-h3", "22 → 32px · 400", "Outerwear"],
  ["type-h4", "20 → 24px · 400", "Wool overcoat"],
  ["type-body-lg", "16px", "Cut from a dense, brushed wool with a soft hand and a relaxed shoulder."],
  ["type-body", "13px · default", "Product names, prices, navigation and most interface text."],
  ["type-caption", "12px", "Free returns within 30 days"],
  ["type-micro", "10px", "Legal and fine print"],
  ["type-eyebrow", "12px · uppercase", "Collection"],
];

const SCALE = ["2xs", "xs", "sm", "base", "lg", "xl", "2xl", "3xl", "4xl", "5xl", "6xl"];

function Typography() {
  return (
    <Section
      id="typography"
      title="Typography"
      intro="Jost, light geometric sans. 0.4px tracking everywhere. Headings are light; nothing is bold."
    >
      <div className="divide-y divide-line-soft">
        {ROLES.map(([cls, spec, sample]) => (
          <div key={cls} className="grid gap-2 py-5 md:grid-cols-[11rem_1fr] md:gap-6">
            <div>
              <Code>{cls}</Code>
              <p className="type-caption mt-1 text-ink-subtle">{spec}</p>
            </div>
            <p className={cls}>{sample}</p>
          </div>
        ))}
      </div>

      <div className="mt-12">
        <Label>Raw scale (text-*)</Label>
        <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
          {SCALE.map((s) => (
            <span key={s} className={`text-${s}`}>
              {s}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-12">
        <Label>Weights</Label>
        <div className="flex flex-wrap gap-8 text-2xl">
          <span className="font-light">Light 300</span>
          <span className="font-normal">Regular 400</span>
          <span className="font-medium">Medium 500</span>
        </div>
      </div>
    </Section>
  );
}

/* Tailwind needs to see full class names; this keeps the dynamic text-* sizes above in the build. */
// text-2xs text-xs text-sm text-base text-lg text-xl text-2xl text-3xl text-4xl text-5xl text-6xl

/* -------------------------------------------------------------------------- */

function Spacing() {
  const steps = [2, 4, 6, 10, 12, 16];
  return (
    <Section
      id="spacing"
      title="Spacing"
      intro="4px base; rhythm in 8 / 16 / 24 / 40. Gutter and grid gap are fluid — resize to watch them change."
    >
      <Label>Fixed steps</Label>
      <div className="space-y-2">
        {steps.map((n) => (
          <div key={n} className="flex items-center gap-4">
            <span className="type-caption w-20 text-ink-muted">
              {n} · {n * 4}px
            </span>
            <div className="h-3 bg-ink" style={{ width: `${n * 0.25}rem` }} />
          </div>
        ))}
      </div>

      <Label className="mt-10">Fluid tokens</Label>
      <dl className="divide-y divide-line-soft">
        {[
          ["px-gutter", "16→24 · 24 · 24→64px", "--gutter"],
          ["gap-grid", "8→16 · 16 · 16→24px", "--grid-gap"],
          ["py-section", "48 → 120px", "--section-space"],
          ["h-header", "60 · 72px", "--header-height"],
        ].map(([cls, range, v]) => (
          <div key={cls} className="grid grid-cols-[8rem_1fr] items-center gap-4 py-3 md:grid-cols-[10rem_12rem_1fr]">
            <dt>
              <Code>{cls}</Code>
            </dt>
            <dd className="type-caption text-ink-muted">{range}</dd>
            <dd className="col-span-2 md:col-span-1">
              <div className="h-3 bg-ink" style={{ width: `var(${v})` }} />
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

/* -------------------------------------------------------------------------- */

function Layout() {
  return (
    <Section
      id="layout"
      title="Layout"
      intro="container-page caps at 1920px. 12-column grid, product grid and rail share the fluid gap."
    >
      <Label>Containers</Label>
      <div className="space-y-2">
        {[
          ["container-page", "max-w-page"],
          ["container-narrow", "max-w-narrow"],
          ["container-form", "max-w-form"],
        ].map(([name, max]) => (
          <div key={name} className={`${max} border border-dashed border-ink-subtle px-3 py-2`}>
            <Code>{name}</Code>
          </div>
        ))}
      </div>

      <Label className="mt-10">grid-layout (12 columns)</Label>
      <div className="grid-layout">
        {Array.from({ length: 12 }, (_, i) => (
          <div key={i} className="bg-surface-strong py-3 text-center type-micro text-ink-muted">
            {i + 1}
          </div>
        ))}
        <div className="col-span-12 bg-surface-strong py-3 text-center type-micro md:col-span-8">span 8</div>
        <div className="col-span-12 bg-surface-strong py-3 text-center type-micro md:col-span-4">span 4</div>
      </div>

      <Label className="mt-10">Aspect ratios (media + aspect-*)</Label>
      <div className="grid grid-cols-2 items-start gap-grid md:grid-cols-4">
        <Placeholder className="aspect-portrait" label="aspect-portrait 4:5" />
        <Placeholder className="aspect-square" label="aspect-square 1:1" />
        <Placeholder className="aspect-landscape" label="aspect-landscape 3:2" />
        <Placeholder className="aspect-story" label="aspect-story 9:16" />
      </div>
      <Placeholder className="mt-grid aspect-wide" label="aspect-wide 21:9 — hero / campaign" />

      <Label className="mt-10">rail — swipe on touch, static grid from 1024px</Label>
      <div className="rail">
        {["Coats", "Knitwear", "Trousers", "Shoes", "Bags"].map((c) => (
          <a key={c} href="#layout" className="group block">
            <Placeholder className="aspect-portrait" label="4:5" />
            <span className="link mt-2 inline-block">{c}</span>
          </a>
        ))}
      </div>
    </Section>
  );
}

/* -------------------------------------------------------------------------- */

function Buttons() {
  const variants = ["btn-primary", "btn-secondary", "btn-ghost"];
  const sizes = [
    ["btn-sm", "Small · 36px"],
    ["", "Default · 48px"],
    ["btn-lg", "Large · 52px"],
  ];
  return (
    <Section id="buttons" title="Buttons" intro="Square, hairline border, 13px label. Compose: btn + variant + size.">
      <div className="space-y-8">
        {variants.map((v) => (
          <div key={v}>
            <Label>{v}</Label>
            <div className="flex flex-wrap items-center gap-3">
              {sizes.map(([s, label]) => (
                <button key={s} type="button" className={`btn ${v} ${s}`}>
                  {label}
                </button>
              ))}
              <button type="button" className={`btn ${v}`} disabled>
                Disabled
              </button>
            </div>
          </div>
        ))}

        <div>
          <Label>btn-inverse — over imagery</Label>
          <div className="media flex aspect-wide items-end justify-start bg-ink p-gutter">
            <button type="button" className="btn btn-inverse">
              Discover
            </button>
          </div>
        </div>

        <div>
          <Label>btn-icon · btn-block</Label>
          <div className="flex flex-wrap items-center gap-3">
            <button type="button" className="btn btn-secondary btn-icon" aria-label="Add to wishlist">
              <HeartIcon />
            </button>
            <button type="button" className="btn btn-ghost btn-icon btn-sm" aria-label="Search">
              <SearchIcon />
            </button>
            <button type="button" className="btn btn-primary">
              <BagIcon /> Add to bag
            </button>
          </div>
          <div className="mt-3 max-w-form">
            <button type="button" className="btn btn-primary btn-block btn-lg">
              Checkout
            </button>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* -------------------------------------------------------------------------- */

function Links() {
  return (
    <Section id="links" title="Links" intro="No browser underline. Underlines are 1px and animated.">
      <div className="space-y-6">
        <div>
          <Label>link — underline draws in on hover</Label>
          <a href="#links" className="link">
            Discover the collection
          </a>
        </div>
        <div>
          <Label>link-underline — always visible, redraws on hover</Label>
          <p className="type-body-lg max-w-narrow">
            Read our{" "}
            <a href="#links" className="link-underline">
              care guide
            </a>{" "}
            before washing, or{" "}
            <a href="#links" className="link-underline">
              contact us
            </a>{" "}
            for help.
          </p>
        </div>
        <div>
          <Label>link-muted — navigation and meta</Label>
          <div className="flex gap-6">
            {["Shipping", "Returns", "Size guide"].map((l) => (
              <a key={l} href="#links" className="link-muted">
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

/* -------------------------------------------------------------------------- */

function Forms() {
  return (
    <Section id="forms" title="Forms" intro="48px fields, square, 16px text on touch to avoid iOS zoom.">
      <div className="grid max-w-narrow gap-6 md:grid-cols-2">
        <label className="block">
          <span className="field-label">Email</span>
          <input className="field" type="email" placeholder="name@example.com" />
        </label>
        <label className="block">
          <span className="field-label">Size</span>
          <select className="field" defaultValue="">
            <option value="" disabled>
              Select a size
            </option>
            <option>S</option>
            <option>M</option>
            <option>L</option>
          </select>
        </label>
        <label className="block">
          <span className="field-label">Password</span>
          <input className="field" type="password" aria-invalid="true" defaultValue="short" />
          <span className="field-error">Password must be at least 8 characters</span>
        </label>
        <label className="block">
          <span className="field-label">Disabled</span>
          <input className="field opacity-40" disabled defaultValue="Not editable" />
        </label>
      </div>
    </Section>
  );
}

/* -------------------------------------------------------------------------- */

function Borders() {
  return (
    <Section id="borders" title="Borders" intro="1px hairlines. Square corners; pills are the only rounded shape.">
      <div className="grid grid-cols-2 gap-grid md:grid-cols-4">
        {[
          ["border", "border (line)"],
          ["border border-line-soft", "border-line-soft"],
          ["border border-line-strong", "border-line-strong"],
          ["card", "card — hover me"],
        ].map(([cls, label]) => (
          <div key={label} className={`${cls} flex aspect-landscape items-center justify-center`}>
            <span className="type-caption">{label}</span>
          </div>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-6">
        <div className="flex size-16 items-center justify-center border type-micro">none</div>
        <div className="flex size-16 items-center justify-center rounded-xs border type-micro">xs</div>
        <div className="flex size-16 items-center justify-center rounded-full border type-micro">full</div>
        <hr className="w-40" />
        <span className="type-caption text-ink-muted">hr</span>
      </div>
    </Section>
  );
}

/* -------------------------------------------------------------------------- */

const PRODUCTS = [
  { name: "Brushed wool overcoat", price: 1450, badge: "New", colors: 3 },
  { name: "Silk crepe shirt", price: 372, compareAt: 620, colors: 2 },
  { name: "Pleated wide trousers", price: 690, badge: "Online only" },
  { name: "Leather derby shoes", price: 850, colors: 1 },
  { name: "Cashmere crewneck", price: 980, badge: "New" },
  { name: "Structured tote", price: 840, compareAt: 1200 },
  { name: "Linen blend blazer", price: 1150, colors: 4 },
  { name: "Merino scarf", price: 290 },
];

function Commerce() {
  return (
    <Section
      id="commerce"
      title="Commerce"
      intro="ProductCard (components/product-card.js): 4:5 image, text-only badge, name, price, colour count. Grid goes 2 → 3 → 4 columns."
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-line-soft pb-4">
        <span className="text-ink-muted">128 items</span>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="chip" aria-pressed="true">
            All
          </button>
          <button type="button" className="chip">
            Coats
          </button>
          <button type="button" className="chip">
            Knitwear
          </button>
          <button type="button" className="btn btn-ghost btn-sm">
            Sort &amp; filter
          </button>
        </div>
      </div>

      <ul className="grid-products">
        {PRODUCTS.map((p) => (
          <li key={p.name}>
            <ProductCard href="#commerce" {...p} />
          </li>
        ))}
      </ul>

      <Label className="mt-12">StockStatus (components/product/stock-status.js) · low = 3 or fewer left</Label>
      <div className="flex flex-wrap gap-x-10 gap-y-3">
        <StockStatus state="in" label="In stock" />
        <StockStatus state="low" label="Low stock: only 2 left in M" />
        <StockStatus state="out" label="Out of stock" />
      </div>
      <div className="mt-6 w-56">
        <ProductCard href="#commerce" name="Sold-out card" price={850} soldOut />
      </div>
    </Section>
  );
}

/* -------------------------------------------------------------------------- */

function Motion() {
  return (
    <Section
      id="motion"
      title="Motion"
      intro="150–300ms. ease-standard for UI, ease-soft for editorial, ease-expo for slides. Off with reduced motion."
    >
      <div className="grid gap-grid md:grid-cols-3">
        {[
          ["ease-standard", "cubic-bezier(.4,0,.2,1)"],
          ["ease-soft", "cubic-bezier(.37,0,.63,1)"],
          ["ease-expo", "cubic-bezier(.075,.82,.165,1)"],
        ].map(([cls, curve]) => (
          <div key={cls} className="group border p-4">
            <Code>{cls}</Code>
            <p className="type-caption mt-1 text-ink-subtle">{curve}</p>
            <div className="@container mt-4 h-8 bg-surface-strong">
              <div className={`h-full w-8 bg-ink transition-transform duration-700 ${cls} group-hover:translate-x-[calc(100cqw-2rem)]`} />
            </div>
            <p className="type-micro mt-2 text-ink-subtle">Hover the card</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
