import { DocumentPage } from "@/components/storefront/document-page";
import { HELP, helpRelated } from "@/lib/storefront/help";

export const metadata = { title: HELP.sizeGuide.title, description: HELP.sizeGuide.description };

export default function SizeGuidePage() {
  return <DocumentPage doc={HELP.sizeGuide} question="Need advice on fit?" related={helpRelated(HELP.sizeGuide.slug)} />;
}
