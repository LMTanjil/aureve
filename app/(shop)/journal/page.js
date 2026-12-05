import { Breadcrumbs } from "@/components/storefront/breadcrumbs";
import { JournalCard } from "@/components/storefront/journal-card";
import { JOURNAL } from "@/lib/storefront/content";

export const metadata = {
  title: "Journal",
  description: "Stories and craft from Aureve: lookbooks, our stores, and how to care for what you own.",
};

export default function JournalPage() {
  return (
    <>
      <div className="container-page pt-4 lg:pt-6">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Journal" }]} />
      </div>

      <section aria-labelledby="journal-title" className="container-page pt-8 pb-section lg:pt-12">
        <header className="mb-8 lg:mb-10">
          <p className="type-eyebrow text-ink-muted">Journal</p>
          <h1 id="journal-title" className="type-h1 mt-1">
            Stories and craft
          </h1>
        </header>
        <ul className="grid gap-x-grid gap-y-10 md:grid-cols-3">
          {JOURNAL.map((story) => (
            <li key={story.slug}>
              <JournalCard story={story} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
