// Read and write the values of the visit being recorded.
import { CHECKS, FIELDS } from "./config";
import { S } from "./state";

export function val(id) {
  return S.values[id] ? S.values[id].value : "";
}
export function status(id) {
  return S.values[id] ? S.values[id].status : "missing";
}
export function setVal(id, v, st) {
  S.values[id] = { value: v == null ? "" : String(v), status: st || (v ? "confirmed" : "missing") };
}
export function fields() {
  return FIELDS[S.mode] || [];
}
export function checksList() {
  return CHECKS[S.mode] || [];
}
