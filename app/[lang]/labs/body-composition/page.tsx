import LabProfile from "@/components/lab_profile";
import { pageMetadata } from "@/lib/dictionaries";

export const generateMetadata = () => pageMetadata("bodyComposition");

export default function BodyCompositionPage() {
  return <LabProfile lab="bodyComposition" />;
}
