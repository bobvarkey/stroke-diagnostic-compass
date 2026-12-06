import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Pill } from "lucide-react";
import { FCA_SECTION_ID } from "@/lib/ischemicSubTabs";
import { tabPath } from "@/lib/tabNavigation";
import {
  NACS_HEADING,
  NACS_LINK_TO_DRUG_INDUCED,
  NACS_LINK_TO_FCA,
  NACS_MANAGEMENT_BODY,
  NACS_MANAGEMENT_LEAD,
  NACS_PARAGRAPH,
  NACS_SECTION_ID,
  NACS_VESSEL_WALL_BODY,
  NACS_VESSEL_WALL_LEAD,
} from "@/data/nacs";

/** Shared NACS write-up. `id` is unique per placement so hash navigation can choose a tab. */
export default function NacsSection({ id }: { id: string }) {
  return (
    <Card id={id} data-testid="nacs-section" className="min-w-0 scroll-mt-24 border-primary/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base break-words">
          <Pill className="h-5 w-5 shrink-0 text-amber-600" />
          {NACS_HEADING}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 text-sm min-w-0">
        <p className="break-words">{NACS_PARAGRAPH}</p>
        <p className="break-words">
          <strong>{NACS_VESSEL_WALL_LEAD}</strong> {NACS_VESSEL_WALL_BODY}
        </p>
        <p className="break-words">
          <strong>{NACS_MANAGEMENT_LEAD}</strong> {NACS_MANAGEMENT_BODY}
        </p>
        <p className="flex flex-col gap-1 text-sm sm:flex-row sm:flex-wrap sm:gap-x-4">
          <a
            href={tabPath("ischemic", NACS_SECTION_ID)}
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            {NACS_LINK_TO_DRUG_INDUCED}
          </a>
          <a
            href={tabPath("ischemic", FCA_SECTION_ID)}
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            {NACS_LINK_TO_FCA}
          </a>
        </p>
      </CardContent>
    </Card>
  );
}
