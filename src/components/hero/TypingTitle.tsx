"use client";

import { useEffect, useState } from "react";

/** Types and deletes each phrase in turn. Shows the first phrase statically for reduced motion. */
export function TypingTitle({ phrases }: { phrases: string[] }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(phrases[0] ?? "");
  const [deleting, setDeleting] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setEnabled(true), 2600);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!enabled || phrases.length < 2) return;
    const full = phrases[index];
    let timeout: ReturnType<typeof setTimeout>;
    if (!deleting && text === full) {
      timeout = setTimeout(() => setDeleting(true), 2200);
    } else if (deleting && text === "") {
      setDeleting(false);
      setIndex((i) => (i + 1) % phrases.length);
    } else {
      timeout = setTimeout(
        () => setText(deleting ? full.slice(0, text.length - 1) : full.slice(0, text.length + 1)),
        deleting ? 28 : 55,
      );
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, index, enabled, phrases]);

  return (
    <span className="inline-flex items-center">
      <span className="sr-only">{phrases[0]}</span>
      <span aria-hidden>{text}</span>
      <span aria-hidden className="caret ml-1 inline-block h-[1.05em] w-[2px] translate-y-[1px] bg-secondary" />
    </span>
  );
}
