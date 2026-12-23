import { ArrowUpRight, ExternalLink } from "lucide-react";
import { useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { projects, type Project } from "@/lib/portfolio-data";

import { Section, Tag } from "./Section";

function Visual({ kind }: { kind: Project["visual"] }) {
  const frame =
    "relative flex h-40 items-center justify-center overflow-hidden rounded-xl border border-border bg-linear-to-br from-plum/45 via-surface to-surface";
  if (kind === "report") {
    return (
      <div className={frame} aria-hidden="true">
        <div className="w-3/5 space-y-2.5">
          {[
            ["Exposure", "w-4/5", "bg-destructive/80"],
            ["Reputation", "w-3/5", "bg-chart-4/80"],
            ["Patching", "w-2/5", "bg-success/80"],
          ].map(([l, w, c]) => (
            <div key={l} className="flex items-center gap-3">
              <span className="w-20 font-mono text-[10px] text-muted-foreground">{l}</span>
              <span className="h-2 flex-1 rounded-full bg-muted">
                <span className={`block h-2 rounded-full ${w} ${c}`} />
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (kind === "pipeline") {
    return (
      <div className={frame} aria-hidden="true">
        <div className="flex items-center gap-2 font-mono text-[10px]">
          {["Raw IPs", "Feeds + APIs", "Flagged"].map((s, i) => (
            <span key={s} className="flex items-center gap-2">
              {i > 0 && <span className="h-px w-5 bg-primary-glow" />}
              <span
                className={`rounded-md border px-2.5 py-1.5 ${i === 2 ? "border-destructive/60 text-destructive" : "border-border text-foreground/80"}`}
              >
                {s}
              </span>
            </span>
          ))}
        </div>
      </div>
    );
  }
  if (kind === "terminal") {
    return (
      <div className={frame} aria-hidden="true">
        <div className="w-4/5 space-y-1.5 font-mono text-[10px] leading-relaxed text-muted-foreground">
          <p>
            <span className="text-success">$</span> ausearch -k web_access
          </p>
          <p>type=SYSCALL host=internal-01 success=yes</p>
          <p>type=SYSCALL host=vpn-client-07 success=yes</p>
          <p className="text-chart-4">type=USER_LOGIN host=vpn-client-12 res=failed</p>
        </div>
      </div>
    );
  }
  return (
    <div className={frame} aria-hidden="true">
      <svg viewBox="0 0 240 100" className="h-28 w-4/5" fill="none" strokeWidth="2.5">
        <polyline points="0,80 40,72 80,60 120,44 160,30 200,16 240,6" className="stroke-success" />
        <polyline points="0,40 40,42 80,46 120,50 160,56 200,60 240,66" className="stroke-chart-4" />
        <polyline points="0,20 40,24 80,22 120,28 160,26 200,32 240,30" className="stroke-primary-glow" />
      </svg>
      <div className="absolute right-3 bottom-2 flex gap-3 font-mono text-[10px] text-muted-foreground">
        <span className="text-success">EV</span>
        <span className="text-chart-4">Diesel</span>
        <span className="text-primary-glow">Petrol</span>
      </div>
    </div>
  );
}

function ProjectPreview({ project }: { project: Project }) {
  if (project.previewImage) {
    return (
      <div className="h-40 overflow-hidden rounded-xl border border-border bg-surface">
        <img
          src={project.previewImage}
          alt={`${project.title} preview`}
          className="h-full w-full rounded-lg object-cover"
          loading="lazy"
        />
      </div>
    );
  }
  return <Visual kind={project.visual} />;
}

export function Projects() {
  const [active, setActive] = useState<Project | null>(null);
  const fullImage = active ? (active.fullImage ?? active.previewImage) : undefined;

  return (
    <Section
      id="projects"
      eyebrow="Featured Projects"
      title="Mini projects in security, monitoring and data"
    >
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((p) => (
          <div
            key={p.id}
            role="button"
            tabIndex={0}
            onClick={() => setActive(p)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActive(p);
              }
            }}
            className="group cursor-pointer rounded-2xl border border-border bg-card p-4 text-left transition-all hover:-translate-y-1 hover:border-primary-glow/50 hover:shadow-card focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
          >
            <ProjectPreview project={p} />
            <div className="px-2 pt-5 pb-2">
              <p className="font-mono text-[11px] tracking-[0.16em] text-primary-glow uppercase">
                {p.category}
              </p>
              <h3 className="mt-2 flex items-start justify-between gap-3 text-lg font-semibold">
                {p.title}
                {p.href ? (
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${p.title}`}
                    className="mt-1 shrink-0 text-muted-foreground transition-colors hover:text-primary-glow"
                    onClick={(e) => e.stopPropagation()}
                    onKeyDown={(e) => e.stopPropagation()}
                  >
                    <ArrowUpRight className="size-4" />
                  </a>
                ) : (
                  <ArrowUpRight className="mt-1 size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary-glow" />
                )}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.summary}</p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {p.tools.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
                {p.liveUrl && (
                  <a
                    href={p.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/30 bg-transparent px-3 py-1 text-xs text-purple-200 transition hover:border-purple-400/60 hover:bg-purple-500/15"
                    onClick={(e) => e.stopPropagation()}
                    onKeyDown={(e) => e.stopPropagation()}
                  >
                    <ExternalLink className="size-3" />
                    View
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <Dialog open={active !== null} onOpenChange={(o) => !o && setActive(null)}>
        <DialogContent className="max-w-4xl border-border bg-card">
          {active && (
            <>
              {fullImage ? (
                <div className="overflow-hidden rounded-xl border border-border bg-surface">
                  <img
                    src={fullImage}
                    alt={active.title}
                    className="max-h-[70vh] w-full object-contain"
                  />
                </div>
              ) : (
                <Visual kind={active.visual} />
              )}
              <DialogHeader>
                <p className="font-mono text-[11px] tracking-[0.16em] text-primary-glow uppercase">
                  {active.category}
                </p>
                <DialogTitle className="font-display text-2xl">{active.title}</DialogTitle>
                <DialogDescription className="text-base">{active.summary}</DialogDescription>
              </DialogHeader>
              <div>
                <p className="text-sm font-medium">Tools used</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {active.tools.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </Section>
  );
}
