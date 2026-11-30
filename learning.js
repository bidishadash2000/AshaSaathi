// Lessons for the ASHA herself.
import { T } from "./strings";
import { L } from "./config";
import { ACT, S, esc, lbl, t } from "./state";
import { app } from "./dom";
import { TODAY } from "./dates";
import { I, ic, illus } from "./icons";
import { DB } from "./data";
import { render, toast } from "./shell";

/* Lessons for the ASHA herself. Placeholder titles only; no media is included. */
I.book = "M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5M9 8h6";
Object.assign(T.en, {
  learnTab: "Learn",
  learnT: "Learn and practise",
  learnSub: "Short lessons for you, to watch in your own time.",
  learnHint: "Sample titles only. The lessons are not included in this prototype.",
  watchedW: "watched",
  markWatched: "Mark as watched",
  watchedOn: "Watched",
});
Object.assign(T.hi, {
  learnTab: "सीखें",
  learnT: "सीखें और अभ्यास करें",
  learnSub: "आपके लिए छोटे पाठ, जब समय मिले तब देखें।",
  learnHint: "ये केवल नमूना शीर्षक हैं। पाठ इस प्रोटोटाइप में शामिल नहीं हैं।",
  watchedW: "देखे",
  markWatched: "देख लिया",
  watchedOn: "देखा",
});
Object.assign(T.kn, {
  learnTab: "ಕಲಿಯಿರಿ",
  learnT: "ಕಲಿಯಿರಿ ಮತ್ತು ಅಭ್ಯಾಸ ಮಾಡಿ",
  learnSub: "ನಿಮಗಾಗಿ ಚಿಕ್ಕ ಪಾಠಗಳು, ಸಮಯ ಸಿಕ್ಕಾಗ ನೋಡಿ.",
  learnHint: "ಇವು ಮಾದರಿ ಶೀರ್ಷಿಕೆಗಳು ಮಾತ್ರ. ಪಾಠಗಳನ್ನು ಈ ಮಾದರಿಯಲ್ಲಿ ಸೇರಿಸಿಲ್ಲ.",
  watchedW: "ನೋಡಿದ್ದು",
  markWatched: "ನೋಡಿದೆ",
  watchedOn: "ನೋಡಿದೆ",
});
export const LEARN = [
  {
    s: L("How to counsel", "परामर्श कैसे करें", "ಸಲಹೆ ನೀಡುವುದು ಹೇಗೆ"),
    items: [
      {
        id: "l1",
        k: "video",
        min: 4,
        ti: L(
          "Starting a home visit: greet, listen first, then advise",
          "गृह भ्रमण की शुरुआत: नमस्ते करें, पहले सुनें, फिर सलाह दें",
          "ಮನೆ ಭೇಟಿಯ ಆರಂಭ: ನಮಸ್ಕರಿಸಿ, ಮೊದಲು ಕೇಳಿ, ನಂತರ ಸಲಹೆ ನೀಡಿ",
        ),
      },
      {
        id: "l2",
        k: "video",
        min: 5,
        ti: L(
          "Talking with the husband and mother-in-law, not only the mother",
          "केवल माँ से नहीं, पति और सास से भी बात करना",
          "ತಾಯಿಯೊಂದಿಗೆ ಮಾತ್ರವಲ್ಲ, ಗಂಡ ಮತ್ತು ಅತ್ತೆಯೊಂದಿಗೂ ಮಾತನಾಡುವುದು",
        ),
      },
      {
        id: "l3",
        k: "video",
        min: 3,
        ti: L(
          "What to avoid: scolding, difficult medical words, promising cures",
          "किन बातों से बचें: डाँटना, कठिन मेडिकल शब्द, इलाज का वादा",
          "ಏನು ಮಾಡಬಾರದು: ಗದರುವುದು, ಕಠಿಣ ವೈದ್ಯಕೀಯ ಪದಗಳು, ಗುಣವಾಗುವ ಭರವಸೆ",
        ),
      },
    ],
  },
  {
    s: L("Explaining food and nutrition", "खान-पान और पोषण समझाना", "ಆಹಾರ ಮತ್ತು ಪೋಷಣೆ ವಿವರಿಸುವುದು"),
    items: [
      {
        id: "l4",
        k: "video",
        min: 4,
        ti: L(
          "Explaining good food using what the family already cooks",
          "परिवार जो पकाता है उसी से अच्छा खाना समझाना",
          "ಕುಟುಂಬ ಈಗಾಗಲೇ ಮಾಡುವ ಅಡುಗೆಯಿಂದಲೇ ಒಳ್ಳೆಯ ಆಹಾರ ವಿವರಿಸುವುದು",
        ),
      },
      {
        id: "l5",
        k: "audio",
        min: 3,
        ti: L(
          "Iron tablets: answering the worries families often have",
          "आयरन की गोली: परिवारों की आम चिंताओं का जवाब",
          "ಕಬ್ಬಿಣದ ಮಾತ್ರೆ: ಕುಟುಂಬಗಳ ಸಾಮಾನ್ಯ ಚಿಂತೆಗಳಿಗೆ ಉತ್ತರ",
        ),
      },
    ],
  },
  {
    s: L("Beliefs and superstitions", "मान्यताएँ और अंधविश्वास", "ನಂಬಿಕೆಗಳು ಮತ್ತು ಮೂಢನಂಬಿಕೆಗಳು"),
    items: [
      {
        id: "l6",
        k: "video",
        min: 5,
        ti: L(
          "Common beliefs about food in pregnancy, and how to respond with respect",
          "गर्भावस्था में खाने को लेकर आम मान्यताएँ, और सम्मान से जवाब कैसे दें",
          "ಗರ್ಭಾವಸ್ಥೆಯ ಆಹಾರದ ಬಗ್ಗೆ ಸಾಮಾನ್ಯ ನಂಬಿಕೆಗಳು, ಗೌರವದಿಂದ ಹೇಗೆ ಉತ್ತರಿಸುವುದು",
        ),
      },
      {
        id: "l7",
        k: "video",
        min: 5,
        ti: L(
          "Beliefs about newborns: the first milk, bathing, and putting things on the cord",
          "नवजात को लेकर मान्यताएँ: पहला दूध, नहलाना, और नाभि पर कुछ लगाना",
          "ನವಜಾತ ಶಿಶುವಿನ ಬಗ್ಗೆ ನಂಬಿಕೆಗಳು: ಮೊದಲ ಹಾಲು, ಸ್ನಾನ, ಹೊಕ್ಕುಳಿಗೆ ಏನಾದರೂ ಹಚ್ಚುವುದು",
        ),
      },
      {
        id: "l8",
        k: "audio",
        min: 3,
        ti: L(
          "When the family says no: staying calm and coming back",
          "जब परिवार मना करे: शांत रहना और फिर लौटना",
          "ಕುಟುಂಬ ಬೇಡ ಎಂದಾಗ: ಶಾಂತವಾಗಿರುವುದು ಮತ್ತು ಮತ್ತೆ ಬರುವುದು",
        ),
      },
    ],
  },
  {
    s: L("Caring for the baby", "शिशु की देखभाल", "ಮಗುವಿನ ಆರೈಕೆ"),
    items: [
      {
        id: "l9",
        k: "video",
        min: 4,
        ti: L(
          "Weighing the baby and reading the thermometer",
          "बच्चे का वज़न लेना और थर्मामीटर पढ़ना",
          "ಮಗುವಿನ ತೂಕ ನೋಡುವುದು ಮತ್ತು ಥರ್ಮಾಮೀಟರ್ ಓದುವುದು",
        ),
      },
      {
        id: "l10",
        k: "video",
        min: 3,
        ti: L(
          "Checking how the baby attaches at the breast",
          "बच्चा दूध ठीक से पकड़ रहा है या नहीं, कैसे देखें",
          "ಮಗು ಸರಿಯಾಗಿ ಹಾಲು ಕುಡಿಯುತ್ತಿದೆಯೇ ಎಂದು ನೋಡುವುದು",
        ),
      },
      {
        id: "l11",
        k: "video",
        min: 5,
        ti: L(
          "Recognising danger signs in a newborn",
          "नवजात में ख़तरे के चिन्ह पहचानना",
          "ನವಜಾತ ಶಿಶುವಿನ ಅಪಾಯ ಸೂಚನೆಗಳನ್ನು ಗುರುತಿಸುವುದು",
        ),
      },
    ],
  },
  {
    s: L("Your records", "आपके रिकॉर्ड", "ನಿಮ್ಮ ದಾಖಲೆಗಳು"),
    items: [
      {
        id: "l12",
        k: "video",
        min: 4,
        ti: L(
          "Filling the MCP card and your register correctly",
          "MCP कार्ड और रजिस्टर सही तरह भरना",
          "MCP ಕಾರ್ಡ್ ಮತ್ತು ರಿಜಿಸ್ಟರ್ ಸರಿಯಾಗಿ ತುಂಬುವುದು",
        ),
      },
      {
        id: "l13",
        k: "video",
        min: 2,
        ti: L("Using Saathi by voice", "साथी को बोलकर इस्तेमाल करना", "ಸಾಥಿಯನ್ನು ಮಾತಿನಿಂದ ಬಳಸುವುದು"),
      },
    ],
  },
];
DB.watched = {};
export function vLearn() {
  const all = LEARN.reduce((a, g) => a.concat(g.items), []),
    done = all.filter((x) => DB.watched[x.id]).length;
  return (
    `<h1>${esc(t().learnT)}</h1><p class="lede">${esc(t().learnSub)}</p>
    <div class="card" style="display:flex;gap:12px;align-items:center">${illus("asha", 52)}<div style="flex:1"><b style="font-size:20px">${done} / ${all.length} ${esc(t().watchedW)}</b>
      <div class="track" style="height:12px;margin:6px 0 0"><span style="flex:1;background:linear-gradient(to right,var(--leaf) ${all.length ? (done / all.length) * 100 : 0}%,var(--mute) ${all.length ? (done / all.length) * 100 : 0}%)"></span></div></div></div>
    <p class="hint" style="margin:0 0 6px">${esc(t().learnHint)}</p>` +
    LEARN.map(
      (g) =>
        `<h2>${esc(lbl(g.s))}</h2>` +
        g.items
          .map((c) => {
            const open = S.lOpen === c.id,
              w = DB.watched[c.id],
              vid = c.k === "video";
            return `<div class="cns"><button class="cns-h" data-act="lOpen" data-id="${c.id}" aria-expanded="${open}">
          <span class="cns-t ${vid ? "lrn" : "aud"}">${ic(vid ? "play" : "spk", 30)}</span>
          <span style="flex:1;min-width:0"><b>${esc(lbl(c.ti))}</b><span class="cns-m">${esc(vid ? t().videoW : t().audioW)} · ${c.min} ${esc(t().minW)}${w ? ` · <span class="tag g" style="padding:1px 7px">${ic("check")}${esc(t().watchedOn)}</span>` : ""}</span></span></button>
        ${open ? `<div class="cns-p"><div class="cns-screen ${vid ? "lrn" : "aud"}">${ic(vid ? "play" : "spk", 44)}</div><p class="hint" style="margin:8px 0 10px">${esc(vid ? t().playDemo : t().playDemoA)}</p>${w ? "" : `<button class="btn quiet" data-act="lDone" data-id="${c.id}" style="margin:0">${ic("check")}${esc(t().markWatched)}</button>`}</div>` : ""}</div>`;
          })
          .join(""),
    ).join("")
  );
}
export const keepScroll = (fn) => {
  const y = window.scrollY,
    y2 = app.scrollTop;
  fn();
  window.scrollTo(0, y);
  app.scrollTop = y2;
};
Object.assign(ACT, {
  lOpen(d) {
    S.lOpen = S.lOpen === d.id ? null : d.id;
    keepScroll(render);
  },
  lDone(d) {
    DB.watched[d.id] = TODAY;
    S.lOpen = null;
    toast(t().savedOk);
    keepScroll(render);
  },
});
