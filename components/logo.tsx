import Image from "next/image";
import { getLocale } from "@/lib/dictionaries";

type Props = { alt: string; className: string; eager?: boolean };

export default async function Logo({ alt, className, eager = false }: Props) {
  const greek = (await getLocale()) === "el";
  return (
    <Image
      src={greek ? "/hmu-logo-greek.png" : "/hmu_logo_eng.png"}
      alt={alt}
      width={greek ? 512 : 438}
      height={greek ? 512 : 310}
      loading={eager ? "eager" : "lazy"}
      // The Greek file has less empty space around the seal than the English one.
      className={`object-cover ${greek ? "p-1" : ""} ${className}`}
    />
  );
}
