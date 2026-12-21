import Link from "next/link";
import { getDictionary, getLocale } from "@/lib/dictionaries";
import { navigation, paths, type PageKey } from "@/lib/navigation";
import Logo from "./logo";
import SocialLinks from "./social_links";

const SECRETARY_EMAIL = "Secretariat-nd@hmu.gr";
const HEAD_EMAIL = "vraikos@hmu.gr";
const PHONES = ["+30 2843029492", "+30 2843029494", "+30 2843029497"];
const FAX = "+30 2843026683";

const mapUrl = (locale: string) =>
  `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1152.773408025758!2d26.13586689537513!3d35.193126239622444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1490ef98828c273b%3A0x563e53e9850b81dc!2zzpXOu867zrfOvc65zrrPjCDOnM61z4POv86zzrXOuc6xzrrPjCDOoM6xzr3Otc-AzrnPg8-Ezq7OvM65zr8!5e0!3m2!1s${locale}!2sgr!4v1589525297514!5m2!1s${locale}!2sgr`;

function MailLink({ email }: { email: string }) {
  return (
    <a href={`mailto:${email}`} className="text-[#d8c08c] hover:underline">
      {email}
    </a>
  );
}

export default async function Footer() {
  const locale = await getLocale();
  const { site, pages, footer } = await getDictionary();
  const labPages = navigation.find(({ page }) => page === "labs")?.children ?? [];
  const sections = navigation
    .map(({ page }) => page)
    .filter((page) => page !== "labs");

  const links = (keys: PageKey[]) =>
    keys.map((page) => (
      <li key={page}>
        <Link href={`/${locale}${paths[page]}`} className="hover:underline">
          {pages[page]}
        </Link>
      </li>
    ));

  return (
    <footer className="bg-brand text-sm leading-relaxed text-white">
      <div className="mx-auto grid max-w-[1360px] gap-10 px-5 py-14 md:grid-cols-2 xl:grid-cols-4">
        <div className="space-y-5">
          <p>{footer.about}</p>
          <SocialLinks label={footer.followOn} />
        </div>

        <div>
          <h2 className="font-bold">{site.department}</h2>
          <address className="not-italic">
            {footer.addressLines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </address>
          <iframe
            src={mapUrl(locale)}
            title={`${footer.map}: ${site.department}`}
            loading="lazy"
            allowFullScreen
            className="mt-4 h-44 w-full border-0"
          />
        </div>

        <div>
          <h2 className="font-bold">{footer.secretary}</h2>
          <p>{footer.secretaryName}</p>
          <p>{footer.secretaryRole}</p>
          <p className="mt-3">{footer.hours}</p>
          <p className="mt-3">
            {footer.email}: <MailLink email={SECRETARY_EMAIL} />
          </p>
          <div className="flex gap-2">
            <span>{footer.phone}:</span>
            <ul>
              {PHONES.map((phone) => (
                <li key={phone}>
                  <a href={`tel:${phone.replaceAll(" ", "")}`} className="hover:underline">
                    {phone}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <p>
            {footer.fax}: {FAX}
          </p>
        </div>

        <div>
          <h2 className="font-bold">{footer.head}</h2>
          <p>{footer.headName}</p>
          <p>{footer.headRole}</p>
          <p>
            {footer.email}: <MailLink email={HEAD_EMAIL} />
          </p>
          <Logo alt={site.university} className="mt-6 size-28 rounded-full bg-white" />
        </div>
      </div>

      <div className="mx-auto grid max-w-[1360px] gap-8 border-t border-white/20 px-5 py-8 md:grid-cols-2">
        <nav aria-labelledby="footer-labs">
          <h2 id="footer-labs" className="mb-2 font-bold">
            {pages.labs}
          </h2>
          <ul className="space-y-1">{links(labPages)}</ul>
        </nav>
        <nav aria-labelledby="footer-sections">
          <h2 id="footer-sections" className="mb-2 font-bold">
            {footer.sections}
          </h2>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-1">{links(sections)}</ul>
        </nav>
      </div>

      <p className="bg-brand-dark px-5 py-4 text-center text-xs">© {site.university}</p>
    </footer>
  );
}
