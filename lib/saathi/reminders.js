// Reminders screen and its actions.
import { S, esc, t } from "./state";
import { ic } from "./icons";
import { dueGroup, find, okDate, reminders } from "./data";
import { render, toast } from "./shell";
import { remCard } from "./home";

export function vRem() {
  const rs = reminders();
  const grp = (g) => rs.filter((r) => dueGroup(r) === g);
  const sec = (g, label) => {
    const xs = grp(g);
    return xs.length
      ? `<h2>${esc(label)} (${xs.length})</h2>${xs.map((r) => remCard(r, true)).join("")}`
      : "";
  };
  const body = sec("overdue", t().overdue) + sec("today", t().today) + sec("later", t().later);
  return `<h1>${esc(t().reminders)}</h1><button class="voice" data-act="tasks"><span class="dot">${ic(S.speaking ? "pause" : "spk", 34)}</span><span><b>${esc(t().todayTasks)}</b><span>${esc(S.speaking ? t().stopHear : t().tapHear)}</span></span></button><div style="height:10px"></div>${body || `<div class="empty">${esc(t().nothingDue)}</div>`}`;
}
export function remAct(key, what, date) {
  const [kind, id, m] = key.split("|");
  if (kind === "hbnc") {
    const b = find("newborn", id);
    if (!b) return;
    if (what === "done") {
      b.hbnc[m] = "done";
      delete b.res[m];
    } else if (what === "miss") b.hbnc[m] = "missed";
    else if (okDate(date)) b.res[m] = date;
  } else {
    const p = find("pregnancy", id);
    if (!p) return;
    if (what === "done") {
      p.nextCheckup = "";
      p.anc = Math.min(4, (p.anc || 0) + 1);
    } else if (what === "miss") p.nextCheckup = "";
    else if (okDate(date)) p.nextCheckup = date;
  }
  toast(what === "done" ? t().savedOk : what === "miss" ? t().markedMissed : t().movedOk);
  S.moving = null;
  render();
}
