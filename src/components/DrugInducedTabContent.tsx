import NacsSection from "./NacsSection";
import { DRUG_INDUCED_SECTION_ID, NACS_SECTION_ID } from "@/data/nacs";

export default function DrugInducedTabContent() {
  return (
    <div id={DRUG_INDUCED_SECTION_ID} className="scroll-mt-24 space-y-6">
      <NacsSection id={NACS_SECTION_ID} />
    </div>
  );
}
