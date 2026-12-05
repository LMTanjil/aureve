import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Media } from "@/components/media";
import { Breadcrumbs } from "@/components/storefront/breadcrumbs";
import { JournalCard } from "@/components/storefront/journal-card";
import { SectionHeading } from "@/components/storefront/section-heading";
import { JOURNAL } from "@/lib/storefront/content";

export function generateStaticParams() {
  return JOURNAL.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const story = JOURNAL.find((s) => s.slug === slug);
  if (!story) return {};
  return { title: story.title, description: story.excerpt };
}

// params are URL data, so they are read inside <Suspense> (see the product page).
export default function StoryPage({ params }) {
  return (
    <Suspense fallback={<StorySkeleton />}>
      <Story params={params} />
    </Suspense>
  );
}

async function Story({ params }) {
  const { slug } = await params;
  const story = JOURNAL.find((s) => s.slug === slug);
  if (!story) notFound();
  const more = JOURNAL.filter((s) => s.slug !== slug);

  return (
    <>
      <div className="container-page pt-4 lg:pt-6">
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Journal", href: "/journal" }, { label: story.title }]}
        />
      </div>

      <article className="pt-8 lg:pt-12">
        <header className="container-narrow">
          <p className="type-eyebrow text-ink-muted">
            {story.category} ·{" "}
            <time dateTime={story.date}>
              {new Date(story.date).toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" })}
            </time>
          </p>
          <h1 className="type-h1 mt-1">{story.title}</h1>
          <p className="type-body-lg mt-4 text-ink-muted">{story.excerpt}</p>
        </header>

        <div className="container-page mt-8 lg:mt-12">
          <Media src={story.image} alt="" label={story.category} sizes="100vw" preload className="aspect-landscape" />
        </div>

        <div className="container-narrow mt-8 space-y-5 type-body-lg lg:mt-12">
          {story.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </article>

      <section aria-labelledby="more-title" className="container-page py-section">
        <SectionHeading id="more-title" title="More stories" link={{ label: "All stories", href: "/journal" }} />
        <ul className="grid gap-x-grid gap-y-10 md:grid-cols-2">
          {more.map((s) => (
            <li key={s.slug}>
              <JournalCard story={s} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

/** Same layout as the page, so nothing shifts when the story streams in. */
function StorySkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading story" className="pt-4 pb-section lg:pt-6">
      <div className="container-page">
        <div className="h-[1.125rem] w-48 bg-surface-strong" />
      </div>
      <div className="container-narrow mt-8 space-y-3 lg:mt-12">
        <div className="h-3 w-24 bg-surface-strong" />
        <div className="h-10 w-3/4 bg-surface-strong" />
      </div>
      <div className="container-page mt-8 lg:mt-12">
        <div className="aspect-landscape bg-surface-strong" />
      </div>
    </div>
  );
}
