import { describe, expect, it } from "vitest";
import {
  AT_A_GLANCE,
  SURGERY_TIERS,
  VKA_RULES,
} from "@/lib/perioperativeAntithrombotic";

const glance = (id: string) => AT_A_GLANCE.find((p) => p.id === id)?.detail ?? "";
const tier = (id: string) => SURGERY_TIERS.find((t) => t.id === id);
const vka = (id: string) => VKA_RULES.find((r) => r.id === id)?.detail ?? "";

describe("perioperative antithrombotic summary", () => {
  it("keeps the anticoagulant on for minimal-bleeding-risk procedures", () => {
    const text = glance("minimal-risk");
    expect(text).toContain("does not routinely stop");
    expect(text).toContain("the dose for that day is skipped");
    expect(text).toContain("cataract");
    expect(text).toContain("endoscopy without biopsy");
  });

  it("holds warfarin 5 days and acenocoumarol 3 days, and never bridges a DOAC", () => {
    expect(vka("warfarin")).toContain("5 days");
    expect(vka("acenocoumarol")).toContain("3 days");
    expect(vka("bridging")).toContain("Avoid heparin bridging for DOAC interruption");
    const text = glance("vka-no-bridge");
    expect(text).toContain("acenocoumarol is stopped 3 days");
    expect(text).toContain("warfarin 5 days");
    expect(text).toContain("no bridging therapy is used with direct oral anticoagulants");
  });

  it("carries the BRIDGE trial bleeding figures", () => {
    const text = glance("bridge-trial");
    expect(text).toContain("1.3%");
    expect(text).toContain("3.2%");
    expect(text).toContain("no increase in thromboembolic events");
  });

  it("continues secondary-prevention aspirin and defers to cardiology after a stent", () => {
    const text = glance("aspirin");
    expect(text).toContain("almost always continued");
    expect(text).toContain("cardiology");
  });

  it("gives surgery-specific DOAC holds rather than one blanket interval", () => {
    const low = tier("low-moderate");
    expect(low?.anticoagulant).toContain("day before and the day of surgery");
    expect(low?.anticoagulant).toContain("24 hours");

    const high = tier("high-abdominal");
    expect(high?.anticoagulant).toContain("2 full days");
    expect(high?.anticoagulant).toContain("CrCl is ≥30");
    expect(high?.anticoagulant).toContain("2–4 days");
    expect(high?.anticoagulant).toContain("48–72 hours");

    const neuro = tier("neuro");
    expect(neuro?.aspirin).toContain("at least 7 days before surgery");
  });
});
