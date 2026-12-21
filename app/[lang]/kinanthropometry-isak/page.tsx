import KinanthropometryIsak from "@/components/kinanthropometry_ISAK";
import { pageMetadata } from "@/lib/dictionaries";

export const generateMetadata = () => pageMetadata("kinanthropometry");

export default function KinanthropometryPage() {
  return <KinanthropometryIsak />;
}
