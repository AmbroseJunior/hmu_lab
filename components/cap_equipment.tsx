import { getDictionary } from "@/lib/dictionaries";
import { labEquipment, labKeys } from "@/lib/equipment";
import PageLink from "./page_link";
import PageShell from "./page_shell";
import Photo from "./photo";

export default async function CapabilitiesEquipment() {
  const { pages, equipment, labs } = await getDictionary();

  return (
    <PageShell
      page="equipment"
      sections={[
        {
          id: "about",
          title: labs.selectedEquipment,
          content: <p className="text-lg">{equipment.intro}</p>,
        },
        ...labKeys.map((lab) => ({
          id: lab,
          title: pages[lab],
          subsections: labEquipment[lab].map(({ section }) => ({
            id: section,
            title: equipment.sections[section],
          })),
          content: (
            <>
              {labEquipment[lab].map(({ section, items }) => (
                <div key={section} id={section} className="mt-8">
                  <h3 className="text-lg font-semibold text-menu">{equipment.sections[section]}</h3>
                  <ul className="mt-4 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                    {items.map(({ id, name }) => (
                      <li key={id} className="border border-gray-200 shadow-sm">
                        <Photo
                          id={id}
                          alt={name}
                          sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
                          className="relative aspect-[4/3]"
                        />
                        <div className="p-5">
                          <h4 className="font-semibold text-brand">{name}</h4>
                          <p className="mt-1 text-sm">{equipment.items[id]}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <PageLink page={lab} label={`${equipment.responsibleLab}: ${pages[lab]}`} />
            </>
          ),
        })),
      ]}
    />
  );
}
