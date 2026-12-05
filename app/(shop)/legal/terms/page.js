import { DocumentPage } from "@/components/storefront/document-page";
import { LEGAL, legalRelated } from "@/lib/storefront/legal";

export const metadata = { title: LEGAL.terms.title, description: LEGAL.terms.description };

export default function TermsPage() {
  return <DocumentPage doc={LEGAL.terms} question="Questions about this policy?" related={legalRelated("terms")} />;
}
