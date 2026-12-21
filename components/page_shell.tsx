import Link from "next/link";
import type { ReactNode } from "react";
import { getDictionary, getLocale } from "@/lib/dictionaries";
import { parentPages, paths, relatedPages, type PageKey } from "@/lib/navigation";
import { photos } from "@/lib/photos";
import OnThisPage from "./on_this_page";
import Photo from "./photo";

type Section = {
  id: string;
  title: string;
  content: ReactNode;
  // Headings inside the content that should also be listed in "On This Page".
  subsections?: { id: string; title: string }[];
};

type Props = { page: PageKey; title?: string; sections?: Section[] };

// The layout shared by every page: banner, sections with "On This Page"
// navigation, and links to related pages.
export default async function PageShell({ page, title, sections = [] }: Props) {
  const locale = await getLocale();
  const { pages, navigation } = await getDictionary();
  const heading = title ?? pages[page];
  const parents = parentPages(page);
  const href = (key: PageKey) => `/${locale}${paths[key]}`;

  return (
    <>
      <div
        className={`relative flex items-end bg-linear-to-br from-brand to-menu text-white ${
          photos[page] ? "min-h-[26rem]" : "min-h-56"
        }`}
      >
        <Photo id={page} alt="" sizes="100vw" eager className="absolute inset-0" />
        {photos[page] && (
          <div className="absolute inset-0 bg-linear-to-t from-black/75 to-black/10" />
        )}
        <div className="relative mx-auto w-full max-w-[1360px] px-5 py-10 lg:pr-[360px]">
          {parents.length > 0 && (
            <nav aria-label={navigation.breadcrumb} className="mb-4 text-sm">
              <ol className="flex flex-wrap gap-x-2">
                {parents.map((parent) => (
                  <li key={parent}>
                    <Link href={href(parent)} className="hover:underline">
                      {pages[parent]}
                    </Link>
                    <span aria-hidden="true" className="ml-2">
                      ›
                    </span>
                  </li>
                ))}
                <li aria-current="page" className="font-semibold">
                  {pages[page]}
                </li>
              </ol>
            </nav>
          )}
          <h1 className="text-3xl leading-tight font-semibold md:text-4xl">{heading}</h1>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1360px] px-5 pb-16 lg:pt-12">
        {sections.length > 0 && (
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
            <OnThisPage
              heading={navigation.onThisPage}
              pageTitle={heading}
              items={sections.flatMap(({ id, title, subsections = [] }) => [
                { id, title },
                ...subsections.map((subsection) => ({
                  id: subsection.id,
                  title: subsection.title,
                  nested: true,
                })),
              ])}
            />
            <div className="space-y-14">
              {sections.map(({ id, title, content }) => (
                <section key={id} id={id}>
                  <h2 className="mb-5 text-2xl font-semibold text-brand">{title}</h2>
                  <div className="leading-relaxed">{content}</div>
                </section>
              ))}
            </div>
          </div>
        )}

        <nav
          aria-labelledby="related-pages"
          className={sections.length > 0 ? "mt-16 border-t-2 border-gold pt-8" : "pt-10 lg:pt-0"}
        >
          <h2 id="related-pages" className="text-xl font-semibold text-brand">
            {navigation.relatedPages}
          </h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {relatedPages[page].map((related) => (
              <li key={related}>
                <Link
                  href={href(related)}
                  className="flex h-full items-center justify-between gap-3 border border-gray-200 p-4 font-semibold text-menu shadow-sm hover:border-gold"
                >
                  {pages[related]} <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}
