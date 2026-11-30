import { describe, it, expect } from "vitest";
import React from "react";
import fs from "node:fs";
import crypto from "node:crypto";
import { renderToStaticMarkup } from "react-dom/server";
import FcaReference from "@/components/FcaReference";
import consolidated from "@/data/fca-consolidated.json";
import { getTabForSection } from "@/lib/sectionTabs";
import { collectConsolidatedStrings, type ConsolidatedDoc } from "@/lib/fcaConsolidated";

const sha = (p: string) => crypto.createHash("sha256").update(fs.readFileSync(p)).digest("hex");
const collapse = (s: string) => s.replace(/\s+/g, " ").trim();
const toText = (html: string) =>
  collapse(
    html.replace(/<[^>]*>/g, " ")
      .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"')
      .replace(/&#x27;|&#39;/g, "'").replace(/&amp;/g, "&"),
  );
const html = renderToStaticMarkup(React.createElement(FcaReference));
const text = toText(renderToStaticMarkup(React.createElement(FcaReference)));

describe("FCA consolidated reference", () => {
  it("keeps data files untouched", () => {
    expect(sha("src/data/fca-reference.json")).toBe("cb4ce4760fb8c3748fd3a6ba1f9199eac490dcd812706e5f75c857d4d4153708");
    expect(sha("src/data/fca-consolidated.json")).toBe("7620a4740a0450b4a3433202c4ef9a21c05c31305e512fc091d3a917e334518d");
  });

  it("renders every consolidated string", () => {
    const strings = collectConsolidatedStrings(consolidated as ConsolidatedDoc);
    expect(strings.length).toBeGreaterThan(20);
    expect(strings.filter((s) => !text.includes(collapse(s)))).toEqual([]);
  });

  it("has no slide/provenance text", () => {
    for (const bad of ["IMG_", "Slide", "slide", ".jpeg", "Source slides", "Structured extraction", "NIMHANS", "VIPS", "presenter", "et al"])
      expect(text).not.toContain(bad);
  });

  it("orders sections", () => {
    const heads = ["Definition", "Key Subtypes and Causes", "Clinical features and course", "Imaging",
      "Differential diagnosis", "Treatment", "Prognosis and outcomes"];
    const idx = heads.map((h) => text.indexOf(h));
    expect(idx.every((i) => i >= 0)).toBe(true);
    expect([...idx].sort((a, b) => a - b)).toEqual(idx);
  });

  it("keeps formatted numbers", () => {
    for (const s of ["≥50%", "<50%", "3–4 months", "3–6 months", "Modified Rankin Scale (mRS) <2 in 87%",
      "NIH Stroke Scale (NIHSS) <4 in 93%", "n=45"]) expect(text).toContain(s);
  });

  it("renders one lazy MR angiogram image between Definition and Key Subtypes", () => {
    expect(html.match(/<img /g)?.length).toBe(1);
    expect(html).toMatch(/<img [^>]*alt="MR angiogram"/);
    expect(html).toMatch(/<img [^>]*loading="lazy"/);
    const i = html.indexOf("<img");
    expect(html.indexOf("Definition")).toBeLessThan(i);
    expect(i).toBeLessThan(html.indexOf("Key Subtypes and Causes"));
    expect(html).not.toContain("<figcaption");
  });

  it("maps fca-reference to the ischemic tab", () => {
    expect(getTabForSection("fca-reference")).toBe("ischemic");
  });
});
