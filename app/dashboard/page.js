import { Suspense } from "react";
import { requireUser } from "@/lib/auth/current-user";
import { LogoutButton } from "@/components/logout-button";

export const metadata = { title: "Dashboard" };

export default function DashboardPage() {
  return (
    <main className="container-narrow section flex-1">
      <div className="flex items-center justify-between gap-4 border-b border-line-soft pb-6">
        <h1 className="type-h2">Account</h1>
        <LogoutButton />
      </div>

      {/* Reading the session is request-time data, so it streams in behind Suspense. */}
      <Suspense fallback={<p className="mt-8 text-ink-muted">Loading your account…</p>}>
        <Account />
      </Suspense>
    </main>
  );
}

async function Account() {
  const user = await requireUser("/dashboard");

  const rows = [
    ["Name", user.name],
    ["Email", user.email],
    ["Member since", user.createdAt.toLocaleDateString("en-US", { dateStyle: "medium" })],
  ];

  return (
    <dl className="divide-y divide-line-soft">
      {rows.map(([label, value]) => (
        <div key={label} className="grid grid-cols-[8rem_1fr] gap-4 py-4 md:grid-cols-[12rem_1fr]">
          <dt className="text-ink-muted">{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
