export const labKeys = ["bodyComposition", "exercisePhysiology"] as const;

export type LabKey = (typeof labKeys)[number];

// Model names are the same in both languages. What each instrument is used for
// is in dictionaries/*.json, under equipment.items.
export const labEquipment = {
  bodyComposition: [
    {
      section: "multicompartment",
      items: [
        { id: "horizon", name: "Hologic Horizon DXA" },
        { id: "bodpod", name: "COSMED BOD POD" },
        { id: "hydroscale", name: "HydroScale" },
        { id: "sfb7", name: "ImpediMed SFB7 BIS" },
        { id: "multiscan", name: "Bodystat Multiscan 5000" },
      ],
    },
    {
      section: "bioelectrical",
      items: [
        { id: "mc780", name: "Tanita MC-780MA" },
        { id: "quadscan", name: "Bodystat QuadScan 4000" },
        { id: "mdd1500", name: "Bodystat 1500 MDD" },
        { id: "viscan", name: "Tanita ViSCAN / AB-140" },
      ],
    },
    {
      section: "morphology",
      items: [
        { id: "fit3d", name: "Fit3D" },
        { id: "bodymetrix", name: "BodyMetrix BX2000" },
        { id: "harpenden", name: "Harpenden" },
      ],
    },
    {
      section: "metabolism",
      items: [
        { id: "quark", name: "COSMED Quark PFT" },
        { id: "fitmate", name: "Fitmate / Fitmate Pro" },
        { id: "actigraph", name: "ActiGraph" },
        { id: "futrex", name: "Futrex NIR" },
      ],
    },
  ],
  exercisePhysiology: [
    {
      section: "ergometers",
      items: [
        { id: "treadmill", name: "Marathon L Medical TR 1109" },
        { id: "ergomedic", name: "Ergomedic 893 Ea / 874 E" },
      ],
    },
    {
      section: "cardiorespiratory",
      items: [
        { id: "fitmateExercise", name: "Fitmate" },
        { id: "polar", name: "Polar" },
      ],
    },
    {
      section: "functional",
      items: [
        { id: "moxy", name: "Moxy Monitor" },
        { id: "takei", name: "Takei" },
      ],
    },
  ],
} as const;

type Section = (typeof labEquipment)[LabKey][number];

export type EquipmentId = Section["items"][number]["id"];
