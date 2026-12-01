import Link from "next/link";
import { Media } from "@/components/media";
import { formatDiscount, formatPrice } from "@/lib/format";

// Cards sit in grid-products: 2 columns, 3 from 1024px, 4 from 1440px.
const GRID_SIZES = "(min-width: 1440px) 25vw, (min-width: 1024px) 33vw, 50vw";

/**
 * Product tile: 4:5 image (alternate view on hover), text badge, name, price, colour count.
 * `image` / `altImage` are a URL or { src, position, zoom, origin } (see <Media>).
 */
export function ProductCard({
  href,
  name,
  price,
  compareAt,
  badge,
  colors,
  image,
  altImage,
  soldOut = false,
  sizes = GRID_SIZES,
}) {
  const img = typeof image === "string" ? { src: image } : (image ?? {});
  const alt = typeof altImage === "string" ? { src: altImage } : altImage;

  return (
    <Link href={href} className="group block">
      <div className="relative">
        <Media
          src={img.src}
          alt={name}
          label="Front"
          sizes={sizes}
          position={img.position}
          zoom={img.zoom}
          origin={img.origin}
          className={`aspect-portrait ${soldOut ? "opacity-60" : ""}`}
          // With a second view, crossfade to it on hover; otherwise a slow zoom.
          innerClassName={alt ? "" : "transition-[scale] duration-700 ease-soft group-hover:scale-[1.04]"}
        />
        {alt && (
          <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <Media src={alt.src} alt="" sizes={sizes} position={alt.position} className="size-full" />
          </div>
        )}
      </div>
      <div className="mt-3 space-y-0.5">
        {soldOut ? <p className="badge">Sold out</p> : badge && <p className="badge">{badge}</p>}
        <p>{name}</p>
        <p className="price flex flex-wrap gap-x-2">
          {compareAt && (
            <span className="price-was">
              <span className="sr-only">Was </span>
              {formatPrice(compareAt)}
            </span>
          )}
          <span>
            {compareAt && <span className="sr-only">now </span>}
            {formatPrice(price)}
          </span>
          {compareAt && <span className="text-ink-muted">{formatDiscount(price, compareAt)}</span>}
        </p>
        {colors > 1 && (
          <p className="type-caption text-ink-muted">
            + {colors - 1} {colors === 2 ? "colour" : "colours"}
          </p>
        )}
      </div>
    </Link>
  );
}
