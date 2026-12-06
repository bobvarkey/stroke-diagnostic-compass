import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChevronDown, Scissors, AlertTriangle, BookOpen } from "lucide-react";
import { tabColor } from "@/lib/tabColors";
import {
  AT_A_GLANCE,
  CAUTIONS,
  SOURCES,
  SURGERY_TIERS,
  VKA_RULES,
} from "@/lib/perioperativeAntithrombotic";

export default function PerioperativeAntithromboticSection() {
  const [open, setOpen] = useState(false);

  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <Card className="border-orange-500/30 bg-card/80 backdrop-blur">
        <CollapsibleTrigger asChild>
          <CardHeader className="cursor-pointer min-h-[44px]">
            <CardTitle className="flex items-center gap-2 text-base">
              <Scissors className="h-5 w-5 text-orange-500" />
              Antiplatelet &amp; Anticoagulant Discontinuation — Preoperative
              <Badge variant="outline" className="ml-auto">
                2025 Spanish consensus
              </Badge>
              <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
            </CardTitle>
          </CardHeader>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <CardContent className="space-y-4 text-sm">
            <Tabs defaultValue="glance">
              <TabsList className="flex w-full flex-wrap gap-1 bg-transparent p-0">
                <TabsTrigger value="glance" className={`min-h-11 flex-1 whitespace-normal px-2 text-center text-xs leading-tight sm:text-sm ${tabColor("teal")}`}>
                  At a glance
                </TabsTrigger>
                <TabsTrigger value="tiers" className={`min-h-11 flex-1 whitespace-normal px-2 text-center text-xs leading-tight sm:text-sm ${tabColor("amber")}`}>
                  By surgery risk
                </TabsTrigger>
                <TabsTrigger value="vka" className={`min-h-11 flex-1 whitespace-normal px-2 text-center text-xs leading-tight sm:text-sm ${tabColor("violet")}`}>
                  VKA &amp; bridging
                </TabsTrigger>
                <TabsTrigger value="cautions" className={`min-h-11 flex-1 whitespace-normal px-2 text-center text-xs leading-tight sm:text-sm ${tabColor("rose")}`}>
                  Cautions &amp; sources
                </TabsTrigger>
              </TabsList>

              <TabsContent value="glance" className="space-y-3">
                {AT_A_GLANCE.map((point) => (
                  <div
                    key={point.id}
                    className="rounded-md border border-teal-200 bg-teal-50 p-3 dark:border-teal-500/30 dark:bg-teal-500/10"
                  >
                    <p className="font-semibold">
                      <span aria-hidden="true">{point.emoji}</span> {point.title}
                    </p>
                    <p className="mt-1 text-slate-700 dark:text-muted-foreground">{point.detail}</p>
                  </div>
                ))}
              </TabsContent>

              <TabsContent value="tiers" className="space-y-3">
                <p className="text-xs text-muted-foreground">
                  Bleeding-risk categories follow the 2025 Spanish multidisciplinary consensus. DOAC
                  intervals are ACC guidance; the aspirin interval for high-risk intracranial or spinal
                  surgery is ESC guidance.
                </p>
                {SURGERY_TIERS.map((tier) => (
                  <div key={tier.id} className="rounded-md border border-border bg-muted/40 p-3">
                    <p className="font-semibold text-orange-700 dark:text-orange-400">{tier.tier}</p>
                    <p className="text-xs text-muted-foreground">{tier.examples}</p>
                    <p className="mt-2">
                      <strong>Oral anticoagulants:</strong> {tier.anticoagulant}
                    </p>
                    <p className="mt-1">
                      <strong>Aspirin for secondary prevention:</strong> {tier.aspirin}
                    </p>
                  </div>
                ))}
              </TabsContent>

              <TabsContent value="vka" className="space-y-3">
                {VKA_RULES.map((rule) => (
                  <div
                    key={rule.id}
                    className="rounded-md border border-violet-200 bg-violet-50 p-3 dark:border-violet-500/30 dark:bg-violet-500/10"
                  >
                    <p className="font-semibold">{rule.label}</p>
                    <p className="mt-1 text-slate-700 dark:text-muted-foreground">{rule.detail}</p>
                  </div>
                ))}
              </TabsContent>

              <TabsContent value="cautions" className="space-y-3">
                <div className="rounded-md border border-rose-200 bg-rose-50 p-3 dark:border-rose-500/30 dark:bg-rose-500/10">
                  <p className="flex items-center gap-2 font-semibold">
                    <AlertTriangle className="h-4 w-4 text-rose-500" /> Before you act
                  </p>
                  <ul className="mt-2 list-disc space-y-1 pl-5">
                    {CAUTIONS.map((caution) => (
                      <li key={caution}>{caution}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-md border border-border bg-muted/40 p-3">
                  <p className="flex items-center gap-2 font-semibold">
                    <BookOpen className="h-4 w-4 text-orange-500" /> Where this comes from
                  </p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-muted-foreground">
                    {SOURCES.map((source) => (
                      <li key={source}>{source}</li>
                    ))}
                  </ul>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </CollapsibleContent>
      </Card>
    </Collapsible>
  );
}
