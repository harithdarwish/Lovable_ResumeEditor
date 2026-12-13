import { stats } from "@/lib/portfolio-data";

import { Section } from "./Section";

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About Me"
      title="Passionate about resilient systems & security operations"
    >
      <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
        <div className="space-y-4 text-muted-foreground">
          <p>
            I graduated from the International Islamic University Malaysia with a B.IT specialising
            in Information Assurance &amp; Security (CGPA 3.6), then built on that with SOC training
            and a digitalisation internship.
          </p>
          <p>
            Today I work hands-on in IT operations and infrastructure monitoring at Kridentia Tech —
            watching server health across hosts, resolving backend database errors, and escalating
            network incidents to the right teams.
          </p>
        </div>
        <dl className="grid grid-cols-2 gap-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-2xl border border-border bg-card p-6">
              <dd className="font-display text-4xl font-bold text-gradient">{s.value}</dd>
              <dt className="mt-2 text-sm text-muted-foreground">{s.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
