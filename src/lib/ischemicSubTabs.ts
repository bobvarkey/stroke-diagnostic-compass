import {
  DRUG_INDUCED_LABEL,
  DRUG_INDUCED_SECTION_ID,
  DRUG_INDUCED_SUB_TAB,
  NACS_ON_FCA_SECTION_ID,
  NACS_SECTION_ID,
} from "@/data/nacs";
import { RADIATION_VASCULOPATHY_SECTION_ID } from "@/data/radiationVasculopathy";

export const ISCHEMIC_SUB_TABS = [
  { value: "ischemic-modules", label: "Ischemic Modules", activeClassName: "data-[state=active]:bg-accent-blue data-[state=active]:text-white" },
  { value: "carotid-revasc", label: "Carotid Revascularisation", activeClassName: "data-[state=active]:bg-teal-600 data-[state=active]:text-white" },
  { value: "fca", label: "FCA", activeClassName: "data-[state=active]:bg-purple-600 data-[state=active]:text-white" },
  { value: DRUG_INDUCED_SUB_TAB, label: DRUG_INDUCED_LABEL, activeClassName: "data-[state=active]:bg-amber-600 data-[state=active]:text-white" },
] as const;

export type IschemicSubTab = (typeof ISCHEMIC_SUB_TABS)[number]["value"];

export const FCA_SECTION_ID = "fca-reference";

export const SUB_TAB_SECTIONS: Partial<Record<IschemicSubTab, readonly string[]>> = {
  "carotid-revasc": [RADIATION_VASCULOPATHY_SECTION_ID],
  fca: [FCA_SECTION_ID, NACS_ON_FCA_SECTION_ID],
  [DRUG_INDUCED_SUB_TAB]: [DRUG_INDUCED_SECTION_ID, NACS_SECTION_ID],
};

export function subTabForSection(sectionId: string | null | undefined): IschemicSubTab | undefined {
  if (!sectionId) return undefined;
  for (const [tab, sections] of Object.entries(SUB_TAB_SECTIONS)) {
    if (sections?.includes(sectionId)) return tab as IschemicSubTab;
  }
  return undefined;
}

/** Sub-tab to show for a workup view. Opening the Ischemic tab without a section starts on the modules list, as before. */
export function ischemicSubTabForSection(sectionId: string | null | undefined, current: IschemicSubTab): IschemicSubTab {
  const mapped = subTabForSection(sectionId);
  if (mapped) return mapped;
  if (!sectionId) return "ischemic-modules";
  if (sectionId && (current === "fca" || current === DRUG_INDUCED_SUB_TAB)) return "ischemic-modules";
  return current;
}
