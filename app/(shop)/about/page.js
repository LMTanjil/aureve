import Link from "next/link";
import { Media } from "@/components/media";
import { PageIntro } from "@/components/storefront/page-intro";
import { ABOUT } from "@/lib/storefront/company";

export const metadata = {
  title: "About",
  description: "Aureve makes quiet, well-cut clothing in natural materials, in small runs, with makers we know by name.",
};

export default function AboutPage() {
  return (
    <>
      <PageIntro
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        eyebrow={ABOUT.eyebrow}
        title={ABOUT.title}
        lead={ABOUT.lead}
      />

      <div className="container-page mt-8 lg:mt-12">
        <Media
          src={ABOUT.image}
          alt=""
          label="Studio"
          sizes="100vw"
          preload
          className="aspect-portrait md:aspect-landscape"
        />
      </div>

      <section aria-labelledby="story-title" className="container-page pt-section">
        <div className="grid-layout gap-y-6">
          <h2 id="story-title" className="type-h2 col-span-12 lg:col-span-4">
            Our story
          </h2>
          <div className="col-span-12 space-y-5 type-body-lg lg:col-span-7 lg:col-start-6">
            {ABOUT.story.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section aria-label="Aureve in numbers" className="container-page pt-section">
        <dl className="grid grid-cols-2 gap-x-grid gap-y-8 md:grid-cols-4">
          {ABOUT.facts.map((f) => (
            <div key={f.label} className="border-t border-line-strong pt-4">
              <dt className="type-eyebrow text-ink-muted">{f.label}</dt>
              <dd className="type-h2 mt-2">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="values-title" className="container-page pt-section">
        <h2 id="values-title" className="type-h2 mb-8 lg:mb-10">
          What we believe
        </h2>
        <ul className="grid gap-x-grid gap-y-8 md:grid-cols-3">
          {ABOUT.values.map((v) => (
            <li key={v.title} className="border-t border-line-strong pt-4">
              <h3 className="type-body-lg">{v.title}</h3>
              <p className="mt-1 text-ink-muted">{v.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <nav aria-label="More about Aureve" className="container-page py-section">
        <ul className="flex flex-col gap-3 md:flex-row md:gap-4">
          {ABOUT.links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="btn btn-secondary w-full md:w-auto">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
