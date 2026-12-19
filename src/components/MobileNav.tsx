"use client";

import { useEffect, useState } from "react";
import { navItems } from "@/data/portfolio";

type Section = (typeof navItems)[number]["id"];

// The same links form a sticky bar on mobile and a vertical menu on desktop.
export default function SectionNav() {
  const [active, setActive] = useState<Section>(navItems[0].id);

  useEffect(() => {
    const sections = navItems.map(({ id }) => ({ id, node: document.getElementById(id) }));
    let frame = 0;
    function update() {
      frame = 0;
      const root = document.documentElement;
      const atEnd = root.scrollHeight - window.scrollY - window.innerHeight <= 3;
      // Short sections near the end can share a scroll position.
      const anchor = window.location.hash.slice(1);
      const chosen = sections.find(s => s.id === anchor && s.node &&
        s.node.getBoundingClientRect().top >= 0 && s.node.getBoundingClientRect().top < window.innerHeight);
      let current: Section = navItems[0].id;
      for (const section of sections) {
        if (section.node && section.node.getBoundingClientRect().top <= Math.max(112, window.innerHeight * 0.23)) {
          current = section.id;
        }
      }
      setActive(atEnd ? chosen?.id ?? navItems[navItems.length - 1].id : current);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <nav aria-label="Portfolio sections" className="section-nav">
      {navItems.map(({ id, label }) => (
        <a key={id} href={"#" + id} aria-current={active === id ? "location" : undefined}>
          {label}
        </a>
      ))}
    </nav>
  );
}
