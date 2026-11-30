"use client";

import { useEffect } from "react";

/**
 * The phone-shaped shell of the app.
 *
 * React renders this frame once. Everything inside it (screens, header chips,
 * bottom bar) is drawn by the modules in lib/saathi, which are loaded in the
 * browser only, because they use the microphone, speech and the page itself.
 */
export default function SaathiApp() {
  useEffect(() => {
    import("../lib/saathi");
  }, []);

  return (
    <>
      <div className="phone">
        <header className="top" id="top">
          <div className="top-row">
            <div className="brand">
              <i></i>ASHA Saathi
            </div>
            <button className="chip" id="langBtn"></button>
            <button className="chip" id="netBtn"></button>
          </div>
          <div className="top-row" id="demoRow" hidden style={{ marginTop: 8 }}>
            <span className="chip demo" id="demoChip"></span>
          </div>
          <div className="steps" id="steps" hidden></div>
        </header>
        <main id="app"></main>
        <nav id="nav" hidden></nav>
      </div>
      <div id="toast" role="status" aria-live="polite"></div>
    </>
  );
}
