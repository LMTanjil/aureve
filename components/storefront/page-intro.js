import { Breadcrumbs } from "@/components/storefront/breadcrumbs";

/**
 * Top of an editorial page: breadcrumbs, then eyebrow and title on the left with
 * the lead paragraph aligned to their baseline on the right (stacked below lg).
 */
export function PageIntro({ crumbs, eyebrow, title, lead }) {
  return (
    <>
      <div className="container-page pt-4 lg:pt-6">
        <Breadcrumbs items={crumbs} />
      </div>

      <header className="container-page pt-8 lg:pt-12">
        <div className="grid-layout gap-y-6">
          <div className="col-span-12 lg:col-span-7">
            <p className="type-eyebrow text-ink-muted">{eyebrow}</p>
            <h1 className="type-h1 mt-1">{title}</h1>
          </div>
          <p className="type-body-lg col-span-12 max-w-lg text-ink-muted lg:col-span-5 lg:col-start-8 lg:self-end">
            {lead}
          </p>
        </div>
      </header>
    </>
  );
}
