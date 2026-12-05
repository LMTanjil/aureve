import Link from "next/link";
import { ContactForm } from "@/components/storefront/contact-form";
import { PageIntro } from "@/components/storefront/page-intro";
import { CONTACT } from "@/lib/storefront/legal";

export const metadata = {
  title: "Contact us",
  description: "Get in touch with Aureve Client Care by email, phone or message.",
};

export default function ContactPage() {
  return (
    <>
      <PageIntro
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact us" }]}
        eyebrow="Client care"
        title="Contact us"
        lead={`Questions about an order, sizing or caring for a piece? Our team is here to help. ${CONTACT.responseTime}`}
      />

      <div className="container-page grid-layout gap-y-12 py-section">
        <aside aria-label="Contact details" className="col-span-12 lg:col-span-4">
          <dl className="grid gap-x-grid gap-y-8 md:grid-cols-2 lg:grid-cols-1">
            <Detail term="Email">
              <a href={`mailto:${CONTACT.email}`} className="link-underline">
                {CONTACT.email}
              </a>
            </Detail>
            <Detail term="Phone">
              <a href={CONTACT.phoneHref} className="link-underline">
                {CONTACT.phone}
              </a>
            </Detail>
            <Detail term="Hours">
              {CONTACT.hours.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </Detail>
            <Detail term="Write to us">
              <address className="not-italic">
                {CONTACT.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </Detail>
          </dl>
          <p className="mt-8 text-ink-muted">
            How we handle your message is described in our{" "}
            <Link href="/legal/privacy" className="link-underline text-ink">
              privacy policy
            </Link>
            .
          </p>
        </aside>

        <section aria-labelledby="form-title" className="col-span-12 lg:col-span-7 lg:col-start-6">
          <h2 id="form-title" className="type-h3 mb-8">
            Send us a message
          </h2>
          <ContactForm topics={CONTACT.topics} />
        </section>
      </div>
    </>
  );
}

function Detail({ term, children }) {
  return (
    <div className="border-t border-line-strong pt-4">
      <dt className="type-eyebrow text-ink-muted">{term}</dt>
      <dd className="type-body-lg mt-2">{children}</dd>
    </div>
  );
}
