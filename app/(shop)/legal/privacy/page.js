import { DocumentPage } from "@/components/storefront/document-page";
import { LEGAL, legalRelated } from "@/lib/storefront/legal";

export const metadata = { title: LEGAL.privacy.title, description: LEGAL.privacy.description };

export default function PrivacyPage() {
  return <DocumentPage doc={LEGAL.privacy} question="Questions about this policy?" related={legalRelated("privacy")} />;
}
