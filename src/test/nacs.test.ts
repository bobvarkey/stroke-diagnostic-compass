import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import DrugInducedTabContent from "@/components/DrugInducedTabContent";
import FcaTabContent from "@/components/FcaTabContent";
import NacsSection from "@/components/NacsSection";
import {
  DRUG_INDUCED_LABEL,
  DRUG_INDUCED_SECTION_ID,
  DRUG_INDUCED_SUB_TAB,
  NACS_HEADING,
  NACS_LINK_TO_DRUG_INDUCED,
  NACS_LINK_TO_FCA,
  NACS_MANAGEMENT_BODY,
  NACS_MANAGEMENT_LEAD,
  NACS_ON_FCA_SECTION_ID,
  NACS_PARAGRAPH,
  NACS_SECTION_ID,
  NACS_VESSEL_WALL_BODY,
  NACS_VESSEL_WALL_LEAD,
} from "@/data/nacs";
import { FCA_SECTION_ID, ISCHEMIC_SUB_TABS, ischemicSubTabForSection } from "@/lib/ischemicSubTabs";
import { getTabForSection } from "@/lib/sectionTabs";
import { resolveWorkupLocation, tabPath } from "@/lib/tabNavigation";

function loadSource(): string {
  return readFileSync("/workspace/handoffs/stroke-nilotinib-nacs.txt", "utf8");
}

const fcaHtml = renderToStaticMarkup(createElement(FcaTabContent));
const drugHtml = renderToStaticMarkup(createElement(DrugInducedTabContent));

describe("NACS reference", () => {
  it("keeps the three paragraphs verbatim, with bold leads and the NACS heading", () => {
    const src = loadSource();
    expect(src).toContain(NACS_PARAGRAPH);
    expect(src).toContain(`${NACS_VESSEL_WALL_LEAD} ${NACS_VESSEL_WALL_BODY}`);
    expect(src).toContain(`${NACS_MANAGEMENT_LEAD} ${NACS_MANAGEMENT_BODY}`);
    expect(NACS_HEADING).toBe("Nilotinib-associated cerebrovascular stenosis (NACS)");

    const html = renderToStaticMarkup(createElement(NacsSection, { id: NACS_SECTION_ID }));
    expect(html).toContain(NACS_HEADING);
    expect(html).toContain(NACS_PARAGRAPH);
    expect(html).toContain(`<strong>${NACS_VESSEL_WALL_LEAD}</strong> ${NACS_VESSEL_WALL_BODY}`);
    expect(html).toContain(`<strong>${NACS_MANAGEMENT_LEAD}</strong> ${NACS_MANAGEMENT_BODY}`);
  });

  it("renders the shared section on the FCA page and on the Drug-induced tab", () => {
    expect(fcaHtml).toContain('id="fca-reference"');
    expect(fcaHtml).toContain(`id="${NACS_ON_FCA_SECTION_ID}"`);
    expect(fcaHtml).toContain(NACS_HEADING);
    expect(fcaHtml).toContain(NACS_PARAGRAPH);
    expect(fcaHtml).toContain("Focal Cerebral Arteriopathy (FCA)");

    expect(drugHtml).toContain(`id="${DRUG_INDUCED_SECTION_ID}"`);
    expect(drugHtml).toContain(`id="${NACS_SECTION_ID}"`);
    expect(drugHtml).toContain(NACS_HEADING);
    expect(drugHtml).toContain(NACS_PARAGRAPH);
    expect(drugHtml).toContain(`<strong>${NACS_VESSEL_WALL_LEAD}</strong>`);
  });

  it("cross-links the Drug-induced NACS section and the FCA tab", () => {
    const html = renderToStaticMarkup(createElement(NacsSection, { id: NACS_SECTION_ID }));
    const toDrug = tabPath("ischemic", NACS_SECTION_ID);
    const toFca = tabPath("ischemic", FCA_SECTION_ID);
    expect(toDrug).toBe("/?tab=ischemic#nacs");
    expect(toFca).toBe("/?tab=ischemic#fca-reference");
    expect(html).toContain(`href="${toDrug}"`);
    expect(html).toContain(`href="${toFca}"`);
    expect(html).toContain(NACS_LINK_TO_DRUG_INDUCED);
    expect(html).toContain(NACS_LINK_TO_FCA);
    expect(fcaHtml).toContain(`href="${toDrug}"`);
    expect(drugHtml).toContain(`href="${toFca}"`);
  });

  it("maps hashes and sub-tabs so each placement opens the right tab", () => {
    expect(getTabForSection(NACS_SECTION_ID)).toBe("ischemic");
    expect(getTabForSection(NACS_ON_FCA_SECTION_ID)).toBe("ischemic");
    expect(getTabForSection(DRUG_INDUCED_SECTION_ID)).toBe("ischemic");

    expect(ischemicSubTabForSection(NACS_SECTION_ID, "ischemic-modules")).toBe(DRUG_INDUCED_SUB_TAB);
    expect(ischemicSubTabForSection(DRUG_INDUCED_SECTION_ID, "fca")).toBe(DRUG_INDUCED_SUB_TAB);
    expect(ischemicSubTabForSection(NACS_ON_FCA_SECTION_ID, "ischemic-modules")).toBe("fca");
    expect(ischemicSubTabForSection(FCA_SECTION_ID, DRUG_INDUCED_SUB_TAB)).toBe("fca");
    expect(ischemicSubTabForSection("nihss-calculator", DRUG_INDUCED_SUB_TAB)).toBe("ischemic-modules");

    const drugView = resolveWorkupLocation("", `#${NACS_SECTION_ID}`);
    expect(drugView.tab).toBe("ischemic");
    expect(drugView.sectionId).toBe(NACS_SECTION_ID);

    const fcaView = resolveWorkupLocation("", `#${NACS_ON_FCA_SECTION_ID}`);
    expect(fcaView.tab).toBe("ischemic");
    expect(fcaView.sectionId).toBe(NACS_ON_FCA_SECTION_ID);
  });

  it("is wired into the ischemic sub-tabs, checklist, sidebar and search", () => {
    expect(ISCHEMIC_SUB_TABS.map((t) => t.value)).toContain(DRUG_INDUCED_SUB_TAB);
    expect(ISCHEMIC_SUB_TABS.map((t) => t.label)).toContain(DRUG_INDUCED_LABEL);

    const checklist = readFileSync("src/components/StrokeWorkupChecklist.tsx", "utf8");
    expect(checklist).toMatch(/<TabsContent value="drug-induced"[^>]*>\s*<DrugInducedTabContent \/>/);
    expect(checklist).toContain('id: "drug-induced-disease"');
    expect(checklist).toContain(DRUG_INDUCED_LABEL);

    const sidebar = readFileSync("src/components/AppSidebar.tsx", "utf8");
    expect(sidebar).toContain('id: "drug-induced-disease"');
    expect(sidebar).toContain(DRUG_INDUCED_LABEL);
  });
});
