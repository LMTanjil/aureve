import Link from "next/link";

/** Eyebrow + h2 on the left, optional "View all" style link on the right. */
export function SectionHeading({ id, eyebrow, title, link }) {
  return (
    <div className="mb-8 flex items-end justify-between gap-6 lg:mb-10">
      <div>
        {eyebrow && <p className="type-eyebrow text-ink-muted">{eyebrow}</p>}
        <h2 id={id} className="type-h2 mt-1">
          {title}
        </h2>
      </div>
      {link && (
        <Link href={link.href} className="link mb-1.5 shrink-0">
          {link.label}
        </Link>
      )}
    </div>
  );
}
