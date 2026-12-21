import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import type { PageKey } from "./navigation";

const dictionaries = {
  en: () => import("../dictionaries/en.json").then((module) => module.default),
  el: () => import("../dictionaries/el.json").then((module) => module.default),
};

export type Locale = keyof typeof dictionaries;

export const locales = Object.keys(dictionaries) as Locale[];

export async function getLocale(): Promise<Locale> {
  const locale = await lang();
  const match = locales.find((supported) => supported === locale);
  if (!match) notFound();
  return match;
}

export async function getDictionary() {
  return dictionaries[await getLocale()]();
}

export async function pageMetadata(page: PageKey): Promise<Metadata> {
  const dict = await getDictionary();
  return { title: dict.pages[page] };
}
