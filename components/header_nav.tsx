"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import LanguageFlag from "./language_flag";

type NavLink = { href: string; label: string };

type Props = {
  locale: "en" | "el";
  items: (NavLink & { children: NavLink[] })[];
  labels: {
    mainMenu: string;
    openMenu: string;
    closeMenu: string;
    submenu: string;
    switchLanguage: string;
  };
};

export default function HeaderNav({ locale, items, labels }: Props) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [openItem, setOpenItem] = useState<string | null>(null);

  const otherLocale = locale === "en" ? "el" : "en";
  const isCurrent = (href: string) => (pathname === href ? "page" : undefined);
  // The overview is the home page, so every path starts with its href.
  const isActive = (href: string) =>
    pathname === href || (href !== `/${locale}` && pathname.startsWith(`${href}/`));
  const closeAll = () => {
    setMenuOpen(false);
    setOpenItem(null);
  };

  return (
    <div
      className="flex shrink-0 items-center gap-4"
      onKeyDown={(event) => {
        if (event.key === "Escape") closeAll();
      }}
    >
      <nav
        id="main-menu"
        aria-label={labels.mainMenu}
        className={`${menuOpen ? "block" : "hidden"} absolute inset-x-0 top-full max-h-[calc(100dvh-7rem)] overflow-y-auto border-t border-gray-200 bg-white px-5 py-3 shadow-lg xl:static xl:block xl:max-h-none xl:overflow-visible xl:border-0 xl:p-0 xl:shadow-none`}
      >
        <ul className="xl:flex xl:items-center xl:gap-3 min-[1400px]:gap-4">
          {items.map((item) => {
            const open = openItem === item.href;
            return (
              <li
                key={item.href}
                className="relative"
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") setOpenItem(item.href);
                }}
                onPointerLeave={(event) => {
                  if (event.pointerType === "mouse") setOpenItem(null);
                }}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) {
                    setOpenItem(null);
                  }
                }}
              >
                <div className="flex items-center gap-1">
                  <Link
                    href={item.href}
                    onClick={closeAll}
                    aria-current={isCurrent(item.href)}
                    className={`block py-2 text-[15px] font-semibold hover:text-gold xl:py-4 xl:text-sm min-[1400px]:text-[15px] ${
                      isActive(item.href) ? "text-gold" : "text-menu"
                    }`}
                  >
                    {item.label}
                  </Link>
                  {item.children.length > 0 && (
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-label={`${labels.submenu}: ${item.label}`}
                      onClick={() => setOpenItem(open ? null : item.href)}
                      className="hidden cursor-pointer p-1 text-menu hover:text-gold xl:block"
                    >
                      <svg viewBox="0 0 12 12" className="size-2.5" aria-hidden="true">
                        <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="2" />
                      </svg>
                    </button>
                  )}
                </div>
                {item.children.length > 0 && (
                  <ul
                    className={`${open ? "xl:block" : "xl:hidden"} pl-4 xl:absolute xl:left-0 xl:top-full xl:w-72 xl:border-t-2 xl:border-gold xl:bg-white xl:p-3 xl:shadow-lg`}
                  >
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          onClick={closeAll}
                          aria-current={isCurrent(child.href)}
                          className="block py-2 text-sm text-menu hover:text-gold aria-[current=page]:text-gold xl:px-2"
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </nav>

      <Link
        href={pathname.replace(/^\/[^/]+/, `/${otherLocale}`)}
        hrefLang={otherLocale}
        lang={otherLocale}
        aria-label={labels.switchLanguage}
        title={labels.switchLanguage}
        onClick={closeAll}
        className="p-2"
      >
        <LanguageFlag locale={otherLocale} />
      </Link>

      <button
        type="button"
        aria-expanded={menuOpen}
        aria-controls="main-menu"
        aria-label={menuOpen ? labels.closeMenu : labels.openMenu}
        onClick={() => setMenuOpen(!menuOpen)}
        className="cursor-pointer p-2 text-menu xl:hidden"
      >
        <svg viewBox="0 0 24 24" className="size-7" aria-hidden="true">
          <path
            d={menuOpen ? "M5 5l14 14M19 5L5 19" : "M3 6h18M3 12h18M3 18h18"}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>
      </button>
    </div>
  );
}
