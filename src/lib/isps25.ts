export const ISPS25_OTHER_DETERMINED_CAUSES = [
  { id: "dissection", label: "Arterial dissection" },
  { id: "vasculitis", label: "CNS vasculitis" },
  { id: "moyamoya", label: "Moyamoya disease/syndrome" },
  { id: "focalCerebralArteriopathy", label: "Focal cerebral arteriopathy (FCA)", referenceSectionId: "fca-reference" },
  { id: "thrombophiliaPositive", label: "Thrombophilia positive" },
  { id: "cancerAssociated", label: "Cancer-associated" },
  { id: "sickleCell", label: "Sickle cell disease" },
  { id: "drugRelated", label: "Drug-related (cocaine, etc.)" },
  { id: "iatrogenic", label: "Iatrogenic / procedural" },
  { id: "geneticVasculopathy", label: "Genetic vasculopathy (CADASIL, Fabry)" },
] as const;

export type Isps25OtherDeterminedId = (typeof ISPS25_OTHER_DETERMINED_CAUSES)[number]["id"];
