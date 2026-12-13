import { Award, ShieldCheck, Wrench, type LucideIcon } from "lucide-react";

import { skillGroups } from "@/lib/portfolio-data";

import { Section, Tag } from "./Section";

const icons: LucideIcon[] = [ShieldCheck, Wrench, Award];

export function Skills() {
  return (
    <Section id="skills" eyebrow="Skills & Certifications" title="Tools I work with">
      <div className="grid gap-5 md:grid-cols-3">
        {skillGroups.map((g, i) => {
          const Icon = icons[i] ?? ShieldCheck;
          return (
            <div key={g.title} className="rounded-2xl border border-border bg-card p-6">
              <span className="grid size-10 place-items-center rounded-xl bg-primary/15 text-primary-glow">
                <Icon className="size-5" />
              </span>
              <h3 className="mt-4 text-lg font-semibold">{g.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <li key={item}>
                    <Tag>{item}</Tag>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
