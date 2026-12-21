import PageShell from "@/components/page_shell";
import { pageMetadata } from "@/lib/dictionaries";

export const generateMetadata = () => pageMetadata("collaborations");

export default function CollaborationsPage() {
  return <PageShell page="collaborations" />;
}
