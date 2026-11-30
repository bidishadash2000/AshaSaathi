// Speak with Saathi: question, answer, confirm.
import { T } from "./strings";
import { CHECKS, FIELDS, L } from "./config";
import { ACT, S, esc, lbl, t } from "./state";
import { fmtDate, recompute } from "./dates";
import { setVal, val } from "./values";
import { ic, illus } from "./icons";
import { okDate } from "./data";
import { backBtn, go, render, toast } from "./shell";
import { vHome } from "./home";
import { FORMS, VITK } from "./forms";
import { MONTHN, commit } from "./visit";
import { QN } from "./questions";
import { canListen, hear, liveStop, speak } from "./voice";
import { NCRE, NOPE, NORE, YESRE, numFrom, parseAns } from "./answers";

S.readTok = 0;
Object.assign(T.en, {
  typeIt: "I could not understand that. Say it again, or type it.",
  bpLower: "And the lower number?",
});
Object.assign(T.hi, { typeIt: "समझ नहीं आया। फिर से बोलें या टाइप करें।", bpLower: "और नीचे वाला नंबर?" });
Object.assign(T.kn, { typeIt: "ಅರ್ಥವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಹೇಳಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ.", bpLower: "ಮತ್ತು ಕೆಳಗಿನ ಸಂಖ್ಯೆ?" });
Object.assign(T.en, {
  sayAll: "Say the whole visit at once",
  readings: "Latest readings",
  saveNext: "Save",
  sayAgainB: "Say again",
  prevQ: "Previous",
  confirmQ: "Is that right?",
  visitFilled: "All questions are done. Please check and save.",
  laterMore: "{n} more are coming later",
  dueToday: "Due today",
  isOverdue: "This is overdue",
  taskW: "task",
  nameW: "Name",
  yesNoHint: "Say yes to save, or no to say it again",
});
Object.assign(T.hi, {
  sayAll: "पूरी विज़िट एक साथ बोलें",
  readings: "ताज़ा जाँचें",
  saveNext: "सही है",
  sayAgainB: "फिर से बोलें",
  prevQ: "पिछला",
  confirmQ: "क्या यह सही है?",
  visitFilled: "सभी सवाल हो गए। कृपया जाँचकर सहेजें।",
  laterMore: "{n} काम बाद में हैं",
  dueToday: "आज करना है",
  isOverdue: "यह बाकी है",
  taskW: "काम",
  nameW: "नाम",
  yesNoHint: "सहेजने के लिए हाँ कहें, दोबारा बोलने के लिए नहीं",
});
Object.assign(T.kn, {
  sayAll: "ಇಡೀ ಭೇಟಿಯನ್ನು ಒಮ್ಮೆಗೇ ಹೇಳಿ",
  readings: "ಇತ್ತೀಚಿನ ಪರೀಕ್ಷೆಗಳು",
  saveNext: "ಸರಿ",
  sayAgainB: "ಮತ್ತೆ ಹೇಳಿ",
  prevQ: "ಹಿಂದಿನದು",
  confirmQ: "ಇದು ಸರಿಯೇ?",
  visitFilled: "ಎಲ್ಲ ಪ್ರಶ್ನೆಗಳು ಮುಗಿದಿವೆ. ದಯವಿಟ್ಟು ಪರಿಶೀಲಿಸಿ ಉಳಿಸಿ.",
  laterMore: "{n} ಕೆಲಸ ನಂತರ ಇವೆ",
  dueToday: "ಇಂದು ಮಾಡಬೇಕು",
  isOverdue: "ಇದು ಬಾಕಿ ಇದೆ",
  taskW: "ಕೆಲಸ",
  nameW: "ಹೆಸರು",
  yesNoHint: "ಉಳಿಸಲು ಹೌದು ಎನ್ನಿ, ಮತ್ತೆ ಹೇಳಲು ಇಲ್ಲ ಎನ್ನಿ",
});
Object.assign(T.en, {
  addReadings: "Add readings by voice",
  readingsStep: "Readings, if taken",
  fBp: "Blood pressure",
  fWt: "Weight in kg",
  fHb: "Haemoglobin",
  fSugar: "Blood sugar",
  fWtToday: "Weight today in kg",
  fTemp: "Temperature",
});
Object.assign(T.hi, {
  addReadings: "बोलकर जाँचें भरें",
  readingsStep: "जाँचें, यदि हुई हों",
  fBp: "ब्लड प्रेशर",
  fWt: "वज़न (किलो)",
  fHb: "हीमोग्लोबिन",
  fSugar: "ब्लड शुगर",
  fWtToday: "आज का वज़न (किलो)",
  fTemp: "तापमान",
});
Object.assign(T.kn, {
  addReadings: "ಮಾತಿನಲ್ಲಿ ಪರೀಕ್ಷೆ ತುಂಬಿ",
  readingsStep: "ಪರೀಕ್ಷೆಗಳು, ಮಾಡಿದ್ದರೆ",
  fBp: "ರಕ್ತದೊತ್ತಡ",
  fWt: "ತೂಕ (ಕೆಜಿ)",
  fHb: "ಹಿಮೋಗ್ಲೋಬಿನ್",
  fSugar: "ರಕ್ತದ ಸಕ್ಕರೆ",
  fWtToday: "ಇಂದಿನ ತೂಕ (ಕೆಜಿ)",
  fTemp: "ಉಷ್ಣತೆ",
});
Object.assign(QN, {
  bp: L("What is her blood pressure?", "ब्लड प्रेशर कितना है?", "ರಕ್ತದೊತ್ತಡ ಎಷ್ಟು?"),
  wt: L("What is her weight in kilos?", "वज़न कितने किलो है?", "ತೂಕ ಎಷ್ಟು ಕೆಜಿ?"),
  hb: L("What is her haemoglobin?", "हीमोग्लोबिन कितना है?", "ಹಿಮೋಗ್ಲೋಬಿನ್ ಎಷ್ಟು?"),
  sugar: L("What is her blood sugar?", "ब्लड शुगर कितनी है?", "ರಕ್ತದ ಸಕ್ಕರೆ ಎಷ್ಟು?"),
  todayWt: L(
    "What is the baby’s weight today, in kilos?",
    "आज बच्चे का वज़न कितने किलो है?",
    "ಇಂದು ಮಗುವಿನ ತೂಕ ಎಷ್ಟು ಕೆಜಿ?",
  ),
  temp: L("What is the baby’s temperature?", "बच्चे का तापमान कितना है?", "ಮಗುವಿನ ಉಷ್ಣತೆ ಎಷ್ಟು?"),
});
export const BACKCMD = /^(go back|back|previous|peeche|pichla|पीछे|पिछला|ಹಿಂದೆ)([\s.।!]|$)/i,
  RESTARTCMD = /^(start again|restart|shuru se|shuruat|शुरू से|शुरुआत|ಮೊದಲಿನಿಂದ)/i;
export const TYPEMAP = { num: "number", date: "date", text: "text", note: "text" };
export function convItems(kind, mode, only) {
  if (only)
    return FIELDS[mode]
      .filter((f) => VITK[mode].includes(f.id))
      .sort((a, b) => VITK[mode].indexOf(a.id) - VITK[mode].indexOf(b.id))
      .map((f) => [f.id, f.id === "bp" ? "bp" : "number", 0, null]);
  if (kind === "form") return FORMS[mode].reduce((a, x) => a.concat(x.f), []);
  const fs = FIELDS[mode]
    .filter((f) => !f.calc && !val(f.id))
    .map((f) => [f.id, f.id === "bp" ? "bp" : TYPEMAP[f.type] || "text", 0, null]);
  return fs
    .filter((x) => x[0] !== "nextCheckup")
    .concat(
      CHECKS[mode].map((c) => [c.id, "yn", 0, null]),
      fs.filter((x) => x[0] === "nextCheckup"),
    );
}
export const convFields = () => S.conv.items;
export const cField = (x) => FIELDS[S.conv.mode].find((z) => z.id === x[0]),
  cCheck = (x) => CHECKS[S.conv.mode].find((z) => z.id === x[0]);
export function convLab(x) {
  const c = S.conv;
  if (c.kind === "form") return x[3] === "name" ? lbl({ en: "Name", hi: "नाम", kn: "ಹೆಸರು" }) : t()[x[3]];
  const f = cField(x);
  if (f) return lbl(f.label);
  const k = cCheck(x);
  return k ? lbl(k.label) : x[0];
}
export function convQ(x) {
  const c = S.conv;
  if (c.kind === "form" || QN[x[0]]) return lbl(QN[x[0]]);
  const k = cCheck(x);
  if (k) return lbl(k.q);
  return { en: "Please tell me. ", hi: "बताइए. ", kn: "ಹೇಳಿ. " }[S.lang] + convLab(x);
}
export function convShow(x, v) {
  if (v === undefined) v = S.conv.data[x[0]];
  if (v === "" || v == null) return "";
  if (x[1] === "date" && okDate(v)) return fmtDate(v);
  if (x[1] === "place") return v === "Home" ? t().homeB : t().facB;
  if (x[1] === "yn") return v === "yes" ? t().yes : v === "no" ? t().no : t().notChecked;
  const f = S.conv.kind === "visit" && cField(x);
  return v + (f && f.unit ? " " + f.unit : "");
}
export function convSay(x, v) {
  if (x[1] === "date" && okDate(v)) {
    const p = v.split("-");
    return +p[2] + " " + MONTHN[S.lang][+p[1] - 1];
  }
  return convShow(x, v);
}
export function convStart(o) {
  const seed =
    o.kind === "visit" ? {} : o.editId ? o.data : o.fromPreg ? { motherName: o.data.motherName } : {};
  S.conv = {
    kind: o.kind,
    mode: o.mode,
    only: !!o.only,
    items: convItems(o.kind, o.mode, o.only),
    i: 0,
    data: Object.assign({}, seed),
    base: Object.assign({}, seed),
    fromPreg: o.fromPreg,
    editId: o.editId,
    lock: o.fromPreg ? ["motherName"] : [],
    paused: false,
    status: "asking",
    heard: "",
    pending: null,
    tok: 0,
    tries: 0,
  };
  S.form = null;
  go("conv");
  convAsk();
}
export async function convAsk() {
  const c = S.conv;
  if (!c || c.paused) return;
  const fs = convFields();
  while (c.i < fs.length && c.lock.includes(fs[c.i][0])) c.i++;
  if (c.i >= fs.length) return convFinish();
  const tok = ++c.tok,
    stale = () => S.conv !== c || c.tok !== tok || c.paused;
  const part = (p) => {
    c.heard = p;
    const h = document.getElementById("heard");
    if (h) h.textContent = p;
  };
  c.status = "asking";
  c.heard = "";
  c.pending = null;
  render();
  const ques = () => (c.bpTop && c.bpFor === c.i ? t().bpLower : convQ(fs[c.i]));
  await speak(ques());
  if (stale()) return;
  for (let k = 0; k < 4; k++) {
    c.status = "listening";
    render();
    const txt = await hear(part);
    if (stale()) return;
    if (txt) {
      convAnswer(txt);
      return;
    }
    if (txt === null) break;
    if (k === 1) {
      c.status = "asking";
      render();
      await speak(ques());
      if (stale()) return;
    }
  }
  c.status = "idle";
  render();
}
export function convAnswer(txt) {
  const c = S.conv;
  if (!c) return;
  const f = convFields()[c.i];
  if (!f) return;
  const raw = String(txt).trim();
  if (c.status === "confirm") {
    if (NCRE.test(raw) || NORE.test(raw)) return ACT.convRedo();
    if (YESRE.test(raw)) return convCommit(c.pending);
  }
  if (BACKCMD.test(raw)) return ACT.convBack();
  if (RESTARTCMD.test(raw)) return ACT.convRestart();
  let v = parseAns(f, raw);
  c.heard = raw;
  c.tok++;
  if (f[1] === "bp" && v === null && !NOPE.test(raw)) {
    const n = numFrom(raw);
    if (n && c.bpTop && c.bpFor === c.i) {
      v = c.bpTop + "/" + String(n).split(".")[0];
      c.bpTop = null;
    } else if (n && /^\d{2,3}$/.test(String(n))) {
      c.bpTop = String(n);
      c.bpFor = c.i;
      convAsk();
      return;
    }
  }
  if (v === null) {
    c.tries++;
    if (c.tries < 2) {
      const tok = c.tok;
      c.status = "idle";
      render();
      toast(t().sayAgain);
      speak(t().sayAgain).then(() => {
        if (S.conv === c && !c.paused && c.tok === tok) convAsk();
      });
      return;
    }
    c.tries = 0;
    c.status = "idle";
    render();
    toast(t().typeIt);
    const box = document.getElementById("cIn");
    if (box) box.focus();
    return;
  }
  if (f[1] === "yn" || v === "") return convCommit(v);
  convConfirm(v);
}
export function convCommit(v) {
  const c = S.conv;
  if (!c) return;
  const f = convFields()[c.i];
  if (f && v !== undefined) c.data[f[0]] = v;
  c.bpTop = null;
  c.pending = null;
  c.tries = 0;
  c.i++;
  c.tok++;
  c.status = "asking";
  render();
  setTimeout(() => {
    if (S.conv === c && !c.paused) convAsk();
  }, 350);
}
export async function convConfirm(v) {
  const c = S.conv,
    f = convFields()[c.i];
  c.pending = v;
  c.status = "confirm";
  c.hearing = false;
  const tok = ++c.tok,
    stale = () => S.conv !== c || c.tok !== tok || c.paused;
  render();
  await speak(convSay(f, v) + ". " + t().confirmQ);
  if (stale()) return;
  for (let k = 0; k < 2; k++) {
    c.hearing = true;
    render();
    const a = await hear(() => {});
    c.hearing = false;
    if (stale()) return;
    if (a) {
      const z = String(a).trim();
      if (NCRE.test(z) || NORE.test(z)) return ACT.convRedo();
      if (YESRE.test(z)) return convCommit(v);
    }
    if (a === null) break;
  }
  render();
}
export function convFinish() {
  const c = S.conv;
  S.conv = null;
  liveStop();
  if (c.kind === "visit") {
    c.items.forEach((x) => {
      const v = c.data[x[0]];
      if (v === undefined) return;
      if (x[1] === "yn") S.checks[x[0]] = v === "yes" ? "present" : v === "no" ? "no" : "notchecked";
      else if (v !== "") setVal(x[0], v, "confirmedByUser");
    });
    recompute();
    if (c.only) {
      commit();
      speak(t().savedOk);
      return;
    }
    go("verifyC");
    toast(t().visitFilled);
    speak(t().visitFilled);
    return;
  }
  S.form = { mode: c.mode, step: 0, data: c.data, fromPreg: c.fromPreg, editId: c.editId };
  go("form");
  toast(t().formFilled);
  speak(t().formFilled);
}
export function vConv() {
  const c = S.conv;
  if (!c) {
    S.screen = "home";
    return vHome();
  }
  const fs = convFields(),
    n = fs.length,
    f = fs[Math.min(c.i, n - 1)];
  const filled = fs
    .filter((x) => convShow(x))
    .map(
      (x) =>
        `<div class="line" style="cursor:default"><span class="k">${esc(convLab(x))}</span><span class="v" style="max-width:55%">${esc(convShow(x))}</span><span class="tag g">${ic("check")}</span></div>`,
    )
    .reverse()
    .join("");
  const conf = c.status === "confirm";
  const st = c.paused
    ? `<span class="tag m">${ic("pause")}${esc(t().pausedL)}</span>`
    : c.status === "listening" || (conf && c.hearing)
      ? `<span class="tag r">${ic("mic")}${esc(t().listening)}</span>`
      : c.status === "asking"
        ? `<span class="tag y">${ic("spk")}${esc(t().asking)}</span>`
        : `<span class="tag m">${ic("mic")}${esc(t().waitingYou)}</span>`;
  const idle = c.status === "idle" && !c.paused;
  const quick = conf
    ? ""
    : f[1] === "place"
      ? `<div class="seg" style="margin-bottom:12px"><button data-act="convPick" data-v="home">${esc(t().homeB)}</button><button data-act="convPick" data-v="hospital">${esc(t().facB)}</button></div>`
      : f[1] === "yn"
        ? `<div class="seg" style="margin-bottom:12px"><button data-act="convPick" data-v="yes">${esc(t().yes)}</button><button data-act="convPick" data-v="no">${esc(t().no)}</button><button data-act="convPick" data-v="not checked" style="font-size:15px">${esc(t().notChecked)}</button></div>`
        : "";
  const body = conf
    ? `<div class="rb" style="padding:18px 14px"><div class="l">${esc(convLab(f))}</div><div class="v" style="font-size:44px">${esc(convShow(f, c.pending))}</div><div class="s">${esc(t().yesNoHint)}</div></div>
      <div class="row2"><button class="btn yes" data-act="convYes">${ic("check")}${esc(t().saveNext)}</button><button class="btn" data-act="convRedo">${ic("redo")}${esc(t().sayAgainB)}</button></div>`
    : `${idle && canListen() ? `<button class="mic" data-act="convTap">${ic("mic", 32)}${esc(t().tapAnswer)}</button>` : ""}${quick}
      <div class="row2" style="margin-bottom:12px"><input type="${f[1] === "date" ? "date" : "text"}" id="cIn" placeholder="${esc(t().typeAnswer)}" aria-label="${esc(t().typeAnswer)}"><button class="btn primary" data-act="convType" style="flex:0 0 84px;margin:0">${esc(t().okB)}</button></div>`;
  return `${backBtn("convExit")}<h1>${esc(c.kind === "visit" ? S.person.name : t().speakSaathi)}</h1>
    <div class="steps" style="margin:6px 0 14px">${fs.map((_, i) => `<i class="${i < c.i ? "on" : ""}"></i>`).join("")}<b>${Math.min(c.i + 1, n)}/${n}</b></div>
    <div class="q"><div style="display:flex;gap:12px;align-items:center;margin-bottom:12px">${illus("asha", 52)}${st}</div><b>${esc(c.bpTop && c.bpFor === c.i && !conf ? c.bpTop + " / … " + t().bpLower : convQ(f))}</b><div id="heard" class="heard">${esc(conf ? "" : c.heard)}</div></div>
    ${body}
    <div class="row3"><button class="btn quiet" data-act="convBack">${ic("back")}${esc(t().prevQ)}</button><button class="btn quiet" data-act="convPause">${ic(c.paused ? "play" : "pause")}${esc(c.paused ? t().resume : t().pause)}</button><button class="btn quiet" data-act="convRestart">${ic("redo")}${esc(t().restart)}</button><button class="btn quiet" data-act="convSkip">${ic("fwd")}${esc(t().skip)}</button></div>
    ${filled ? `<h2>${esc(t().filledSoFar)}</h2><div class="card" style="padding:4px 14px">${filled}</div>` : ""}`;
}
