import PageShell from "@/components/page_shell";
import { pageMetadata } from "@/lib/dictionaries";

export const generateMetadata = () => pageMetadata("contact");

export default function ContactPage() {
  return <PageShell page="contact" />;
}
