/** Copy taken from the owner's slide "Asundexian and milvexian". */
export const FACTOR_XIA_SECTION_ID = "factor-xia-inhibitors";

export const FACTOR_XIA_TITLE = "Asundexian and milvexian";

export const FACTOR_XIA_SUBTITLE =
  "Direct, selective oral factor XIa inhibitors studied as add-ons to antiplatelet therapy after stroke or TIA";

export const FACTOR_XIA_CAPTION =
  "Asundexian and milvexian: oral factor XIa inhibitors after stroke or TIA";

export const FACTOR_XIA_COLUMNS = ["Comparison", "Asundexian", "Milvexian"] as const;

export const FACTOR_XIA_ROWS = [
  {
    label: "Phase III stroke dose",
    asundexian: ["50 mg once daily"],
    milvexian: ["25 mg twice daily"],
  },
  {
    label: "Time to peak (Tmax)",
    asundexian: ["2–4 hours in phase I"],
    milvexian: ["3 hours (median, fasting)"],
  },
  {
    label: "Phase III stroke trial",
    asundexian: ["OCEANIC-STROKE"],
    milvexian: ["LIBREXIA-STROKE"],
  },
  {
    label: "Phase III stroke results",
    asundexian: [
      "Ischaemic stroke 6.2% vs 8.4%",
      "HR 0.74 (95% CI 0.65–0.84)",
      "Major bleeding 1.9% vs 1.7%",
    ],
    milvexian: ["Enrolment complete", "Public results pending"],
  },
  {
    label: "Pharmacology note",
    asundexian: ["Reversible FXIa inhibition", "Little effect on bleeding time in animals"],
    milvexian: ["Itraconazole increased milvexian exposure 2.5-fold in a phase I study"],
  },
] as const;

export const FACTOR_XIA_FOOTNOTE =
  "Results compare asundexian with placebo on background antiplatelet therapy. Median follow-up 19 months.";

export const FACTOR_XIA_CITATIONS =
  "Sharma et al., NEJM 2026  /  NCT05702034, 13 Nov 2026  /  Brase et al. 2024  /  Perera et al. 2022";

export const FACTOR_XIA_SUNHARBO_FIGURES = [
  { key: "dosing", alt: "Sunharbo (asundexian) dosing: 50 mg once daily added to antiplatelet therapy; first dose within 72 hours; median treatment 14.2 months; hold for at least 24 hours before elective surgery or invasive procedures and after thrombolysis; never use as monotherapy" },
  { key: "side-effects", alt: "Sunharbo (asundexian) side effects: diarrhea in at least 3%; bleeding including gastrointestinal, often rectal; any adverse event 69.3% vs 70.1%; serious adverse events 19.2% vs 19.5%; discontinuation 26.5% vs 26.1%; counsel patients on bleeding in the first 90 days" },
  { key: "special-populations", alt: "Sunharbo (asundexian) special populations: renal impairment; not recommended in moderate or severe hepatic impairment; higher major bleeding over age 75; breastfeeding; no dose change, 50 mg once daily" },
  { key: "take-home", alt: "Sunharbo (asundexian) take-home in 6 points: who, dose, benefit (ischemic stroke 6.2% vs 8.4%), risk, avoid, hold" },
] as const;
