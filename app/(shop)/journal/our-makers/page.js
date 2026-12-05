import { Media } from "@/components/media";
import { Breadcrumbs } from "@/components/storefront/breadcrumbs";
import { MAKERS } from "@/lib/storefront/content";

export const metadata = {
  title: "Our makers",
  description: "The mills and workshops in Italy and Portugal that make every Aureve piece.",
};

// A static route: it takes precedence over /journal/[slug].
export default function OurMakersPage() {
  return (
    <>
      <div className="container-page pt-4 lg:pt-6">
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Journal", href: "/journal" }, { label: "Our makers" }]}
        />
      </div>

      <header className="container-page pt-8 lg:pt-12">
        <div className="grid-layout gap-y-6">
          <div className="col-span-12 lg:col-span-7">
            <p className="type-eyebrow text-ink-muted">{MAKERS.eyebrow}</p>
            <h1 className="type-h1 mt-1">{MAKERS.title}</h1>
          </div>
          <p className="type-body-lg col-span-12 max-w-lg text-ink-muted lg:col-span-5 lg:col-start-8 lg:self-end">
            {MAKERS.lead}
          </p>
        </div>
      </header>

      <div className="container-page mt-8 lg:mt-12">
        <Media
          src={MAKERS.image}
          alt=""
          label="Atelier"
          sizes="100vw"
          preload
          className="aspect-portrait md:aspect-landscape"
        />
      </div>

      <section aria-labelledby="workshops-title" className="container-page pt-section">
        <h2 id="workshops-title" className="type-h2 mb-8 lg:mb-10">
          Mills and workshops
        </h2>
        <ul className="grid gap-x-grid gap-y-8 md:grid-cols-2">
          {MAKERS.workshops.map((w) => (
            <li key={w.name} className="border-t border-line-strong pt-4">
              <p className="type-eyebrow text-ink-muted">
                {w.place} · {w.craft}
              </p>
              <h3 className="type-h4 mt-1">{w.name}</h3>
              <p className="mt-2 max-w-md text-ink-muted">{w.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-label="How we work" className="container-page py-section">
        <ul className="grid gap-x-grid gap-y-8 md:grid-cols-3">
          {MAKERS.principles.map((p) => (
            <li key={p.title} className="border-t border-line-strong pt-4">
              <h3 className="type-body-lg">{p.title}</h3>
              <p className="mt-1 text-ink-muted">{p.body}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
