import Image, { getImageProps } from "next/image";

/**
 * An image slot cropped by the frame's aspect class (pass `aspect-*` in className).
 * With no `src` it renders a labelled placeholder, so layouts can be built before
 * photography exists. `tone="dark"` is for slots that carry white text on top.
 *
 * Framing: `position` is the object-position of the cover crop; `zoom` (>1)
 * scales the image about `origin` to show a close-up. Scale `sizes` by the zoom
 * so the browser fetches enough pixels.
 */
export function Media({
  src,
  alt = "",
  label,
  tone = "light",
  sizes = "100vw",
  preload = false,
  position,
  zoom = 1,
  origin = "50% 50%",
  className = "",
  innerClassName = "",
}) {
  const dark = tone === "dark";
  // Zoom is the inline transform; any hover scale in innerClassName multiplies via `scale`.
  const style = {
    objectPosition: position,
    ...(zoom !== 1 && { transform: `scale(${zoom})`, transformOrigin: origin }),
  };

  return (
    <div className={`media ${dark ? "bg-black" : ""} ${className}`}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          preload={preload}
          style={style}
          className={`object-cover ${innerClassName}`}
        />
      ) : (
        <div aria-hidden="true" className={`absolute inset-0 flex items-center justify-center ${innerClassName}`}>
          {label && <span className={`type-micro ${dark ? "text-white/40" : "text-ink-subtle"}`}>{label}</span>}
        </div>
      )}
    </div>
  );
}

/**
 * Art-directed image: a different photo (and crop) below and above `breakpoint`.
 * Each source is { src, width, height } with the photo's intrinsic size. Only the
 * matching source downloads; use `priority` for above-the-fold slots.
 */
export function ArtDirectedMedia({
  mobile,
  desktop,
  alt = "",
  breakpoint = "48rem",
  sizes = "100vw",
  priority = false,
  tone = "light",
  className = "",
}) {
  // <picture> picks one source, so eager loading only fetches the matching image.
  const common = { alt, sizes, loading: priority ? "eager" : "lazy" };
  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({ ...common, ...desktop });
  const {
    props: { srcSet: mobileSrcSet, ...img },
  } = getImageProps({ ...common, ...mobile });

  return (
    <div className={`media ${tone === "dark" ? "bg-black" : ""} ${className}`}>
      <picture className="block size-full">
        <source media={`(min-width: ${breakpoint})`} srcSet={desktopSrcSet} />
        <source srcSet={mobileSrcSet} />
        <img {...img} alt={alt} fetchPriority={priority ? "high" : undefined} className="size-full object-cover" />
      </picture>
    </div>
  );
}
