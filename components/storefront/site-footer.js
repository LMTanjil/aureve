import Link from "next/link";
import { cacheLife } from "next/cache";
import { NewsletterForm } from "@/components/storefront/newsletter-form";
import { FOOTER_NAV, LEGAL_NAV } from "@/lib/storefront/content";

export function SiteFooter() {
  return (
    <footer className="border-t border-line-soft bg-surface">
      <div className="container-page grid-layout gap-y-12 py-section">
        <div className="col-span-12 lg:col-span-5">
          <h2 className="type-h4">Letters from Aureve</h2>
          <p className="mt-2 mb-6 max-w-sm text-ink-muted">
            New collections, journal stories and invitations, a few times a season.
          </p>
          <NewsletterForm />
        </div>

        {FOOTER_NAV.map((group) => (
          <nav
            key={group.title}
            aria-label={group.title}
            className="col-span-6 md:col-span-4 lg:col-span-2 lg:first-of-type:col-start-7"
          >
            <h2 className="type-eyebrow mb-4 text-ink-muted">{group.title}</h2>
            <ul className="space-y-2">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="container-page flex flex-col gap-3 border-t border-line-soft py-6 type-caption text-ink-muted md:flex-row md:items-center md:justify-between">
        <p>
          &copy; <CopyrightYear /> Aureve. All rights reserved.
        </p>
        <ul className="flex gap-6">
          {LEGAL_NAV.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="link-muted">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

// Cache Components needs `new Date()` captured in a cached scope; refreshed daily.
async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}
