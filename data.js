// Fictional registry of mothers and babies, pregnancy and newborn schedules, reminders.
import { S, t } from "./state";
import { TODAY, addMonthsDays, daysBetween } from "./dates";

export const D = (n) => addMonthsDays(TODAY, 0, n);
export let uid = 100;
export function nextId() {
  return ++uid;
}
export const DB = {
  asha: "Savitri",
  queue: [],
  preg: [
    {
      id: "p1",
      name: "Kamla Devi",
      nL: { hi: "कमला देवी", kn: "ಕಮಲಾ ದೇವಿ" },
      age: "24",
      village: "Hosahalli",
      taluk: "Mysuru",
      phone: "90000 00011",
      lmp: D(-168),
      regDate: D(-120),
      history: "",
      family: "",
      anm: "Hosahalli sub-centre",
      anc: 2,
      nextCheckup: D(3),
      vit: {
        bp: { v: "118/76", date: D(-21) },
        wt: { v: "54", date: D(-21) },
        hb: { v: "10.8", date: D(-21) },
      },
      visits: [],
    },
    {
      id: "p2",
      name: "Shobha B.",
      nL: { hi: "शोभा", kn: "ಶೋಭಾ" },
      age: "29",
      village: "Hosahalli",
      taluk: "Mysuru",
      phone: "90000 00012",
      lmp: D(-224),
      regDate: D(-170),
      history: "Second pregnancy",
      family: "",
      anm: "Hosahalli sub-centre",
      anc: 3,
      nextCheckup: D(0),
      vit: {
        bp: { v: "124/82", date: D(-14) },
        wt: { v: "58", date: D(-14) },
        hb: { v: "9.6", date: D(-14) },
        sugar: { v: "96", date: D(-14) },
      },
      visits: [],
    },
    {
      id: "p3",
      name: "Fatima Bi",
      nL: { hi: "फ़ातिमा बी", kn: "ಫಾತಿಮಾ ಬೀ" },
      age: "22",
      village: "Kadakola",
      taluk: "Mysuru",
      phone: "90000 00013",
      lmp: D(-98),
      regDate: D(-40),
      history: "",
      family: "",
      anm: "Kadakola PHC",
      anc: 1,
      nextCheckup: D(9),
      visits: [],
    },
    {
      id: "p4",
      name: "Rajeshwari",
      nL: { hi: "राजेश्वरी", kn: "ರಾಜೇಶ್ವರಿ" },
      age: "31",
      village: "Kadakola",
      taluk: "Mysuru",
      phone: "90000 00014",
      lmp: D(-266),
      regDate: D(-200),
      history: "",
      family: "",
      anm: "Kadakola PHC",
      anc: 3,
      nextCheckup: D(-2),
      vit: {
        bp: { v: "150/100", date: D(-16) },
        wt: { v: "61", date: D(-16) },
        hb: { v: "9.4", date: D(-16) },
      },
      last: { checks: { iron: "no", facility: "present", transport: "no" }, danger: false, date: D(-16) },
      visits: [],
    },
  ],
  babies: [
    {
      id: "n1",
      babyName: "",
      motherName: "Lakshmi",
      mL: { hi: "लक्ष्मी", kn: "ಲಕ್ಷ್ಮಿ" },
      birthDate: D(-6),
      birthPlace: "Home",
      birthWt: "2.4",
      notes: "",
      hbnc: { 1: "done", 3: "done" },
      res: {},
      visits: [],
    },
    {
      id: "n2",
      babyName: "",
      motherName: "Sunita",
      mL: { hi: "सुनीता", kn: "ಸುನೀತಾ" },
      birthDate: D(-2),
      birthPlace: "Facility",
      birthWt: "2.8",
      notes: "",
      hbnc: {},
      res: {},
      visits: [],
    },
    {
      id: "n3",
      babyName: "",
      motherName: "Rekha",
      mL: { hi: "रेखा", kn: "ರೇಖಾ" },
      birthDate: D(-15),
      birthPlace: "Facility",
      birthWt: "3.1",
      notes: "",
      hbnc: { 3: "done", 7: "done" },
      res: {},
      vit: { todayWt: { v: "3.2", date: D(-8) }, temp: { v: "98.2", date: D(-8) } },
      visits: [],
    },
    {
      id: "n4",
      babyName: "",
      motherName: "Anjali",
      mL: { hi: "अंजलि", kn: "ಅಂಜಲಿ" },
      birthDate: D(-1),
      birthPlace: "Home",
      birthWt: "2.6",
      notes: "",
      hbnc: { 1: "done" },
      res: {},
      visits: [],
    },
  ],
};
export const ANC = [
  [0, 12],
  [14, 26],
  [28, 34],
  [36, 40],
];
export const okDate = (v) => /^\d{4}-\d\d-\d\d$/.test(v || "");
export const gaDays = (p) => (okDate(p.lmp) ? daysBetween(p.lmp, TODAY) : null);
export const gaW = (p) => {
  const d = gaDays(p);
  return d == null || d < 0 ? null : Math.min(42, Math.floor(d / 7));
};
export const gaM = (p) => {
  const d = gaDays(p);
  return d == null || d < 0 ? null : Math.min(9, Math.floor(d / 30.44) + 1);
};
export const eddOf = (p) => (okDate(p.lmp) ? addMonthsDays(p.lmp, 9, 7) : "");
export const bDay = (b) => (okDate(b.birthDate) ? daysBetween(b.birthDate, TODAY) + 1 : null);
export const isHome = (b) => /home/i.test(b.birthPlace || "");
export const miles = (b) => (isHome(b) ? [1, 3, 7, 14, 21, 28, 42] : [3, 7, 14, 21, 28, 42]);
export const mDate = (b, m) => b.res[m] || addMonthsDays(b.birthDate, 0, m - 1);
export const listOf = (mode) => (mode === "pregnancy" ? DB.preg : DB.babies);
export const find = (mode, id) => listOf(mode).find((x) => x.id === id);
export const mName = (x) => (x.mL && x.mL[S.lang]) || x.motherName || "";
export const pname = (mode, x) =>
  mode === "pregnancy"
    ? (x.nL && x.nL[S.lang]) || x.name
    : x.babyName ||
      { en: "Baby of " + mName(x), hi: mName(x) + " का शिशु", kn: mName(x) + " ಅವರ ಮಗು" }[S.lang];
export const cls = (mode) => (mode === "pregnancy" ? "preg" : "newb");

export function reminders() {
  const out = [];
  DB.babies.forEach((b) => {
    if (!okDate(b.birthDate)) return;
    let future = 0;
    miles(b).forEach((m) => {
      if (b.hbnc[m]) return;
      const due = mDate(b, m),
        n = daysBetween(TODAY, due);
      if (n > 0) {
        if (future) return;
        future = 1;
      }
      out.push({
        kind: "hbnc",
        mode: "newborn",
        id: b.id,
        m,
        due,
        title: pname("newborn", b),
        sub: t().hbncDay + " " + m,
        act: 1,
      });
    });
  });
  DB.preg.forEach((p) => {
    if (p.delivered) return;
    if (okDate(p.nextCheckup))
      out.push({
        kind: "ck",
        mode: "pregnancy",
        id: p.id,
        due: p.nextCheckup,
        title: pname("pregnancy", p),
        sub: t().nextCk,
        act: 1,
      });
    else if (p.anc < 4 && gaW(p) != null) {
      const w = ANC[p.anc];
      if (gaW(p) <= w[1])
        out.push({
          kind: "anc",
          mode: "pregnancy",
          id: p.id,
          due: addMonthsDays(p.lmp, 0, w[1] * 7),
          title: pname("pregnancy", p),
          sub: `${t().ancN} ${p.anc + 1} / 4 · ${t().weeksBetween} ${w[0] || 1}–${w[1]}`,
        });
    }
    const e = eddOf(p);
    if (e && daysBetween(TODAY, e) <= 30 && daysBetween(TODAY, e) >= -21)
      out.push({
        kind: "edd",
        mode: "pregnancy",
        id: p.id,
        due: e,
        title: pname("pregnancy", p),
        sub: t().eddL + " (" + t().est + ")",
      });
  });
  return out.sort((a, b) => (a.due < b.due ? -1 : a.due > b.due ? 1 : 0));
}
export const dueGroup = (r) => {
  const n = daysBetween(TODAY, r.due);
  return n < 0 ? "overdue" : n === 0 ? "today" : "later";
};
