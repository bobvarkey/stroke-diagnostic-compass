export interface ConsolidatedBlock {
  subheading?: string;
  text?: string;
  bullets?: string[];
  numbered?: string[];
  terms?: { term: string; text: string }[];
  emphasis?: string;
}
export interface ConsolidatedSection { heading: string; blocks: ConsolidatedBlock[] }
export interface ConsolidatedDoc { title: string; sections: ConsolidatedSection[] }

export function collectConsolidatedStrings(doc: ConsolidatedDoc): string[] {
  const out: string[] = [doc.title];
  for (const s of doc.sections) {
    out.push(s.heading);
    for (const b of s.blocks) {
      if (b.subheading) out.push(b.subheading);
      if (b.text) out.push(b.text);
      if (b.bullets) out.push(...b.bullets);
      if (b.numbered) out.push(...b.numbered);
      if (b.terms) out.push(...b.terms.map((t) => `${t.term}: ${t.text}`));
      if (b.emphasis) out.push(b.emphasis);
    }
  }
  return out;
}
