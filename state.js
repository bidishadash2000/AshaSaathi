// Shared app state, the action registry and small text helpers.
import { T } from "./strings";

export const ACT = {};
export const isoOf = (d) =>
  d.getFullYear() +
  "-" +
  String(d.getMonth() + 1).padStart(2, "0") +
  "-" +
  String(d.getDate()).padStart(2, "0");
export const S = {
  screen: "login",
  lang: "en",
  offline: false,
  mode: "pregnancy",
  pid: null,
  person: null,
  transcript: "",
  values: {},
  checks: {},
  skip: {},
  demo: false,
  editing: null,
  busy: false,
  q: "",
  form: null,
  sure: null,
  moving: null,
  vid: null,
  conv: null,
  speaking: false,
};
export const t = () => T[S.lang];
export const esc = (s) =>
  String(s == null ? "" : s).replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
  );
export const lbl = (o) => (o && (o[S.lang] || o.en)) || "";
