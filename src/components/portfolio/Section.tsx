import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function Section({
  id,
  eyebrow,
  title,
  lead,
  children,
  className,
}: {
  id: string;
  eyebrow: string;
  title: string;
  lead?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("mx-auto max-w-6xl px-5 py-20 md:py-28", className)}>
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary-glow">{eyebrow}</p>
      <h2 className="mt-3 max-w-2xl text-3xl font-semibold text-balance md:text-4xl">{title}</h2>
      {lead && <p className="mt-4 max-w-2xl text-muted-foreground">{lead}</p>}
      <div className="mt-10">{children}</div>
    </section>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs font-medium text-secondary-foreground">
      {children}
    </span>
  );
}
