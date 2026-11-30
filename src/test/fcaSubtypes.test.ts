import { describe, it, expect } from "vitest";
import React from "react";
import fs from "node:fs";
import crypto from "node:crypto";
import { renderToStaticMarkup } from "react-dom/server";
import FcaReference from "@/components/FcaReference";
import subtypes from "@/data/fca-subtypes.json";

const TITLE = "Key Subtypes and Causes";
const LINES = [
  "Inflammatory (FCA-i): Often linked to recent or past infections, most notably varicella-zoster virus (chickenpox), as well as other viruses or inflammatory triggers.",
  "Dissection (FCA-d): Related to a tear or injury within the arterial wall.",
  "Undetermined (FCA-u): Cases where the underlying trigger is unclear despite vascular evaluation.",
];
const toText = (html: string) =>
  html.replace(/<[^>]*>/g, " ")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'").replace(/&amp;/g, "&")
    .replace(/\s+/g, " ").trim();

describe("FCA subtypes block", () => {
  it("JSON matches the owner text", () => {
    expect(subtypes.title).toBe(TITLE);
    expect(subtypes.items).toHaveLength(3);
    expect(subtypes.items.map((i) => `${i.name}: ${i.description}`)).toEqual(LINES);
  });

  it("renders verbatim inside the subtypes section", () => {
    const text = toText(renderToStaticMarkup(React.createElement(FcaReference)));
    const start = text.indexOf(TITLE);
    const end = text.indexOf("Clinical features and course");
    expect(start).toBeGreaterThanOrEqual(0);
    expect(end).toBeGreaterThan(start);
    const section = text.slice(start, end);
    for (const l of LINES) expect(section).toContain(l);
  });

  it("JSON is byte-identical to the supplied file", () => {
    const hash = crypto.createHash("sha256").update(fs.readFileSync("src/data/fca-subtypes.json")).digest("hex");
    expect(hash).toBe("a70eeb90365b8ee889ea244c01188181d66114d3256343648ba24b3d844994e2");
  });
});
