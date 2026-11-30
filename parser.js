// Built-in rule-based reader for visit notes (demo mode).
import { S } from "./state";
import { MONTHS } from "./dates";

export function normalise(txt) {
  return (" " + txt + " ")
    .replace(/\s*point\s*/gi, ".")
    .replace(/\s*(?:by|bai)\s*(?=\d)/gi, "/")
    .replace(/\s+/g, " ");
}
export const WORDNUM = {
  one: 1,
  ek: 1,
  ondu: 1,
  two: 2,
  do: 2,
  eradu: 2,
  three: 3,
  teen: 3,
  mooru: 3,
  moru: 3,
  four: 4,
  char: 4,
  chaar: 4,
  naalku: 4,
  nalku: 4,
};
export function findDate(txt, hint) {
  const re = new RegExp(
    (hint ? hint + "[^0-9]{0,18}" : "") +
      "(\\d{1,2})\\s*(january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sep|oct|nov|dec)",
    "i",
  );
  const m = txt.match(re);
  if (!m) return "";
  const mi = MONTHS.findIndex((x) => x.startsWith(m[2].toLowerCase().slice(0, 3)));
  if (mi < 0) return "";
  const now = new Date();
  let year = now.getFullYear();
  const guess = new Date(year, mi, parseInt(m[1], 10));
  if (guess - now > 200 * 86400000) year--;
  return [year, String(mi + 1).padStart(2, "0"), String(m[1]).padStart(2, "0")].join("-");
}
export function num(txt, re) {
  const m = txt.match(re);
  return m ? m[1] : "";
}

export function parseLocally(raw) {
  const txt = normalise(raw);
  const out = { values: {}, checks: {} };
  const put = (k, v) => {
    if (v !== "" && v != null) out.values[k] = String(v);
  };

  if (S.mode === "pregnancy") {
    put("bp", num(txt, /(\d{2,3}\s*\/\s*\d{2,3})/));
    if (out.values.bp) out.values.bp = out.values.bp.replace(/\s/g, "");
    put("hb", num(txt, /\bhb\b[^0-9]{0,10}(\d{1,2}(?:\.\d)?)/i));
    put("wt", num(txt, /(?:weight|wajan|tooka|ತೂಕ)[^0-9]{0,10}(\d{2,3}(?:\.\d)?)\s*(?:kilo|kg)?/i));
    put("sugar", num(txt, /sugar[^0-9]{0,14}(\d{2,3})/i));
    put("lmp", findDate(txt, "lmp"));
    put("nextCheckup", findDate(txt, "(?:agla|next|mundina)\\s*(?:checkup|check up|jaanch)"));
    const cd = findDate(txt, "(?:card|anm)") || findDate(txt, "(\\d{1,2}\\s*)?(?:november|december|ಕಾರ್ಡ್)");
    const all = [...txt.matchAll(/(\d{1,2})\s*(november|december|october)/gi)];
    if (all.length) put("cardDate", findDate(" " + all[all.length - 1][0] + " ", ""));
    else put("cardDate", cd);
    let anc = num(txt, /(\d)\s*anc/i);
    if (!anc) {
      const m = txt.match(
        /\b(one|two|three|four|ek|do|teen|char|chaar|ondu|eradu|mooru|moru|naalku|nalku)\s*anc/i,
      );
      if (m) anc = String(WORDNUM[m[1].toLowerCase()] || "");
    }
    put("ancDone", anc);
    const S2 = (id, yes, no) => {
      if (no && no.test(txt)) out.checks[id] = "no";
      else if (yes.test(txt)) out.checks[id] = "present";
    };
    S2("tt", /\btt\b|\btd\b/i, /tt\s*(?:nahi|illa)/i);
    S2("iron", /iron|लोहा|maatre|goli/i, /iron[^.]{0,12}(?:nahi|illa)/i);
    S2("facility", /phc|chc|hospital|aspatre|facility|delivery[^.]{0,20}(?:mein|alli)/i, null);
    S2("transport", /gaadi|gadi|transport|vaahana|ambulance|102|108/i, null);
    S2("d_bleed", /bleeding|khoon|rakta/i, /(?:bleeding|khoon|rakta)[^.]{0,14}(?:nahi|illa|no\b)/i);
    S2("d_fever", /(?:tez|high)\s*(?:fever|bukhar)|jwara/i, /(?:fever|bukhar)[^.]{0,12}(?:nahi|illa)/i);
    S2("d_anaemia", /breathless|saans\s*phool|usira[^.]{0,10}tondare/i, null);
    S2(
      "d_headache",
      /headache|sirdard|talenovu|blurred|dhundhla|manda\s*aagide|kannu\s*manda|fits|daura|sujan|swelling/i,
      null,
    );
    S2("d_water", /water bag|paani ki thaili|neerina cheela/i, null);
    S2(
      "d_movement",
      /(?:chalane|movement|halchal|hilna)[^.]{0,16}(?:kammi|kam|less|reduced)|reduced movement/i,
      null,
    );
  } else {
    put(
      "birthWt",
      num(
        txt,
        /(?:birth weight|janm[^.]{0,12}wajan|hutidaaga tooka|hutida[^.]{0,10}tooka)[^0-9]{0,10}(\d(?:\.\d)?)/i,
      ),
    );
    put("todayWt", num(txt, /(?:aaj|today|ivattu)[^0-9]{0,14}(\d(?:\.\d)?)/i));
    put("temp", num(txt, /temp(?:erature)?[^0-9]{0,8}(\d{2,3}(?:\.\d)?)/i));
    put(
      "birthDate",
      findDate(txt, "(?:delivery|hutid|janm|birth|aspatreyalli|ghar pe|facility)") || findDate(txt, ""),
    );
    const d = num(txt, /\bday\s*(\d{1,2})/i);
    if (d) out.values.__day = d;
    if (/ghar|home|manege|maneyalli/i.test(txt)) put("birthPlace", "Home");
    else if (/hospital|facility|aspatre|phc|chc/i.test(txt)) put("birthPlace", "Facility");
    const note = (id, re, v) => {
      if (re.test(txt)) out.values[id] = v;
    };
    note("feeding", /feeding|breastfeed|latch|halu kudi|doodh/i, "As described");
    note("cord", /cord|naabhi|hokkulu|hokkuLu/i, "As described");
    note("eyes", /eyes|aankh|kannu/i, "As described");
    note("cryTone", /cry|rona|aluvudu|aLuvudu/i, "As described");
    const S2 = (id, yes, no) => {
      if (no && no.test(txt)) out.checks[id] = "no";
      else if (yes.test(txt)) out.checks[id] = "present";
    };
    S2("vaccines", /bcg|opv|hep|vaccine|teeke|lasike/i, null);
    S2(
      "m_bleed",
      /(?:maa|mother|taayi)[^.]{0,22}bleeding/i,
      /bleeding\s*(?:nahi|illa)|maa ko bleeding nahi/i,
    );
    S2(
      "m_fever",
      /(?:maa|mother|taayi)[^.]{0,18}(?:fever|bukhar|jwara)/i,
      /bukhar (?:bhi )?nahi|fever (?:nahi|illa)/i,
    );
    S2("d_feed", /(?:halu kudiyuttilla|not able to feed|doodh nahi|feed nahi|unable to feed)/i, null);
    S2(
      "d_cry",
      /(?:weak cry|rona kamzor|aluvudu[^.]{0,14}durbala|aLuvudu[^.]{0,14}durbala|limp|dheela)/i,
      null,
    );
    S2("d_breath", /(?:fast breathing|saans tez|usira[^.]{0,12}vega|difficult breathing)/i, null);
    S2("d_yellow", /(?:yellow|peela|peeli|haladi)[^.]{0,18}(?:palm|sole|hatheli|talve|angai|paada)/i, null);
  }
  return out;
}
