import { describe, it, expect, vi } from "vitest";
import React from "react";
import fs from "node:fs";
import crypto from "node:crypto";
import { renderToStaticMarkup } from "react-dom/server";
import FcaReference from "@/components/FcaReference";
import ISPS25StrokePhenotyping from "@/components/ISPS25StrokePhenotyping";
import data from "@/data/fca-reference.json";
import { collectStringLeaves } from "@/lib/fcaReference";
import { getTabForSection } from "@/lib/sectionTabs";

vi.mock("@/assets/isps25-proposal.webp", () => ({ default: "isps25.webp" }));

const collapse = (s: string) => s.replace(/\s+/g, " ").trim();
const toText = (html: string) =>
  collapse(
    html.replace(/<[^>]*>/g, " ")
      .replace(/&nbsp;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&amp;/g, "&"),
  );

describe("FCA reference", () => {
  it("committed JSON is byte-identical to the supplied file", () => {
    const hash = crypto.createHash("sha256").update(fs.readFileSync("src/data/fca-reference.json")).digest("hex");
    expect(hash).toBe("cb4ce4760fb8c3748fd3a6ba1f9199eac490dcd812706e5f75c857d4d4153708");
  });

  const text = toText(renderToStaticMarkup(React.createElement(FcaReference)));

  it("renders every string leaf verbatim", () => {
    const leaves = collectStringLeaves(data);
    expect(leaves.length).toBeGreaterThan(100);
    const missing = leaves.filter((l) => !text.includes(collapse(l)));
    expect(missing).toEqual([]);
  });

  it("formats numeric nodes", () => {
    for (const s of [
      "≥50%", "<50%", "Modified Rankin Scale (mRS) <2: 87%", "NIH Stroke Scale (NIHSS) <4: 93%",
      "3–4 months", "3–6 months", "2017–2025", "n=45", "Median follow-up: 30 months",
      "Outcomes at 3 months", "57%", "94%", "6%",
    ]) expect(text).toContain(s);
  });

  it("maps section to the ischemic tab", () => {
    expect(getTabForSection("fca-reference")).toBe("ischemic");
  });

  it("phenotyping card has the FCA reference button", () => {
    const html = renderToStaticMarkup(React.createElement(ISPS25StrokePhenotyping));
    expect(html).toContain('aria-label="Open FCA reference"');
  });
});
