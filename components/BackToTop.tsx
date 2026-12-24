"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("has-back-to-top", visible);
    return () => document.body.classList.remove("has-back-to-top");
  }, [visible]);

  if (!visible) return null;

  return (
    <button
      type="button"
      className="fixed bottom-4 right-3 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full bg-corporate text-white shadow-lg hover:bg-electric hover:text-navy sm:bottom-5 sm:right-5 sm:h-12 sm:w-12"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <ArrowUp className="h-5 w-5" aria-hidden="true" />
      <span className="sr-only">Back to top</span>
    </button>
  );
}
