import type { EquipmentId } from "./equipment";
import type { PageKey } from "./navigation";

// To add a photo, put the file in public/ and list it here, for example:
//   research: "/photos/research.jpg",   (page banner)
//   horizon: "/photos/horizon.jpg",     (equipment card)
// A laboratory's photo is used for its page banner and its card.
export const photos: Partial<Record<PageKey | EquipmentId, string>> = {};
