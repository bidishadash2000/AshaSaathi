// Registration forms for a mother or a baby.
import { S, esc, lbl, t } from "./state";
import { app } from "./dom";
import { TODAY, addMonthsDays, fmtDate } from "./dates";
import { ic } from "./icons";
import { DB, find, nextId, okDate } from "./data";
import { backBtn, go, toast } from "./shell";

export const FORMS = {
  pregnancy: [
    {
      title: "basics",
      f: [
        ["name", "text", 1, "name"],
        ["age", "number", 0, "age"],
        ["village", "text", 0, "village"],
        ["taluk", "text", 0, "taluk"],
        ["phone", "text", 0, "phone"],
      ],
    },
    {
      title: "dates",
      f: [
        ["lmp", "date", 1, "lmpL"],
        ["regDate", "date", 0, "regL"],
      ],
    },
    {
      title: "extra",
      f: [
        ["history", "text", 0, "history"],
        ["family", "text", 0, "family"],
        ["anm", "text", 0, "anm"],
      ],
    },
    {
      title: "readingsStep",
      f: [
        ["bp", "bp", 0, "fBp"],
        ["wt", "number", 0, "fWt"],
        ["hb", "number", 0, "fHb"],
        ["sugar", "number", 0, "fSugar"],
      ],
    },
  ],
  newborn: [
    {
      title: "aboutBaby",
      f: [
        ["motherName", "text", 1, "motherL"],
        ["babyName", "text", 0, "babyL"],
      ],
    },
    {
      title: "birth",
      f: [
        ["birthDate", "date", 1, "bdate"],
        ["birthPlace", "place", 1, "bplace"],
        ["birthWt", "number", 0, "bwt"],
      ],
    },
    { title: "extra", f: [["notes", "text", 0, "notes"]] },
    {
      title: "readingsStep",
      f: [
        ["todayWt", "number", 0, "fWtToday"],
        ["temp", "number", 0, "fTemp"],
      ],
    },
  ],
};
export function vForm() {
  const F = S.form,
    steps = FORMS[F.mode],
    st = steps[F.step];
  const inputs = st.f
    .map(([k, type, req, lab]) => {
      const label = lab === "name" ? lbl({ en: "Name", hi: "नाम", kn: "ಹೆಸರು" }) : t()[lab];
      const v = F.data[k] || "";
      const err =
        F.err === k
          ? `<div class="hint" style="color:var(--alarm);font-weight:700">${esc(t().need)}</div>`
          : "";
      if (type === "place")
        return `<label class="f">${esc(label)} <em>*</em></label><div class="seg"><button data-act="place" data-v="Home" class="${v === "Home" ? "on" : ""}">${esc(t().homeB)}</button><button data-act="place" data-v="Facility" class="${v === "Facility" ? "on" : ""}">${esc(t().facB)}</button></div>${err}`;
      return `<label class="f" for="f_${k}">${esc(label)}${req ? " <em>*</em>" : ""}</label><input type="${type === "bp" ? "text" : type}" id="f_${k}" data-k="${k}" value="${esc(v)}" ${type === "number" ? 'step="0.1" inputmode="decimal"' : ""} autocomplete="off">${err}`;
    })
    .join("");
  const est =
    F.mode === "pregnancy" && F.step === 1
      ? `<div class="notice" id="eddHint" style="margin-top:14px" ${okDate(F.data.lmp) ? "" : "hidden"}>${ic("cal")}<span>${esc(t().eddL)} (${esc(t().est)}): <span id="eddVal">${esc(okDate(F.data.lmp) ? fmtDate(addMonthsDays(F.data.lmp, 9, 7)) : "")}</span></span></div>`
      : "";
  const last = F.step === steps.length - 1;
  return `${backBtn("formBack")}
    <h1>${esc(F.editId ? t().edit : F.mode === "pregnancy" ? t().addMother : t().addBaby)}</h1>
    <button class="voice" data-act="conv" style="margin:10px 0 6px"><span class="dot">${ic("mic", 34)}</span><span><b>${esc(t().speakSaathi)}</b><span>${esc(t().saathiSub)}</span></span></button>
    <p class="hint" style="margin:0 0 12px">${esc(t().orFill)}</p>
    <div class="steps" style="margin:6px 0 4px">${steps.map((_, i) => `<i class="${i <= F.step ? "on" : ""}"></i>`).join("")}<b>${F.step + 1}/${steps.length} ${esc(t()[st.title])}</b></div>
    ${inputs}${est}<div style="height:18px"></div>
    <button class="btn primary" data-act="formNext">${esc(last ? t().saveP : t().next)}${ic(last ? "check" : "fwd", 22)}</button>`;
}
export function formRead() {
  app.querySelectorAll("[data-k]").forEach((i) => {
    S.form.data[i.dataset.k] = i.value.trim();
  });
}
export const VITK = { pregnancy: ["bp", "wt", "hb", "sugar"], newborn: ["todayWt", "temp"] };
export function formSave() {
  const F = S.form,
    d = F.data;
  let x;
  const vits = {};
  VITK[F.mode].forEach((k) => {
    if (d[k]) vits[k] = d[k];
    delete d[k];
  });
  if (F.editId) {
    x = find(F.mode, F.editId);
    if (d.name !== x.name) delete x.nL;
    if (d.motherName !== x.motherName) delete x.mL;
    Object.assign(x, d);
  } else if (F.mode === "pregnancy") {
    x = Object.assign({ id: "p" + nextId(), anc: 0, nextCheckup: "", visits: [] }, d);
    DB.preg.unshift(x);
  } else {
    x = Object.assign({ id: "n" + nextId(), hbnc: {}, res: {}, visits: [] }, d);
    DB.babies.unshift(x);
    if (F.fromPreg) {
      const p = find("pregnancy", F.fromPreg);
      if (p) {
        p.delivered = true;
        p.babyId = x.id;
        p.nextCheckup = "";
        if (p.nL && p.name === x.motherName) x.mL = p.nL;
      }
    }
  }
  x.vit = x.vit || {};
  Object.keys(vits).forEach((k) => {
    if (!x.vit[k] || x.vit[k].v !== vits[k]) x.vit[k] = { v: vits[k], date: TODAY };
  });
  S.mode = F.mode;
  S.pid = x.id;
  S.form = null;
  toast(t().savedOk);
  go("profile");
}
