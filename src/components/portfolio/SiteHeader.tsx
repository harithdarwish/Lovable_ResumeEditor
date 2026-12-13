import { Link } from "@tanstack/react-router";
import { Github, Linkedin, Menu, NotebookText, X } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { navLinks, socials } from "@/lib/portfolio-data";

const socialIcons = { GitHub: Github, LinkedIn: Linkedin, Notion: NotebookText } as const;

export function LogoMark() {
  return (
    <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-gradient-primary font-display text-base font-bold text-primary-foreground shadow-glow">
      H
    </span>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Link to="/" hash="home" className="flex min-w-0 items-center gap-3">
          <LogoMark />
          <span className="truncate font-display text-base font-semibold">Harith Darwish</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <Link
              key={l.hash}
              to="/"
              hash={l.hash}
              className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1">
          {socials.map(({ label, href }) => {
            const Icon = socialIcons[label];
            return href ? (
              <Button
                key={label}
                asChild
                variant="ghost"
                size="icon"
                className="text-primary-glow hover:text-foreground"
              >
                <a href={href} target="_blank" rel="noreferrer" aria-label={label} title={label}>
                  <Icon />
                </a>
              </Button>
            ) : (
              <Button
                key={label}
                variant="ghost"
                size="icon"
                disabled
                aria-label={label}
                title={`${label} link coming soon`}
              >
                <Icon />
              </Button>
            );
          })}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      {open && (
        <nav aria-label="Mobile" className="border-t border-border px-5 py-3 lg:hidden">
          <div className="mx-auto flex max-w-6xl flex-col">
            {navLinks.map((l) => (
              <Link
                key={l.hash}
                to="/"
                hash={l.hash}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-2.5 text-sm text-muted-foreground hover:text-foreground"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
