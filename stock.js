// Medicine kit: stock, what was given and to whom.
import { T } from "./strings";
import { L } from "./config";
import { ACT, S, esc, lbl, t } from "./state";
import { app } from "./dom";
import { TODAY, fmtDate } from "./dates";
import { I, ic, illus } from "./icons";
import { D, DB, find, nextId, pname } from "./data";
import { backBtn, go, render, toast } from "./shell";
import { dictation, hear, live, liveStart, liveStop, pickVoice, speak, stopSpeak } from "./voice";
import { NORE, YESRE, numFrom, toAscii } from "./answers";
import { keepScroll } from "./learning";

/* The ASHA supplies items from her kit; she does not prescribe. Each entry lowers the count and records who received it. */
I.pill = "M9 3h6v4H9zM7 7h10v14H7zM10 12h4M12 10v4";
Object.assign(T.en, {
  stockT: "Medicine kit",
  stockItems: "{n} items",
  lowW: "Running low",
  giveT: "Record what you gave",
  tellGave: "Tell Saathi what you gave",
  tellGaveSub: "Say: “Gave 30 iron tablets to Kamla Devi”",
  whatGave: "What",
  howMany: "How many",
  toWhom: "To whom",
  chooseW: "Choose",
  onlyLeft: "Only {n} left in the kit",
  givenLog: "Given recently",
  noneGiven: "Nothing recorded yet.",
  addStock: "Add new stock",
  addB: "Add",
  undoB: "Undo",
  readStock: "Read the stock aloud",
  giveLine: "{q} {item} for {name}",
  medsGiven: "Given from the kit",
  noItem: "I did not catch which item. Please choose it.",
  noWho: "Please choose who received it.",
  leftW: "left",
  gaveOk: "Recorded. Stock updated.",
});
Object.assign(T.hi, {
  stockT: "दवा किट",
  stockItems: "{n} चीज़ें",
  lowW: "कम बची है",
  giveT: "जो दिया वह दर्ज करें",
  tellGave: "साथी को बताइए क्या दिया",
  tellGaveSub: "बोलिए: “कमला देवी को 30 आयरन की गोली दी”",
  whatGave: "क्या दिया",
  howMany: "कितने",
  toWhom: "किसे",
  chooseW: "चुनें",
  onlyLeft: "किट में केवल {n} बचे हैं",
  givenLog: "हाल में दिया गया",
  noneGiven: "अभी कुछ दर्ज नहीं।",
  addStock: "नया स्टॉक जोड़ें",
  addB: "जोड़ें",
  undoB: "वापस लें",
  readStock: "स्टॉक सुनाएँ",
  giveLine: "{name} को {q} {item}",
  medsGiven: "किट से दिया गया",
  noItem: "कौन सी चीज़ दी, यह समझ नहीं आया। कृपया चुनें।",
  noWho: "कृपया चुनें किसे दिया।",
  leftW: "बचे",
  gaveOk: "दर्ज हुआ। स्टॉक बदल गया।",
});
Object.assign(T.kn, {
  stockT: "ಔಷಧ ಕಿಟ್",
  stockItems: "{n} ವಸ್ತುಗಳು",
  lowW: "ಕಡಿಮೆ ಇದೆ",
  giveT: "ಕೊಟ್ಟಿದ್ದನ್ನು ದಾಖಲಿಸಿ",
  tellGave: "ಏನು ಕೊಟ್ಟಿರಿ ಎಂದು ಸಾಥಿಗೆ ಹೇಳಿ",
  tellGaveSub: "ಹೇಳಿ: “ಕಮಲಾ ದೇವಿಗೆ 30 ಕಬ್ಬಿಣದ ಮಾತ್ರೆ ಕೊಟ್ಟೆ”",
  whatGave: "ಏನು",
  howMany: "ಎಷ್ಟು",
  toWhom: "ಯಾರಿಗೆ",
  chooseW: "ಆಯ್ಕೆಮಾಡಿ",
  onlyLeft: "ಕಿಟ್‌ನಲ್ಲಿ ಕೇವಲ {n} ಉಳಿದಿವೆ",
  givenLog: "ಇತ್ತೀಚೆಗೆ ಕೊಟ್ಟಿದ್ದು",
  noneGiven: "ಇನ್ನೂ ಏನೂ ದಾಖಲಾಗಿಲ್ಲ.",
  addStock: "ಹೊಸ ಸ್ಟಾಕ್ ಸೇರಿಸಿ",
  addB: "ಸೇರಿಸಿ",
  undoB: "ರದ್ದುಮಾಡಿ",
  readStock: "ಸ್ಟಾಕ್ ಓದಿ ಹೇಳಿ",
  giveLine: "{name} ಅವರಿಗೆ {q} {item}",
  medsGiven: "ಕಿಟ್‌ನಿಂದ ಕೊಟ್ಟಿದ್ದು",
  noItem: "ಯಾವ ವಸ್ತು ಎಂದು ತಿಳಿಯಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಆಯ್ಕೆಮಾಡಿ.",
  noWho: "ಯಾರಿಗೆ ಕೊಟ್ಟಿರಿ ಎಂದು ಆಯ್ಕೆಮಾಡಿ.",
  leftW: "ಉಳಿದಿವೆ",
  gaveOk: "ದಾಖಲಾಗಿದೆ. ಸ್ಟಾಕ್ ಬದಲಾಗಿದೆ.",
});
DB.stock = [
  {
    id: "ors",
    n: L("ORS packets", "ORS के पैकेट", "ORS ಪೊಟ್ಟಣಗಳು"),
    c: 12,
    low: 5,
    re: /\bors\b|o\.r\.s|ओआरएस|ओ आर एस|घोल|ಓಆರ್ಎಸ್|ಒಆರ್ಎಸ್|ಓ ಆರ್ ಎಸ್/i,
  },
  {
    id: "ifa",
    n: L("Iron tablets", "आयरन की गोलियाँ", "ಕಬ್ಬಿಣದ ಮಾತ್ರೆಗಳು"),
    c: 180,
    low: 60,
    re: /iron|\bifa\b|folic|आयरन|लोहे|ಕಬ್ಬಿಣ|ಐರನ್/i,
  },
  {
    id: "pcm",
    n: L("Paracetamol tablets", "पैरासिटामोल की गोलियाँ", "ಪ್ಯಾರಾಸಿಟಮಾಲ್ ಮಾತ್ರೆಗಳು"),
    c: 20,
    low: 10,
    re: /paracetamol|पैरासिटामोल|पेरासिटामोल|बुखार की गोली|ಪ್ಯಾರಾಸಿಟಮಾಲ್|ಪ್ಯಾರಸಿಟಮಾಲ್/i,
  },
  {
    id: "cond",
    n: L("Condoms", "कंडोम", "ಕಾಂಡೋಮ್‌ಗಳು"),
    c: 40,
    low: 10,
    re: /condom|nirodh|कंडोम|निरोध|ಕಾಂಡೋಮ್|ನಿರೋಧ್/i,
  },
  {
    id: "ocp",
    n: L("Contraceptive pill strips", "गर्भनिरोधक गोली के पत्ते", "ಗರ್ಭನಿರೋಧಕ ಮಾತ್ರೆ ಪಟ್ಟಿಗಳು"),
    c: 4,
    low: 3,
    re: /contracepti|\bmala\b|pill strip|गर्भनिरोधक|माला|ಗರ್ಭನಿರೋಧಕ|ಮಾಲಾ/i,
  },
  {
    id: "pt",
    n: L("Pregnancy test kits", "गर्भ जाँच किट", "ಗರ್ಭ ಪರೀಕ್ಷಾ ಕಿಟ್‌ಗಳು"),
    c: 3,
    low: 3,
    re: /pregnancy test|test kit|nischay|निश्चय|जाँच किट|जांच किट|ನಿಶ್ಚಯ್|ಪರೀಕ್ಷಾ ಕಿಟ್/i,
  },
];
DB.given = [{ id: "g1", item: "ifa", qty: 30, mode: "pregnancy", pid: "p1", date: D(-21) }];
export const stockOf = (id) => DB.stock.find((z) => z.id === id);
export const isLow = (z) => z.c <= z.low;
export const whoName = (g) => {
  const x = find(g.mode, g.pid);
  return x ? pname(g.mode, x) : "—";
};
export function people() {
  return DB.preg
    .filter((p) => !p.delivered)
    .map((p) => ({ v: "pregnancy|" + p.id, mode: "pregnancy", x: p }))
    .concat(DB.babies.map((b) => ({ v: "newborn|" + b.id, mode: "newborn", x: b })));
}
export function findWho(text) {
  const s = String(text).toLowerCase();
  let best = null,
    len = 0;
  people().forEach((p) => {
    const x = p.x,
      names = (
        p.mode === "pregnancy"
          ? [x.name, x.nL && x.nL.hi, x.nL && x.nL.kn]
          : [x.motherName, x.mL && x.mL.hi, x.mL && x.mL.kn, x.babyName]
      ).filter(Boolean);
    names.forEach((n) => {
      const full = String(n).toLowerCase().replace(/\./g, "").trim(),
        first = full.split(/\s+/)[0];
      [full, first].forEach((k) => {
        if (k.length >= 3 && s.includes(k) && k.length > len) {
          best = p.v;
          len = k.length;
        }
      });
    });
  });
  return best;
}
export function parseGive(text) {
  const g = S.give,
    it = DB.stock.find((z) => z.re.test(text));
  if (it) g.item = it.id;
  const n = numFrom(text);
  if (n && parseFloat(n) > 0) g.qty = Math.round(parseFloat(n));
  const w = findWho(text);
  if (w) g.who = w;
}
export function giveLine() {
  const g = S.give,
    it = stockOf(g.item),
    p = people().find((z) => z.v === g.who);
  return t()
    .giveLine.replace("{q}", g.qty)
    .replace("{item}", it ? lbl(it.n) : "")
    .replace("{name}", p ? pname(p.mode, p.x) : "");
}
export function vStock() {
  const rows = DB.stock
    .map(
      (
        z,
      ) => `<div class="item" style="cursor:default">${`<span class="cns-t ${isLow(z) ? "aud" : "lrn"}" style="width:52px;height:52px">${ic("pill", 26)}</span>`}
      <span class="t"><b>${esc(lbl(z.n))}</b>${isLow(z) ? `<span class="tag r" style="margin-top:4px">${ic("alert")}${esc(t().lowW)}</span>` : ""}</span>
      <span class="big">${z.c}<small>${esc(t().leftW)}</small></span>
      <button class="copy" data-act="stockAdd" data-id="${z.id}" aria-label="${esc(t().addStock)}" style="min-height:44px;min-width:44px">${ic("plus", 20)}</button></div>
      ${S.stockAdd === z.id ? `<div class="card" style="margin-top:-4px"><label class="f" for="sAdd" style="margin-top:0">${esc(t().addStock)}: ${esc(lbl(z.n))}</label><div class="row2"><input type="text" inputmode="numeric" id="sAdd"><button class="btn primary" data-act="stockAddSave" data-id="${z.id}" style="flex:0 0 110px;margin:0">${esc(t().addB)}</button></div></div>` : ""}`,
    )
    .join("");
  const log = DB.given.length
    ? DB.given
        .slice(0, 8)
        .map((g) => {
          const it = stockOf(g.item);
          return `<div class="item" style="cursor:default;min-height:64px">${illus(g.mode === "pregnancy" ? "mother" : "baby", 44)}<span class="t"><b>${esc(whoName(g))}</b><span>${g.qty} ${esc(it ? lbl(it.n) : "")} · ${esc(fmtDate(g.date).replace(/ \d{4}$/, ""))}</span></span><button class="copy" data-act="giveUndo" data-id="${g.id}">${esc(t().undoB)}</button></div>`;
        })
        .join("")
    : `<div class="empty">${esc(t().noneGiven)}</div>`;
  return `${backBtn("tab", 'data-tab="home"')}<h1>${esc(t().stockT)}</h1>
    <button class="voice" data-act="give"><span class="dot">${ic("mic", 34)}</span><span><b>${esc(t().giveT)}</b><span>${esc(t().tellGaveSub)}</span></span></button>
    <div style="height:8px"></div><button class="btn quiet" data-act="stockRead">${ic(S.speaking ? "pause" : "spk")}${esc(S.speaking ? t().stopHear : t().readStock)}</button>
    ${rows}<h2>${esc(t().givenLog)}</h2>${log}`;
}
export function vGive() {
  const g = S.give;
  if (!g) {
    S.screen = "stock";
    return vStock();
  }
  const it = stockOf(g.item),
    listening = g.status === "listening";
  return `${backBtn("giveBack")}<h1>${esc(t().giveT)}</h1>
    <button class="mic ${listening ? "live" : ""}" data-act="giveTalk">${ic("mic", 32)}<span>${esc(listening ? t().listening : t().tellGave)}</span></button>
    <div id="gHeard" class="heard" style="margin:-4px 0 10px">${esc(g.heard ? t().heardL + ": " + g.heard : "")}</div>
    <label class="f" style="margin-top:4px">${esc(t().whatGave)}</label>
    <div class="pick">${DB.stock.map((z) => `<button data-act="giveItem" data-id="${z.id}" class="${g.item === z.id ? "on" : ""}"><b>${esc(lbl(z.n))}</b><span>${z.c} ${esc(t().leftW)}</span></button>`).join("")}</div>
    <label class="f" for="gQty">${esc(t().howMany)}</label>
    <div class="row2" style="align-items:stretch"><button class="btn" data-act="giveStep" data-d="-1" style="flex:0 0 64px;margin:0;font-size:26px" aria-label="minus">−</button><input type="text" inputmode="numeric" id="gQty" value="${g.qty || ""}" style="text-align:center;font-size:26px;font-weight:800"><button class="btn" data-act="giveStep" data-d="1" style="flex:0 0 64px;margin:0;font-size:26px" aria-label="plus">+</button></div>
    ${it && g.qty > it.c ? `<div class="hint" style="color:var(--alarm);font-weight:700">${esc(t().onlyLeft.replace("{n}", it.c))}</div>` : ""}
    <label class="f" for="gWho">${esc(t().toWhom)}</label>
    <select id="gWho"><option value="">${esc(t().chooseW)}</option>${people()
      .map(
        (p) =>
          `<option value="${p.v}" ${g.who === p.v ? "selected" : ""}>${esc(pname(p.mode, p.x))}</option>`,
      )
      .join("")}</select>
    ${g.item && g.qty && g.who ? `<div class="rb" style="padding:14px;margin:16px 0 12px"><div class="v" style="font-size:24px;font-stretch:100%;letter-spacing:0;margin:0;line-height:1.25">${esc(giveLine())}</div></div>` : `<div style="height:18px"></div>`}
    <button class="btn primary" data-act="giveSave" ${g.item && g.qty > 0 && g.who && (!it || g.qty <= it.c) ? "" : "disabled"}>${ic("check")}${esc(t().saveP)}</button>`;
}
export function medsHtml(mode, x) {
  const mine = DB.given.filter((g) => g.mode === mode && g.pid === x.id);
  return (
    `<h2>${esc(t().medsGiven)}</h2>` +
    (mine.length
      ? `<div class="card" style="padding:4px 14px">` +
        mine
          .slice(0, 5)
          .map((g) => {
            const it = stockOf(g.item);
            return `<div class="line" style="cursor:default"><span class="k">${esc(it ? lbl(it.n) : "")}<em>${esc(fmtDate(g.date))}</em></span><span class="v">${g.qty}</span></div>`;
          })
          .join("") +
        `</div>`
      : `<div class="empty" style="padding:8px">${esc(t().noneGiven)}</div>`) +
    (x.delivered ? "" : `<button class="btn" data-act="giveFor">${ic("pill")}${esc(t().giveT)}</button>`)
  );
}
export function giveSync() {
  const g = S.give;
  if (!g) return;
  const q = document.getElementById("gQty"),
    w = document.getElementById("gWho");
  if (q) {
    const n = parseInt(toAscii(q.value), 10);
    g.qty = isNaN(n) ? 0 : Math.max(0, n);
  }
  if (w) g.who = w.value;
}
export async function giveTalk() {
  const g = S.give;
  if (!g) return;
  giveSync();
  stopSpeak();
  if (dictation && !live && pickVoice()) liveStart();
  g.status = "listening";
  g.heard = "";
  render();
  const txt = await hear((p) => {
    const h = document.getElementById("gHeard");
    if (h) h.textContent = p;
  });
  if (S.give !== g) return;
  g.status = "";
  if (!txt) {
    render();
    if (txt === null) toast(t().micBlocked);
    liveStop();
    return;
  }
  g.heard = String(txt);
  parseGive(g.heard);
  render();
  const it = stockOf(g.item);
  if (!g.item) {
    toast(t().noItem);
    liveStop();
    return;
  }
  if (!g.who) {
    toast(t().noWho);
    liveStop();
    return;
  }
  if (!g.qty || (it && g.qty > it.c)) {
    liveStop();
    return;
  }
  await speak(giveLine() + ". " + t().confirmQ);
  if (S.give !== g) return;
  const a = await hear(() => {});
  if (S.give !== g) return;
  liveStop();
  const z = String(a || "").trim();
  if (z && YESRE.test(z)) return ACT.giveSave();
  if (z && NORE.test(z)) {
    g.item = null;
    g.qty = 0;
    g.who = g.lock || "";
    g.heard = "";
    render();
  }
}
Object.assign(ACT, {
  stock() {
    S.stockAdd = null;
    go("stock");
  },
  stockAdd(d) {
    S.stockAdd = S.stockAdd === d.id ? null : d.id;
    keepScroll(render);
    const i = document.getElementById("sAdd");
    if (i) i.focus();
  },
  stockAddSave(d) {
    const i = document.getElementById("sAdd"),
      n = parseInt(toAscii(i ? i.value : ""), 10);
    if (isNaN(n) || n <= 0) {
      if (i) i.focus();
      return;
    }
    stockOf(d.id).c += n;
    S.stockAdd = null;
    toast(t().savedOk);
    keepScroll(render);
  },
  stockRead() {
    if (S.speaking) {
      S.speaking = false;
      S.readTok++;
      stopSpeak();
      render();
      return;
    }
    const tok = ++S.readTok;
    S.speaking = true;
    render();
    (async () => {
      for (const z of DB.stock) {
        if (S.readTok !== tok || S.screen !== "stock") return;
        await speak([lbl(z.n) + "\n" + z.c + " " + t().leftW + (isLow(z) ? "\n" + t().lowW : "")]);
      }
      if (S.readTok === tok) {
        S.speaking = false;
        if (S.screen === "stock") render();
      }
    })();
  },
  give() {
    S.give = { item: null, qty: 0, who: "", heard: "", status: "", lock: "" };
    go("give");
  },
  giveFor() {
    const v = S.mode + "|" + S.pid;
    S.give = { item: null, qty: 0, who: v, heard: "", status: "", lock: v, from: "profile" };
    go("give");
  },
  giveBack() {
    const g = S.give;
    S.give = null;
    liveStop();
    go(g && g.from === "profile" ? "profile" : "stock");
  },
  giveTalk() {
    giveTalk();
  },
  giveItem(d) {
    giveSync();
    S.give.item = d.id;
    keepScroll(render);
  },
  giveStep(d) {
    giveSync();
    const g = S.give;
    g.qty = Math.max(0, (g.qty || 0) + +d.d);
    keepScroll(render);
  },
  giveSave() {
    giveSync();
    const g = S.give;
    if (!g) return;
    const it = stockOf(g.item);
    if (!it || !g.qty || !g.who) {
      render();
      return;
    }
    if (g.qty > it.c) {
      toast(t().onlyLeft.replace("{n}", it.c));
      render();
      return;
    }
    const [mode, pid] = g.who.split("|");
    it.c -= g.qty;
    DB.given.unshift({ id: "g" + nextId(), item: it.id, qty: g.qty, mode, pid, date: TODAY });
    const from = g.from;
    S.give = null;
    liveStop();
    if (from === "profile") {
      S.mode = mode;
      S.pid = pid;
      go("profile");
    } else go("stock");
    toast(t().gaveOk);
    speak(t().gaveOk);
  },
  giveUndo(d) {
    const i = DB.given.findIndex((z) => z.id === d.id);
    if (i < 0) return;
    const g = DB.given.splice(i, 1)[0],
      it = stockOf(g.item);
    if (it) it.c += g.qty;
    toast(t().deleted);
    keepScroll(render);
  },
});
app.addEventListener("change", (e) => {
  if (e.target.id === "gWho" && S.give) {
    giveSync();
    keepScroll(render);
  }
});
app.addEventListener("input", (e) => {
  if (e.target.id === "gQty" && S.give) {
    const n = parseInt(toAscii(e.target.value), 10);
    S.give.qty = isNaN(n) ? 0 : Math.max(0, n);
  }
});
app.addEventListener("focusout", (e) => {
  if (e.target.id === "gQty" && S.give && S.screen === "give") {
    keepScroll(render);
  }
});
