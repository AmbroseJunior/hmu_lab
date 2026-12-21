import CapabilitiesEquipment from "@/components/cap_equipment";
import { pageMetadata } from "@/lib/dictionaries";

export const generateMetadata = () => pageMetadata("equipment");

export default function EquipmentPage() {
  return <CapabilitiesEquipment />;
}
