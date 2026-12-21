import PageShell from "@/components/page_shell";
import { pageMetadata } from "@/lib/dictionaries";

export const generateMetadata = () => pageMetadata("publications");

export default function PublicationsPage() {
  return <PageShell page="publications" />;
}
