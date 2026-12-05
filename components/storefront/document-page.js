import Link from "next/link";
import { Breadcrumbs } from "@/components/storefront/breadcrumbs";

/**
 * Shared layout for long-form documents: the legal policies (lib/storefront/legal.js)
 * and the help pages (lib/storefront/help.js). Title, an eyebrow (`doc.eyebrow`, or
 * the `doc.updated` date), a numbered contents list (sticky beside the text from lg),
 * numbered sections, then a contact prompt and `related` links ({ title, links }).
 */
export function DocumentPage({ doc, question, related }) {

  return (
    <>
      <div className="container-page pt-4 lg:pt-6">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: doc.title }]} />
      </div>

      <article className="container-page pt-8 pb-section lg:pt-12">
        <header className="grid-layout gap-y-4">
          <div className="col-span-12 lg:col-span-7 lg:col-start-5">
            <p className="type-eyebrow text-ink-muted">
              {doc.updated ? (
                <>
                  Last updated{" "}
                  <time dateTime={doc.updated}>
                    {new Date(doc.updated).toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" })}
                  </time>
                </>
              ) : (
                doc.eyebrow
              )}
            </p>
            <h1 className="type-h1 mt-1">{doc.title}</h1>
            <p className="type-body-lg mt-4 text-ink-muted">{doc.intro}</p>
          </div>
        </header>

        <div className="grid-layout mt-10 gap-y-10 lg:mt-16">
          <nav aria-labelledby="contents-title" className="col-span-12 lg:col-span-3">
            <div className="border-t border-line-strong pt-4 lg:sticky lg:top-[calc(var(--header-height)+2rem)]">
              <h2 id="contents-title" className="type-eyebrow text-ink-muted">
                On this page
              </h2>
              <ol className="mt-4 space-y-2">
                {doc.sections.map((s, i) => (
                  <li key={s.id} className="flex gap-3">
                    <span aria-hidden="true" className="w-5 shrink-0 text-ink-subtle tabular-nums">
                      {i + 1}.
                    </span>
                    <a href={`#${s.id}`} className="link-muted">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          <div className="col-span-12 space-y-12 lg:col-span-7 lg:col-start-5">
            {doc.sections.map((s, i) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="border-t border-line-soft pt-6">
                <h2 id={`${s.id}-title`} className="type-h4">
                  <span className="text-ink-subtle tabular-nums">{i + 1}.</span> {s.title}
                </h2>
                <div className="mt-4 space-y-4 type-body-lg text-ink-muted">
                  {s.body.map((block, j) => (
                    <Block key={j} block={block} />
                  ))}
                </div>
              </section>
            ))}

            <footer className="border-t border-line-strong pt-6">
              <p className="type-body-lg">
                {question}{" "}
                <Link href="/help/contact" className="link-underline">
                  Contact us
                </Link>
                .
              </p>
              <h2 className="type-eyebrow mt-8 text-ink-muted">{related.title}</h2>
              <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                {related.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="link">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </footer>
          </div>
        </div>
      </article>
    </>
  );
}

function Block({ block }) {
  if (typeof block === "string") return <p>{block}</p>;

  if (block.list) {
    return (
      <ul className="list-disc space-y-2 pl-5 marker:text-ink-subtle">
        {block.list.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }

  if (block.table) {
    return (
      // Scrolls sideways on narrow screens instead of squashing the columns.
      <div className="-mx-gutter overflow-x-auto px-gutter md:mx-0 md:px-0">
        <table className="w-full min-w-[36rem] border-collapse text-left type-body">
          <thead>
            <tr className="border-b border-line-strong">
              {block.table.head.map((h) => (
                <th key={h} scope="col" className="py-3 pr-4 font-normal text-ink">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.table.rows.map((row) => (
              <tr key={row[0]} className="border-b border-line-soft">
                {row.map((cell, k) => (
                  <td key={k} className={`py-3 pr-4 align-top ${k === 0 ? "text-ink" : ""}`}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return null;
}
