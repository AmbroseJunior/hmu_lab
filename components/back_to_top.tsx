"use client";

import { useEffect, useState } from "react";

export default function BackToTop({ label }: { label: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={() => window.scrollTo({ top: 0 })}
      className={`fixed right-5 bottom-5 z-40 cursor-pointer border-2 border-white bg-gold p-3 text-white shadow-lg transition-opacity hover:bg-menu ${
        visible ? "" : "invisible opacity-0"
      }`}
    >
      <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
        <path d="M5 15l7-7 7 7" fill="none" stroke="currentColor" strokeWidth="3" />
      </svg>
    </button>
  );
}
