/**
 * Perioperative antiplatelet / anticoagulant discontinuation — pure data.
 *
 * Bleeding-risk categories and the VKA hold intervals follow the 2025 Spanish
 * multidisciplinary consensus. The DOAC hold intervals are ACC guidance and the
 * aspirin interval for high-bleeding-risk intracranial/spinal surgery is ESC
 * guidance. The BRIDGE figures are trial results, not consensus statements.
 *
 * Keeping this separate from the component lets tests assert the numbers that
 * drive a hold/continue decision, and keeps the guidance auditable.
 */

export type GlancePoint = {
  id: string;
  emoji: string;
  title: string;
  detail: string;
};

/** The succinct summary shown first, in the clinician's own framing. */
export const AT_A_GLANCE: GlancePoint[] = [
  {
    id: "minimal-risk",
    emoji: "🦷",
    title: "Minimal bleeding risk — do not routinely stop",
    detail:
      "For procedures with minimal bleeding risk, such as a filling, cataract surgery or endoscopy without biopsy, the 2025 Spanish consensus does not routinely stop the anticoagulant: the dose for that day is skipped.",
  },
  {
    id: "vka-no-bridge",
    emoji: "💊",
    title: "VKA — fixed hold, no DOAC bridging",
    detail:
      "With an INR in range one week beforehand, acenocoumarol is stopped 3 days beforehand and warfarin 5 days beforehand; no bridging therapy is used with direct oral anticoagulants.",
  },
  {
    id: "bridge-trial",
    emoji: "💉",
    title: "BRIDGE — bridging caused more bleeding, no clot benefit",
    detail:
      "In the BRIDGE study, there were 1.3% major bleeding events without bridging therapy versus 3.2% with heparin, with no increase in thromboembolic events.",
  },
  {
    id: "aspirin",
    emoji: "🫀",
    title: "Aspirin — almost always continued",
    detail:
      "Aspirin for secondary prevention is almost always continued; with a recent stent, the decision is made in consultation with cardiology.",
  },
];

export type SurgeryTier = {
  id: string;
  tier: string;
  examples: string;
  anticoagulant: string;
  aspirin: string;
};

/** Bleeding-risk tiers from the uploaded perioperative recommendations. */
export const SURGERY_TIERS: SurgeryTier[] = [
  {
    id: "low-moderate",
    tier: "General surgery, low to moderate bleeding risk",
    examples: "Uncomplicated cholecystectomy, inguinal hernia repair",
    anticoagulant:
      "For most DOAC users, omit doses on the day before and the day of surgery. Resume about 24 hours after surgery if haemostasis is secure. Adjust the hold for renal impairment, particularly with dabigatran.",
    aspirin:
      "Generally continue low-dose aspirin when surgical bleeding risk permits, particularly after prior coronary stenting.",
  },
  {
    id: "high-abdominal",
    tier: "Major abdominal surgery, high bleeding risk",
    examples: "Major colorectal or oncologic resection",
    anticoagulant:
      "Hold apixaban, rivaroxaban or edoxaban for 2 full days before surgery when CrCl is ≥30 mL/min. Hold dabigatran for 2–4 days, depending on renal function. Resume full-dose DOAC 48–72 hours after surgery if haemostasis is secure. Consider interim postoperative VTE prophylaxis when indicated and safe.",
    aspirin:
      "Individualise according to the operation and the indication for aspirin. After prior coronary stenting, continue aspirin if the surgical bleeding risk permits.",
  },
  {
    id: "neuro",
    tier: "High-bleeding-risk intracranial or spinal neurosurgery",
    examples: "Craniotomy, spinal tumour or disc surgery",
    anticoagulant:
      "Interrupt oral anticoagulation. Agree on the preoperative hold, INR target if applicable, and timing of therapeutic restart with neurosurgery and anaesthesia. Restart may need to extend beyond 72 hours if bleeding risk persists. If spinal or epidural anaesthesia is planned, follow drug-, dose- and renal function–specific neuraxial guidance, including catheter removal timing.",
    aspirin:
      "For planned high-bleeding-risk intracranial or spinal surgery, the ESC recommends stopping aspirin at least 7 days before surgery. With a recent coronary stent, agree on the plan with cardiology and neurosurgery and defer elective surgery when feasible.",
  },
];

export type VkaRule = { id: string; label: string; detail: string };

/** VKA interruption and bridging rules (Spanish consensus). */
export const VKA_RULES: VkaRule[] = [
  {
    id: "warfarin",
    label: "Warfarin — hold 5 days",
    detail: "Hold warfarin for 5 days if the INR is 2.0–3.0 one week before surgery.",
  },
  {
    id: "acenocoumarol",
    label: "Acenocoumarol — hold 3 days",
    detail: "Hold acenocoumarol for 3 days if the INR is 2.0–3.0 one week before surgery.",
  },
  {
    id: "inr-check",
    label: "Recheck INR immediately before surgery",
    detail: "Recheck the INR immediately before surgery and confirm the target with the operating team.",
  },
  {
    id: "bridging",
    label: "Bridging — selected VKA patients only",
    detail:
      "Reserve therapeutic heparin bridging for selected VKA patients at high thromboembolic risk. Avoid heparin bridging for DOAC interruption.",
  },
];

export const CAUTIONS: string[] = [
  "The hold length is not one rule for all: it depends on the bleeding risk of the procedure, renal function (dabigatran is renally cleared), and the indication for the antithrombotic.",
  "Spinal or epidural anaesthesia adds its own drug-, dose- and renal-function–specific timing rules, including catheter removal.",
  "A recent coronary stent changes the aspirin decision — agree the plan with cardiology before stopping.",
  "This is a reference summary, not a substitute for the operating team's own instructions on the hold and restart.",
];

export const SOURCES: string[] = [
  "2025 Spanish multidisciplinary consensus — bleeding-risk categories, minimal-risk handling, VKA hold intervals and bridging position.",
  "ACC guidance — DOAC hold and resume intervals by bleeding risk and renal function.",
  "ESC guidance — aspirin interval for planned high-bleeding-risk intracranial or spinal surgery.",
  "BRIDGE trial — major bleeding 1.3% without bridging vs 3.2% with heparin, no increase in thromboembolism.",
];
