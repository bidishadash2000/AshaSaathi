// Wires events to the page and starts the app.
import { ACT, S, t } from "./state";
import { app } from "./dom";
import { addMonthsDays, fmtDate } from "./dates";
import { DB, okDate } from "./data";
import { render, toast } from "./shell";
import { rowsHtml } from "./home";
import { initCapabilities, micStart, micStop } from "./voice";

document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-act]");
  if (!b) return;
  const f = ACT[b.dataset.act];
  if (f) f(b.dataset, b);
});
app.addEventListener("input", (e) => {
  const el = e.target;
  if (el.id === "tx") {
    S.transcript = el.value;
    const g = document.getElementById("goBtn");
    if (g) g.disabled = !el.value.trim() || S.busy;
  } else if (el.id === "q") {
    S.q = el.value;
    document.getElementById("rows").innerHTML = rowsHtml();
  } else if (el.id === "f_lmp") {
    const h = document.getElementById("eddHint");
    if (h) {
      const ok = okDate(el.value);
      h.hidden = !ok;
      if (ok) document.getElementById("eddVal").textContent = fmtDate(addMonthsDays(el.value, 9, 7));
    }
  }
});
app.addEventListener("pointerdown", micStart);
document.addEventListener("pointerup", micStop);
app.addEventListener("pointercancel", micStop);
document.getElementById("langBtn").onclick = () => {
  const o = ["en", "hi", "kn"];
  S.lang = o[(o.indexOf(S.lang) + 1) % 3];
  render();
};
document.getElementById("netBtn").onclick = () => {
  S.offline = !S.offline;
  toast(S.offline ? t().goOffline : t().goOnline);
  render();
};

try {
  if (window.speechSynthesis && speechSynthesis.addEventListener)
    speechSynthesis.addEventListener("voiceschanged", () => {
      if (S.screen === "login") {
        const n = document.getElementById("ashaName");
        if (n && n.value.trim()) DB.asha = n.value.trim();
        render();
      }
    });
} catch (e) {}
render();
initCapabilities();
