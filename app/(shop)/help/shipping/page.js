import { DocumentPage } from "@/components/storefront/document-page";
import { HELP, helpRelated } from "@/lib/storefront/help";

export const metadata = { title: HELP.shipping.title, description: HELP.shipping.description };

export default function ShippingPage() {
  return <DocumentPage doc={HELP.shipping} question="Questions about a delivery?" related={helpRelated(HELP.shipping.slug)} />;
}
