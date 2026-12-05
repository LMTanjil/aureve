import Link from "next/link";
import { AccountIcon, BagIcon } from "@/components/icons";
import { MobileMenu } from "@/components/storefront/mobile-menu";
import { HeaderSearch } from "@/components/storefront/header-search";
import { ANNOUNCEMENT, PRIMARY_NAV } from "@/lib/storefront/content";

const SECONDARY_NAV = [
  { label: "Account", href: "/profile" },
  { label: "Client care", href: "/help/contact" },
  { label: "Stores", href: "/stores" },
];

// Static on purpose: no session read here, so the shell prerenders. /profile
// sends signed-out visitors to /login via proxy.js.
export function SiteHeader() {
  return (
    <>
      <p className="flex h-strip items-center justify-center bg-ink px-gutter text-center type-caption text-canvas">
        {ANNOUNCEMENT}
      </p>

      <header className="header-bar">
        {/* relative: <HeaderSearch> positions its field and results against this row. */}
        <div className="container-page relative grid h-full grid-cols-[1fr_auto_1fr] items-center gap-4">
          <div className="flex items-center">
            <MobileMenu nav={PRIMARY_NAV} secondary={SECONDARY_NAV} />
            <nav aria-label="Main" className="hidden lg:block">
              <ul className="flex gap-6 xl:gap-8">
                {PRIMARY_NAV.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="link">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <Link href="/" aria-label="Aureve home" className="text-xl font-light uppercase tracking-eyebrow lg:text-2xl">
            Aureve
          </Link>

          <div className="flex items-center justify-end gap-1">
            <HeaderSearch />
            <Link href="/profile" aria-label="Account" className="btn btn-ghost btn-icon btn-sm hidden md:inline-flex">
              <AccountIcon />
            </Link>
            <Link href="/bag" aria-label="Shopping bag" className="btn btn-ghost btn-icon btn-sm">
              <BagIcon />
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
