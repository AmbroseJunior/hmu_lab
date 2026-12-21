import PageShell from "@/components/page_shell";
import { pageMetadata } from "@/lib/dictionaries";

export const generateMetadata = () => pageMetadata("people");

export default function PeoplePage() {
  return <PageShell page="people" />;
}
