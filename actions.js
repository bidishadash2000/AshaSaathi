// Tap handlers for the core screens.
import { SAMPLES } from "./config";
import { ACT, S, t } from "./state";
import { app } from "./dom";
import { TODAY, recompute } from "./dates";
import { fields, setVal } from "./values";
import { DB, find, listOf } from "./data";
import { go, render, toast } from "./shell";
import { FORMS, VITK, formRead, formSave } from "./forms";
import { remAct } from "./reminders";
import { cQ, commit, rbQ, runExtraction, speakRb, startVisit } from "./visit";
import { readTasks } from "./tasks";

Object.assign(ACT, {
  lang(d) {
    S.lang = d.lang;
    const n = document.getElementById("ashaName");
    if (n) DB.asha = n.value.trim() || DB.asha;
    render();
  },
  login() {
    const n = document.getElementById("ashaName");
    DB.asha = (n && n.value.trim()) || "ASHA";
    go("home");
  },
  tab(d) {
    S.q = "";
    if (d.tab === "listP") {
      S.mode = "pregnancy";
      go("list");
    } else if (d.tab === "listN") {
      S.mode = "newborn";
      go("list");
    } else {
      go(d.tab);
      if (d.tab === "reminders") readTasks();
    }
  },
  quick() {
    go("choose");
  },
  open(d) {
    S.mode = d.mode;
    S.pid = d.id;
    go("profile");
  },

  visit() {
    startVisit(S.mode, S.pid);
  },
  add() {
    S.form = {
      mode: S.mode,
      step: 0,
      data: S.mode === "pregnancy" ? { regDate: TODAY } : { birthPlace: "Facility", birthDate: TODAY },
    };
    go("form");
  },
  born() {
    const p = find("pregnancy", S.pid);
    S.form = {
      mode: "newborn",
      step: 0,
      fromPreg: p.id,
      data: { motherName: p.name, birthPlace: "Facility", birthDate: TODAY },
    };
    go("form");
  },
  editP() {
    const x = find(S.mode, S.pid),
      d = {};
    FORMS[S.mode].forEach((s) =>
      s.f.forEach((f) => {
        d[f[0]] = VITK[S.mode].includes(f[0]) ? (x.vit && x.vit[f[0]] && x.vit[f[0]].v) || "" : x[f[0]] || "";
      }),
    );
    S.form = { mode: S.mode, step: 0, data: d, editId: x.id };
    go("form");
  },
  place(d) {
    formRead();
    S.form.data.birthPlace = d.v;
    render();
  },
  formBack() {
    formRead();
    if (S.form.step > 0) {
      S.form.step--;
      S.form.err = null;
      render();
    } else {
      const F = S.form;
      S.form = null;
      if (F.editId || F.fromPreg) {
        if (F.fromPreg) {
          S.mode = "pregnancy";
          S.pid = F.fromPreg;
        }
        go("profile");
      } else go("list");
    }
  },
  formNext() {
    formRead();
    const F = S.form,
      st = FORMS[F.mode][F.step];
    const miss = st.f.find((f) => f[2] && !F.data[f[0]]);
    if (miss) {
      F.err = miss[0];
      render();
      return;
    }
    F.err = null;
    if (F.step < FORMS[F.mode].length - 1) {
      F.step++;
      render();
    } else formSave();
  },
  delP() {
    if (S.sure !== "p") {
      S.sure = "p";
      render();
      return;
    }
    const L = listOf(S.mode);
    L.splice(
      L.findIndex((x) => x.id === S.pid),
      1,
    );
    toast(t().deleted);
    go("list");
  },
  rec(d) {
    S.vid = d.vid;
    go("record");
  },
  delV() {
    if (S.sure !== "v") {
      S.sure = "v";
      render();
      return;
    }
    const x = find(S.mode, S.pid);
    x.visits = x.visits.filter((v) => v.id !== S.vid);
    toast(t().deleted);
    go("profile");
  },
  backProfile() {
    go("profile");
  },
  remDone(d) {
    remAct(d.key, "done");
  },
  remMiss(d) {
    remAct(d.key, "miss");
  },
  remMove(d) {
    S.moving = d.key;
    render();
  },
  moveCancel() {
    S.moving = null;
    render();
  },
  moveSave(d) {
    const i = document.getElementById("mv");
    remAct(d.key, "move", i && i.value);
  },
  sample(d) {
    S.transcript = SAMPLES[S.mode][+d.i];
    render();
    const b = document.getElementById("goBtn");
    if (b) b.scrollIntoView({ block: "center" });
  },
  extract() {
    if (!S.transcript.trim() || S.busy) return;
    if (S.offline) {
      DB.queue.unshift({ mode: S.mode, id: S.pid, name: S.person.name, transcript: S.transcript });
      toast(t().queued);
      go("home");
      return;
    }
    runExtraction();
  },
  queueOpen(d) {
    if (S.offline) {
      toast(t().stillOffline);
      return;
    }
    const q = DB.queue.splice(+d.i, 1)[0];
    if (!find(q.mode, q.id)) {
      render();
      return;
    }
    startVisit(q.mode, q.id, q.transcript);
    runExtraction();
  },
  toSpeak() {
    S.editing = null;
    go("speak");
  },
  toReview() {
    go("verifyC");
  },
  toSave() {
    go("save");
  },
  rbYes() {
    const f = rbQ()[0];
    if (f) S.values[f.id].status = "confirmedByUser";
    recompute();
    render();
    speakRb();
  },
  rbChange() {
    const f = rbQ()[0];
    if (f) {
      S.editing = f.id;
      render();
    }
  },
  edit(d) {
    const f = fields().find((z) => z.id === d.id);
    if (!f || f.calc) return;
    S.editing = f.id;
    render();
  },
  edSave(d) {
    const i = document.getElementById("ed");
    const v = i ? i.value.trim() : "";
    setVal(d.id, v, v ? "confirmedByUser" : "missing");
    S.editing = null;
    recompute();
    render();
    speakRb();
  },
  edCancel() {
    S.editing = null;
    render();
  },
  mSave(d) {
    const i = document.getElementById("mIn");
    const v = i ? i.value.trim() : "";
    if (!v) {
      if (i) i.focus();
      toast(t().need);
      return;
    }
    setVal(d.id, v, "confirmedByUser");
    recompute();
    render();
  },
  mSkip(d) {
    S.skip[d.id] = 1;
    render();
  },
  gap(d) {
    const c = cQ()[0];
    if (c) S.checks[c.id] = d.v;
    render();
  },
  cyc(d) {
    const o = ["present", "no", "unclear", "notchecked"];
    S.checks[d.id] = o[(o.indexOf(S.checks[d.id]) + 1) % o.length];
    const y = window.scrollY,
      y2 = app.scrollTop;
    render();
    window.scrollTo(0, y);
    app.scrollTop = y2;
  },
  commit() {
    commit();
  },
  async copy(d, b) {
    const el = document.getElementById("pv" + d.i);
    try {
      await navigator.clipboard.writeText(el.textContent);
      b.textContent = t().copied;
      setTimeout(() => {
        b.textContent = t().copy;
      }, 1400);
    } catch (e) {
      toast(el.textContent.slice(0, 60));
    }
  },
});
