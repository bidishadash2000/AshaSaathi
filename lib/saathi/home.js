// Login, home and list screens.
import { T } from "./strings";
import { S, esc, t } from "./state";
import { TODAY, fmtDate } from "./dates";
import { ic, illus } from "./icons";
import { DB, bDay, cls, dueGroup, gaW, listOf, mName, pname, reminders } from "./data";
import { backBtn } from "./shell";
import { voiceLabel } from "./voice";
import { ashaName } from "./tasks";
import { isLow } from "./stock";

export function vLogin() {
  return `<div class="login">${illus("asha", 132)}
    <h1 style="margin-top:14px">${esc(t().namaste)}</h1>
    <p class="lede">ASHA Saathi</p>
    <div style="text-align:left"><label class="f" for="ashaName">${esc(t().yourName)}</label>
    <input type="text" id="ashaName" value="${esc(DB.asha)}" autocomplete="off">
    <div class="seg" style="margin:16px 0">${["en", "hi", "kn"].map((l) => `<button data-act="lang" data-lang="${l}" class="${S.lang === l ? "on" : ""}">${esc(T[l].name)}</button>`).join("")}</div>
    <div class="card" style="padding:12px">${(() => {
      const n = voiceLabel();
      const star = /\*$/.test(n);
      return (
        `<div style="display:flex;gap:8px;align-items:center;font-size:15.5px;font-weight:700">${ic("spk", 20)}<span style="flex:1">${esc(t().voiceL)}: ${esc(n ? n.replace(/ \*$/, "") : "—")}</span></div>` +
        (n ? "" : `<div class="hint" style="color:var(--alarm)">${esc(t().noVoice)}</div>`) +
        (star && t().voiceApprox ? `<div class="hint">${esc(t().voiceApprox)}</div>` : "") +
        `<button class="btn quiet" data-act="testVoice" style="margin:10px 0 0;min-height:48px">${ic("play", 20)}${esc(t().testVoice)}</button>`
      );
    })()}</div>
    <button class="btn primary" data-act="login">${esc(t().begin)}${ic("fwd", 22)}</button>
    <p class="hint">${esc(t().loginNote)}</p></div></div>`;
}

/* =============================================================== home */
export function remCard(r, withActs) {
  const g = dueGroup(r),
    tag =
      g === "overdue"
        ? `<span class="tag r">${ic("alert")}${esc(t().overdue)}</span>`
        : g === "today"
          ? `<span class="tag y">${ic("clock")}${esc(t().today)}</span>`
          : `<span class="tag m">${ic("cal")}${esc(fmtDate(r.due))}</span>`;
  const key = r.kind + "|" + r.id + "|" + (r.m || "");
  let acts = "";
  if (withActs && r.act) {
    acts =
      S.moving === key
        ? `<label class="f" for="mv">${esc(t().newDate)}</label><input type="date" id="mv" value="${esc(r.due)}"><div class="acts"><button class="ok" data-act="moveSave" data-key="${key}">${ic("check")}${esc(t().saveP)}</button><button data-act="moveCancel">${esc(t().back)}</button></div>`
        : `<div class="acts"><button class="ok" data-act="remDone" data-key="${key}">${ic("check")}${esc(t().done)}</button><button data-act="remMove" data-key="${key}">${ic("cal")}${esc(t().move)}</button><button data-act="remMiss" data-key="${key}">${ic("cross")}${esc(t().missedB)}</button></div>`;
  }
  return `<div class="rem ${cls(r.mode)}"><button class="h" data-act="open" data-mode="${r.mode}" data-id="${r.id}">${illus(r.mode === "pregnancy" ? "mother" : "baby", 46)}<span style="flex:1"><b>${esc(r.title)}</b><span>${esc(r.sub)}</span></span>${tag}</button>${acts}</div>`;
}
export function vHome() {
  const rs = reminders(),
    now = rs.filter((r) => dueGroup(r) !== "later"),
    show = now.length ? now : rs.slice(0, 3);
  const q = DB.queue
    .map(
      (x, i) =>
        `<button class="item" data-act="queueOpen" data-i="${i}">${illus(x.mode === "pregnancy" ? "mother" : "baby", 46)}<span class="t"><b>${esc(x.name)}</b><span>${esc(S.offline ? t().waiting : t().prepare)}</span></span><span class="tag y">${ic("clock")}${esc(t().waiting)}</span></button>`,
    )
    .join("");
  return `<h1>${esc(t().namaste)}, ${esc(ashaName())}</h1><p class="lede">${esc(fmtDate(TODAY))}</p>
    <button class="voice" data-act="tasks"><span class="dot">${ic(S.speaking ? "pause" : "spk", 34)}</span><span><b>${esc(t().todayTasks)} (${now.length})</b><span>${esc(S.speaking ? t().stopHear : t().tapHear)}</span></span></button>
    <div style="height:8px"></div>
    ${now.length ? "" : `<h2>${esc(t().upcoming)}</h2>`}
    ${show.length ? show.map((r) => remCard(r, false)).join("") + `<button class="btn quiet" data-act="tab" data-tab="reminders">${esc(t().allRem)} (${rs.length})</button>` : `<div class="empty">${esc(t().nothingDue)}</div>`}
    ${q ? `<h2>${esc(t().waiting)}</h2>${q}` : ""}
    <h2>${esc(t().doNow)}</h2>
    <button class="btn" data-act="quick">${ic("mic")}${esc(t().recordHome)}</button>
    <div class="row2"><button class="btn" data-act="addM" style="font-size:17px">${ic("plus")}${esc(t().addMother)}</button><button class="btn" data-act="addB" style="font-size:17px">${ic("plus")}${esc(t().addBaby)}</button></div>
    <button class="item" data-act="stock" style="margin-top:2px"><span class="cns-t lrn" style="width:52px;height:52px">${ic("pill", 26)}</span><span class="t"><b>${esc(t().stockT)}</b><span>${esc(t().stockItems.replace("{n}", DB.stock.length))}${DB.stock.some(isLow) ? " · " + DB.stock.filter(isLow).length + " " + esc(t().lowW.toLowerCase()) : ""}</span></span>${ic("fwd")}</button>
    <div class="tiles" style="margin-top:6px">
      <button class="tile preg" data-act="tab" data-tab="listP">${illus("mother", 64)}<b>${esc(t().mothers)}</b><span class="n">${DB.preg.filter((p) => !p.delivered).length}</span></button>
      <button class="tile newb" data-act="tab" data-tab="listN">${illus("baby", 64)}<b>${esc(t().babies)}</b><span class="n">${DB.babies.length}</span></button>
    </div>
    <p class="foot">${esc(t().footer)}</p>`;
}

/* =============================================================== list */
export function rowFor(mode, x) {
  if (mode === "pregnancy") {
    const w = gaW(x);
    return `<button class="item" data-act="open" data-mode="pregnancy" data-id="${x.id}">${illus("mother")}<span class="t"><b>${esc(pname("pregnancy", x))}</b><span>${esc(x.village || "")}${x.delivered ? " · " + esc(t().delivered) : ""}</span></span>${w != null && !x.delivered ? `<span class="big">${w}<small>${esc(t().weeks)}</small></span>` : ""}</button>`;
  }
  const d = bDay(x);
  return `<button class="item" data-act="open" data-mode="newborn" data-id="${x.id}">${illus("baby")}<span class="t"><b>${esc(pname("newborn", x))}</b><span>${esc(t().motherOf)}: ${esc(mName(x))}</span></span>${d != null ? `<span class="big">${d}<small>${esc(t().day)}</small></span>` : ""}</button>`;
}
export function rowsHtml() {
  const q = (S.q || "").trim().toLowerCase();
  const xs = listOf(S.mode).filter(
    (x) => !q || (pname(S.mode, x) + " " + (x.motherName || "")).toLowerCase().includes(q),
  );
  return xs.length
    ? xs.map((x) => rowFor(S.mode, x)).join("")
    : `<div class="empty">${esc(t().noMatch)}</div>`;
}
export function vList() {
  const P = S.mode === "pregnancy";
  return `<h1>${esc(P ? t().mothers : t().babies)}</h1>
    <input type="search" id="q" placeholder="${esc(t().search)}" value="${esc(S.q || "")}" style="margin:8px 0 14px">
    <div id="rows">${rowsHtml()}</div>
    <button class="btn primary" data-act="add">${ic("plus")}${esc(P ? t().addMother : t().addBaby)}</button>`;
}
export function vChoose() {
  const all =
    DB.preg
      .filter((p) => !p.delivered)
      .map((x) => rowFor("pregnancy", x))
      .join("") + DB.babies.map((x) => rowFor("newborn", x)).join("");
  return `${backBtn("tab", 'data-tab="home"')}<h1>${esc(t().whoFor)}</h1><p class="lede">${esc(t().speakHint)}</p>${all.replace(/data-act="open"/g, 'data-act="pick"')}`;
}
