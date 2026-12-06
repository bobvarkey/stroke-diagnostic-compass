import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import ClinicalSlide from "./ClinicalSlide";
import figure from "@/assets/radiation-induced-carotid-stenosis.webp";
import {
  COURSE_POINTS,
  MAIN_TEACHING_POINTS,
  OTHER_REVASCULARIZATION,
  PATHOGENESIS_POINTS,
  RADIATION_AT_LABEL,
  RADIATION_AT_POINTS,
  RADIATION_VASCULOPATHY_ALT,
  RADIATION_VASCULOPATHY_ARTICLE_TITLE,
  RADIATION_VASCULOPATHY_ARTICLE_URL,
  RADIATION_VASCULOPATHY_AUTHORS,
  RADIATION_VASCULOPATHY_CAPTION,
  RADIATION_VASCULOPATHY_HEADING,
  RADIATION_VASCULOPATHY_JOURNAL,
  RADIATION_VASCULOPATHY_SECTION_ID,
  REVASCULARIZATION_LEAD,
  SPONTANEOUS_AT_LABEL,
  SPONTANEOUS_AT_POINTS,
  TCAR_LEAD,
  TCAR_REASONS,
} from "@/data/radiationVasculopathy";
import { Activity } from "lucide-react";

export default function RadiationVasculopathySection() {
  return (
    <Card
      id={RADIATION_VASCULOPATHY_SECTION_ID}
      data-testid="radiation-vasculopathy-section"
      className="min-w-0 scroll-mt-24 border-teal-300 dark:border-teal-700"
    >
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base break-words">
          <Activity className="h-5 w-5 shrink-0 text-teal-600 dark:text-teal-400" />
          {RADIATION_VASCULOPATHY_HEADING}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 text-sm min-w-0 pt-4">
        <ClinicalSlide
          src={figure}
          caption={RADIATION_VASCULOPATHY_CAPTION}
          alt={RADIATION_VASCULOPATHY_ALT}
        />
        <p className="text-xs leading-snug text-muted-foreground">
          {RADIATION_VASCULOPATHY_AUTHORS}.{" "}
          <cite className="not-italic">{RADIATION_VASCULOPATHY_ARTICLE_TITLE}</cite>.{" "}
          {RADIATION_VASCULOPATHY_JOURNAL}.{" "}
          <a
            href={RADIATION_VASCULOPATHY_ARTICLE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            {RADIATION_VASCULOPATHY_ARTICLE_URL}
          </a>
        </p>

        <section className="space-y-1.5">
          <h3 className="font-semibold text-sm">Main teaching points</h3>
          <ul className="list-disc pl-5 space-y-0.5">
            {MAIN_TEACHING_POINTS.map((item) => (
              <li key={item} className="break-words">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-1.5">
          <h3 className="font-semibold text-sm">Pathogenesis</h3>
          <ul className="list-disc pl-5 space-y-0.5">
            {PATHOGENESIS_POINTS.map((item) => (
              <li key={item} className="break-words">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-1.5">
          <h3 className="font-semibold text-sm">Distinct imaging phenotypes</h3>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border p-3 space-y-1">
              <p className="font-medium">{SPONTANEOUS_AT_LABEL}</p>
              <ul className="list-disc pl-5 space-y-0.5">
                {SPONTANEOUS_AT_POINTS.map((item) => (
                  <li key={item} className="break-words">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg border p-3 space-y-1">
              <p className="font-medium">{RADIATION_AT_LABEL}</p>
              <ul className="list-disc pl-5 space-y-0.5">
                {RADIATION_AT_POINTS.map((item) => (
                  <li key={item} className="break-words">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="space-y-1.5">
          <h3 className="font-semibold text-sm">Clinical course and management</h3>
          <ul className="list-disc pl-5 space-y-0.5">
            {COURSE_POINTS.map((item) => (
              <li key={item} className="break-words">
                {item}
              </li>
            ))}
          </ul>
          <p className="font-medium">{REVASCULARIZATION_LEAD}</p>
          <ul className="list-disc pl-5 space-y-0.5">
            <li className="break-words">
              {TCAR_LEAD}
              <ul className="list-disc pl-5 mt-0.5 space-y-0.5">
                {TCAR_REASONS.map((item) => (
                  <li key={item} className="break-words">
                    {item}
                  </li>
                ))}
              </ul>
            </li>
            {OTHER_REVASCULARIZATION.map((item) => (
              <li key={item} className="break-words">
                {item}
              </li>
            ))}
          </ul>
        </section>
      </CardContent>
    </Card>
  );
}
