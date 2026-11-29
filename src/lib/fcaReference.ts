// Pure helpers for rendering src/data/fca-reference.json verbatim.

const ACRONYMS: Record<string, string> = {
  vips: "VIPS", nimhans: "NIMHANS", vwe: "VWE", vwi: "VWI", mri: "MRI", ct: "CT", fca: "FCA",
};

export function humanizeKey(key: string): string {
  const words = key.split("_").filter(Boolean).map((w) => ACRONYMS[w.toLowerCase()] ?? w);
  const text = words.join(" ");
  return text.charAt(0).toUpperCase() + text.slice(1);
}

const stripSuffix = (key: string, suffix: string) =>
  key.endsWith(suffix) ? key.slice(0, -suffix.length) : key;

export function formatMinimumPercent(min: number, inclusive: boolean): string {
  return `${inclusive ? "≥" : ">"}${min}%`;
}

export function formatThresholdPercent(comparison: string, threshold: number): string {
  return `${comparison}${threshold}%`;
}

export function formatRangeMonths(range: { min: number; max: number }): string {
  return `${range.min}–${range.max} months`;
}

export function formatStudyPeriod(p: { start_year: number; end_year: number }): string {
  return `${p.start_year}–${p.end_year}`;
}

export interface OutcomeMeasure {
  scale: string; abbreviation: string; comparison: string; threshold: number; percent: number;
}

export function formatOutcomeMeasure(m: OutcomeMeasure): string {
  return `${m.scale} (${m.abbreviation}) ${m.comparison}${m.threshold}: ${m.percent}%`;
}

/** Label/value for a generic numeric node, by key. */
export function formatNumberField(key: string, value: number): { label: string; value: string } {
  switch (key) {
    case "sample_size": return { label: "Sample size", value: `n=${value}` };
    case "median_follow_up_months": return { label: "Median follow-up", value: `${value} months` };
    case "possible_discontinuation_after_months":
      return { label: "Possible discontinuation after", value: `${value} months` };
    case "eccentric_enhancement_percent_as_reported":
      return { label: "Eccentric enhancement (as reported)", value: `${value}%` };
  }
  if (key.endsWith("_percent")) return { label: humanizeKey(stripSuffix(key, "_percent")), value: `${value}%` };
  return { label: humanizeKey(key), value: String(value) };
}

export function formatRangeField(key: string, range: { min: number; max: number }): { label: string; value: string } {
  const label = key === "interval_months" ? "Interval" : humanizeKey(stripSuffix(key, "_months"));
  return { label, value: formatRangeMonths(range) };
}

export function collectStringLeaves(node: unknown): string[] {
  if (typeof node === "string") return [node];
  if (Array.isArray(node)) return node.flatMap(collectStringLeaves);
  if (node && typeof node === "object") return Object.values(node).flatMap(collectStringLeaves);
  return [];
}
