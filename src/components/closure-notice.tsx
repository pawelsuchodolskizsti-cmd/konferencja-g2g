"use client";

import { useEffect, useRef } from "react";

export function ClosureNotice() {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    function showNotice() {
      const element = dialog.current;
      if (element && !element.open) element.showModal();
    }

    function onPageShow(event: PageTransitionEvent) {
      if (event.persisted) showNotice();
    }

    showNotice();
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, []);

  function acknowledge() {
    dialog.current?.close();
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby="closure-title"
      aria-describedby="closure-description"
      style={{
        margin: "auto",
        width: "min(30rem, 90vw)",
        boxSizing: "border-box",
        padding: "clamp(22px, 5vw, 36px)",
        border: 0,
        borderTop: "6px solid #228fee",
        background: "white",
        color: "#123d58",
        textAlign: "center",
        boxShadow: "0 0 0 100vmax rgba(5, 28, 54, .52)",
      }}
    >
      <h2 id="closure-title" style={{ fontSize: "1.5rem", lineHeight: 1.25, margin: 0 }}>
        Zakończenie działania strony
      </h2>
      <p id="closure-description" style={{ margin: "20px 0", fontSize: "1.125rem", lineHeight: 1.5 }}>
        Od <strong>31 grudnia 2026 r.</strong> strona konferencji „Głowa do Góry”
        będzie niedostępna. Pobierz swój certyfikat i potrzebne materiały
        ze Strefy Uczestnika do 30 grudnia.
      </p>
      <button
        type="button"
        onClick={acknowledge}
        style={{ width: "100%", padding: "16px", background: "#123d58", color: "white", border: 0, fontSize: "1.125rem", fontWeight: 700, cursor: "pointer" }}
      >
        Rozumiem
      </button>
    </dialog>
  );
}
