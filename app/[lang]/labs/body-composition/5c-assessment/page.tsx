import FiveCAssessment from "@/components/5c_assessment";
import { pageMetadata } from "@/lib/dictionaries";

export const generateMetadata = () => pageMetadata("fiveC");

export default function FiveCAssessmentPage() {
  return <FiveCAssessment />;
}
