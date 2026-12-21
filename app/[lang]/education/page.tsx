import MarkedList from "@/components/marked_list";
import PageLink from "@/components/page_link";
import PageShell from "@/components/page_shell";
import { getDictionary, pageMetadata } from "@/lib/dictionaries";

export const generateMetadata = () => pageMetadata("education");

export default async function EducationPage() {
  const { pages, education } = await getDictionary();
  const { sections } = education;
  return (
    <PageShell
      page="education"
      sections={[
        { id: "about", title: sections.about, content: <p className="text-lg">{education.intro}</p> },
        { id: "levels", title: sections.levels, content: <MarkedList items={education.levels} /> },
        { id: "training", title: sections.training, content: <p>{education.training}</p> },
        {
          id: "kinanthropometry",
          title: pages.kinanthropometry,
          content: (
            <>
              <p>{education.isak}</p>
              <PageLink page="kinanthropometry" />
            </>
          ),
        },
      ]}
    />
  );
}
