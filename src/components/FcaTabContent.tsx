import FcaReference from "./FcaReference";
import NacsSection from "./NacsSection";
import { NACS_ON_FCA_SECTION_ID } from "@/data/nacs";

export default function FcaTabContent() {
  return (
    <div id="fca-reference" className="scroll-mt-24 space-y-6">
      <FcaReference />
      <NacsSection id={NACS_ON_FCA_SECTION_ID} />
    </div>
  );
}
