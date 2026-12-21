import type { Metadata } from "next";
import { Actor, Open_Sans } from "next/font/google";
import BackToTop from "@/components/back_to_top";
import Footer from "@/components/footer";
import Header from "@/components/header";
import { getDictionary, getLocale, locales } from "@/lib/dictionaries";
import "../globals.css";

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin", "greek"],
});

// Actor has no Greek letters, so Greek titles fall back to Open Sans.
const actor = Actor({
  variable: "--font-actor",
  subsets: ["latin"],
  weight: "400",
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getDictionary();
  return {
    title: { default: site.title, template: `%s | ${site.title}` },
    description: `${site.department}, ${site.university}`,
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const { navigation } = await getDictionary();
  return (
    <html
      lang={await getLocale()}
      data-scroll-behavior="smooth"
      className={`${openSans.variable} ${actor.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <BackToTop label={navigation.backToTop} />
      </body>
    </html>
  );
}
