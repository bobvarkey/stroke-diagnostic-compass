/**
 * Map in-page section IDs to the top-level workup tab that contains them.
 * Inactive Radix TabsContent is unmounted, so sidebar/hash navigation must
 * switch tabs before scrolling or the target is not in the DOM.
 */
export const SECTION_TO_TAB: Record<string, string> = {
  "cvt-management": "cvt",
  "cvt-evaluation-pathway": "cvt",
  "cvt-intraclot-thrombolysis": "cvt",
  "cvt-procedural-techniques": "cvt",
  "cvt-endovascular-techniques": "cvt",
  "cvt-fogarty-balloon": "cvt",
  "cvt-etiological-evaluation": "cvt",

  "carotid-revascularisation": "carotid",
  "carotid-decision-tree": "carotid",
  "carotid-algorithm-poster": "carotid",
  "carotid-symptomatic": "carotid",
  "carotid-asymptomatic": "carotid",
  "carotid-cea-vs-cas": "carotid",
  "carotid-landmark-trials": "carotid",
  "acetazolamide-asl-cvr": "carotid",
  "tcd-bhi-cvr": "carotid",

  "post-ivt-hemorrhage": "post-ivt",

  "sah-management": "sah",
  "sdh-management": "sdh",

  "acute-ich": "hemorrhagic",
  "ich-antithrombotic": "hemorrhagic",
  "ich-reversal-planner": "hemorrhagic",
  "stroke-plan": "plan",
  "nihss-calculator": "ischemic",
  "abcd2-score": "ischemic",
  "thrive-score": "ischemic",
  "mrs-scale": "ischemic",
  "csvd-brain-frailty": "ischemic",
  "rope-pascal": "ischemic",
  "secondary-ich-score": "hemorrhagic",
  "sich-cta": "hemorrhagic",
  "sich-dsa": "hemorrhagic",
  "tpa-eligibility": "ischemic",
  "ivt-ais": "ischemic",
  "ivt-decision-tree": "ischemic",
  "ivt-care-pathway": "ischemic",
  "evt-pathway": "ischemic",
  "evt-guidelines": "ischemic",
  "mevo-oriental": "ischemic",
  "icas-dapt": "ischemic",
  "dapt-trials": "ischemic",
  "pfo": "ischemic",
  "pfo-closure-safety": "ischemic",
  "pfo-after-closure": "ischemic",
  "factor-xia-inhibitors": "ischemic",
  "ich-care-pathway": "hemorrhagic",
  "secondary-prevention-pathway": "ischemic",
  "lvo-dashboard": "ischemic",
  "aspects-calculator": "ischemic",
  "ctp-penumbra": "ischemic",
  "lipid-risk": "ischemic",
  "thrombolytics-anticoag": "ischemic",
  "lab-investigations": "ischemic",
  "d-dimer-stroke": "ischemic",
  "cancer-stroke-risk": "ischemic",
  "occult-cancer-screening": "ischemic",
  "esus": "ischemic",
  "cor-triatriatum": "ischemic",
  "atrial-cardiopathy": "ischemic",
  "stroke-phenotyping": "ischemic",
  "fca-reference": "ischemic",
  "nacs": "ischemic",
  "nacs-on-fca": "ischemic",
  "radiation-vasculopathy": "ischemic",
  "drug-induced-disease": "ischemic",
  "treatment-recommender": "ischemic",
  "recurrent-dapt": "ischemic",
  "anticoagulant-reversal": "ischemic",
  "ischemic-ich-options": "ischemic",
  "ich-expansion": "hemorrhagic",
  "ich-score": "hemorrhagic",
  "func-score": "hemorrhagic",
  "sah-grading": "hemorrhagic",
  "fisher-scale": "hemorrhagic",

  // Ischemic anchors that are not their own condition tab. A cold link still opens ischemic alone.
  "stroke-code": "ischemic",
  "acute-algorithm": "ischemic",
  "minor-non-disabling-stroke": "ischemic",
  "treatment-decision": "ischemic",
  "vessel-occlusion-spectrum": "ischemic",
  "vascular-anatomy": "ischemic",
  "gcs-calculator": "ischemic",
  "prevent-score": "ischemic",
  "kdigo-heatmap": "ischemic",
  "prime-tool": "ischemic",
  "stroke-history": "ischemic",
  "workup-checklist": "ischemic",
  "pcnsv": "ischemic",
  "stroke-heart": "ischemic",
  "recurrent-doac": "ischemic",
  "perioperative-antithrombotic": "ischemic",
};

const LAZY_PARENT: Record<string, string> = {
  "ivt-care-pathway": "ivt-care-pathway",
  "evt-pathway": "evt-pathway",
  "ich-care-pathway": "ich-care-pathway",
  "secondary-prevention-pathway": "secondary-prevention-pathway",
  "sich-cta": "secondary-ich-score",
  "sich-dsa": "secondary-ich-score",
  "cvt-evaluation-pathway": "cvt-management",
  "cvt-intraclot-thrombolysis": "cvt-management",
  "cvt-procedural-techniques": "cvt-management",
  "cvt-endovascular-techniques": "cvt-management",
  "cvt-fogarty-balloon": "cvt-management",
  "cvt-etiological-evaluation": "cvt-management",
  "pfo-closure-safety": "pfo",
  "pfo-after-closure": "pfo",
  "cor-triatriatum": "esus",
  "dapt-trials": "icas-dapt",
  "prime-tool": "cancer-stroke-risk",
};

export const NAVIGATE_SECTION_EVENT = "navigate-section";

export function getTabForSection(sectionId: string): string | undefined {
  return SECTION_TO_TAB[sectionId];
}

export function getLazyParentSection(sectionId: string): string | undefined {
  return LAZY_PARENT[sectionId];
}

export function isCvtSection(sectionId: string): boolean {
  return getTabForSection(sectionId) === "cvt" || sectionId.startsWith("cvt-");
}
