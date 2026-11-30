// Date helpers: formatting, estimated delivery date, visit-day arithmetic.
import { S, isoOf } from "./state";
import { setVal, val } from "./values";

export const MONTHS = [
  "january",
  "february",
  "march",
  "april",
  "may",
  "june",
  "july",
  "august",
  "september",
  "october",
  "november",
  "december",
];
export function fmtDate(iso) {
  if (!iso) return "";
  const d = new Date(iso + "T00:00:00");
  if (isNaN(d)) return iso;
  return (
    d.getDate() +
    " " +
    MONTHS[d.getMonth()].slice(0, 3).replace(/^./, (c) => c.toUpperCase()) +
    " " +
    d.getFullYear()
  );
}
export function addMonthsDays(iso, months, days) {
  const d = new Date(iso + "T00:00:00");
  if (isNaN(d)) return "";
  const day = d.getDate();
  const target = new Date(d.getFullYear(), d.getMonth() + months, 1);
  const lastDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
  target.setDate(Math.min(day, lastDay));
  target.setDate(target.getDate() + days);
  return isoOf(target);
}
export function daysBetween(a, b) {
  const x = new Date(a + "T00:00:00"),
    y = new Date(b + "T00:00:00");
  return Math.round((y - x) / 86400000);
}
export const TODAY = isoOf(new Date());

export function recompute() {
  if (S.mode === "pregnancy") {
    const lmp = val("lmp");
    if (lmp && /^\d{4}-\d{2}-\d{2}$/.test(lmp)) setVal("edd", addMonthsDays(lmp, 9, 7), "confirmed");
    else setVal("edd", "", "missing");
  } else if (S.mode === "newborn") {
    const bd = val("birthDate");
    if (bd && /^\d{4}-\d{2}-\d{2}$/.test(bd)) {
      const day = daysBetween(bd, TODAY) + 1;
      setVal("visitDay", day > 0 ? String(day) : "", day > 0 ? "confirmed" : "missing");
      const home = /home|घर|ಮನೆ/i.test(val("birthPlace") || "");
      const miles = home ? [1, 3, 7, 14, 21, 28, 42] : [3, 7, 14, 21, 28, 42];
      const next = miles.find((m) => m > day);
      setVal("nextVisit", next ? addMonthsDays(bd, 0, next - 1) : "__done__", "confirmed");
    } else {
      setVal("visitDay", "", "missing");
      setVal("nextVisit", "", "missing");
    }
  }
}
