import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { FACTOR_XIA_SUNHARBO_FIGURES } from "@/lib/factorXIaInhibitors";

describe("Sunharbo figures", () => {
  it("lists the four figure keys in order", () => {
    expect(FACTOR_XIA_SUNHARBO_FIGURES.map((figure) => figure.key)).toEqual([
      "dosing",
      "side-effects",
      "special-populations",
      "take-home",
    ]);
  });

  it("has descriptive alt text for every figure", () => {
    for (const figure of FACTOR_XIA_SUNHARBO_FIGURES) {
      expect(figure.alt.length).toBeGreaterThan(0);
      expect(figure.alt.startsWith("Sunharbo (asundexian)")).toBe(true);
    }
  });

  it("has an image file for every figure", () => {
    for (const figure of FACTOR_XIA_SUNHARBO_FIGURES) {
      const file = path.resolve(process.cwd(), `src/assets/asundexian-${figure.key}.webp`);
      expect(existsSync(file)).toBe(true);
    }
  });

  it("renders the figures without captions", () => {
    const source = readFileSync(
      path.resolve(process.cwd(), "src/components/FactorXIaInhibitors.tsx"),
      "utf8",
    );
    expect(source).toContain("FACTOR_XIA_SUNHARBO_FIGURES");
    expect(source).toContain("alt={figure.alt}");
    expect(source).not.toContain("caption={figure");
  });
});
