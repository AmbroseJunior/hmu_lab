import Image from "next/image";
import { photos } from "@/lib/photos";

type Props = {
  id: keyof typeof photos;
  alt: string;
  sizes: string;
  className?: string;
  eager?: boolean;
};

// Renders nothing until a photo is listed in lib/photos.ts.
export default function Photo({ id, alt, sizes, className = "", eager = false }: Props) {
  const src = photos[id];
  if (!src) return null;
  return (
    <div className={`overflow-hidden bg-gray-100 ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        className="object-cover"
      />
    </div>
  );
}
