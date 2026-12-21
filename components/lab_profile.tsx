import { getDictionary } from "@/lib/dictionaries";
import { labEquipment, type LabKey } from "@/lib/equipment";
import MarkedList from "./marked_list";
import PageLink from "./page_link";
import PageShell from "./page_shell";

export default async function LabProfile({ lab }: { lab: LabKey }) {
  const { pages, labs, equipment, fiveC } = await getDictionary();
  const profile = labs[lab];

  return (
    <PageShell
      page={lab}
      sections={[
        {
          id: "about",
          title: labs.sections.about,
          content: <p className="text-lg">{profile.focus}</p>,
        },
        {
          id: "capabilities",
          title: profile.capabilitiesTitle,
          content: <MarkedList items={profile.capabilities} />,
        },
        {
          id: "equipment",
          title: labs.selectedEquipment,
          content: (
            <>
              <div className="grid gap-6 md:grid-cols-2">
                {labEquipment[lab].map(({ section, items }) => (
                  <div key={section} className="border border-gray-200 p-6 shadow-sm">
                    <h3 className="font-semibold text-menu">{equipment.sections[section]}</h3>
                    <ul className="mt-4 space-y-2 text-sm">
                      {items.map(({ id, name }) => (
                        <li key={id}>{name}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <PageLink page="equipment" hash={lab} label={labs.viewEquipment} />
            </>
          ),
        },
        ...(lab === "bodyComposition"
          ? [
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
            ]
          : []),
      ]}
    />
  );
}
