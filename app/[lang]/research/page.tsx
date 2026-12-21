import PageLink from "@/components/page_link";
import PageShell from "@/components/page_shell";
import { getDictionary, pageMetadata } from "@/lib/dictionaries";

export const generateMetadata = () => pageMetadata("research");

export default async function ResearchPage() {
  const { pages, research, kinanthropometry } = await getDictionary();
  const { sections } = research;
  const areas = Object.entries(research.areas).map(([id, area]) => ({ id, ...area }));
  return (
    <PageShell
      page="research"
      sections={[
        { id: "about", title: sections.about, content: <p className="text-lg">{research.intro}</p> },
        {
          id: "areas",
          title: sections.areas,
          subsections: areas,
          content: (
            <div className="space-y-6">
              {areas.map(({ id, title, text }) => (
                <div
                  key={id}
                  id={id}
                  className="border border-l-4 border-gray-200 border-l-gold p-6 shadow-sm"
                >
                  <h3 className="text-lg font-semibold text-menu">{title}</h3>
                  <p className="mt-2">{text}</p>
                </div>
              ))}
            </div>
          ),
        },
        { id: "factors", title: sections.factors, content: <p>{research.factors}</p> },
        {
          id: "kinanthropometry",
          title: pages.kinanthropometry,
          content: (
            <>
              <p>{kinanthropometry.short}</p>
              <PageLink page="kinanthropometry" />
            </>
          ),
        },
      ]}
    />
  );
}
