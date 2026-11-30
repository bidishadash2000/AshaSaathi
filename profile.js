// Profile and saved-visit screens.
import { FIELDS, SRC } from "./config";
import { S, esc, lbl, t } from "./state";
import { TODAY, daysBetween, fmtDate } from "./dates";
import { ic, illus } from "./icons";
import { ANC, bDay, eddOf, find, gaM, gaW, isHome, mDate, mName, miles, okDate, pname } from "./data";
import { backBtn } from "./shell";
import { vHome } from "./home";
import { counselHtml } from "./counselling";
import { medsHtml } from "./stock";

export function vProfile() {
  const x = find(S.mode, S.pid);
  if (!x) {
    S.screen = "home";
    return vHome();
  }
  const P = S.mode === "pregnancy";
  let hero = "",
    vis = "",
    facts = "",
    more = "";
  if (P) {
    const w = gaW(x),
      m = gaM(x),
      e = eddOf(x);
    hero = `<div class="hero preg">${illus("mother", 84)}<div>${w != null ? `<div class="num">${w}</div><div class="cap">${esc(t().weeks)} (${esc(t().est)})</div><div class="sub">${esc(t().month)} ${m} ${esc(t().of9)} · ${esc(t().trimester)} ${Math.ceil(m / 3)}</div>` : `<div class="cap">${esc(t().lmpL)}: ${esc(t().missing)}</div>`}</div></div>`;
    if (w != null && !x.delivered) {
      const pct = Math.min(100, (w / 40) * 100);
      const seg = (a, b) => {
        const f = Math.max(0, Math.min(1, (w - a) / (b - a)));
        return `<span style="flex:${b - a};background:linear-gradient(to right,var(--madder) ${f * 100}%,var(--mute) ${f * 100}%)"></span>`;
      };
      vis = `<div class="card"><b>${esc(t().month)} ${m} ${esc(t().of9)}</b><div class="track">${seg(0, 13)}${seg(13, 27)}${seg(27, 40)}</div>
        <div class="tlab"><span style="flex:13">1</span><span style="flex:14">2</span><span style="flex:13">3</span></div>
        <div style="margin-top:12px"><b>${esc(t().checkups)}: ${x.anc} / 4</b></div>
        <div class="beads">${ANC.map((r, i) => {
          const done = i < x.anc,
            due = i === x.anc;
          return `<div class="bead ${done ? "done" : due ? "due" : ""}">${done ? ic("check") : due ? ic("clock") : ""}<b>${i + 1}</b><small>${esc(t().weeksBetween)} ${r[0] || 1}–${r[1]}</small></div>`;
        }).join("")}</div>
        <div class="hint">${esc(SRC.mcp)} · MoHFW</div></div>`;
    }
    facts = `<div class="facts"><div class="fact"><small>${ic("cal", 16)}${esc(t().eddL)}</small><b>${esc(e ? fmtDate(e) : "—")}</b><small>${esc(t().est)}</small></div>
      <div class="fact"><small>${ic("clock", 16)}${esc(t().nextCk)}</small><b>${esc(okDate(x.nextCheckup) ? fmtDate(x.nextCheckup) : t().notStated)}</b></div></div>`;
    more = [
      [t().age, x.age],
      [t().village, x.village],
      [t().taluk, x.taluk],
      [t().phone, x.phone],
      [t().regL, okDate(x.regDate) ? fmtDate(x.regDate) : ""],
      [t().anm, x.anm],
      [t().history, x.history],
      [t().family, x.family],
    ];
  } else {
    const d = bDay(x);
    hero = `<div class="hero newb">${illus("baby", 84)}<div><div class="cap">${esc(t().day)}</div><div class="num">${d != null ? d : "—"}</div><div class="sub">${esc(t().motherOf)}: ${esc(mName(x))}</div></div></div>`;
    vis = `<div class="card"><b>${esc(t().homeVisits)}</b><div class="beads" style="flex-wrap:wrap">${miles(x)
      .map((m) => {
        const st = x.hbnc[m],
          due = mDate(x, m),
          n = daysBetween(TODAY, due);
        const c = st === "done" ? "done" : st === "missed" ? "miss" : n <= 0 ? "due" : "";
        return `<div class="bead ${c}" style="min-width:42px">${st === "done" ? ic("check") : st === "missed" ? ic("cross") : n <= 0 ? ic("clock") : ""}<b>${m}</b><small>${esc(fmtDate(due).replace(/ \d{4}$/, ""))}</small></div>`;
      })
      .join("")}</div>
      <div class="hint">${esc(SRC.nhm)}</div></div>`;
    facts = `<div class="facts"><div class="fact"><small>${ic("scale", 16)}${esc(t().birthWtL)}</small><b>${esc(x.birthWt ? x.birthWt + " kg" : "—")}</b></div>
      <div class="fact"><small>${ic("scale", 16)}${esc(t().lastWt)}</small><b>${esc(x.lastWt ? x.lastWt + " kg" : "—")}</b></div></div>`;
    more = [
      [t().bdate, okDate(x.birthDate) ? fmtDate(x.birthDate) : ""],
      [t().bplace, isHome(x) ? t().homeB : t().facB],
      [t().notes, x.notes],
    ];
  }
  const vit = x.vit || {},
    fl = (id) => {
      const f = FIELDS[S.mode].find((z) => z.id === id);
      return f ? lbl(f.label).split(",")[0] : id;
    };
  const rd = (id, icon, unit) =>
    `<div class="fact"><small>${ic(icon, 16)}${esc(fl(id))}</small><b>${vit[id] ? esc(vit[id].v) + (unit ? ` <span style="font-size:14px">${esc(unit)}</span>` : "") : "—"}</b>${vit[id] ? `<small>${esc(fmtDate(vit[id].date))}</small>` : ""}</div>`;
  const readings =
    `<h2>${esc(t().readings)}</h2><div class="facts">` +
    (P
      ? rd("bp", "heart") + rd("wt", "scale", "kg") + rd("hb", "drop", "g/dl") + rd("sugar", "drop", "mg/dl")
      : `<div class="fact"><small>${ic("scale", 16)}${esc(t().birthWtL)}</small><b>${esc(x.birthWt ? x.birthWt : "—")}${x.birthWt ? ` <span style="font-size:14px">kg</span>` : ""}</b></div>` +
        rd("todayWt", "scale", "kg") +
        rd("temp", "thermo", "°F")) +
    `</div>` +
    (x.delivered
      ? ""
      : `<button class="btn" data-act="readTalk">${ic("mic")}${esc(t().addReadings)}</button>`);
  if (!P) facts = "";
  const moreHtml = more
    .filter((r) => r[1])
    .map((r) => `<p><b>${esc(r[0])}:</b> ${esc(r[1])}</p>`)
    .join("");
  const visits = x.visits.length
    ? x.visits
        .map(
          (v) =>
            `<button class="item" data-act="rec" data-vid="${v.id}">${ic("note", 28)}<span class="t"><b>${esc(t().visitOn)} ${esc(fmtDate(v.date))}</b><span>${esc(v.summary[0] || "")}</span></span>${v.danger ? `<span class="tag r">${ic("alert")}</span>` : ""}</button>`,
        )
        .join("")
    : `<div class="empty">${esc(t().noPast)}</div>`;
  return `${backBtn("tab", `data-tab="${P ? "listP" : "listN"}"`)}
    <h1>${esc(pname(S.mode, x))}</h1><p class="lede">${esc(P ? x.village || "" : "")}${x.delivered ? esc(t().delivered) : ""}</p>
    ${hero}
    ${x.delivered ? "" : `<button class="voice" data-act="visitTalk">${`<span class="dot">${ic("mic", 34)}</span>`}<span><b>${esc(t().recordFor)}</b><span>${esc(t().saathiSub)}</span></span></button><div style="height:8px"></div><button class="btn quiet" data-act="visit">${ic("note")}${esc(t().sayAll)}</button>`}
    ${vis}${facts}${readings}${counselHtml(S.mode, x)}${medsHtml(S.mode, x)}
    ${moreHtml ? `<details><summary>${esc(t().details)}</summary>${moreHtml}</details>` : ""}
    <h2>${esc(t().past)}</h2>${visits}
    <div style="height:10px"></div>
    ${P && !x.delivered ? `<button class="btn" data-act="born">${ic("baby")}${esc(t().born)}</button>` : ""}
    <div class="row2"><button class="btn quiet" data-act="editP">${ic("edit")}${esc(t().edit)}</button>
    <button class="btn quiet danger" data-act="delP">${ic("trash")}${esc(S.sure === "p" ? t().delSure : t().del)}</button></div>`;
}
export function vRecord() {
  const x = find(S.mode, S.pid),
    v = x && x.visits.find((r) => r.id === S.vid);
  if (!v) {
    S.screen = "profile";
    return vProfile();
  }
  return `${backBtn("backProfile")}<h1>${esc(t().visitOn)} ${esc(fmtDate(v.date))}</h1><p class="lede">${esc(pname(S.mode, x))}</p>
    ${v.danger ? `<div class="banner">${ic("alert")}<span>${esc(t().danger)}</span></div>` : ""}
    <div class="card"><pre class="sum">${esc(v.summary.join("\n"))}</pre></div><div class="card"><b>${esc(v.next)}</b></div>
    <h2>${esc(t().saidOnce)}</h2><div class="notice">${ic("note")}<span>${esc(t().demoPreview)}</span></div>
    ${v.previews.map((p, i) => `<div class="pv"><div class="ph"><b>${esc(p.k)}</b><button class="copy" data-act="copy" data-i="${i}">${esc(t().copy)}</button></div><pre id="pv${i}">${esc(p.v)}</pre></div>`).join("")}
    <button class="btn quiet danger" data-act="delV">${ic("trash")}${esc(S.sure === "v" ? t().delSure : t().del)}</button>`;
}
