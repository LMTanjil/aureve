import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/product-card";
import { Breadcrumbs } from "@/components/storefront/breadcrumbs";
import { getCollection, getCollectionSlugs, toCardProps } from "@/lib/storefront/catalog";

// Prerender every category. Unknown slugs fall through to notFound() below.
export async function generateStaticParams() {
  const slugs = await getCollectionSlugs();
  return slugs.map((category) => ({ category }));
}

export async function generateMetadata({ params }) {
  const { category } = await params;
  const collection = await getCollection(category);
  if (!collection) return {};
  return {
    title: collection.label,
    description: `Shop Aureve ${collection.label.toLowerCase()}: considered pieces made in small runs in Italy and Portugal.`,
  };
}

// params are URL data, so they are read inside <Suspense> (see the product page).
export default function CollectionPage({ params }) {
  return (
    <Suspense fallback={<CollectionSkeleton />}>
      <Collection params={params} />
    </Suspense>
  );
}

async function Collection({ params }) {
  const { category } = await params;
  const collection = await getCollection(category);
  if (!collection) notFound();
  const { label, products } = collection;

  return (
    <>
      <div className="container-page pt-4 lg:pt-6">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label }]} />
      </div>

      <section aria-labelledby="collection-title" className="container-page pt-8 pb-section lg:pt-12">
        <header className="mb-8 flex items-end justify-between gap-6 lg:mb-10">
          <div>
            <p className="type-eyebrow text-ink-muted">Shop</p>
            <h1 id="collection-title" className="type-h1 mt-1">
              {label}
            </h1>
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
          <p className="text-ink-muted">Nothing here yet. New pieces are on their way.</p>
        )}
      </section>
    </>
  );
}

/** Same layout as the page, so nothing shifts when the listing streams in. */
function CollectionSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading products" className="container-page pt-4 pb-section lg:pt-6">
      <div className="h-[1.125rem] w-32 bg-surface-strong" />
      <div className="mt-8 mb-8 space-y-3 lg:mt-12 lg:mb-10">
        <div className="h-3 w-12 bg-surface-strong" />
        <div className="h-10 w-48 bg-surface-strong" />
      </div>
      <ul className="grid-products">
        {Array.from({ length: 4 }, (_, i) => (
          <li key={i}>
            <div className="aspect-portrait bg-surface-strong" />
          </li>
        ))}
      </ul>
    </div>
  );
}
