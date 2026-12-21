import { Award, ShieldCheck, Wrench, type LucideIcon } from "lucide-react";

import { skillGroups } from "@/lib/portfolio-data";

import { Section, Tag } from "./Section";

const icons: LucideIcon[] = [ShieldCheck, Wrench, Award];

const clickableTagClassName =
  "cursor-pointer transition-all hover:border-primary-glow/60 hover:bg-violet/35 hover:text-foreground active:scale-[0.98] active:brightness-125 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring";

export function Skills() {
  return (
    <Section id="skills" eyebrow="Skills & Certifications" title="Tools I work with">
      <div className="grid gap-5 md:grid-cols-3">
        {skillGroups.map((g, i) => {
          const Icon = icons[i] ?? ShieldCheck;
          return (
            <div key={g.title} className="rounded-2xl border border-border bg-card p-6">
              <span className="grid size-10 place-items-center rounded-xl bg-violet/25 text-primary-glow">
                <Icon className="size-5" />
              </span>
              <h3 className="mt-4 text-lg font-semibold">{g.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.items.map((item) => {
                  const href = "links" in g ? (g.links as Record<string, string>)[item] : undefined;
                  return (
                    <li key={item}>
                      {href ? (
                        <a href={href} target="_blank" rel="noopener noreferrer">
                          <Tag className={clickableTagClassName}>{item}</Tag>
                        </a>
                      ) : (
                        <Tag>{item}</Tag>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
