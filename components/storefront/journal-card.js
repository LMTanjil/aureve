import Link from "next/link";
import { Media } from "@/components/media";

/** Journal story tile: landscape image, category eyebrow, title. Sits in a 3-column grid. */
export function JournalCard({ story }) {
  return (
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
  );
}
