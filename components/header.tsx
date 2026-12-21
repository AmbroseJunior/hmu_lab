import Link from "next/link";
import { getDictionary, getLocale } from "@/lib/dictionaries";
import { navigation, paths, type PageKey } from "@/lib/navigation";
import HeaderNav from "./header_nav";
import Logo from "./logo";

export default async function Header() {
  const locale = await getLocale();
  const { site, pages, header } = await getDictionary();
  const toLink = (page: PageKey) => ({
    href: `/${locale}${paths[page]}`,
    label: pages[page],
  });

  return (
    <header className="sticky top-0 z-50 border-t-2 border-gold bg-white shadow-[0_2px_18px_rgba(0,0,0,0.3)]">
      <div className="relative mx-auto flex max-w-[1360px] items-center justify-between gap-4 px-5 py-3">
        <Link href={`/${locale}`} className="flex items-center gap-3">
          <Logo alt="" eager className="size-20 shrink-0 min-[1400px]:size-24" />
          <span className="max-w-[270px]">
            <span className="block font-title text-base leading-tight text-brand xl:text-[17px]">
              {site.title}
            </span>
            <span className="mt-1 hidden text-xs leading-snug text-gold sm:block">
              {site.department}
              <br />
              {site.university}
            </span>
          </span>
        </Link>
        <HeaderNav
          locale={locale}
          labels={header}
          items={navigation.map(({ page, children = [] }) => ({
            ...toLink(page),
            children: children.map(toLink),
          }))}
        />
      </div>
    </header>
  );
}
