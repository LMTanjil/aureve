import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PlusIcon } from "@/components/icons";
import { ProductCard } from "@/components/product-card";
import { ProductGallery } from "@/components/product/product-gallery";
import { PurchasePanel } from "@/components/product/purchase-panel";
import { SectionHeading } from "@/components/storefront/section-heading";
import { formatDiscount, formatPrice } from "@/lib/format";
import { getCategory, getProduct, getProducts, getRelatedProducts, toCardProps } from "@/lib/storefront/catalog";
import { productStockState } from "@/lib/storefront/stock";

// Prerender every catalogue product. Unknown slugs fall through to notFound() below.
// (`dynamicParams` is not available with Cache Components.)
export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.description,
    openGraph: { title: product.name, description: product.description, images: [product.images[0].src] },
  };
}

// params are URL data: read them inside <Suspense> so a client navigation can show the
// skeleton immediately (Cache Components "instant" validation). Catalogue slugs are
// still prerendered in full. An unknown slug streams the not-found UI with noindex
// (a 200 status, since the shell has already been sent).
export default function ProductPage({ params }) {
  return (
    <Suspense fallback={<ProductSkeleton />}>
      <Product params={params} />
    </Suspense>
  );
}

async function Product({ params }) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  const category = getCategory(product);
  const related = await getRelatedProducts(product);

  return (
    <>
      <ProductJsonLd product={product} />

      <div className="container-page pt-4 lg:pt-6">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: category.label, href: category.href },
            { label: product.name },
          ]}
        />

        <div className="grid-layout mt-4 gap-y-10 lg:mt-6">
          <div className="col-span-12 lg:col-span-7 xl:col-span-8">
            <ProductGallery images={product.images} name={product.name} />
          </div>

          <div className="col-span-12 lg:col-span-5 lg:pl-4 xl:col-span-4 xl:pl-0">
            <div className="lg:sticky lg:top-header lg:pt-6">
              <ProductSummary product={product} category={category} />
              <div className="mt-8">
                <PurchasePanel name={product.name} colors={product.colors} sizes={product.sizes} />
              </div>
              <ProductDetails product={product} />
            </div>
          </div>
        </div>
      </div>

      <section aria-labelledby="related-title" className="container-page py-section">
        <SectionHeading
          id="related-title"
          title="You may also like"
          link={{ label: `Shop ${category.label.toLowerCase()}`, href: category.href }}
        />
        <ul className="grid-products">
          {related.map((p) => (
            <li key={p.slug}>
              <ProductCard {...toCardProps(p)} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

/* -------------------------------------------------------------------------- */

/** Same grid as the page, so nothing shifts when the product streams in. */
function ProductSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading product" className="container-page pt-4 pb-section lg:pt-6">
      <div className="h-[1.125rem] w-48 bg-surface-strong" />
      <div className="grid-layout mt-4 gap-y-10 lg:mt-6">
        <div className="col-span-12 lg:col-span-7 xl:col-span-8">
          <div className="bleed aspect-portrait bg-surface-strong lg:mx-0" />
        </div>
        <div className="col-span-12 space-y-4 lg:col-span-5 lg:pt-6 lg:pl-4 xl:col-span-4 xl:pl-0">
          <div className="h-3 w-20 bg-surface-strong" />
          <div className="h-8 w-3/4 bg-surface-strong" />
          <div className="h-5 w-24 bg-surface-strong" />
          <div className="h-20 bg-surface-strong" />
          <div className="h-13 bg-surface-strong" />
        </div>
      </div>
    </div>
  );
}

function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-2 type-caption text-ink-muted">
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-x-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {item.href ? (
              <Link href={item.href} className="link-muted">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-ink">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

function ProductSummary({ product, category }) {
  const soldOut = productStockState(product.sizes) === "out";
  const badge = soldOut ? "Sold out" : product.badge;

  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <Link href={category.href} className="type-eyebrow link text-ink-muted">
          {category.label}
        </Link>
        {badge && <p className="badge">{badge}</p>}
      </div>
      <h1 className="type-h3 mt-2">{product.name}</h1>

      <p className="price mt-3 flex flex-wrap items-baseline gap-x-3 type-body-lg">
        {product.compareAt && (
          <span className="price-was">
            <span className="sr-only">Was </span>
            {formatPrice(product.compareAt)}
          </span>
        )}
        <span>
          {product.compareAt && <span className="sr-only">now </span>}
          {formatPrice(product.price)}
        </span>
        {product.compareAt && (
          <span className="type-body text-ink-muted">{formatDiscount(product.price, product.compareAt)}</span>
        )}
      </p>
      <p className="type-caption mt-1 text-ink-muted">Duties and taxes included.</p>

      <p className="mt-6 text-ink-muted">{product.description}</p>
    </div>
  );
}

function ProductDetails({ product }) {
  const sections = [
    {
      title: "Details",
      open: true,
      body: (
        <ul className="list-inside list-disc space-y-1 marker:text-ink-subtle">
          {product.details.map((d) => (
            <li key={d}>{d}</li>
          ))}
          <li>{product.origin}</li>
        </ul>
      ),
    },
    { title: "Composition and care", body: [product.composition, product.care] },
    { title: "Shipping and returns", body: product.shipping },
  ];

  return (
    <div className="mt-10 border-b border-line-soft">
      {sections.map((s) => (
        <details key={s.title} open={s.open} className="group border-t border-line-soft">
          <summary className="flex cursor-pointer list-none items-center justify-between py-4 [&::-webkit-details-marker]:hidden">
            {s.title}
            <PlusIcon className="size-4 transition-transform duration-200 group-open:rotate-45" />
          </summary>
          <div className="pb-5 text-ink-muted">
            {Array.isArray(s.body) ? (
              <div className="space-y-2">
                {s.body.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            ) : (
              s.body
            )}
          </div>
        </details>
      ))}
    </div>
  );
}

/** schema.org Product data for search results (price, availability). */
function ProductJsonLd({ product }) {
  const availability = {
    in: "https://schema.org/InStock",
    low: "https://schema.org/LimitedAvailability",
    out: "https://schema.org/OutOfStock",
  }[productStockState(product.sizes)];

  const data = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.images.map((i) => i.src),
    brand: { "@type": "Brand", name: "Aureve" },
    color: product.colors.map((c) => c.name).join(", "),
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "USD",
      availability,
    },
  };

  return (
    <script
      type="application/ld+json"
      // Escape "<" so product copy can never close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
