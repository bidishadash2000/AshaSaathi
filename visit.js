// Recording a home visit: speak, read back, fill gaps, review, save.
import { SAMPLES, SRC } from "./config";
import { S, esc, lbl, t } from "./state";
import { TODAY, fmtDate, recompute } from "./dates";
import { checksList, fields, setVal, status, val } from "./values";
import { parseLocally } from "./parser";
import { extract } from "./extract";
import { ic } from "./icons";
import { bDay, find, isHome, miles, nextId, okDate, pname } from "./data";
import { backBtn, go, render, toast } from "./shell";
import { VITK } from "./forms";
import { canListen, dictation, liveStart, pickVoice, speak } from "./voice";
import { convStart } from "./conversation";

export function say(text) {
  speak(text);
}
export function startVisit(mode, id, transcript, talk, only) {
  const x = find(mode, id);
  if (!x) return;
  S.onlyVit = !!only;
  S.mode = mode;
  S.pid = id;
  S.values = {};
  S.checks = {};
  S.skip = {};
  S.transcript = transcript || "";
  S.demo = false;
  S.editing = null;
  S.busy = false;
  S.person = { id, name: pname(mode, x) };
  const keep = (k, v) => {
    if (v) setVal(k, v, "confirmedByUser");
  };
  if (mode === "pregnancy") {
    keep("name", x.name);
    keep("lmp", x.lmp);
  } else {
    keep("babyName", pname(mode, x));
    keep("motherName", x.motherName);
    keep("birthDate", x.birthDate);
    keep("birthPlace", isHome(x) ? "Home" : "Facility");
    keep("birthWt", x.birthWt);
  }
  recompute();
  if (talk) {
    if (dictation && pickVoice()) liveStart();
    convStart({ kind: "visit", mode, only });
  } else go("speak");
}
export function vSpeak() {
  const samples = SAMPLES[S.mode]
    .map((s, i) => `<button class="sample" data-act="sample" data-i="${i}">${esc(s)}</button>`)
    .join("");
  return `${backBtn("backProfile")}
    <h1>${esc(t().speak)}</h1><p class="lede">${esc(S.person.name)}</p>
    <div class="notice">${ic("alert")}<span>${esc(t().speakHint)}</span></div>
    ${canListen() ? `<button class="mic" id="mic">${ic("mic", 32)}<span id="micL">${esc(t().hold)}</span></button>` : ""}
    <label class="f" for="tx">${esc(canListen() ? t().heard : t().typeInstead)}</label>
    <textarea id="tx" placeholder="${esc(t().typeInstead)}">${esc(S.transcript)}</textarea>
    <h2>${esc(t().samples)}</h2>${samples}<div style="height:8px"></div>
    <button class="btn primary" id="goBtn" data-act="extract" ${S.transcript.trim() && !S.busy ? "" : "disabled"}>${esc(S.busy ? t().workingOn : t().cont)}${S.busy ? "" : ic("fwd", 22)}</button>`;
}
export async function runExtraction() {
  S.busy = true;
  render();
  let r;
  try {
    r = await extract(S.transcript);
  } catch (e) {
    r = Object.assign(parseLocally(S.transcript), { demo: true });
  }
  S.demo = !!r.demo;
  Object.entries(r.values || {}).forEach(([k, v]) => {
    if (v === "" || v == null) return;
    const f = fields().find((z) => z.id === k);
    if (!f || f.calc) return;
    if (val(k) && status(k) === "confirmedByUser") return;
    setVal(k, String(v), "confirmed");
  });
  Object.entries(r.checks || {}).forEach(([k, v]) => {
    if (["present", "no", "unclear"].includes(v) && checksList().some((c) => c.id === k)) S.checks[k] = v;
  });
  fields().forEach((f) => {
    if (val(f.id) && odd(f)) S.values[f.id].status = "unclear";
  });
  recompute();
  S.busy = false;
  go("verifyA");
  speakRb();
}
export const FI = {
  wt: "scale",
  todayWt: "scale",
  birthWt: "scale",
  temp: "thermo",
  hb: "drop",
  bp: "heart",
  ancDone: "check",
};
export const fIcon = (f) => FI[f.id] || (f.type === "date" ? "cal" : "note");
export function disp(f) {
  const v = val(f.id);
  if (!v) return "—";
  if (v === "__done__") return t().scheduleDone;
  if (f.type === "date") return okDate(v) ? fmtDate(v) : v;
  if (f.id === "birthPlace") return /home/i.test(v) ? t().homeB : t().facB;
  return v + (f.unit ? " " + f.unit : "");
}
export function odd(f) {
  const n = parseFloat(val(f.id));
  if (isNaN(n)) return false;
  if (S.mode === "newborn" && (f.id === "todayWt" || f.id === "birthWt")) return n < 1 || n > 6;
  if (S.mode === "newborn" && f.id === "temp") return n < 90 || n > 108;
  if (f.id === "ancDone") return n < 0 || n > 4;
  return false;
}
export const rbQ = () => fields().filter((f) => f.rb && val(f.id) && status(f.id) !== "confirmedByUser");
export const MONTHN = {
  en: [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ],
  hi: ["जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"],
  kn: ["ಜನವರಿ", "ಫೆಬ್ರವರಿ", "ಮಾರ್ಚ್", "ಏಪ್ರಿಲ್", "ಮೇ", "ಜೂನ್", "ಜುಲೈ", "ಆಗಸ್ಟ್", "ಸೆಪ್ಟೆಂಬರ್", "ಅಕ್ಟೋಬರ್", "ನವೆಂಬರ್", "ಡಿಸೆಂಬರ್"],
};
export function sayVal(f) {
  const v = val(f.id);
  if (f.type === "date" && okDate(v)) {
    const p = v.split("-");
    return +p[2] + " " + MONTHN[S.lang][+p[1] - 1];
  }
  return disp(f);
}
export function speakRb() {
  const q = rbQ();
  if (q.length && S.screen === "verifyA") say(lbl(q[0].label) + ". " + sayVal(q[0]) + ". " + t().correct);
}
export function editPanel(f) {
  const v = val(f.id);
  const inp =
    f.type === "date"
      ? `<input type="date" id="ed" value="${esc(okDate(v) ? v : "")}">`
      : f.type === "num"
        ? `<input type="number" step="0.1" inputmode="decimal" id="ed" value="${esc(v)}">`
        : `<input type="text" id="ed" value="${esc(v)}">`;
  return `<h1>${esc(lbl(f.label))}</h1><p class="lede">${esc(f.src || "")}</p>${inp}<div style="height:16px"></div>
    <button class="btn primary" data-act="edSave" data-id="${f.id}">${ic("check")}${esc(t().confirm)}</button>
    <button class="btn quiet" data-act="edCancel">${esc(t().back)}</button>`;
}
export function vA() {
  if (S.editing) {
    return editPanel(fields().find((f) => f.id === S.editing));
  }
  const q = rbQ();
  if (!q.length) {
    S.screen = "verifyB";
    return vB();
  }
  const f = q[0];
  return `${backBtn("toSpeak")}<h1>${esc(t().checkNums)}</h1><p class="lede">${q.length} ${esc(t().left)}</p>
    ${odd(f) ? `<div class="banner">${ic("q")}<span>${esc(t().heardRight)}</span></div>` : ""}
    <div class="rb"><div class="l">${ic(fIcon(f), 26)}${esc(lbl(f.label))}</div><div class="v">${esc(disp(f))}</div><div class="s">${esc(f.src || "")}</div></div>
    <div class="row2"><button class="btn yes" data-act="rbYes">${ic("check")}${esc(t().yes)}</button><button class="btn" data-act="rbChange">${ic("edit")}${esc(t().change)}</button></div>`;
}
export const mQ = () =>
  fields().filter((f) => !f.calc && !val(f.id) && !S.skip[f.id] && (f.rb || f.type === "note"));
export const cQ = () => checksList().filter((c) => !S.checks[c.id]);
export function vB() {
  const mq = mQ(),
    cq = cQ();
  const left = mq.length + cq.length;
  if (!left) {
    S.screen = "verifyC";
    return vC();
  }
  if (mq.length) {
    const f = mq[0];
    const inp =
      f.type === "date"
        ? `<input type="date" id="mIn">`
        : f.type === "num"
          ? `<input type="number" step="0.1" inputmode="decimal" id="mIn">`
          : `<input type="text" id="mIn">`;
    return `${backBtn("toSpeak")}<h1>${esc(t().fillGaps)}</h1><p class="lede">${left} ${esc(t().left)}</p>
      <div class="q"><small style="margin:0 0 6px">${esc(t().pleaseRecord)}</small><b style="display:flex;gap:10px;align-items:center">${ic(fIcon(f), 30)}${esc(lbl(f.label))}${f.unit ? " (" + esc(f.unit) + ")" : ""}</b><small>${esc(f.src || "")}</small><div style="height:12px"></div>${inp}</div>
      <button class="btn primary" data-act="mSave" data-id="${f.id}">${ic("check")}${esc(t().saveP)}</button>
      <button class="btn quiet" data-act="mSkip" data-id="${f.id}">${esc(f.type === "note" ? t().notChecked : t().notMeasured)}</button>`;
  }
  const c = cq[0];
  return `${backBtn("toSpeak")}<h1>${esc(t().fillGaps)}</h1><p class="lede">${left} ${esc(t().left)}</p>
    <div class="q"><b>${esc(lbl(c.q))}</b><small>${esc(c.src || "")}</small></div>
    <div class="row2"><button class="btn" data-act="gap" data-v="present">${esc(t().yes)}</button><button class="btn" data-act="gap" data-v="no">${esc(t().no)}</button></div>
    <button class="btn quiet" data-act="gap" data-v="notchecked">${esc(t().notChecked)}</button>`;
}
export const GOOD = new Set(["tt", "iron", "facility", "transport", "vaccines"]);
export function stTag(st, id) {
  const good = GOOD.has(id);
  if (st === "present")
    return good
      ? `<span class="tag g">${ic("check")}${esc(t().yes)}</span>`
      : `<span class="tag r">${ic("alert")}${esc(t().yes)}</span>`;
  if (st === "no")
    return good
      ? `<span class="tag m">${ic("cross")}${esc(t().no)}</span>`
      : `<span class="tag g">${ic("check")}${esc(t().no)}</span>`;
  if (st === "unclear") return `<span class="tag y">${ic("q")}${esc(t().unclear)}</span>`;
  return `<span class="tag m">${esc(t().notChecked)}</span>`;
}
export function fTag(f) {
  const st = status(f.id),
    has = !!val(f.id);
  if (has && st === "unclear") return `<span class="tag y">${ic("q")}${esc(t().unclear)}</span>`;
  if (has) return `<span class="tag g">${ic("check")}${esc(t().heard)}</span>`;
  return `<span class="tag m">${esc(t().missing)}</span>`;
}
export const anyDanger = () => checksList().some((c) => c.danger && S.checks[c.id] === "present");
export function vC() {
  if (S.editing) {
    return editPanel(fields().find((f) => f.id === S.editing));
  }
  const body = ["details", "obs", "check", "follow"]
    .map((sec) => {
      const fs = fields().filter((f) => f.sec === sec),
        cs = sec === "check" ? checksList() : [];
      if (!fs.length && !cs.length) return "";
      return (
        `<h2>${esc(t().sections[sec])}</h2><div class="card" style="padding:4px 14px">` +
        fs
          .map(
            (f) =>
              `<button class="line" data-act="edit" data-id="${f.id}"><span class="k">${esc(lbl(f.label))}<em>${esc(f.src || "")}</em></span><span class="v">${esc(disp(f))}</span>${fTag(f)}</button>`,
          )
          .join("") +
        cs
          .map(
            (c) =>
              `<button class="line" data-act="cyc" data-id="${c.id}"><span class="k">${esc(lbl(c.label))}<em>${esc(c.src || "")}</em></span>${stTag(S.checks[c.id], c.id)}</button>`,
          )
          .join("") +
        `</div>`
      );
    })
    .join("");
  return `${backBtn("toSpeak")}<h1>${esc(t().review)}</h1><p class="lede">${esc(S.person.name)} · ${esc(t().tapLine)}</p>
    ${anyDanger() ? `<div class="banner">${ic("alert")}<span>${esc(t().danger)}</span></div>` : ""}${body}<div style="height:16px"></div>
    <button class="btn primary" data-act="toSave">${esc(t().confirm)}${ic("fwd", 22)}</button>`;
}
export function summaryLines() {
  const p = S.person.name,
    a = [];
  if (S.mode === "newborn")
    a.push(
      p +
        (val("visitDay") ? ` · ${t().day} ${val("visitDay")}` : "") +
        (val("todayWt") ? ` · ${val("todayWt")} kg` : "") +
        (val("temp") ? ` · ${val("temp")} °F` : ""),
    );
  else
    a.push(
      p +
        (val("ancDone") ? ` · ${t().checkups} ${val("ancDone")}/4` : "") +
        (val("bp") ? ` · BP ${val("bp")}` : "") +
        (val("hb") ? ` · Hb ${val("hb")}` : ""),
    );
  const pres = checksList()
    .filter((c) => S.checks[c.id] === "present" && !GOOD.has(c.id))
    .map((c) => lbl(c.label));
  const nc = checksList()
    .filter((c) => S.checks[c.id] === "notchecked" || S.checks[c.id] === "unclear" || !S.checks[c.id])
    .map((c) => lbl(c.label));
  a.push(t().present + ": " + (pres.length ? pres.join(", ") : "—"));
  a.push(t().notChecked + ": " + (nc.length ? nc.join(", ") : "—"));
  return a;
}
export function nextLine() {
  if (S.mode === "newborn") {
    const v = val("nextVisit");
    return t().nextVisit + ": " + (v === "__done__" ? t().scheduleDone : v ? fmtDate(v) : t().notStated);
  }
  const v = val("nextCheckup");
  return t().nextCheckup + ": " + (okDate(v) ? fmtDate(v) : t().notStated);
}
export function previews() {
  const kv = (f) => lbl(f.label) + ": " + disp(f),
    used = fields().filter((f) => val(f.id));
  const stWord = (c) => {
    const s = S.checks[c.id];
    return s === "present" ? t().yes : s === "no" ? t().no : s === "unclear" ? t().unclear : t().notChecked;
  };
  const diary =
    fmtDate(TODAY) +
    " · " +
    S.person.name +
    " · " +
    (S.mode === "pregnancy" ? t().preg : t().newb) +
    "\n" +
    used.map(kv).join("; ") +
    "\n" +
    nextLine();
  const reg =
    used.map((f) => lbl(f.label) + "\t" + disp(f)).join("\n") +
    "\n" +
    checksList()
      .map((c) => lbl(c.label) + "\t" + stWord(c))
      .join("\n");
  const mf = used.filter((f) => f.src === SRC.mcp);
  return [
    { k: t().diary, v: diary },
    { k: t().register, v: reg },
    { k: t().mcp, v: (mf.length ? mf.map(kv).join("\n") : "—") + "\n" + nextLine() },
  ];
}
export function vSave() {
  const pv = previews();
  return `${backBtn("toReview")}<h1>${esc(t().summary)}</h1><p class="lede">${esc(S.person.name)}</p>
    ${anyDanger() ? `<div class="banner">${ic("alert")}<span>${esc(t().danger)}</span></div>` : ""}
    <div class="card"><pre class="sum">${esc(summaryLines().join("\n"))}</pre></div>
    <div class="card" style="display:flex;gap:10px;align-items:center">${ic("cal", 28)}<b>${esc(nextLine())}</b></div>
    <h2>${esc(t().saidOnce)}</h2><div class="notice">${ic("note")}<span>${esc(t().demoPreview)}</span></div>
    ${pv.map((p, i) => `<div class="pv"><div class="ph"><b>${esc(p.k)}</b><button class="copy" data-act="copy" data-i="${i}">${esc(t().copy)}</button></div><pre id="pv${i}">${esc(p.v)}</pre></div>`).join("")}
    <div style="height:8px"></div><button class="btn primary" data-act="commit">${ic("check")}${esc(t().save)}</button>
    <p class="foot">${esc(t().footer)}</p>`;
}
export function commit() {
  const x = find(S.mode, S.pid);
  if (!x) return go("home");
  if (!S.onlyVit) x.last = { checks: Object.assign({}, S.checks), danger: anyDanger(), date: TODAY };
  x.visits.unshift({
    id: "v" + nextId(),
    date: TODAY,
    summary: S.onlyVit
      ? [
          fields()
            .filter((f) => VITK[S.mode].includes(f.id) && val(f.id))
            .map((f) => lbl(f.label).split(",")[0] + " " + disp(f))
            .join(" · ") || "—",
        ]
      : summaryLines(),
    next: nextLine(),
    previews: previews(),
    danger: anyDanger(),
  });
  x.vit = x.vit || {};
  ({ pregnancy: ["bp", "hb", "wt", "sugar"], newborn: ["todayWt", "temp"] })[S.mode].forEach((id) => {
    if (val(id)) x.vit[id] = { v: val(id), date: TODAY };
  });
  if (S.mode === "newborn") {
    const day = bDay(x) || 1,
      open = S.onlyVit ? [] : miles(x).filter((m) => x.hbnc[m] !== "done");
    if (open.length) {
      const m = open.reduce((a, b) => (Math.abs(b - day) < Math.abs(a - day) ? b : a));
      x.hbnc[m] = "done";
      delete x.res[m];
    }
    if (val("todayWt")) x.lastWt = val("todayWt");
    if (val("birthWt")) x.birthWt = val("birthWt");
  } else {
    if (okDate(val("lmp"))) x.lmp = val("lmp");
    const n = parseInt(val("ancDone"), 10);
    if (!isNaN(n)) x.anc = Math.max(0, Math.min(4, n));
    if (okDate(val("nextCheckup"))) x.nextCheckup = val("nextCheckup");
  }
  toast(t().savedOk);
  go("profile");
}
