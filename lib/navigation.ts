export const paths = {
  overview: "",
  labs: "/labs",
  bodyComposition: "/labs/body-composition",
  fiveC: "/labs/body-composition/5c-assessment",
  exercisePhysiology: "/labs/exercise-physiology",
  equipment: "/labs/equipment",
  research: "/research",
  kinanthropometry: "/kinanthropometry-isak",
  publications: "/publications",
  education: "/education",
  people: "/people",
  collaborations: "/collaborations",
  contact: "/contacts",
} as const;

export type PageKey = keyof typeof paths;

export const navigation: { page: PageKey; children?: PageKey[] }[] = [
  { page: "overview" },
  {
    page: "labs",
    children: [
      "bodyComposition",
      "fiveC",
      "exercisePhysiology",
      "equipment",
    ],
  },
  { page: "research", children: ["kinanthropometry"] },
  { page: "publications" },
  { page: "education", children: ["kinanthropometry"] },
  { page: "people" },
  { page: "collaborations" },
  { page: "contact" },
];

export const relatedPages: Record<PageKey, PageKey[]> = {
  overview: ["research", "education", "collaborations"],
  labs: ["research", "people", "contact"],
  bodyComposition: ["exercisePhysiology", "research", "people", "contact"],
  fiveC: ["bodyComposition", "equipment", "contact"],
  exercisePhysiology: ["bodyComposition", "research", "people", "contact"],
  equipment: ["bodyComposition", "exercisePhysiology", "research"],
  research: ["labs", "publications", "collaborations"],
  kinanthropometry: ["research", "education", "equipment"],
  publications: ["research", "people", "collaborations"],
  education: ["labs", "research", "people"],
  people: ["labs", "publications", "contact"],
  collaborations: ["research", "labs", "contact"],
  contact: ["labs", "people", "collaborations"],
};

// The pages above a page in the site, from the overview down.
export const parentPages = (page: PageKey): PageKey[] =>
  (Object.keys(paths) as PageKey[]).filter(
    (other) => other !== page && paths[page].startsWith(`${paths[other]}/`),
  );
