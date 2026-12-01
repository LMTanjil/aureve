import { SiteFooter } from "@/components/storefront/site-footer";
import { SiteHeader } from "@/components/storefront/site-header";

// Storefront chrome. Auth, account and design-system routes sit outside this group.
export default function ShopLayout({ children }) {
  return (
    <>
      <a
        href="#main"
        className="btn btn-primary btn-sm sr-only fixed top-2 left-2 z-50 focus:not-sr-only"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="flex-1">
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
