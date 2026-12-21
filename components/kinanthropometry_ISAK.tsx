import { getDictionary } from "@/lib/dictionaries";
import MarkedList from "./marked_list";
import PageShell from "./page_shell";

export default async function KinanthropometryIsak() {
  const { kinanthropometry } = await getDictionary();
  const { sections } = kinanthropometry;
  return (
    <PageShell
      page="kinanthropometry"
      sections={[
        {
          id: "about",
          title: sections.about,
          content: <p className="text-lg">{kinanthropometry.intro}</p>,
        },
        {
          id: "activities",
          title: sections.activities,
          content: <MarkedList items={kinanthropometry.activities} />,
        },
        { id: "isak", title: sections.isak, content: <p>{kinanthropometry.isak}</p> },
      ]}
    />
  );
}
