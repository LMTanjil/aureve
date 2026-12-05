import { DocumentPage } from "@/components/storefront/document-page";
import { HELP, helpRelated } from "@/lib/storefront/help";

export const metadata = { title: HELP.returns.title, description: HELP.returns.description };

export default function ReturnsPage() {
  return <DocumentPage doc={HELP.returns} question="Need help with a return?" related={helpRelated(HELP.returns.slug)} />;
}
