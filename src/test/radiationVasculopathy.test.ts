import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import RadiationVasculopathySection from "@/components/RadiationVasculopathySection";
import CarotidTabContent from "@/components/CarotidTabContent";
import FcaReference from "@/components/FcaReference";
import { ischemicSubTabForSection } from "@/lib/ischemicSubTabs";
import { getTabForSection } from "@/lib/sectionTabs";
import { resolveWorkupLocation, tabPath } from "@/lib/tabNavigation";
import {
  COURSE_POINTS,
  MAIN_TEACHING_POINTS,
  OTHER_REVASCULARIZATION,
  PATHOGENESIS_POINTS,
  RADIATION_AT_LABEL,
  RADIATION_AT_POINTS,
  RADIATION_INDUCED_ANGIOPATHY,
  RADIATION_VASCULOPATHY_ALT,
  RADIATION_VASCULOPATHY_ARTICLE_TITLE,
  RADIATION_VASCULOPATHY_ARTICLE_URL,
  RADIATION_VASCULOPATHY_AUTHORS,
  RADIATION_VASCULOPATHY_CHECKLIST_LINK_LABEL,
  RADIATION_VASCULOPATHY_HEADING,
  RADIATION_VASCULOPATHY_JOURNAL,
  RADIATION_VASCULOPATHY_SECTION_ID,
  SPONTANEOUS_AT_LABEL,
  SPONTANEOUS_AT_POINTS,
  TCAR_LEAD,
  TCAR_REASONS,
} from "@/data/radiationVasculopathy";

const sectionHtml = renderToStaticMarkup(createElement(RadiationVasculopathySection));
const carotidHtml = renderToStaticMarkup(createElement(CarotidTabContent));
const fcaHtml = renderToStaticMarkup(createElement(FcaReference));

describe("Radiation vasculopathy reference", () => {
  it("uses the visual-abstract heading, authors, AJNR citation, and teaching-point wording", () => {
    expect(RADIATION_VASCULOPATHY_HEADING).toBe("Radiation-Induced Carotid Stenosis");
    expect(RADIATION_VASCULOPATHY_AUTHORS).toBe(
      "Liana M. Wiepert, Carlotta Ranalli, John C. Benson, Giuseppe Lanzino",
    );
    expect(RADIATION_VASCULOPATHY_JOURNAL).toBe("AJNR");
    expect(sectionHtml).toContain(RADIATION_VASCULOPATHY_HEADING);
    expect(sectionHtml).toContain(RADIATION_VASCULOPATHY_AUTHORS);
    expect(sectionHtml).toContain(RADIATION_VASCULOPATHY_ARTICLE_TITLE);
    expect(sectionHtml).toContain(`href="${RADIATION_VASCULOPATHY_ARTICLE_URL}"`);
    for (const item of MAIN_TEACHING_POINTS) expect(sectionHtml).toContain(item);
    for (const item of PATHOGENESIS_POINTS) expect(sectionHtml).toContain(item);
    expect(sectionHtml).toContain(SPONTANEOUS_AT_LABEL);
    expect(sectionHtml).toContain(RADIATION_AT_LABEL);
    for (const item of SPONTANEOUS_AT_POINTS) expect(sectionHtml).toContain(item);
    for (const item of RADIATION_AT_POINTS) expect(sectionHtml).toContain(item);
    for (const item of COURSE_POINTS) expect(sectionHtml).toContain(item);
    expect(sectionHtml).toContain(TCAR_LEAD);
    for (const item of TCAR_REASONS) expect(sectionHtml).toContain(item);
    for (const item of OTHER_REVASCULARIZATION) expect(sectionHtml).toContain(item);
  });

  it("renders a zoomable webp figure with descriptive alt text and the section anchor", () => {
    expect(sectionHtml).toContain(`id="${RADIATION_VASCULOPATHY_SECTION_ID}"`);
    expect(sectionHtml).toContain('data-testid="radiation-vasculopathy-section"');
    expect(sectionHtml).toContain(RADIATION_VASCULOPATHY_ALT);
    expect(sectionHtml).toMatch(/src="[^"]*radiation-induced-carotid-stenosis[^"]*"/);
    expect(readFileSync("src/assets/radiation-induced-carotid-stenosis.webp", "utf8").length).toBeGreaterThan(0);
    expect(sectionHtml).toContain("type=\"button\"");
  });

  it("lives on the Carotid Revascularisation ischemic sub-tab", () => {
    expect(carotidHtml).toContain(`id="${RADIATION_VASCULOPATHY_SECTION_ID}"`);
    expect(carotidHtml).toContain(RADIATION_VASCULOPATHY_HEADING);
    expect(getTabForSection(RADIATION_VASCULOPATHY_SECTION_ID)).toBe("ischemic");
    expect(ischemicSubTabForSection(RADIATION_VASCULOPATHY_SECTION_ID, "ischemic-modules")).toBe(
      "carotid-revasc",
    );
    expect(tabPath("ischemic", RADIATION_VASCULOPATHY_SECTION_ID)).toBe(
      "/?tab=ischemic#radiation-vasculopathy",
    );
    const view = resolveWorkupLocation("", `#${RADIATION_VASCULOPATHY_SECTION_ID}`);
    expect(view.tab).toBe("ischemic");
    expect(view.sectionId).toBe(RADIATION_VASCULOPATHY_SECTION_ID);
  });

  it("links from the FCA differential entry without changing the JSON source", () => {
    expect(fcaHtml).toContain(RADIATION_INDUCED_ANGIOPATHY);
    expect(fcaHtml).toContain(`href="${tabPath("ischemic", RADIATION_VASCULOPATHY_SECTION_ID)}"`);
    const hrefAt = fcaHtml.indexOf(`href="${tabPath("ischemic", RADIATION_VASCULOPATHY_SECTION_ID)}"`);
    const labelAt = fcaHtml.indexOf(RADIATION_INDUCED_ANGIOPATHY);
    expect(hrefAt).toBeGreaterThan(-1);
    expect(labelAt).toBeGreaterThan(hrefAt);
    expect(readFileSync("src/data/fca-differential.json", "utf8")).toContain(RADIATION_INDUCED_ANGIOPATHY);
  });

  it("links from the Radiation Vasculopathy checklist item and section navigator", () => {
    const src = readFileSync("src/components/StrokeWorkupChecklist.tsx", "utf8");
    expect(src).toContain('id: "pheno_radiation"');
    expect(src).toContain("name: \"Radiation Vasculopathy\"");
    expect(src).toContain("href: tabPath(\"ischemic\", RADIATION_VASCULOPATHY_SECTION_ID)");
    expect(src).toContain(RADIATION_VASCULOPATHY_CHECKLIST_LINK_LABEL);
    expect(src).toContain("id: RADIATION_VASCULOPATHY_SECTION_ID");
    expect(src).toContain('label: "Radiation vasculopathy"');
    const sidebar = readFileSync("src/components/AppSidebar.tsx", "utf8");
    expect(sidebar).toContain('id: "radiation-vasculopathy"');
  });
});
