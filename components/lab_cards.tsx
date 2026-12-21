import Link from "next/link";
import { getDictionary, getLocale } from "@/lib/dictionaries";
import { labKeys } from "@/lib/equipment";
import { paths } from "@/lib/navigation";
import Photo from "./photo";

export default async function LabCards() {
  const locale = await getLocale();
  const { pages, labs } = await getDictionary();

  return (
    <div className="grid gap-8 md:grid-cols-2">
      {labKeys.map((lab) => (
        <Link
          key={lab}
          href={`/${locale}${paths[lab]}`}
          className="group flex flex-col border border-gray-200 border-t-4 border-t-gold shadow-sm transition-shadow hover:shadow-lg"
        >
          <Photo id={lab} alt="" sizes="(min-width: 768px) 50vw, 100vw" className="relative aspect-video" />
          <div className="flex flex-1 flex-col p-7">
            <h3 className="text-xl font-semibold text-brand">{pages[lab]}</h3>
            <p className="mt-4 mb-6 leading-relaxed">{labs[lab].focus}</p>
            <span className="mt-auto font-semibold text-menu group-hover:underline">
              {labs.visitLab} <span aria-hidden="true">→</span>
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
