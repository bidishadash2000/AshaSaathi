// Counselling suggestions matched to each record.
import { T } from "./strings";
import { CHECKS, FIELDS, L } from "./config";
import { ACT, S, esc, lbl, t } from "./state";
import { app } from "./dom";
import { TODAY, fmtDate } from "./dates";
import { ic } from "./icons";
import { bDay, cls, find, gaM } from "./data";
import { render, toast } from "./shell";

/* Suggestions are matched to what is already on the record and to the stage of pregnancy or the baby's age.
   The app does not judge a reading as high or low; it only shows the topic and says why it was suggested. */
Object.assign(T.en, {
  counselT: "Counselling for this visit",
  counselHint: "Suggested from her record. These are sample titles; the videos are not included yet.",
  videoW: "Video",
  audioW: "Audio",
  minW: "min",
  whyW: "Why",
  markShown: "Mark as shown",
  shownOn: "Shown",
  playDemo: "The video would play here. It is not included in this prototype.",
  playDemoA: "The audio would play here. It is not included in this prototype.",
  dangerLast: "A danger sign was reported at the last visit",
  lastV: "Last visit",
  recW: "recorded",
  monthPreg: "Month {m} of pregnancy",
  babyDayW: "Baby is on day {d}",
  ckDoneW: "Check-ups done: {n} of 4",
});
Object.assign(T.hi, {
  counselT: "इस विज़िट के लिए परामर्श",
  counselHint: "रिकॉर्ड के आधार पर सुझाव। ये केवल नमूना शीर्षक हैं; वीडियो अभी शामिल नहीं हैं।",
  videoW: "वीडियो",
  audioW: "ऑडियो",
  minW: "मिनट",
  whyW: "क्यों",
  markShown: "दिखा दिया",
  shownOn: "दिखाया",
  playDemo: "यहाँ वीडियो चलेगा। इस प्रोटोटाइप में शामिल नहीं है।",
  playDemoA: "यहाँ ऑडियो चलेगा। इस प्रोटोटाइप में शामिल नहीं है।",
  dangerLast: "पिछली विज़िट में ख़तरे का चिन्ह बताया गया था",
  lastV: "पिछली विज़िट",
  recW: "दर्ज",
  monthPreg: "गर्भ का महीना {m}",
  babyDayW: "शिशु का दिन {d}",
  ckDoneW: "जाँचें हुईं: {n} / 4",
});
Object.assign(T.kn, {
  counselT: "ಈ ಭೇಟಿಗೆ ಸಲಹೆ",
  counselHint: "ದಾಖಲೆಯ ಆಧಾರದ ಸಲಹೆಗಳು. ಇವು ಮಾದರಿ ಶೀರ್ಷಿಕೆಗಳು ಮಾತ್ರ; ವೀಡಿಯೊಗಳನ್ನು ಇನ್ನೂ ಸೇರಿಸಿಲ್ಲ.",
  videoW: "ವೀಡಿಯೊ",
  audioW: "ಆಡಿಯೊ",
  minW: "ನಿಮಿಷ",
  whyW: "ಏಕೆ",
  markShown: "ತೋರಿಸಿದೆ",
  shownOn: "ತೋರಿಸಲಾಗಿದೆ",
  playDemo: "ಇಲ್ಲಿ ವೀಡಿಯೊ ಪ್ಲೇ ಆಗುತ್ತದೆ. ಈ ಮಾದರಿಯಲ್ಲಿ ಸೇರಿಸಿಲ್ಲ.",
  playDemoA: "ಇಲ್ಲಿ ಆಡಿಯೊ ಪ್ಲೇ ಆಗುತ್ತದೆ. ಈ ಮಾದರಿಯಲ್ಲಿ ಸೇರಿಸಿಲ್ಲ.",
  dangerLast: "ಹಿಂದಿನ ಭೇಟಿಯಲ್ಲಿ ಅಪಾಯ ಸೂಚನೆ ಹೇಳಲಾಗಿತ್ತು",
  lastV: "ಹಿಂದಿನ ಭೇಟಿ",
  recW: "ದಾಖಲಾಗಿದೆ",
  monthPreg: "ಗರ್ಭದ ತಿಂಗಳು {m}",
  babyDayW: "ಮಗುವಿನ ದಿನ {d}",
  ckDoneW: "ತಪಾಸಣೆ ಆಗಿದೆ: {n} / 4",
});
export const cRec = (mode, x, id) => {
  const v = x.vit && x.vit[id];
  if (!v) return null;
  const f = FIELDS[mode].find((z) => z.id === id);
  return (f ? lbl(f.label).split(",")[0] : id) + " " + t().recW + ": " + v.v + ", " + fmtDate(v.date);
};
export const cLast = (mode, x, id, states) => {
  const st = x.last && x.last.checks && x.last.checks[id];
  if (!st || !states.includes(st)) return null;
  const c = CHECKS[mode].find((z) => z.id === id);
  return (
    t().lastV +
    ": " +
    (c ? lbl(c.label) : id) +
    ": " +
    (st === "present" ? t().yes : st === "no" ? t().no : st === "unclear" ? t().unclear : t().notChecked)
  );
};
export const cStage = (mode, x) =>
  mode === "pregnancy"
    ? gaM(x) != null
      ? t().monthPreg.replace("{m}", gaM(x))
      : null
    : bDay(x) != null
      ? t().babyDayW.replace("{d}", bDay(x))
      : null;
export const cDanger = (x) => (x.last && x.last.danger ? t().dangerLast : null);
export const COUNSEL = [
  {
    m: "pregnancy",
    id: "c_danger",
    k: "video",
    min: 4,
    ti: L(
      "Danger signs in pregnancy: when to go to the hospital at once",
      "गर्भावस्था के ख़तरे के चिन्ह: कब तुरंत अस्पताल जाना है",
      "ಗರ್ಭಾವಸ್ಥೆಯ ಅಪಾಯ ಸೂಚನೆಗಳು: ಯಾವಾಗ ತಕ್ಷಣ ಆಸ್ಪತ್ರೆಗೆ ಹೋಗಬೇಕು",
    ),
    why: (x) => [
      [0, cDanger(x)],
      [3, (gaM(x) || 0) >= 7 ? cStage("pregnancy", x) : null],
    ],
  },
  {
    m: "pregnancy",
    id: "c_bp",
    k: "video",
    min: 3,
    ti: L(
      "Blood pressure in pregnancy: why it is checked every time",
      "गर्भावस्था में ब्लड प्रेशर: हर बार क्यों जाँचा जाता है",
      "ಗರ್ಭಾವಸ್ಥೆಯಲ್ಲಿ ರಕ್ತದೊತ್ತಡ: ಪ್ರತಿ ಬಾರಿ ಏಕೆ ನೋಡಲಾಗುತ್ತದೆ",
    ),
    why: (x) => [[1, cRec("pregnancy", x, "bp")]],
  },
  {
    m: "pregnancy",
    id: "c_iron",
    k: "audio",
    min: 2,
    ti: L(
      "Iron tablets and iron-rich food: how and when to take them",
      "आयरन की गोली और आयरन वाला खाना: कैसे और कब लें",
      "ಕಬ್ಬಿಣದ ಮಾತ್ರೆ ಮತ್ತು ಕಬ್ಬಿಣಯುಕ್ತ ಆಹಾರ: ಹೇಗೆ, ಯಾವಾಗ ತೆಗೆದುಕೊಳ್ಳಬೇಕು",
    ),
    why: (x) => [
      [1, cLast("pregnancy", x, "iron", ["no"])],
      [2, cRec("pregnancy", x, "hb")],
    ],
  },
  {
    m: "pregnancy",
    id: "c_birth",
    k: "video",
    min: 4,
    ti: L(
      "Getting ready for the birth: hospital, vehicle, money and who goes along",
      "प्रसव की तैयारी: अस्पताल, गाड़ी, पैसे और साथ कौन जाएगा",
      "ಹೆರಿಗೆಗೆ ಸಿದ್ಧತೆ: ಆಸ್ಪತ್ರೆ, ವಾಹನ, ಹಣ ಮತ್ತು ಜೊತೆಗೆ ಯಾರು ಹೋಗುತ್ತಾರೆ",
    ),
    why: (x) => [
      [1, cLast("pregnancy", x, "transport", ["no", "notchecked"])],
      [1, cLast("pregnancy", x, "facility", ["no", "notchecked"])],
      [2, (gaM(x) || 0) >= 7 ? cStage("pregnancy", x) : null],
    ],
  },
  {
    m: "pregnancy",
    id: "c_sugar",
    k: "video",
    min: 3,
    ti: L(
      "Blood sugar in pregnancy: food and follow-up",
      "गर्भावस्था में ब्लड शुगर: खान-पान और आगे की जाँच",
      "ಗರ್ಭಾವಸ್ಥೆಯಲ್ಲಿ ರಕ್ತದ ಸಕ್ಕರೆ: ಆಹಾರ ಮತ್ತು ಮುಂದಿನ ಪರೀಕ್ಷೆ",
    ),
    why: (x) => [[2, cRec("pregnancy", x, "sugar")]],
  },
  {
    m: "pregnancy",
    id: "c_anc",
    k: "audio",
    min: 2,
    ti: L("Why the four check-ups matter", "चार जाँचें क्यों ज़रूरी हैं", "ನಾಲ್ಕು ತಪಾಸಣೆಗಳು ಏಕೆ ಮುಖ್ಯ"),
    why: (x) => [[3, (x.anc || 0) < 4 ? t().ckDoneW.replace("{n}", x.anc || 0) : null]],
  },
  {
    m: "pregnancy",
    id: "c_food",
    k: "audio",
    min: 3,
    ti: L(
      "Eating well and resting during pregnancy",
      "गर्भावस्था में अच्छा खाना और आराम",
      "ಗರ್ಭಾವಸ್ಥೆಯಲ್ಲಿ ಒಳ್ಳೆಯ ಆಹಾರ ಮತ್ತು ವಿಶ್ರಾಂತಿ",
    ),
    why: (x) => [[4, cStage("pregnancy", x)]],
  },
  {
    m: "newborn",
    id: "n_danger",
    k: "video",
    min: 4,
    ti: L(
      "Danger signs in a newborn: when to go to the hospital at once",
      "नवजात के ख़तरे के चिन्ह: कब तुरंत अस्पताल जाना है",
      "ನವಜಾತ ಶಿಶುವಿನ ಅಪಾಯ ಸೂಚನೆಗಳು: ಯಾವಾಗ ತಕ್ಷಣ ಆಸ್ಪತ್ರೆಗೆ ಹೋಗಬೇಕು",
    ),
    why: (x) => [
      [0, cDanger(x)],
      [3, cStage("newborn", x)],
    ],
  },
  {
    m: "newborn",
    id: "n_feed",
    k: "video",
    min: 3,
    ti: L(
      "Only breast milk: how to hold the baby and help it latch",
      "केवल माँ का दूध: बच्चे को कैसे पकड़ें और लगाएँ",
      "ತಾಯಿಯ ಹಾಲು ಮಾತ್ರ: ಮಗುವನ್ನು ಹೇಗೆ ಹಿಡಿಯಬೇಕು, ಹೇಗೆ ಹಾಲುಣಿಸಬೇಕು",
    ),
    why: (x) => [[2, cStage("newborn", x)]],
  },
  {
    m: "newborn",
    id: "n_warm",
    k: "video",
    min: 3,
    ti: L(
      "Keeping the baby warm: skin-to-skin care",
      "बच्चे को गर्म रखना: त्वचा से त्वचा का संपर्क",
      "ಮಗುವನ್ನು ಬೆಚ್ಚಗಿಡುವುದು: ಚರ್ಮದಿಂದ ಚರ್ಮದ ಆರೈಕೆ",
    ),
    why: (x) => [
      [2, cRec("newborn", x, "temp")],
      [3, x.birthWt ? t().birthWtL + " " + t().recW + ": " + x.birthWt + " kg" : null],
    ],
  },
  {
    m: "newborn",
    id: "n_vacc",
    k: "audio",
    min: 2,
    ti: L(
      "Vaccines at birth and the ones that come next",
      "जन्म के टीके और आगे के टीके",
      "ಹುಟ್ಟಿದಾಗಿನ ಲಸಿಕೆಗಳು ಮತ್ತು ಮುಂದಿನ ಲಸಿಕೆಗಳು",
    ),
    why: (x) => [
      [1, cLast("newborn", x, "vaccines", ["no", "notchecked", "unclear"])],
      [4, cStage("newborn", x)],
    ],
  },
  {
    m: "newborn",
    id: "n_mother",
    k: "audio",
    min: 3,
    ti: L(
      "The mother after birth: food, rest and what to watch for",
      "प्रसव के बाद माँ: खाना, आराम और किन बातों का ध्यान रखें",
      "ಹೆರಿಗೆಯ ನಂತರ ತಾಯಿ: ಆಹಾರ, ವಿಶ್ರಾಂತಿ ಮತ್ತು ಗಮನಿಸಬೇಕಾದವು",
    ),
    why: (x) => [
      [1, cLast("newborn", x, "m_bleed", ["present"])],
      [1, cLast("newborn", x, "m_fever", ["present"])],
      [4, cStage("newborn", x)],
    ],
  },
  {
    m: "newborn",
    id: "n_cord",
    k: "audio",
    min: 2,
    ti: L("Clean hands and care of the cord", "साफ़ हाथ और नाभि की देखभाल", "ಸ್ವಚ್ಛ ಕೈಗಳು ಮತ್ತು ಹೊಕ್ಕುಳ ಆರೈಕೆ"),
    why: (x) => [[4, cStage("newborn", x)]],
  },
];
export function counselFor(mode, x) {
  return COUNSEL.filter((c) => c.m === mode)
    .map((c) => {
      const hit = c
        .why(x)
        .filter((w) => w[1])
        .sort((a, b) => a[0] - b[0])[0];
      return hit ? { c, pri: hit[0], why: hit[1] } : null;
    })
    .filter(Boolean)
    .sort((a, b) => a.pri - b.pri)
    .slice(0, 4);
}
export function counselHtml(mode, x) {
  if (x.delivered) return "";
  const list = counselFor(mode, x);
  if (!list.length) return "";
  return (
    `<h2>${esc(t().counselT)}</h2><p class="hint" style="margin:-4px 0 10px">${esc(t().counselHint)}</p>` +
    list
      .map(({ c, why }) => {
        const open = S.cOpen === c.id,
          shown = x.shown && x.shown[c.id],
          vid = c.k === "video";
        return `<div class="cns"><button class="cns-h" data-act="cOpen" data-id="${c.id}" aria-expanded="${open}">
        <span class="cns-t ${vid ? cls(mode) : "aud"}">${ic(vid ? "play" : "spk", 30)}</span>
        <span style="flex:1;min-width:0"><b>${esc(lbl(c.ti))}</b><span class="cns-m">${esc(vid ? t().videoW : t().audioW)} · ${c.min} ${esc(t().minW)}${shown ? ` · <span class="tag g" style="padding:1px 7px">${ic("check")}${esc(t().shownOn)} ${esc(fmtDate(shown).replace(/ \d{4}$/, ""))}</span>` : ""}</span>
        <span class="cns-w">${esc(t().whyW)}: ${esc(why)}</span></span></button>
      ${open ? `<div class="cns-p"><div class="cns-screen ${vid ? cls(mode) : "aud"}">${ic(vid ? "play" : "spk", 44)}</div><p class="hint" style="margin:8px 0 10px">${esc(vid ? t().playDemo : t().playDemoA)}</p><button class="btn quiet" data-act="cShown" data-id="${c.id}" style="margin:0">${ic("check")}${esc(t().markShown)}</button></div>` : ""}</div>`;
      })
      .join("")
  );
}
Object.assign(ACT, {
  cOpen(d) {
    S.cOpen = S.cOpen === d.id ? null : d.id;
    const y = window.scrollY,
      y2 = app.scrollTop;
    render();
    window.scrollTo(0, y);
    app.scrollTop = y2;
  },
  cShown(d) {
    const x = find(S.mode, S.pid);
    if (!x) return;
    x.shown = x.shown || {};
    x.shown[d.id] = TODAY;
    S.cOpen = null;
    toast(t().savedOk);
    const y = window.scrollY,
      y2 = app.scrollTop;
    render();
    window.scrollTo(0, y);
    app.scrollTop = y2;
  },
});
