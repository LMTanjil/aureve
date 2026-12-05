import { Suspense } from "react";
import Link from "next/link";
import { LogoutButton } from "@/components/logout-button";
import { Breadcrumbs } from "@/components/storefront/breadcrumbs";
import { requireUser } from "@/lib/auth/current-user";

export const metadata = { title: "Profile", robots: { index: false } };

// Protected by proxy.js (optimistic) and by requireUser() next to the data.
export default function ProfilePage() {
  return (
    <>
      <div className="container-page pt-4 lg:pt-6">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Profile" }]} />
      </div>

      <section aria-labelledby="profile-title" className="container-narrow pt-8 pb-section lg:pt-12">
        <div className="flex items-end justify-between gap-6 border-b border-line-soft pb-6">
          <div>
            <p className="type-eyebrow text-ink-muted">Account</p>
            <h1 id="profile-title" className="type-h1 mt-1">
              Profile
            </h1>
          </div>
          <LogoutButton />
        </div>

        {/* Reading the session is request-time data, so it streams in behind Suspense. */}
        <Suspense fallback={<ProfileSkeleton />}>
          <Details />
        </Suspense>
      </section>
    </>
  );
}

async function Details() {
  const user = await requireUser("/profile");

  const rows = [
    ["Name", user.name],
    ["Email", user.email],
    ["Member since", user.createdAt.toLocaleDateString("en-US", { dateStyle: "long" })],
  ];

  return (
    <>
      <p className="type-body-lg mt-6 text-ink-muted">Welcome back, {user.name.split(" ")[0]}.</p>
      <dl className="mt-4 divide-y divide-line-soft border-b border-line-soft">
        {rows.map(([label, value]) => (
          <div key={label} className="grid grid-cols-[8rem_1fr] gap-4 py-4 md:grid-cols-[12rem_1fr]">
            <dt className="text-ink-muted">{label}</dt>
            <dd className="break-words">{value}</dd>
          </div>
        ))}
      </dl>
      <Link href="/shop/new-in" className="link-underline mt-8 inline-block">
        Continue shopping
      </Link>
    </>
  );
}

function ProfileSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading profile" className="mt-6 space-y-4">
      <div className="h-5 w-48 bg-surface-strong" />
      <div className="h-24 bg-surface-strong" />
    </div>
  );
}
