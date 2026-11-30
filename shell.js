// Navigation, header, bottom bar and the render loop.
import { T } from "./strings";
import { S, esc, t } from "./state";
import { app, navEl, stepsEl } from "./dom";
import { ic } from "./icons";
import { dueGroup, reminders } from "./data";
import { vChoose, vHome, vList, vLogin } from "./home";
import { vForm } from "./forms";
import { vProfile, vRecord } from "./profile";
import { vRem } from "./reminders";
import { vA, vB, vC, vSave, vSpeak } from "./visit";
import { liveStop, stopListen, stopSpeak } from "./voice";
import { vConv } from "./conversation";
import { vLearn } from "./learning";
import { vGive, vStock } from "./stock";

export const FLOW = { choose: 0, speak: 1, verifyA: 2, verifyB: 2, verifyC: 2, save: 3 };
export const TABS = ["home", "listP", "listN", "reminders"];
export let toastTimer = null;
export function toast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
}
export function go(s) {
  stopSpeak();
  stopListen();
  if (s !== "conv" && s !== "give") liveStop();
  S.speaking = false;
  S.screen = s;
  S.sure = null;
  S.moving = null;
  render();
}
export function renderShell() {
  document.getElementById("top").hidden = S.screen === "login";
  document.getElementById("langBtn").textContent = T[S.lang].name;
  const n = document.getElementById("netBtn");
  n.innerHTML = ic("net", 16) + esc(S.offline ? t().offline : t().online);
  n.className = "chip" + (S.offline ? " off" : "");
  const inFlow = S.screen in FLOW;
  document.getElementById("demoRow").hidden = !(S.demo && inFlow);
  document.getElementById("demoChip").textContent = t().demoMode;
  if (inFlow) {
    const st = FLOW[S.screen];
    stepsEl.hidden = false;
    stepsEl.innerHTML =
      [0, 1, 2, 3].map((i) => `<i class="${i <= st ? "on" : ""}"></i>`).join("") +
      `<b>${st + 1}/4 ${esc(t().stepNames4[st])}</b>`;
  } else stepsEl.hidden = true;
  const showNav = ["home", "list", "reminders", "learn", "stock"].includes(S.screen);
  navEl.hidden = !showNav;
  if (showNav) {
    const cur = S.screen === "list" ? (S.mode === "pregnancy" ? "listP" : "listN") : S.screen;
    const due = reminders().filter((r) => dueGroup(r) !== "later").length;
    const tab = (id, icon, label, badge) =>
      `<button data-act="tab" data-tab="${id}" class="${cur === id ? "on" : ""}">${ic(icon, 26)}${esc(label)}${badge ? `<span class="badge">${badge}</span>` : ""}</button>`;
    navEl.innerHTML =
      tab("home", "home", t().homeTab) +
      tab("listP", "woman", t().mothers) +
      tab("listN", "baby", t().babies) +
      tab("reminders", "bell", t().reminders, due || "") +
      tab("learn", "book", t().learnTab);
  }
}
export function render() {
  renderShell();
  const V = {
    login: vLogin,
    home: vHome,
    list: vList,
    form: vForm,
    profile: vProfile,
    choose: vChoose,
    speak: vSpeak,
    verifyA: vA,
    verifyB: vB,
    verifyC: vC,
    save: vSave,
    reminders: vRem,
    record: vRecord,
    conv: vConv,
    learn: vLearn,
    stock: vStock,
    give: vGive,
  };
  app.innerHTML = V[S.screen]();
  window.scrollTo(0, 0);
  app.scrollTop = 0;
}
export const backBtn = (act, extra) =>
  `<button class="back" data-act="${act}" ${extra || ""}>${ic("back", 20)}${esc(t().back)}</button>`;
