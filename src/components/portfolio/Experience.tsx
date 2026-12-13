import { Briefcase, GraduationCap, MapPin } from "lucide-react";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { education, work, type TimelineEntry } from "@/lib/portfolio-data";

import { Section } from "./Section";

function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <ol className="relative space-y-5 border-l border-border pl-6">
      {entries.map((e) => (
        <li key={e.org} className="relative">
          <span className="absolute top-7 -left-[31px] size-2.5 rounded-full bg-gradient-primary ring-4 ring-background" />
          <article className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary-glow/50">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
              <div className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-start gap-4">
                {e.logoUrl ? (
                  <img
                    src={e.logoUrl}
                    alt={`${e.org} logo`}
                    width={64}
                    height={64}
                    loading="lazy"
                    className="size-16 shrink-0 overflow-hidden rounded-xl border border-border bg-surface object-contain p-1"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="grid size-16 shrink-0 place-items-center rounded-xl border border-violet/70 bg-violet/25 font-display text-sm font-semibold text-primary-glow"
                  >
                    {e.mark}
                  </span>
                )}
                <div className="min-w-0">
                  <h3 className="text-lg font-semibold">{e.title}</h3>
                  <p className="mt-1 text-sm text-foreground/80">{e.org}</p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                    <MapPin className="size-3.5" /> {e.place}
                  </p>
                </div>
              </div>
              <span className="shrink-0 self-start rounded-full border border-violet/70 bg-violet/25 px-3 py-1 font-mono text-xs text-primary-glow">
                {e.period}
              </span>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {e.points.map((p) => (
                <li key={p} className="flex gap-2.5">
                  <span className="mt-2 size-1 shrink-0 rounded-full bg-primary-glow" />
                  {p}
                </li>
              ))}
            </ul>
          </article>
        </li>
      ))}
    </ol>
  );
}

export function Experience() {
  return (
    <Section id="experience" eyebrow="Experience & Education" title="Where I've worked and studied">
      <Tabs defaultValue="work">
        <TabsList className="h-11 border border-border bg-card p-1">
          <TabsTrigger value="work" className="gap-2 px-4 py-1.5 data-[state=active]:bg-secondary">
            <Briefcase className="size-4" /> Work Experience
          </TabsTrigger>
          <TabsTrigger
            value="education"
            className="gap-2 px-4 py-1.5 data-[state=active]:bg-secondary"
          >
            <GraduationCap className="size-4" /> Education
          </TabsTrigger>
        </TabsList>
        <TabsContent value="work" className="mt-8">
          <Timeline entries={work} />
        </TabsContent>
        <TabsContent value="education" className="mt-8">
          <Timeline entries={education} />
        </TabsContent>
      </Tabs>
    </Section>
  );
}
