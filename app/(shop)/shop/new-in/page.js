import { ProductCard } from "@/components/product-card";
import { Breadcrumbs } from "@/components/storefront/breadcrumbs";
import { getNewArrivals, toCardProps } from "@/lib/storefront/catalog";

export const metadata = {
  title: "New in",
  description: "The latest Aureve arrivals: brushed wools, soft tailoring and leather goods, newly in.",
};

export default async function NewInPage() {
  const products = await getNewArrivals();

  return (
    <>
      <div className="container-page pt-4 lg:pt-6">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "New in" }]} />
      </div>

      <section aria-labelledby="new-in-title" className="container-page pt-8 pb-section lg:pt-12">
        <header className="mb-8 flex items-end justify-between gap-6 lg:mb-10">
          <div>
            <p className="type-eyebrow text-ink-muted">Just in</p>
            <h1 id="new-in-title" className="type-h1 mt-1">
              New in
            </h1>
            <p className="type-body-lg mt-3 max-w-md text-ink-muted">
              The latest pieces to arrive, newest first.
            </p>
          </div>
          <p className="type-caption mb-1.5 shrink-0 text-ink-muted">
            {products.length} {products.length === 1 ? "piece" : "pieces"}
          </p>
        </header>

        {products.length > 0 ? (
          <ul className="grid-products">
            {products.map((p) => (
              <li key={p.slug}>
                <ProductCard {...toCardProps(p)} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-ink-muted">New pieces are on their way. Please check back soon.</p>
        )}
      </section>
    </>
  );
}
