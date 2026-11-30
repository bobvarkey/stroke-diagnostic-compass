import { describe, it, expect, vi } from "vitest";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ISPS25_OTHER_DETERMINED_CAUSES } from "@/lib/isps25";
import ISPS25StrokePhenotyping from "@/components/ISPS25StrokePhenotyping";

vi.mock("@/assets/isps25-proposal.webp", () => ({ default: "isps25.webp" }));

describe("ISPS25 other determined causes", () => {
  it("lists FCA after moyamoya and keeps original labels", () => {
    const list = ISPS25_OTHER_DETERMINED_CAUSES;
    expect(list).toHaveLength(10);
    expect(list).toContainEqual({ id: "focalCerebralArteriopathy", label: "Focal cerebral arteriopathy (FCA)", referenceSectionId: "fca-reference" });
    const ids = list.map((c) => c.id);
    expect(ids.indexOf("focalCerebralArteriopathy")).toBe(ids.indexOf("moyamoya") + 1);
    expect(list.filter((c) => c.id !== "focalCerebralArteriopathy").map((c) => c.label)).toEqual([
      "Arterial dissection", "CNS vasculitis", "Moyamoya disease/syndrome", "Thrombophilia positive",
      "Cancer-associated", "Sickle cell disease", "Drug-related (cocaine, etc.)",
      "Iatrogenic / procedural", "Genetic vasculopathy (CADASIL, Fabry)",
    ]);
  });

  it("renders FCA in the card", () => {
    const html = renderToStaticMarkup(React.createElement(ISPS25StrokePhenotyping));
    expect(html).toContain("Focal cerebral arteriopathy (FCA)");
    expect(html).toContain('id="focalCerebralArteriopathy"');
    expect(html).toContain("Moyamoya disease/syndrome");
    expect(html).toContain("Other Determined Causes");
  });

  it("links the FCA entry to the reference", () => {
    const html = renderToStaticMarkup(React.createElement(ISPS25StrokePhenotyping));
    expect(html).toContain('aria-label="Open FCA reference"');
    const fca = ISPS25_OTHER_DETERMINED_CAUSES.find((c) => c.id === "focalCerebralArteriopathy");
    expect(fca?.referenceSectionId).toBe("fca-reference");
  });
});
