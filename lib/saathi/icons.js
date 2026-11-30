// Icons and illustrations, drawn inline.
export const I = {
  mic: "M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3",
  home: "M3 11l9-8 9 8M5 10v10h14V10",
  bell: "M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 21h4",
  plus: "M12 5v14M5 12h14",
  check: "M5 12.5l4.5 4.5L19 7.5",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2",
  cross: "M6 6l12 12M18 6L6 18",
  q: "M9 9a3 3 0 1 1 4.5 2.6c-.9.5-1.5 1.2-1.5 2.4M12 18h.01",
  edit: "M4 20h4L19 9l-4-4L4 16zM13 7l4 4",
  trash: "M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16 16l5 5",
  scale: "M4 20h16M6 20V8h12v12M12 8V4M9 13a3 3 0 0 1 6 0",
  thermo: "M12 3a2 2 0 0 0-2 2v9a4 4 0 1 0 4 0V5a2 2 0 0 0-2-2z",
  drop: "M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z",
  heart: "M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z",
  cal: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",
  woman: "M12 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM7 21c0-5 1-9 5-9s5 4 5 9",
  baby: "M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM6 20c0-3 2.5-6 6-6s6 3 6 6z",
  back: "M15 5l-7 7 7 7",
  fwd: "M9 5l7 7-7 7",
  net: "M4 9a12 12 0 0 1 16 0M7 13a8 8 0 0 1 10 0M12 18h.01",
  alert: "M12 4l9 16H3zM12 10v4M12 17h.01",
  note: "M6 3h9l4 4v14H6zM9 12h6M9 16h6",
};
export function ic(n, s) {
  s = s || 24;
  return `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${I[n]}"/></svg>`;
}
export function illus(kind, s) {
  s = s || 56;
  if (kind === "baby")
    return `<svg class="av" width="${s}" height="${s}" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="32" fill="var(--indigo-soft)"/><ellipse cx="32" cy="45" rx="15" ry="19" fill="var(--indigo)"/><path d="M18.5 38c9 6 18 6 27 0v6c-9 6-18 6-27 0z" fill="var(--turmeric)"/><circle cx="32" cy="23" r="11.5" fill="#D9A27A"/><path d="M27 15.5q5-5 10 0" stroke="#2A1E13" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M26.5 23q2 2 4 0M33.5 23q2 2 4 0M29.5 28q2.5 2 5 0" stroke="#2A1E13" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>`;
  const sari = kind === "asha" ? "#C43D7A" : "var(--madder)";
  const bg = kind === "asha" ? "var(--turmeric-soft)" : "var(--madder-soft)";
  const belly = kind === "mother" ? `<ellipse cx="36" cy="52" rx="11" ry="10" fill="${sari}"/>` : "";
  const bag =
    kind === "asha"
      ? `<rect x="40" y="46" width="13" height="12" rx="2.5" fill="#2A1E13"/><path d="M43 46v-3h7v3" stroke="#2A1E13" stroke-width="2" fill="none"/>`
      : "";
  return `<svg class="av" width="${s}" height="${s}" viewBox="0 0 64 64" aria-hidden="true"><defs><clipPath id="c${kind}"><circle cx="32" cy="32" r="32"/></clipPath></defs><g clip-path="url(#c${kind})"><rect width="64" height="64" fill="${bg}"/><circle cx="43" cy="15" r="5.5" fill="#2A1E13"/><path d="M13 66c0-17 6-31 19-31s19 14 19 31z" fill="${sari}"/>${belly}<path d="M21 41c8 1 16 9 19 25h-6c-3-12-8-19-15-21z" fill="var(--turmeric)"/><circle cx="32" cy="22" r="10.5" fill="#C98B5E"/><path d="M21.5 20a10.5 10.5 0 0 1 21 0c-4-4-9-5-13-4-3 .6-6 2-8 4z" fill="#2A1E13"/><circle cx="32" cy="17.5" r="1.2" fill="#972B43"/>${bag}</g></svg>`;
}
