// Turns a spoken visit note into structured fields, with the built-in reader as fallback.
import { checksList, fields } from "./values";
import { parseLocally } from "./parser";
import { sampler } from "./voice";

export function schemaPrompt(raw) {
  const fs = fields()
    .filter((f) => !f.calc)
    .map((f) => `"${f.id}" (${f.type}${f.unit ? ", " + f.unit : ""}) ${f.label.en}`)
    .join("\n");
  const cs = checksList()
    .map((c) => `"${c.id}" ${c.label.en}`)
    .join("\n");
  return [
    "You extract a community health worker's spoken visit note into fields. The note mixes an Indian language with English medical words.",
    "Return ONLY a JSON object, no prose, no code fences, shaped as:",
    '{"values":{"<fieldId>":"<value or empty string>"},"checks":{"<checkId>":"present"|"no"|"unclear"}}',
    "",
    "Fields (dates as YYYY-MM-DD; numbers as plain digits; blood pressure as 120/80):",
    fs,
    "",
    'Checklist items. Use "present" only if the note says the thing is there or was done, "no" only if the note explicitly denies it, "unclear" if the note is ambiguous. OMIT any item the note does not mention at all. Never guess.',
    cs,
    "",
    "Rules: never invent a value. Omit any field the note does not state. Do not diagnose, do not judge whether a reading is normal.",
    "If the year of a date is not stated, assume the most recent past date.",
    "",
    "Note:",
    raw,
  ].join("\n");
}
export async function extract(raw) {
  if (sampler) {
    try {
      const r = await sampler.json(schemaPrompt(raw), { modelTier: "quick", cache: false });
      if (r && typeof r === "object" && (r.values || r.checks))
        return { values: r.values || {}, checks: r.checks || {}, demo: false };
    } catch (e) {
      /* fall through */
    }
  }
  return Object.assign(parseLocally(raw), { demo: true });
}
