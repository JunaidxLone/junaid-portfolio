"use client";

import { useEffect, useRef } from "react";

export default function CursorGlow() {
  const glow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    function move(event: PointerEvent) {
      if (!glow.current || !fine.matches || event.pointerType === "touch") return;
      glow.current.style.transform = `translate3d(${event.clientX}px,${event.clientY}px,0)`;
    }
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return <div className="spotlight" aria-hidden="true" ref={glow} />;
}
