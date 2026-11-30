import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity } from "lucide-react";
import fcaMra from "@/assets/fca-mra.webp";
import consolidated from "@/data/fca-consolidated.json";
import type { ConsolidatedDoc } from "@/lib/fcaConsolidated";

const doc = consolidated as ConsolidatedDoc;

const FcaReference = () => (
  <Card className="min-w-0 border-primary/20">
    <CardHeader>
      <CardTitle className="flex items-center gap-2 text-base break-words">
        <Activity className="h-5 w-5 text-primary shrink-0" />
        {doc.title}
      </CardTitle>
    </CardHeader>
    <CardContent className="space-y-3 text-sm min-w-0">
      {doc.sections.map((s, i) => (
        <React.Fragment key={i}>
        <section className="rounded-lg border bg-card p-3 space-y-2 min-w-0">
          <h3 className="font-semibold text-sm break-words">{s.heading}</h3>
          {s.blocks.map((b, j) => (
            <React.Fragment key={j}>
              {b.subheading && <p className="text-xs font-bold break-words">{b.subheading}</p>}
              {b.text && <p className="break-words">{b.text}</p>}
              {b.bullets && (
                <ul className="list-disc pl-5 space-y-0.5">
                  {b.bullets.map((x, k) => <li key={k} className="break-words">{x}</li>)}
                </ul>
              )}
              {b.numbered && (
                <ol className="list-decimal pl-5 space-y-0.5">
                  {b.numbered.map((x, k) => <li key={k} className="break-words">{x}</li>)}
                </ol>
              )}
              {b.terms && (
                <ul className="list-disc pl-5 space-y-0.5">
                  {b.terms.map((t, k) => (
                    <li key={k} className="break-words"><span className="font-semibold">{t.term}:</span> {t.text}</li>
                  ))}
                </ul>
              )}
              {b.emphasis && <p className="break-words font-medium">{b.emphasis}</p>}
            </React.Fragment>
          ))}
        </section>
        {s.heading === "Definition" && (
          <div className="overflow-hidden rounded-lg border bg-black"><img src={fcaMra} alt="MR angiogram" loading="lazy" decoding="async" width={1400} height={683} className="block h-auto w-full" /></div>
        )}
        </React.Fragment>
      ))}
    </CardContent>
  </Card>
);

export default FcaReference;
