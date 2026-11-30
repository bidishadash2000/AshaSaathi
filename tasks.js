// Today's tasks read aloud, and the conversation's tap handlers.
import { ACT, S, t } from "./state";
import { DB, dueGroup, reminders } from "./data";
import { go, render, toast } from "./shell";
import { formRead } from "./forms";
import { startVisit } from "./visit";
import { dictation, hear, live, liveStart, liveStop, pickVoice, speak, stopListen, stopSpeak } from "./voice";
import { convAnswer, convAsk, convCommit, convFields, convStart } from "./conversation";

export const ashaName = () => (DB.asha === "Savitri" && { hi: "सावित्री", kn: "ಸಾವಿತ್ರಿ" }[S.lang]) || DB.asha;
export const ORD = {
  en: ["First", "Second", "Third", "Fourth", "Fifth", "Sixth", "Seventh", "Eighth", "Ninth", "Tenth"],
  hi: ["पहला", "दूसरा", "तीसरा", "चौथा", "पाँचवाँ", "छठा", "सातवाँ", "आठवाँ", "नौवाँ", "दसवाँ"],
  kn: ["ಮೊದಲ", "ಎರಡನೇ", "ಮೂರನೇ", "ನಾಲ್ಕನೇ", "ಐದನೇ", "ಆರನೇ", "ಏಳನೇ", "ಎಂಟನೇ", "ಒಂಬತ್ತನೇ", "ಹತ್ತನೇ"],
};
export function taskLine(r, i) {
  const L = S.lang,
    n = String(r.title).replace(/\./g, "");
  const what =
    r.kind === "hbnc"
      ? { en: "Home visit day " + r.m, hi: "गृह भ्रमण दिन " + r.m, kn: "ಮನೆ ಭೇಟಿ ದಿನ " + r.m }[L]
      : r.kind === "edd"
        ? { en: "Estimated delivery date", hi: "संभावित प्रसव तिथि", kn: "ಅಂದಾಜು ಹೆರಿಗೆ ದಿನಾಂಕ" }[L]
        : { en: "Check up", hi: "जाँच", kn: "ತಪಾಸಣೆ" }[L];
  const ord = ORD[L][i] || (L === "en" ? "Next" : L === "hi" ? "अगला" : "ಮುಂದಿನ");
  return (
    ord +
    " " +
    t().taskW +
    "\n" +
    what +
    "\n" +
    t().nameW +
    " " +
    n +
    "\n" +
    (dueGroup(r) === "overdue" ? t().isOverdue : t().dueToday)
  );
}
export function tasksParts() {
  const all = reminders(),
    rs = all.filter((r) => dueGroup(r) !== "later");
  if (!rs.length) return { rs, parts: [t().tasksNone] };
  const parts = [t().tasksIntro.replace("{name}", ashaName()).replace("{n}", rs.length)].concat(
    rs.map(taskLine),
  );
  if (all.length > rs.length) parts.push(t().laterMore.replace("{n}", all.length - rs.length));
  return { rs, parts };
}
export const tasksText = () => tasksParts().parts.join("\n");
export async function readTasks() {
  const { rs, parts } = tasksParts(),
    scr = S.screen,
    tok = ++S.readTok;
  S.speaking = true;
  render();
  const on = () => S.readTok === tok && S.screen === scr && S.speaking;
  const hl = (i) => {
    const els = document.querySelectorAll("#app .rem");
    els.forEach((el, j) => el.classList.toggle("reading", j === i));
    if (els[i] && els[i].scrollIntoView) els[i].scrollIntoView({ block: "center", behavior: "smooth" });
  };
  for (let i = 0; i < parts.length; i++) {
    if (!on()) return;
    hl(rs.length && i >= 1 && i <= rs.length ? i - 1 : -1);
    await speak([parts[i]]);
  }
  if (S.readTok === tok) {
    S.speaking = false;
    if (S.screen === scr) render();
  }
}
Object.assign(ACT, {
  testVoice() {
    stopSpeak();
    speak(t().voiceTest);
  },
  addM() {
    S.mode = "pregnancy";
    ACT.add();
  },
  addB() {
    S.mode = "newborn";
    ACT.add();
  },
  conv() {
    formRead();
    if (dictation && pickVoice()) liveStart();
    const F = S.form;
    convStart({ kind: "form", mode: F.mode, data: F.data, fromPreg: F.fromPreg, editId: F.editId });
  },
  pick(d) {
    startVisit(d.mode, d.id, "", true);
  },
  visitTalk() {
    startVisit(S.mode, S.pid, "", true);
  },
  readTalk() {
    startVisit(S.mode, S.pid, "", true, true);
  },
  convTap() {
    const c = S.conv;
    if (!c) return;
    c.tok++;
    const tok = c.tok;
    stopSpeak();
    if (dictation && !live && pickVoice()) liveStart();
    c.status = "listening";
    c.heard = "";
    render();
    hear((p) => {
      c.heard = p;
      const h = document.getElementById("heard");
      if (h) h.textContent = p;
    }).then((txt) => {
      if (S.conv !== c || c.tok !== tok) return;
      if (txt) convAnswer(txt);
      else {
        c.status = "idle";
        render();
        if (txt === null) toast(t().micBlocked);
      }
    });
  },
  convType() {
    const i = document.getElementById("cIn");
    const v = i ? i.value.trim() : "";
    if (!v) {
      if (i) i.focus();
      return;
    }
    stopSpeak();
    stopListen();
    convAnswer(v);
  },
  convPick(d) {
    const c = S.conv;
    if (!c) return;
    stopSpeak();
    stopListen();
    convAnswer(d.v);
  },
  convYes() {
    const c = S.conv;
    if (!c || c.status !== "confirm") return;
    stopSpeak();
    stopListen();
    convCommit(c.pending);
  },
  convRedo() {
    const c = S.conv;
    if (!c) return;
    stopSpeak();
    stopListen();
    c.pending = null;
    c.tries = 0;
    c.tok++;
    convAsk();
  },
  convBack() {
    const c = S.conv;
    if (!c) return;
    stopSpeak();
    stopListen();
    const fs = convFields();
    let i = c.i - 1;
    while (i >= 0 && c.lock.includes(fs[i][0])) i--;
    if (i < 0) i = Math.min(c.i, fs.length - 1);
    delete c.data[fs[i][0]];
    c.i = i;
    c.pending = null;
    c.tries = 0;
    c.paused = false;
    c.tok++;
    convAsk();
  },
  convPause() {
    const c = S.conv;
    if (!c) return;
    c.paused = !c.paused;
    c.tok++;
    if (c.paused) {
      stopSpeak();
      stopListen();
      liveStop();
      c.status = "idle";
      c.pending = null;
      render();
    } else {
      if (dictation && pickVoice()) liveStart();
      convAsk();
    }
  },
  convRestart() {
    const c = S.conv;
    if (!c) return;
    stopSpeak();
    stopListen();
    c.i = 0;
    c.data = Object.assign({}, c.base);
    c.paused = false;
    c.pending = null;
    c.tries = 0;
    c.tok++;
    convAsk();
  },
  convSkip() {
    const c = S.conv;
    if (!c) return;
    stopSpeak();
    stopListen();
    c.i++;
    c.tries = 0;
    c.pending = null;
    c.tok++;
    c.paused = false;
    convAsk();
  },
  convExit() {
    const c = S.conv;
    if (!c) return go("home");
    S.conv = null;
    liveStop();
    if (c.kind === "visit") return go("profile");
    S.form = { mode: c.mode, step: 0, data: c.data, fromPreg: c.fromPreg, editId: c.editId };
    go("form");
  },
  tasks() {
    if (S.speaking) {
      S.speaking = false;
      S.readTok++;
      stopSpeak();
      render();
      return;
    }
    readTasks();
  },
});
