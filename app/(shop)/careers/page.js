import { ArrowRightIcon } from "@/components/icons";
import { Media } from "@/components/media";
import { PageIntro } from "@/components/storefront/page-intro";
import { CAREERS } from "@/lib/storefront/company";

export const metadata = {
  title: "Careers",
  description: "Open roles at Aureve in design, production, retail, client care and digital.",
};

const applyHref = (subject) => `mailto:${CAREERS.email}?subject=${encodeURIComponent(subject)}`;

export default function CareersPage() {
  return (
    <>
      <PageIntro
        crumbs={[{ label: "Home", href: "/" }, { label: "Careers" }]}
        eyebrow={CAREERS.eyebrow}
        title={CAREERS.title}
        lead={CAREERS.lead}
      />

      <div className="container-page mt-8 lg:mt-12">
        <Media
          src={CAREERS.image}
          alt=""
          label="Team"
          sizes="100vw"
          preload
          className="aspect-portrait md:aspect-landscape"
        />
      </div>

      <section aria-labelledby="benefits-title" className="container-page pt-section">
        <h2 id="benefits-title" className="type-h2 mb-8 lg:mb-10">
          Working at Aureve
        </h2>
        <ul className="grid gap-x-grid gap-y-8 md:grid-cols-2 lg:grid-cols-4">
          {CAREERS.benefits.map((b) => (
            <li key={b.title} className="border-t border-line-strong pt-4">
              <h3 className="type-body-lg">{b.title}</h3>
              <p className="mt-1 text-ink-muted">{b.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="roles-title" className="container-page py-section">
        <div className="mb-8 flex items-baseline justify-between gap-4 lg:mb-10">
          <h2 id="roles-title" className="type-h2">
            Open roles
          </h2>
          <p className="type-caption text-ink-muted">{CAREERS.roles.length} positions</p>
        </div>

        <ul className="border-t border-line-strong">
          {CAREERS.roles.map((role) => (
            <li key={role.title} className="border-b border-line-soft">
              <a
                href={applyHref(`Application: ${role.title}`)}
                className="group grid gap-x-grid gap-y-1 py-5 md:grid-cols-12 md:items-center"
              >
                <span className="type-body-lg md:col-span-5">{role.title}</span>
                <span className="text-ink-muted md:col-span-2">{role.team}</span>
                <span className="text-ink-muted md:col-span-3">{role.location}</span>
                <span className="flex items-center justify-between gap-4 text-ink-muted md:col-span-2">
                  {role.type}
                  <span className="flex items-center gap-2 text-ink">
                    <span className="link">Apply</span>
                    <ArrowRightIcon className="size-4 transition-transform duration-200 ease-soft group-hover:translate-x-1" />
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-12 max-w-lg">
          <h3 className="type-h4">Don&rsquo;t see your role?</h3>
          <p className="mt-2 text-ink-muted">
            We are always glad to hear from people who share how we work. Send your CV and a short note to{" "}
            <a href={applyHref("Open application")} className="link-underline text-ink">
              {CAREERS.email}
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
