import Link from "next/link";
import { getDictionary, getLocale } from "@/lib/dictionaries";
import { paths, type PageKey } from "@/lib/navigation";

type Props = { page: PageKey; label?: string; hash?: string };

export default async function PageLink({ page, label, hash }: Props) {
  const locale = await getLocale();
  const { pages } = await getDictionary();
  return (
    <Link
      href={`/${locale}${paths[page]}${hash ? `#${hash}` : ""}`}
      className="mt-5 inline-block font-semibold text-menu hover:underline"
    >
      {label ?? pages[page]} <span aria-hidden="true">→</span>
    </Link>
  );
}
