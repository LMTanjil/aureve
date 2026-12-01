import Link from "next/link";
import { ArtDirectedMedia, Media } from "@/components/media";
import { ProductCard } from "@/components/product-card";
import { SectionHeading } from "@/components/storefront/section-heading";
import { getProducts, toCardProps } from "@/lib/storefront/catalog";
import { CAMPAIGNS, CATEGORIES, HERO, JOURNAL, SERVICES, STORY } from "@/lib/storefront/content";

export const metadata = {
  title: { absolute: "Aureve — Considered clothing and leather goods" },
  description: "Brushed wools, soft tailoring and leather goods, made in small runs by mills and workshops in Italy and Portugal.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Categories />
      <NewArrivals />
      <Campaigns />
      <Story />
      <Journal />
      <Services />
    </>
  );
}

/* -------------------------------------------------------------------------- */

/** Gradient that keeps white overlay text legible on any photograph. */
function Shade({ strong = false }) {
  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 bg-linear-to-t to-black/0 ${strong ? "from-black/70 via-black/25" : "from-black/50 via-black/10"}`}
    />
  );
}

/* -------------------------------------------------------------------------- */

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative">
      {/* Tall portrait crop on phones, landscape on tablets, 21:9 from 1280px. */}
      <ArtDirectedMedia
        mobile={HERO.mobile}
        desktop={HERO.desktop}
        tone="dark"
        priority
        className="aspect-story md:aspect-landscape xl:aspect-wide"
      />
      <Shade strong />
      {/* The landscape crop is busier behind the copy, so darken its left side too. */}
      <div aria-hidden="true" className="absolute inset-0 hidden bg-linear-to-r from-black/45 via-black/0 to-black/0 md:block" />
      <div className="absolute inset-x-0 bottom-0">
        <div className="container-page pb-10 text-white md:pb-14 lg:pb-20">
          <p className="type-eyebrow text-white/80">{HERO.eyebrow}</p>
          <h1 id="hero-title" className="type-display mt-2">
            {HERO.title}
          </h1>
          <p className="type-body-lg mt-3 max-w-md text-white/80">{HERO.body}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link href={HERO.cta.href} className="btn btn-inverse">
              {HERO.cta.label}
            </Link>
            <Link href={HERO.secondary.href} className="link">
              {HERO.secondary.label}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Categories() {
  return (
    <section aria-labelledby="categories-title" className="container-page pt-section">
      <h2 id="categories-title" className="sr-only">
        Shop by category
      </h2>
      <ul className="rail">
        {CATEGORIES.map((c) => (
          <li key={c.href}>
            <Link href={c.href} className="group block">
              <Media
                src={c.image}
                alt=""
                label={c.label}
                sizes="(min-width: 1024px) 20vw, (min-width: 768px) 28vw, 42vw"
                className="aspect-portrait"
                innerClassName="transition-transform duration-700 ease-soft group-hover:scale-[1.03]"
              />
              <span className="mt-3 inline-block">{c.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

async function NewArrivals() {
  const products = await getProducts();
  return (
    <section aria-labelledby="new-arrivals-title" className="container-page pt-section">
      <SectionHeading
        id="new-arrivals-title"
        eyebrow="Just in"
        title="New arrivals"
        link={{ label: "View all", href: "/shop/new-in" }}
      />
      <ul className="grid-products">
        {products.map((p) => (
          <li key={p.slug}>
            <ProductCard {...toCardProps(p)} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function Campaigns() {
  return (
    <section aria-label="Featured collections" className="container-page pt-section">
      <div className="grid gap-grid md:grid-cols-2">
        {CAMPAIGNS.map((c) => (
          <Link key={c.cta.href} href={c.cta.href} className="group relative block">
            <Media
              src={c.image}
              alt=""
              label={c.eyebrow}
              tone="dark"
              sizes="(min-width: 768px) 50vw, 100vw"
              className="aspect-portrait"
              innerClassName="transition-transform duration-700 ease-soft group-hover:scale-[1.03]"
            />
            <Shade />
            <div className="absolute inset-x-0 bottom-0 p-gutter text-white lg:p-10">
              <p className="type-eyebrow text-white/80">{c.eyebrow}</p>
              <h2 className="type-h2 mt-1">{c.title}</h2>
              <span className="link-underline mt-4 inline-block">{c.cta.label}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function Story() {
  return (
    <section aria-labelledby="story-title" className="container-page pt-section">
      <div className="grid-layout items-end gap-y-10">
        <Media
          src={STORY.images[0].src}
          alt={STORY.images[0].alt}
          label="Atelier"
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="col-span-12 aspect-portrait lg:col-span-6"
        />
        <div className="col-span-12 flex flex-col gap-10 lg:col-span-5 lg:col-start-8 lg:gap-16">
          <Media
            src={STORY.images[1].src}
            alt={STORY.images[1].alt}
            label="Detail"
            sizes="(min-width: 1024px) 20vw, 50vw"
            className="hidden aspect-portrait w-1/2 md:block"
          />
          <div className="lg:pb-8">
            <p className="type-eyebrow text-ink-muted">{STORY.eyebrow}</p>
            <h2 id="story-title" className="type-h2 mt-1">
              {STORY.title}
            </h2>
            <p className="type-body-lg mt-4 max-w-md text-ink-muted">{STORY.body}</p>
            <Link href={STORY.cta.href} className="link-underline mt-6 inline-block">
              {STORY.cta.label}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Journal() {
  return (
    <section aria-labelledby="journal-title" className="container-page pt-section">
      <SectionHeading
        id="journal-title"
        eyebrow="Journal"
        title="Stories and craft"
        link={{ label: "All stories", href: "/journal" }}
      />
      <ul className="grid gap-x-grid gap-y-10 md:grid-cols-3">
        {JOURNAL.map((story) => (
          <li key={story.href}>
            <Link href={story.href} className="group block">
              <Media
                src={story.image}
                alt=""
                label={story.category}
                sizes="(min-width: 768px) 33vw, 100vw"
                className="aspect-landscape"
                innerClassName="transition-transform duration-700 ease-soft group-hover:scale-[1.03]"
              />
              <p className="type-eyebrow mt-4 text-ink-muted">{story.category}</p>
              <h3 className="type-h4 mt-1">{story.title}</h3>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Services() {
  return (
    <section aria-label="Our services" className="container-page py-section">
      <ul className="grid gap-x-grid gap-y-8 md:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((s) => (
          <li key={s.title} className="border-t border-line-strong pt-4">
            <h3 className="type-body-lg">{s.title}</h3>
            <p className="mt-1 text-ink-muted">{s.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
