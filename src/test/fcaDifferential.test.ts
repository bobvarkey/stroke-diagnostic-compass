import { describe, it, expect } from "vitest";
import React from "react";
import fs from "node:fs";
import crypto from "node:crypto";
import { renderToStaticMarkup } from "react-dom/server";
import FcaReference from "@/components/FcaReference";
import differential from "@/data/fca-differential.json";

const NOTE = "However, this does not show enhancement on vessel wall imaging.";
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;");
const li = (s: string) => `<li class="break-words">${esc(s)}</li>`;

describe("FCA differential", () => {
  it("json is untouched", () => {
    const h = crypto.createHash("sha256").update(fs.readFileSync("src/data/fca-differential.json")).digest("hex");
    expect(h).toBe("4a7e40e3fb5f9bea7d55f60236b7c3479aae52661951d130a98b9da5e51478b1");
  });

  const html = renderToStaticMarkup(React.createElement(FcaReference));
  const from = html.indexOf("Differential diagnosis");
  const to = html.indexOf("Treatment", from);
  const sec = html.slice(from, to);

  it("renders items and note in order within the section", () => {
    expect(from).toBeGreaterThan(-1);
    expect(to).toBeGreaterThan(from);
    const note = `<p class="break-words font-medium">${NOTE}</p>`;
    expect(sec).toContain(note);
    const itemHtml = (x: string) =>
      x === "Radiation-induced angiopathy"
        ? `<li class="break-words"><a href="/?tab=ischemic#radiation-vasculopathy" class="font-medium text-primary underline-offset-2 hover:underline">${esc(x)}</a></li>`
        : li(x);
    const first = differential.first_list.map((x) => { expect(sec).toContain(itemHtml(x)); return sec.indexOf(itemHtml(x)); });
    const second = differential.second_list.map((x) => { expect(sec).toContain(itemHtml(x)); return sec.indexOf(itemHtml(x)); });
    const n = sec.indexOf(note);
    expect(Math.max(...first)).toBeLessThan(n);
    expect(n).toBeLessThan(Math.min(...second));
  });

  it("uses ordered lists", () => {
    expect(sec.match(/<ol class="list-decimal/g)?.length).toBeGreaterThanOrEqual(2);
  });
});
