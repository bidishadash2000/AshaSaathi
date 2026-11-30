// Understanding spoken answers: numbers, dates, blood pressure, yes and no.
import { isoOf } from "./state";
import { TODAY, addMonthsDays } from "./dates";

export const toAscii = (s) =>
  String(s)
    .replace(/[०-९]/g, (c) => "०१२३४५६७८९".indexOf(c))
    .replace(/[೦-೯]/g, (c) => "೦೧೨೩೪೫೬೭೮೯".indexOf(c));
export const MON = [
  /jan|जनवरी|ಜನವರಿ/i,
  /feb|फ़रवरी|फरवरी|ಫೆಬ್ರವರಿ|ಫೆಬ್ರುವರಿ/i,
  /mar|मार्च|ಮಾರ್ಚ್/i,
  /apr|अप्रैल|ಏಪ್ರಿಲ್/i,
  /may|मई|ಮೇ/i,
  /jun|जून|ಜೂನ್/i,
  /jul|जुलाई|ಜುಲೈ/i,
  /aug|अगस्त|ಆಗಸ್ಟ್/i,
  /sep|सितंबर|सितम्बर|ಸೆಪ್ಟೆಂಬರ್/i,
  /oct|अक्टूबर|अक्तूबर|ಅಕ್ಟೋಬರ್/i,
  /nov|नवंबर|नवम्बर|ನವೆಂಬರ್/i,
  /dec|दिसंबर|दिसम्बर|ಡಿಸೆಂಬರ್/i,
];
export function spokenDate(raw) {
  const s = toAscii(raw).toLowerCase().trim();
  if (/^\d{4}-\d\d-\d\d$/.test(s)) return s;
  if (/today|aaj|आज|ಇಂದು|ivattu/.test(s)) return TODAY;
  if (/yesterday|\bkal\b|कल|ನಿನ್ನೆ|ninne/.test(s)) return addMonthsDays(TODAY, 0, -1);
  const pad = (n) => String(n).padStart(2, "0"),
    nowY = new Date().getFullYear();
  const past = (d, m, y) => {
    if (d < 1 || d > 31 || m < 1 || m > 12) return null;
    if (!y) {
      y = nowY;
      if (isoOf(new Date(y, m - 1, d)) > TODAY) y--;
    }
    if (y < 100) y += 2000;
    return y + "-" + pad(m) + "-" + pad(d);
  };
  let m = s.match(/(\d{1,2})\s*[\/\-.]\s*(\d{1,2})(?:\s*[\/\-.]\s*(\d{2,4}))?/);
  if (m) return past(+m[1], +m[2], m[3] ? +m[3] : 0);
  const mi = MON.findIndex((r) => r.test(s));
  if (mi < 0) return null;
  const nums = (s.match(/\d+/g) || []).map(Number);
  const d = nums.find((n) => n >= 1 && n <= 31),
    y = nums.find((n) => n > 31);
  return d ? past(d, mi + 1, y || 0) : null;
}
export const EN1 = [
    "zero",
    "one",
    "two",
    "three",
    "four",
    "five",
    "six",
    "seven",
    "eight",
    "nine",
    "ten",
    "eleven",
    "twelve",
    "thirteen",
    "fourteen",
    "fifteen",
    "sixteen",
    "seventeen",
    "eighteen",
    "nineteen",
  ],
  EN10 = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
export const nzw = (z) => String(z).toLowerCase().replace(/ँ/g, "ं").replace(/़/g, "");
export const HIN =
  "शून्य एक दो तीन चार पांच छह सात आठ नौ दस ग्यारह बारह तेरह चौदह पंद्रह सोलह सत्रह अठारह उन्नीस बीस इक्कीस बाईस तेईस चौबीस पच्चीस छब्बीस सत्ताईस अट्ठाईस उनतीस तीस इकतीस बत्तीस तैंतीस चौंतीस पैंतीस छत्तीस सैंतीस अड़तीस उनतालीस चालीस इकतालीस बयालीस तैंतालीस चौवालीस पैंतालीस छियालीस सैंतालीस अड़तालीस उनचास पचास इक्यावन बावन तिरपन चौवन पचपन छप्पन सत्तावन अट्ठावन उनसठ साठ इकसठ बासठ तिरसठ चौंसठ पैंसठ छियासठ सड़सठ अड़सठ उनहत्तर सत्तर इकहत्तर बहत्तर तिहत्तर चौहत्तर पचहत्तर छिहत्तर सतहत्तर अठहत्तर उन्यासी अस्सी इक्यासी बयासी तिरासी चौरासी पचासी छियासी सत्तासी अट्ठासी नवासी नब्बे इक्यानवे बानवे तिरानवे चौरानवे पचानवे छियानवे सत्तानवे अट्ठानवे निन्यानवे"
    .split(" ")
    .map(nzw);
export function wordNum(str) {
  let cur = 0,
    seen = false,
    lastDigit = false;
  for (const w of nzw(str).split(/[\s-]+/)) {
    let n = EN1.indexOf(w);
    if (n < 0) {
      const i = EN10.indexOf(w);
      if (i > 1) n = i * 10;
    }
    if (n < 0) n = HIN.indexOf(w);
    if (n < 0 && (w === "छः" || w === "छ")) n = 6;
    if (n >= 0) {
      if (seen && cur > 0 && cur < 10 && n >= 10) cur = cur * 100 + n;
      else if (seen && lastDigit && n < 10) cur = cur * 10 + n;
      else cur += n;
      lastDigit = n < 10;
      seen = true;
      continue;
    }
    if (w === "hundred" || w === "सौ") {
      cur = (cur || 1) * 100;
      seen = true;
      continue;
    }
    if (w === "and" || w === "और") continue;
    if (seen) break;
  }
  return seen ? cur : null;
}
export const POINTW = /\s*(?:point|पॉइंट|पाइंट|प्वाइंट|दशमलव|ಪಾಯಿಂಟ್|ದಶಮಾಂಶ)\s*/gi,
  BYW = /\s*(?:\/|\bby\b|\bbai\b|\bover\b|\bupon\b|बाई|बाय|बटा|ಬೈ)\s*/gi;
export function numFrom(raw) {
  const a = toAscii(raw).replace(POINTW, ".");
  const m = a.match(/\d+(?:\.\d+)?/);
  if (m) return m[0];
  const parts = toAscii(raw).split(POINTW),
    w = wordNum(parts[0]);
  if (w == null) return null;
  const d = parts.length > 1 ? wordNum(parts[1]) : null;
  return String(w) + (d != null ? "." + d : "");
}
export function bpFrom(raw) {
  const a = toAscii(raw);
  let m = a.match(/(\d{2,3})\D+(\d{2,3})/);
  if (m) return m[1] + "/" + m[2];
  m = a.match(/\b(\d{4,6})\b/);
  if (m) {
    const z = m[1],
      k = z.length === 4 ? 2 : 3;
    return z.slice(0, k) + "/" + z.slice(k);
  }
  const parts = a.split(BYW).filter((x) => x.trim());
  if (parts.length >= 2) {
    const x = wordNum(parts[0]),
      y = wordNum(parts[1]);
    if (x && y) return x + "/" + y;
  }
  return null;
}
export const YESRE =
  /^(yes|yeah|yep|ya|haan|han|haa|ha|ji|sahi|theek|thik|correct|right|ok|okay|हाँ|हां|हा|जी|सही|ठीक|है|ಹೌದು|ಸರಿ|houdu|sari)([\s.,।!]|$)/i;
export const NORE = /^(no|nope|nahi|nahin|galat|wrong|नहीं|नही|गलत|ಇಲ್ಲ|ತಪ್ಪು|illa)([\s.,।!]|$)/i;
export const NCRE =
  /(not checked|did ?n.t check|don.?t know|pata nahi|पता नहीं|नहीं देखा|नहीं पता|ಗೊತ್ತಿಲ್ಲ|ನೋಡಿಲ್ಲ)/i;
export const NOPE = /^(no|none|nothing|nope|nahi|nahin|nahi hai|skip|नहीं|नही|नहीं है|ಇಲ್ಲ|illa)[\s.।!]*$/i;
export function parseAns(f, raw) {
  const k = f[0],
    type = f[1],
    req = f[2];
  let s = String(raw || "")
    .trim()
    .replace(/[.।]+$/, "");
  if (!s) return null;
  if (type === "yn") {
    if (NCRE.test(s)) return "nc";
    if (NORE.test(s)) return "no";
    if (YESRE.test(s)) return "yes";
    return null;
  }
  if (NOPE.test(s)) return req ? null : "";
  if (type === "bp") return bpFrom(s);
  if (type === "date") return spokenDate(s);
  if (type === "place") {
    if (/home|ghar|घर|ಮನೆ|mane/i.test(s)) return "Home";
    if (/hosp|facility|aspat|अस्पताल|ಆಸ್ಪತ್ರೆ|phc|chc|centre|center|केंद्र|ಕೇಂದ್ರ/i.test(s)) return "Facility";
    return null;
  }
  if (type === "number") return numFrom(s);
  if (k === "phone") {
    const d = toAscii(s).replace(/\D/g, "");
    return d || s;
  }
  if (["name", "motherName", "babyName", "village", "taluk"].includes(k))
    s = s.replace(/\b[a-z]/g, (c) => c.toUpperCase());
  return s;
}
