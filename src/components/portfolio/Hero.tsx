import { Link } from "@tanstack/react-router";
import {
  Activity,
  ArrowRight,
  ChartLine,
  CodeXml,
  Database,
  Radar,
  Search,
  Terminal,
  User,
  Wifi,
  type LucideIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { coreTools, photoUrl, profile } from "@/lib/portfolio-data";

import { DownloadCvButton } from "./DownloadCvButton";
import profilePic from "../../assets/Profile_picture.jpg";

const toolIcons: Record<string, LucideIcon> = {
  Linux: Terminal,
  Python: CodeXml,
  SQL: Database,
  Splunk: Activity,
  Grafana: ChartLine,
  PRTG: Radar,
  "Cisco Meraki": Wifi,
  OSINT: Search,
};

const profileLines: [string, string][] = [
  ["role", "IT Protege"],
  ["focus", "Cybersecurity & Infrastructure"],
  ["location", "Selangor, MY"],
  ["status", "Open to Opportunities"],
];

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="glow-orb pointer-events-none absolute -top-40 left-1/2 size-[640px] -translate-x-1/2 opacity-60" />

      <div className="relative mx-auto grid max-w-6xl gap-14 px-5 pt-16 pb-14 md:pt-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="min-w-0">
          <span className="inline-flex items-center gap-2 rounded-full border border-violet/70 bg-violet/25 px-3 py-1.5 font-mono text-[11px] tracking-[0.14em] text-primary-glow">
            <span className="size-1.5 rounded-full bg-success" />
            IT PROTEGE &amp; CYBERSECURITY / INFRASTRUCTURE
          </span>
          <h1 className="mt-6 text-4xl font-bold text-balance sm:text-5xl md:text-6xl">
            Hi, I'm <span className="text-gradient">Harith Darwish</span>
          </h1>
          <p className="mt-5 text-xl font-medium text-foreground/90 text-balance md:text-2xl">
            I monitor systems, analyze threats, and build reliable tech.
          </p>
          <p className="mt-5 max-w-xl text-muted-foreground">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="bg-gradient-primary shadow-glow hover:opacity-90">
              <Link to="/" hash="projects">
                View Projects <ArrowRight />
              </Link>
            </Button>
            <DownloadCvButton />
          </div>
        </div>

        <div className="relative min-w-0">
          <div className="rounded-2xl border border-border bg-card shadow-card">
            <div className="flex items-center gap-2 border-b border-border px-4 py-3">
              <span className="size-3 rounded-full bg-destructive/80" />
              <span className="size-3 rounded-full bg-chart-4/80" />
              <span className="size-3 rounded-full bg-success/80" />
              <span className="ml-3 font-mono text-xs text-muted-foreground">profile.ts</span>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-7">
              <code>
                <span className="text-primary-glow">const</span> harith = {"{"}
                {"\n"}
                {profileLines.map(([k, v]) => (
                  <span key={k}>
                    {"  "}
                    <span className="text-muted-foreground">{k}</span>:{" "}
                    <span className="text-success">"{v}"</span>,{"\n"}
                  </span>
                ))}
                {"};"}
              </code>
            </pre>
          </div>

          <div className="absolute -right-2 -bottom-10 w-32 rounded-2xl border border-border bg-surface p-2 shadow-card sm:w-36 md:-right-6">
            {photoUrl ? (
              <img
                src={photoUrl}
                alt="Portrait of Harith Darwish"
                width={288}
                height={360}
                fetchPriority="high"
                className="aspect-[4/5] w-full rounded-xl object-cover"
              />
            ) : profilePic ? (
              <div className="aspect-[4/5] w-full overflow-hidden rounded-xl bg-linear-to-br from-plum/60 to-violet/40">
                <img
                  src={profilePic}
                  alt="Harith Darwish"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            ) : (
              <div
                role="img"
                aria-label="Profile photo placeholder"
                className="grid aspect-[4/5] w-full place-items-center rounded-xl bg-linear-to-br from-plum/60 to-violet/40"
              >
                <User className="size-10 text-primary-glow" />
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="relative mx-auto max-w-6xl px-5 pt-12 pb-16">
        <p className="font-mono text-[11px] tracking-[0.2em] text-muted-foreground">
          CORE TOOLS &amp; PLATFORMS
        </p>
        <ul className="mt-4 flex flex-wrap gap-2.5">
          {coreTools.map((t) => {
            const Icon = toolIcons[t] ?? Terminal;
            return (
              <li
                key={t}
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-card/70 px-3.5 py-2 text-sm"
              >
                <Icon className="size-4 text-primary-glow" />
                {t}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
