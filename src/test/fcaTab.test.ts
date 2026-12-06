import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ISCHEMIC_SUB_TABS, ischemicSubTabForSection } from "@/lib/ischemicSubTabs";
import { resolveWorkupLocation } from "@/lib/tabNavigation";
import FcaTabContent from "@/components/FcaTabContent";

describe("FCA sub-tab", () => {
  it("lists the sub-tabs", () => {
    expect(ISCHEMIC_SUB_TABS.map((t) => t.value)).toEqual(["ischemic-modules", "carotid-revasc", "fca", "drug-induced"]);
    expect(ISCHEMIC_SUB_TABS[2].label).toBe("FCA");
  });
  it("maps sections to sub-tabs", () => {
    expect(ischemicSubTabForSection("fca-reference", "ischemic-modules")).toBe("fca");
    expect(ischemicSubTabForSection("nihss-calculator", "fca")).toBe("ischemic-modules");
    expect(ischemicSubTabForSection(null, "fca")).toBe("ischemic-modules");
    expect(ischemicSubTabForSection("nihss-calculator", "carotid-revasc")).toBe("carotid-revasc");
  });
  it("resolves the FCA hash", () => {
    const v = resolveWorkupLocation("", "#fca-reference");
    expect(v.tab).toBe("ischemic");
    expect(v.sectionId).toBe("fca-reference");
  });
  it("renders the FCA reference", () => {
    const html = renderToStaticMarkup(createElement(FcaTabContent));
    expect(html).toContain('id="fca-reference"');
    expect(html).toContain("Focal Cerebral Arteriopathy (FCA)");
  });
  it("is wired into the checklist", () => {
    const src = readFileSync("src/components/StrokeWorkupChecklist.tsx", "utf8");
    expect(src).toMatch(/<TabsContent value="fca"[^>]*>\s*<FcaTabContent \/>/);
    expect(src).toContain("ISCHEMIC_SUB_TABS.map");
    expect(src).not.toContain('<LazySection id="fca-reference">');
  });
});
