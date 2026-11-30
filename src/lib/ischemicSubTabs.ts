export const ISCHEMIC_SUB_TABS = [
  { value: "ischemic-modules", label: "Ischemic Modules", activeClassName: "data-[state=active]:bg-accent-blue data-[state=active]:text-white" },
  { value: "carotid-revasc", label: "Carotid Revascularisation", activeClassName: "data-[state=active]:bg-teal-600 data-[state=active]:text-white" },
  { value: "fca", label: "FCA", activeClassName: "data-[state=active]:bg-purple-600 data-[state=active]:text-white" },
] as const;

export type IschemicSubTab = (typeof ISCHEMIC_SUB_TABS)[number]["value"];

export const FCA_SECTION_ID = "fca-reference";

export const SUB_TAB_SECTIONS: Partial<Record<IschemicSubTab, readonly string[]>> = { fca: [FCA_SECTION_ID] };

/** Sub-tab to show for a workup view. Opening the Ischemic tab without a section starts on the modules list, as before. */
export function ischemicSubTabForSection(sectionId: string | null | undefined, current: IschemicSubTab): IschemicSubTab {
  if (sectionId === FCA_SECTION_ID) return "fca";
  if (!sectionId) return "ischemic-modules";
  if (sectionId && current === "fca") return "ischemic-modules";
  return current;
}
