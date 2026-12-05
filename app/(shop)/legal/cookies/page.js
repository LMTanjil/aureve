import { DocumentPage } from "@/components/storefront/document-page";
import { LEGAL, legalRelated } from "@/lib/storefront/legal";

export const metadata = { title: LEGAL.cookies.title, description: LEGAL.cookies.description };

export default function CookiesPage() {
  return <DocumentPage doc={LEGAL.cookies} question="Questions about this policy?" related={legalRelated("cookies")} />;
}
