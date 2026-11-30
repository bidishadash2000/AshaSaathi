// Speech in and out: native-language voices, browser recognition, Claude capabilities.
import { T } from "./strings";
import { S, t } from "./state";
import { I } from "./icons";
import { render, toast } from "./shell";

export let dictation = null,
  tts = null,
  sampler = null;
Object.assign(I, {
  spk: "M4 9v6h4l5 4V5L8 9zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11",
  pause: "M8 5v14M16 5v14",
  redo: "M4 12a8 8 0 1 0 3-6.2M4 4v5h5",
  play: "M7 5l12 7-12 7z",
});
export const X2 = {
  en: {
    speakSaathi: "Speak with Saathi",
    saathiSub: "Answer by voice. The form fills itself.",
    todayTasks: "Today’s tasks",
    tapHear: "Tap to hear them",
    stopHear: "Tap to stop",
    recordHome: "Record a home visit",
    doNow: "What would you like to do?",
    pause: "Pause",
    resume: "Continue",
    restart: "Start again",
    skip: "Skip",
    tapAnswer: "Tap and answer",
    typeAnswer: "Or type the answer",
    okB: "OK",
    sayAgain: "Please say that again.",
    formFilled: "The form is filled. Please check it and save.",
    micBlocked: "Microphone is not available here. Please type.",
    tasksNone: "Nothing is due today.",
    tasksIntro: "Namaste {name}. You have {n} tasks today.",
    ofWord: "of",
    pausedL: "Paused",
    asking: "Saathi is asking",
    waitingYou: "Your turn",
    filledSoFar: "Filled so far",
    orFill: "Or fill it by hand below",
  },
  hi: {
    speakSaathi: "साथी से बात करके भरें",
    saathiSub: "बोलकर जवाब दें। फ़ॉर्म अपने आप भरेगा।",
    todayTasks: "आज के काम",
    tapHear: "सुनने के लिए दबाएँ",
    stopHear: "रोकने के लिए दबाएँ",
    recordHome: "गृह भ्रमण दर्ज करें",
    doNow: "क्या करना है?",
    pause: "रोकें",
    resume: "जारी रखें",
    restart: "फिर से शुरू",
    skip: "छोड़ें",
    tapAnswer: "दबाएँ और जवाब दें",
    typeAnswer: "या जवाब टाइप करें",
    okB: "ठीक",
    sayAgain: "कृपया फिर से बोलिए।",
    formFilled: "फ़ॉर्म भर गया। कृपया जाँचकर सहेजें।",
    micBlocked: "यहाँ माइक उपलब्ध नहीं है। कृपया टाइप करें।",
    tasksNone: "आज कोई काम बाकी नहीं है।",
    tasksIntro: "नमस्ते {name}। आज आपके {n} काम हैं।",
    ofWord: "में से",
    pausedL: "रुका हुआ",
    asking: "साथी पूछ रही है",
    waitingYou: "आपकी बारी",
    filledSoFar: "अब तक भरा गया",
    orFill: "या नीचे हाथ से भरें",
  },
  kn: {
    speakSaathi: "ಸಾಥಿ ಜೊತೆ ಮಾತಾಡಿ ತುಂಬಿ",
    saathiSub: "ಮಾತಿನಲ್ಲಿ ಉತ್ತರಿಸಿ. ಫಾರ್ಮ್ ತಾನಾಗಿಯೇ ತುಂಬುತ್ತದೆ.",
    todayTasks: "ಇಂದಿನ ಕೆಲಸಗಳು",
    tapHear: "ಕೇಳಲು ಒತ್ತಿ",
    stopHear: "ನಿಲ್ಲಿಸಲು ಒತ್ತಿ",
    recordHome: "ಮನೆ ಭೇಟಿ ದಾಖಲಿಸಿ",
    doNow: "ಏನು ಮಾಡಬೇಕು?",
    pause: "ನಿಲ್ಲಿಸಿ",
    resume: "ಮುಂದುವರಿಸಿ",
    restart: "ಮತ್ತೆ ಆರಂಭಿಸಿ",
    skip: "ಬಿಡಿ",
    tapAnswer: "ಒತ್ತಿ ಉತ್ತರಿಸಿ",
    typeAnswer: "ಅಥವಾ ಉತ್ತರ ಟೈಪ್ ಮಾಡಿ",
    okB: "ಸರಿ",
    sayAgain: "ದಯವಿಟ್ಟು ಮತ್ತೊಮ್ಮೆ ಹೇಳಿ.",
    formFilled: "ಫಾರ್ಮ್ ತುಂಬಿದೆ. ದಯವಿಟ್ಟು ಪರಿಶೀಲಿಸಿ ಉಳಿಸಿ.",
    micBlocked: "ಇಲ್ಲಿ ಮೈಕ್ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ಟೈಪ್ ಮಾಡಿ.",
    tasksNone: "ಇಂದು ಯಾವುದೇ ಕೆಲಸ ಬಾಕಿ ಇಲ್ಲ.",
    tasksIntro: "ನಮಸ್ತೆ {name}. ಇಂದು ನಿಮಗೆ {n} ಕೆಲಸಗಳಿವೆ.",
    ofWord: "ರಲ್ಲಿ",
    pausedL: "ನಿಂತಿದೆ",
    asking: "ಸಾಥಿ ಕೇಳುತ್ತಿದೆ",
    waitingYou: "ನಿಮ್ಮ ಸರದಿ",
    filledSoFar: "ಇದುವರೆಗೆ ತುಂಬಿದ್ದು",
    orFill: "ಅಥವಾ ಕೆಳಗೆ ಕೈಯಿಂದ ತುಂಬಿ",
  },
};
Object.keys(X2).forEach((k) => Object.assign(T[k], X2[k]));
Object.assign(T.en, {
  voiceL: "Voice",
  testVoice: "Test the voice",
  voiceTest: "Namaste. I am Saathi. I will ask you a few questions.",
  noVoice: "No Indian English voice on this device. Try Microsoft Edge or an Android phone.",
  voiceApprox: "* Not an Indian English voice. Microsoft Edge has one.",
});
Object.assign(T.hi, {
  voiceL: "आवाज़",
  testVoice: "आवाज़ सुनकर देखें",
  voiceTest: "नमस्ते। मैं साथी हूँ। मैं आपसे कुछ सवाल पूछूँगी।",
  noVoice: "इस फ़ोन में हिन्दी आवाज़ नहीं मिली। Microsoft Edge या Android फ़ोन आज़माएँ।",
  voiceApprox: "",
});
Object.assign(T.kn, {
  voiceL: "ಧ್ವನಿ",
  testVoice: "ಧ್ವನಿ ಕೇಳಿ ನೋಡಿ",
  voiceTest: "ನಮಸ್ತೆ. ನಾನು ಸಾಥಿ. ನಾನು ನಿಮಗೆ ಕೆಲವು ಪ್ರಶ್ನೆ ಕೇಳುತ್ತೇನೆ.",
  noVoice: "ಈ ಸಾಧನದಲ್ಲಿ ಕನ್ನಡ ಧ್ವನಿ ಸಿಗಲಿಲ್ಲ. Microsoft Edge ಅಥವಾ Android ಫೋನ್ ಪ್ರಯತ್ನಿಸಿ.",
  voiceApprox: "",
});

export const SR = window.SpeechRecognition || window.webkitSpeechRecognition || null;
export const LOC = { en: "en-IN", hi: "hi-IN", kn: "kn-IN" };
export let srBlocked = false,
  activeRec = null,
  holdRec = null;
export const canListen = () => !!dictation || (!!SR && !srBlocked);
export let dictOn = false,
  dictMaybe = false,
  dictRes = null,
  dictPart = null,
  dictTimer = null,
  curU = null;
export let live = false,
  liveFail = false,
  speakTok = 0,
  synthBusy = false,
  lastSpoken = "",
  muteUntil = 0,
  synthBroken = false;
export const warned = {};
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export async function stopDict() {
  if (dictation && (dictOn || dictMaybe)) {
    try {
      await dictation.stop();
    } catch (e) {}
    dictOn = false;
    dictMaybe = false;
  }
}
/* Pick a voice that natively speaks the chosen language: Hindi, Kannada or Indian English. */
export const VPREF = {
  en: [
    /neerja/i,
    /prabhat/i,
    /aashi|ananya|kavya|kunal|rehaan|aarav/i,
    /natural/i,
    /rishi|veena|isha/i,
    /heera|ravi/i,
    /google/i,
  ],
  hi: [/swara/i, /madhur/i, /natural/i, /google/i, /lekha|kiyara/i, /kalpana|hemant/i],
  kn: [/sapna/i, /gagan/i, /natural/i, /google/i, /soumya/i],
};
export function pickVoice() {
  const ss = window.speechSynthesis;
  if (!ss || !window.SpeechSynthesisUtterance || synthBroken) return null;
  let all = [];
  try {
    all = ss.getVoices() || [];
  } catch (e) {}
  const loc = LOC[S.lang].toLowerCase(),
    norm = (v) =>
      String(v.lang || "")
        .toLowerCase()
        .replace("_", "-");
  let c = all.filter((v) => norm(v) === loc),
    exact = true;
  if (!c.length && S.lang !== "en") c = all.filter((v) => norm(v).startsWith(S.lang));
  if (!c.length && S.lang === "en") {
    exact = false;
    c = all.filter((v) => norm(v) === "en-gb");
    if (!c.length) c = all.filter((v) => norm(v).startsWith("en"));
  }
  if (!c.length) return null;
  for (const r of VPREF[S.lang]) {
    const v = c.find((x) => r.test(x.name));
    if (v) return { voice: v, exact };
  }
  return { voice: c[0], exact };
}
export function voicesReady() {
  return new Promise((res) => {
    const ss = window.speechSynthesis;
    if (!ss || !ss.getVoices) return res();
    try {
      if (ss.getVoices().length) return res();
    } catch (e) {
      return res();
    }
    let done = false;
    const fin = () => {
      if (!done) {
        done = true;
        res();
      }
    };
    try {
      ss.addEventListener("voiceschanged", fin, { once: true });
    } catch (e) {}
    setTimeout(fin, 1200);
  });
}
export function voiceLabel() {
  const v = pickVoice();
  if (v) return v.voice.name + (v.exact ? "" : " *");
  if (tts) return "Claude";
  return "";
}
/* Turn display text into short spoken sentences with no punctuation for a voice to read aloud. */
export let synthFails = 0;
export function cleanPart(y) {
  return spokenForms(y)
    .replace(/[,;:·•|\/\\–—_*#()\[\]"“”.।!]/g, " ")
    .replace(/[^\S\n]+/g, " ")
    .trim();
}
export function spokenForms(text) {
  const L = S.lang;
  return String(text)
    .replace(/m?g\/dl/g, " ")
    .replace(/(\d)\.(\d)/g, "$1" + { en: " point ", hi: " दशमलव ", kn: " ಪಾಯಿಂಟ್ " }[L] + "$2")
    .replace(/(\d)\s*\/\s*(\d)/g, "$1 " + { en: "by", hi: "बाई", kn: "ಬೈ" }[L] + " $2")
    .replace(/\bkg\b/g, { en: "kilos", hi: "किलो", kn: "ಕೆಜಿ" }[L])
    .replace(/°F/g, { en: "degrees", hi: "डिग्री", kn: "ಡಿಗ್ರಿ" }[L]);
}
export function speakable(text) {
  const L = S.lang;
  let x = String(text)
    .replace(/m?g\/dl/g, " ")
    .replace(/(\d)\.(\d)/g, "$1" + { en: " point ", hi: " दशमलव ", kn: " ಪಾಯಿಂಟ್ " }[L] + "$2")
    .replace(/(\d)\s*\/\s*(\d)/g, "$1 " + { en: "by", hi: "बाई", kn: "ಬೈ" }[L] + " $2")
    .replace(/\bkg\b/g, { en: "kilos", hi: "किलो", kn: "ಕೆಜಿ" }[L])
    .replace(/°F/g, { en: "degrees", hi: "डिग्री", kn: "ಡಿಗ್ರಿ" }[L]);
  return x
    .split(/[.।!\n]+|(?<=\?)\s+/)
    .map((y) =>
      y
        .replace(/[,;:·•|\/\\–—_*#()\[\]"“”]/g, " ")
        .replace(/\s+/g, " ")
        .trim(),
    )
    .filter(Boolean);
}
export async function claudeSpeak(parts) {
  if (!tts) return false;
  await stopDict();
  const language = S.lang === "en" ? "en-IN" : S.lang;
  for (let k = 0; k < 4; k++) {
    try {
      await tts.speak(
        parts.map((text) => ({ text, language })),
        { language },
      );
      return true;
    } catch (e) {
      const c = e && e.code;
      if (c === "busy" || c === "rate_limited") {
        await sleep(450);
        continue;
      }
      if (c === "not_granted") {
        tts = null;
        return false;
      }
      return true;
    }
  }
  return false;
}
export async function synthSeq(parts, voice) {
  const tok = speakTok;
  synthBusy = true;
  let ok = true;
  for (const part of parts) {
    if (tok !== speakTok) break;
    if (!(await synthSpeak(part, voice))) {
      if (tok !== speakTok || synthBroken || !(await synthSpeak(part, voice))) {
        ok = false;
        break;
      }
    }
  }
  synthBusy = false;
  muteUntil = Date.now() + 450;
  return ok;
}
export async function speak(text) {
  const parts = Array.isArray(text) ? text.map(cleanPart).filter(Boolean) : speakable(text);
  if (!parts.length) return;
  lastSpoken = parts.join(" ");
  await voicesReady();
  const v = pickVoice();
  if (live) {
    if (v && (await synthSeq(parts, v.voice))) return;
    await liveStop();
  } else if (v && v.exact) {
    if (await synthSeq(parts, v.voice)) return;
  }
  if (await claudeSpeak(parts)) return;
  if (v && !synthBroken) {
    await synthSeq(parts, v.voice);
    return;
  }
  if (!warned[S.lang]) {
    warned[S.lang] = 1;
    toast(t().noVoice);
  }
}
export function synthSpeak(text, voice) {
  return new Promise((res) => {
    const ss = window.speechSynthesis;
    if (!ss || !window.SpeechSynthesisUtterance) return res(false);
    let done = false,
      iv = null,
      began = false;
    const t0 = Date.now();
    const fin = (ok) => {
      if (!done) {
        done = true;
        if (iv) clearInterval(iv);
        res(ok);
      }
    };
    try {
      if (ss.speaking || ss.pending) ss.cancel();
      const u = new SpeechSynthesisUtterance(text);
      curU = u;
      u.lang = (voice && voice.lang) || LOC[S.lang];
      u.rate = 0.92;
      if (voice) u.voice = voice;
      u.onstart = () => {
        began = true;
        synthFails = 0;
      };
      u.onend = () => fin(true);
      u.onerror = (e) => fin(began || (e && (e.error === "canceled" || e.error === "interrupted")));
      setTimeout(() => {
        try {
          ss.resume();
          ss.speak(u);
        } catch (e) {
          fin(false);
        }
      }, 70);
    } catch (e) {
      return res(false);
    }
    iv = setInterval(() => {
      const el = Date.now() - t0;
      if (!began && el > 6000 && !ss.speaking) {
        if (++synthFails >= 3) synthBroken = true;
        fin(false);
      } else if ((began && el > 1500 && !ss.speaking && !ss.pending) || el > 45000) fin(true);
    }, 400);
  });
}
export function stopSpeak() {
  speakTok++;
  try {
    if (tts) tts.stop();
  } catch (e) {}
  try {
    if (window.speechSynthesis) speechSynthesis.cancel();
  } catch (e) {}
}
export function listenOnce(onPartial) {
  return new Promise((res) => {
    if (!SR || srBlocked) {
      res(null);
      return;
    }
    let fin = "",
      done = false,
      quiet = null,
      cap = null,
      r = null;
    const end = (v) => {
      if (!done) {
        done = true;
        clearTimeout(quiet);
        clearTimeout(cap);
        activeRec = null;
        res(v);
      }
    };
    const halt = () => {
      try {
        r.stop();
      } catch (e) {
        end(fin);
      }
    };
    try {
      r = new SR();
      r.lang = LOC[S.lang];
      r.interimResults = true;
      r.continuous = true;
      r.onresult = (e) => {
        let x = "";
        for (let k = 0; k < e.results.length; k++) x += e.results[k][0].transcript + " ";
        fin = x.trim();
        if (onPartial) onPartial(fin);
        clearTimeout(quiet);
        quiet = setTimeout(halt, 1500);
      };
      r.onerror = (e) => {
        if (e.error === "not-allowed" || e.error === "service-not-allowed") {
          srBlocked = true;
          end(null);
        }
      };
      r.onend = () => end(fin);
      activeRec = r;
      r.start();
      cap = setTimeout(halt, fin ? 15000 : 9000);
    } catch (e) {
      setTimeout(() => end(""), 300);
    }
  });
}
export let dictBuf = "",
  dictFinT = null;
export function armDict(ms) {
  clearTimeout(dictTimer);
  dictTimer = setTimeout(() => {
    if (dictRes) dictRes("");
  }, ms);
}
/* Inside Claude the microphone may only be opened by a tap, so one session is opened on the first tap and kept open for the whole conversation. */
export function liveStart() {
  if (!dictation) return;
  live = true;
  liveFail = false;
  dictMaybe = true;
  try {
    const pr = dictation.start();
    if (pr && pr.catch)
      pr.catch(() => {
        liveFail = true;
        live = false;
        dictMaybe = false;
        if (dictRes) dictRes(null);
      });
  } catch (e) {
    liveFail = true;
    live = false;
  }
}
export async function liveStop() {
  live = false;
  await stopDict();
}
export async function waitOn(ms) {
  const t0 = Date.now();
  while (!dictOn && !liveFail && Date.now() - t0 < ms) await sleep(100);
  return dictOn;
}
export function echoLike(text) {
  const norm = (z) =>
    String(z)
      .toLowerCase()
      .replace(/[^\p{L}\p{M}\p{N}\s]/gu, " ")
      .split(/\s+/)
      .filter(Boolean);
  const a = norm(text),
    b = new Set(norm(lastSpoken));
  if (!a.length || !b.size || !a.every((w) => b.has(w))) return false;
  return a.length >= 3 || Date.now() < muteUntil + 500;
}
/* hear(): one spoken answer. Text, "" for silence, or null when listening needs a tap first. */
export async function hear(onPartial) {
  if (live) {
    if (!dictOn) await waitOn(1500);
    if (liveFail || !live) return null;
    return new Promise((res) => {
      let done = false;
      const end = (v) => {
        if (done) return;
        done = true;
        dictRes = null;
        dictPart = null;
        dictBuf = "";
        clearTimeout(dictFinT);
        clearTimeout(dictTimer);
        res(v);
      };
      dictRes = end;
      dictPart = onPartial;
      armDict(11000);
    });
  }
  if (SR && !srBlocked && !dictation) return listenOnce(onPartial);
  if (!dictation) return null;
  return new Promise((res) => {
    let done = false;
    const end = (v) => {
      if (done) return;
      done = true;
      dictRes = null;
      dictPart = null;
      dictBuf = "";
      clearTimeout(dictFinT);
      clearTimeout(dictTimer);
      stopDict().then(() => res(v));
    };
    dictRes = end;
    dictPart = onPartial;
    armDict(11000);
    dictMaybe = true;
    try {
      dictation.start().catch(() => {
        dictMaybe = false;
        end(null);
      });
    } catch (e) {
      end(null);
    }
  });
}
export function stopListen() {
  try {
    if (activeRec) activeRec.abort();
  } catch (e) {}
  activeRec = null;
  if (dictRes) dictRes("");
}

export function initCapabilities() {
  (async () => {
    if (!window.claude || !window.claude.use) return;
    try {
      dictation = await window.claude.use("dictation");
      if (dictation) {
        dictation.onPartial(({ text }) => {
          if (dictRes) {
            if (synthBusy || Date.now() < muteUntil) return;
            if (dictPart) dictPart((dictBuf + " " + text).trim());
            if (dictBuf) {
              clearTimeout(dictFinT);
              dictFinT = setTimeout(() => {
                const b = dictBuf;
                dictBuf = "";
                if (dictRes && b) dictRes(b);
              }, 2200);
            }
            armDict(7000);
            return;
          }
          if (S.screen !== "speak") return;
          const tx = document.getElementById("tx");
          if (tx) tx.value = (S.transcript + " " + text).trim();
        });
        dictation.onFinal(({ text }) => {
          if (dictRes) {
            if (synthBusy || Date.now() < muteUntil || !text || !text.trim()) return;
            if (live && echoLike(text)) return;
            dictBuf = (dictBuf + " " + text).trim();
            clearTimeout(dictFinT);
            dictFinT = setTimeout(() => {
              const b = dictBuf;
              dictBuf = "";
              if (dictRes && b) dictRes(b);
            }, 1000);
            armDict(9000);
            return;
          }
          if (S.screen !== "speak") return;
          S.transcript = (S.transcript + " " + text).trim();
          const tx = document.getElementById("tx");
          if (tx) tx.value = S.transcript;
          const g = document.getElementById("goBtn");
          if (g) g.disabled = !S.transcript.trim();
        });
        dictation.onState(({ state }) => {
          dictOn = state === "listening";
          if (!dictOn) dictMaybe = false;
          const m = document.getElementById("mic"),
            l = document.getElementById("micL");
          if (!m) return;
          m.classList.toggle("live", dictOn);
          if (l) l.textContent = dictOn ? t().listening : t().hold;
        });
        if (S.screen === "speak") render();
      }
    } catch (e) {
      dictation = null;
    }
    try {
      tts = await window.claude.use("tts");
      if (tts && S.screen === "login") render();
    } catch (e) {}
    try {
      sampler = await window.claude.use("sample");
    } catch (e) {}
  })();
}

/* Hold-to-talk on the visit note screen. */
export function micUI(on) {
  const m = document.getElementById("mic"),
    l = document.getElementById("micL");
  if (m) m.classList.toggle("live", on);
  if (l) l.textContent = on ? t().listening : t().hold;
}
export const micStart = (e) => {
  if (!e.target.closest("#mic")) return;
  e.preventDefault();
  if (dictation && (!SR || srBlocked)) {
    dictation.start().catch(() => {});
    return;
  }
  if (!SR || srBlocked || holdRec) return;
  try {
    const r = new SR();
    r.lang = LOC[S.lang];
    r.continuous = true;
    r.interimResults = true;
    const base = S.transcript;
    r.onresult = (ev) => {
      let s = "";
      for (let i = 0; i < ev.results.length; i++) s += ev.results[i][0].transcript + " ";
      S.transcript = (base + " " + s).trim();
      const tx = document.getElementById("tx");
      if (tx) tx.value = S.transcript;
      const g = document.getElementById("goBtn");
      if (g) g.disabled = !S.transcript.trim();
    };
    r.onerror = (ev) => {
      if (ev.error === "not-allowed" || ev.error === "service-not-allowed") {
        srBlocked = true;
        toast(t().micBlocked);
        if (S.screen === "speak") render();
      }
    };
    r.onend = () => {
      holdRec = null;
      micUI(false);
    };
    holdRec = r;
    r.start();
    micUI(true);
  } catch (err) {
    holdRec = null;
  }
};
export const micStop = () => {
  if (holdRec) {
    try {
      holdRec.stop();
    } catch (_) {}
    return;
  }
  if (dictation && S.screen === "speak") dictation.stop().catch(() => {});
};
