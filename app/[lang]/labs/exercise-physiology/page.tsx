import LabProfile from "@/components/lab_profile";
import { pageMetadata } from "@/lib/dictionaries";

export const generateMetadata = () => pageMetadata("exercisePhysiology");

export default function ExercisePhysiologyPage() {
  return <LabProfile lab="exercisePhysiology" />;
}
