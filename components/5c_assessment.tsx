import { getDictionary } from "@/lib/dictionaries";
import MarkedList from "./marked_list";
import PageShell from "./page_shell";

export default async function FiveCAssessment() {
  const { fiveC } = await getDictionary();
  const { sections } = fiveC;
  return (
    <PageShell
      page="fiveC"
      sections={[
        { id: "about", title: sections.about, content: <p className="text-lg">{fiveC.about}</p> },
        {
          id: "compartments",
          title: sections.compartments,
          content: <MarkedList items={fiveC.compartments} />,
        },
        { id: "method", title: sections.method, content: <p>{fiveC.method}</p> },
      ]}
    />
  );
}
