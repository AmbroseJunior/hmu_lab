import LabCards from "@/components/lab_cards";
import PageLink from "@/components/page_link";
import PageShell from "@/components/page_shell";
import { getDictionary, pageMetadata } from "@/lib/dictionaries";

export const generateMetadata = () => pageMetadata("labs");

export default async function LabsPage() {
  const { pages, labs, equipment, fiveC } = await getDictionary();
  return (
    <PageShell
      page="labs"
      sections={[
        {
          id: "about",
          title: labs.sections.aboutAll,
          content: <p className="text-lg">{labs.intro}</p>,
        },
        { id: "laboratories", title: labs.sections.laboratories, content: <LabCards /> },
        {
          id: "equipment",
          title: pages.equipment,
          content: (
            <>
              <p>{equipment.intro}</p>
              <PageLink page="equipment" label={labs.viewEquipment} />
            </>
          ),
        },
        {
          id: "five-compartment",
          title: pages.fiveC,
          content: (
            <>
              <p>{fiveC.about}</p>
              <PageLink page="fiveC" />
            </>
          ),
        },
      ]}
    />
  );
}
