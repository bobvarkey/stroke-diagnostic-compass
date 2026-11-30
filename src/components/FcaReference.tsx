import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity } from "lucide-react";
import data from "@/data/fca-reference.json";
import subtypes from "@/data/fca-subtypes.json";
import {
  humanizeKey, formatMinimumPercent, formatThresholdPercent, formatRangeField, formatStudyPeriod,
  formatOutcomeMeasure, formatNumberField, type OutcomeMeasure,
} from "@/lib/fcaReference";

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => !!v && typeof v === "object" && !Array.isArray(v);
const isRange = (v: unknown): v is { min: number; max: number } =>
  isObj(v) && typeof v.min === "number" && typeof v.max === "number";

const Note = ({ children }: { children: React.ReactNode }) => (
  <p className="text-xs text-muted-foreground italic break-words">{children}</p>
);
const Slides = ({ sources }: { sources: string[] }) => (
  <p className="text-xs text-muted-foreground break-words">Slide: {sources.join(", ")}</p>
);
const Pair = ({ label, value }: { label: string; value: string }) => (
  <p className="break-words"><span className="text-xs font-bold">{label}:</span> {value}</p>
);
const Label = ({ children }: { children: React.ReactNode }) => (
  <p className="text-xs font-bold break-words">{children}</p>
);

function renderStrings(items: string[]) {
  return (
    <ul className="list-disc pl-5 space-y-0.5">
      {items.map((s, i) => <li key={i} className="break-words">{s}</li>)}
    </ul>
  );
}

function renderValue(key: string, value: unknown, path: string): React.ReactNode {
  const full = `${path}.${key}`;
  if (key === "sources" && Array.isArray(value)) return <Slides key={key} sources={value as string[]} />;
  if (key === "source_note" && typeof value === "string") return <Note key={key}>{value}</Note>;
  if (key === "editorial_notes" && Array.isArray(value))
    return <div key={key} className="space-y-1">{(value as string[]).map((s, i) => <Note key={i}>{s}</Note>)}</div>;

  if (typeof value === "number") {
    const f = formatNumberField(key, value);
    return <Pair key={key} label={f.label} value={f.value} />;
  }
  if (isRange(value) && key.endsWith("_months")) {
    const f = formatRangeField(key, value);
    return <Pair key={key} label={f.label} value={f.value} />;
  }
  if (full.endsWith("study_period") && isObj(value))
    return <Pair key={key} label="Study period" value={formatStudyPeriod(value as { start_year: number; end_year: number })} />;
  if (full.endsWith("concentric") && isObj(value) && "minimum_thinnest_to_thickest_width_percent" in value) {
    const { minimum_thinnest_to_thickest_width_percent: min, minimum_inclusive: inc, ...rest } = value as Obj;
    return (
      <div key={key} className="space-y-1">
        <Label>{humanizeKey(key)}</Label>
        <div className="pl-3 border-l space-y-1">
          {Object.entries(rest).map(([k, v]) => renderValue(k, v, full))}
          <Pair label="Thinnest-to-thickest width" value={formatMinimumPercent(min as number, inc === true)} />
        </div>
      </div>
    );
  }
  if (key === "circumferential_pattern" && isObj(value) && "comparison" in value)
    return (
      <Pair key={key} label="Circumferential pattern"
        value={formatThresholdPercent(value.comparison as string, value.thinnest_to_thickest_width_percent_threshold as number)} />
    );
  if (key === "outcomes" && isObj(value) && "timepoint_months" in value)
    return (
      <div key={key} className="space-y-1">
        <Label>Outcomes at {String(value.timepoint_months)} months</Label>
        <ul className="list-disc pl-5 space-y-0.5">
          {(value.measures as OutcomeMeasure[]).map((m, i) => <li key={i} className="break-words">{formatOutcomeMeasure(m)}</li>)}
        </ul>
      </div>
    );

  if (typeof value === "string")
    return (
      <div key={key} className="space-y-0.5">
        <Label>{humanizeKey(key)}</Label>
        <p className="break-words">{value}</p>
      </div>
    );
  if (Array.isArray(value)) {
    if (value.every((v) => typeof v === "string"))
      return (
        <div key={key} className="space-y-0.5">
          <Label>{humanizeKey(key)}</Label>
          {renderStrings(value as string[])}
        </div>
      );
    return (
      <div key={key} className="space-y-1">
        <Label>{humanizeKey(key)}</Label>
        {value.map((item, i) => {
          const o = item as Obj;
          const titleKey = "phase" in o ? "phase" : "condition";
          const { [titleKey]: title, ...rest } = o;
          return (
            <div key={i} className="rounded-md border p-2 space-y-1 min-w-0">
              <p className="font-medium break-words">{String(title)}</p>
              {Object.entries(rest).map(([k, v]) => renderValue(k, v, `${full}[${i}]`))}
            </div>
          );
        })}
      </div>
    );
  }
  if (isObj(value))
    return (
      <div key={key} className="space-y-1">
        <Label>{humanizeKey(key)}</Label>
        <div className="pl-3 border-l space-y-1">
          {Object.entries(value).map(([k, v]) => renderValue(k, v, full))}
        </div>
      </div>
    );
  return null;
}

const SECTIONS = Object.keys(data).filter((k) => isObj((data as Obj)[k]));

export default function FcaReference() {
  const d = data as Obj;
  return (
    <Card className="min-w-0 border-primary/20">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-base break-words">
          <Activity className="h-5 w-5 text-primary shrink-0" />
          <span className="min-w-0">{String(d.title)} ({String(d.abbreviation)})</span>
        </CardTitle>
        <p className="text-xs text-muted-foreground break-words">{String(d.content_type)}</p>
        <p className="text-xs text-muted-foreground">Source slides: {String(d.source_slide_count)}</p>
      </CardHeader>
      <CardContent className="space-y-3 text-sm min-w-0">
        {renderValue("editorial_notes", d.editorial_notes, "")}
        {SECTIONS.map((k) => (
          <React.Fragment key={k}>
            <div className="rounded-lg border bg-card p-3 space-y-2 min-w-0">
              <h3 className="font-semibold text-sm break-words">{humanizeKey(k)}</h3>
              {Object.entries(d[k] as Obj).map(([sk, sv]) => renderValue(sk, sv, k))}
            </div>
            {k === "definition" && (
              <div className="rounded-lg border bg-card p-3 space-y-2 min-w-0">
                <h3 className="font-semibold text-sm break-words">{subtypes.title}</h3>
                <ul className="list-disc pl-5 space-y-0.5">
                  {subtypes.items.map((it, i) => (
                    <li key={i} className="break-words"><span className="font-semibold">{it.name}:</span> {it.description}</li>
                  ))}
                </ul>
              </div>
            )}
          </React.Fragment>
        ))}
      </CardContent>
    </Card>
  );
}
