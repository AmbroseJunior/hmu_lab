"use client";

import { useEffect, useState } from "react";

export type TocItem = { id: string; title: string; nested?: boolean };

type Props = { items: TocItem[]; heading: string; pageTitle: string };

export default function OnThisPage({ items, heading, pageTitle }: Props) {
  const [activeId, setActiveId] = useState(items[0].id);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const atBottom =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      // The current section is the last one that has reached the point where
      // the browser stops when jumping to a section, just below the header.
      const root = getComputedStyle(document.documentElement);
      const line = parseFloat(root.scrollPaddingTop) + 8;
      const passed = items.filter(({ id }) => {
        const element = document.getElementById(id);
        return element && element.getBoundingClientRect().top <= line;
      });
      const current = atBottom ? items.at(-1) : passed.at(-1);
      setActiveId((current ?? items[0]).id);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [items]);

  const activeTitle = items.find(({ id }) => id === activeId)?.title;

  return (
    <nav
      aria-label={heading}
      className="sticky top-(--header-height) z-40 -mx-5 border-b border-gray-200 bg-gray-50 shadow-sm lg:top-[calc(var(--header-height)+1.5rem)] lg:z-10 lg:order-last lg:mx-0 lg:-mt-24 lg:max-h-[calc(100dvh-var(--header-height)-3rem)] lg:self-start lg:overflow-y-auto lg:border lg:p-5 lg:shadow-md"
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls="on-this-page-list"
        onClick={() => setOpen(!open)}
        className="flex h-12 w-full cursor-pointer items-center justify-between gap-3 px-5 text-left text-sm lg:hidden"
      >
        <span className="truncate">
          {heading}: <strong className="text-brand">{activeTitle}</strong>
        </span>
        <svg
          viewBox="0 0 12 12"
          className={`size-3 shrink-0 ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        >
          <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      </button>
      <div className="hidden lg:block">
        <h2 className="text-xl font-semibold text-brand">{heading}</h2>
        <p className="mt-1 text-xs">{pageTitle}</p>
      </div>
      <ul
        id="on-this-page-list"
        className={`${open ? "block" : "hidden"} absolute inset-x-0 top-full max-h-[50dvh] overflow-y-auto border-b border-gray-200 bg-gray-50 px-5 pb-4 shadow-lg lg:static lg:mt-3 lg:border-0 lg:shadow-none lg:block lg:max-h-none lg:overflow-visible lg:p-0`}
      >
        {items.map(({ id, title, nested }) => (
          <li key={id} className="border-b border-gray-200 last:border-b-0">
            <a
              href={`#${id}`}
              onClick={() => setOpen(false)}
              aria-current={id === activeId ? "location" : undefined}
              className={`block border-l-4 border-transparent py-2 text-sm text-menu hover:text-gold aria-[current=location]:border-gold aria-[current=location]:bg-white aria-[current=location]:font-bold ${
                nested ? "pl-6" : "pl-3"
              }`}
            >
              {title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
