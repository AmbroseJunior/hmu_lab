import LabCards from "@/components/lab_cards";
import PageShell from "@/components/page_shell";
import { getDictionary } from "@/lib/dictionaries";

export default async function OverviewPage() {
  const { site, overview } = await getDictionary();
  const { sections } = overview;
  return (
    <PageShell
      page="overview"
      title={site.title}
      sections={[
        { id: "about", title: sections.about, content: <p className="text-lg">{overview.intro}</p> },
        { id: "laboratories", title: sections.laboratories, content: <LabCards /> },
        { id: "purpose", title: sections.purpose, content: <p>{overview.closing}</p> },
      ]}
    />
  );
}
