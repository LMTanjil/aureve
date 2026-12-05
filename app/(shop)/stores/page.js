import Link from "next/link";
import { Media } from "@/components/media";
import { PageIntro } from "@/components/storefront/page-intro";
import { STORES } from "@/lib/storefront/company";

export const metadata = {
  title: "Stores",
  description: "Visit Aureve in London, Milan and Lisbon for fittings, alterations and repairs.",
};

export default function StoresPage() {
  return (
    <>
      <PageIntro
        crumbs={[{ label: "Home", href: "/" }, { label: "Stores" }]}
        eyebrow={STORES.eyebrow}
        title={STORES.title}
        lead={STORES.lead}
      />

      <section aria-label="Store services" className="container-page mt-8 lg:mt-12">
        <ul className="flex flex-wrap gap-2">
          {STORES.services.map((s) => (
            <li key={s} className="chip">
              {s}
            </li>
          ))}
        </ul>
      </section>

      <ul className="container-page grid gap-x-grid gap-y-14 pt-10 pb-section md:grid-cols-2 lg:grid-cols-3 lg:pt-12">
        {STORES.locations.map((store, i) => (
          <li key={store.slug}>
            <article aria-labelledby={`${store.slug}-title`}>
              <Media
                src={store.image}
                alt=""
                label={store.city}
                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                preload={i === 0}
                className="aspect-portrait"
              />
              <p className="type-eyebrow mt-4 text-ink-muted">{store.city}</p>
              <h2 id={`${store.slug}-title`} className="type-h4 mt-1">
                {store.name}
              </h2>

              <div className="mt-4 grid grid-cols-2 gap-x-grid gap-y-4 border-t border-line-soft pt-4">
                <address className="not-italic">
                  {store.address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                  <a href={store.phoneHref} className="link-underline mt-2 inline-block">
                    {store.phone}
                  </a>
                </address>
                <dl className="grid grid-cols-[auto_1fr] content-start gap-x-4 gap-y-1">
                  {store.hours.map(([days, time]) => (
                    <div key={days} className="contents">
                      <dt className="text-ink-muted">{days}</dt>
                      <dd>{time}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <Link href="/help/contact" className="btn btn-secondary btn-sm mt-6">
                Book a fitting
              </Link>
            </article>
          </li>
        ))}
      </ul>
    </>
  );
}
