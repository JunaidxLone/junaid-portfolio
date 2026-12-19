import type { ReactNode } from "react";
import { navItems } from "@/data/portfolio";

export default function AnimatedSection({ id, children }: {
  id: (typeof navItems)[number]["id"];
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={id + "-heading"}>
      <h2 id={id + "-heading"}>{navItems.find(item => item.id === id)?.label}</h2>
      {children}
    </section>
  );
}
