import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CircleCheck, Mail, MapPin, Phone, Send } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema } from "@/lib/contact-schema";
import { submitContact } from "@/lib/contact.functions";
import { profile } from "@/lib/portfolio-data";

import { LogoMark } from "./SiteHeader";

export function Contact() {
  const send = useServerFn(submitContact);
  const [error, setError] = useState<string | null>(null);
  const [mailtoLink, setMailtoLink] = useState<string | null>(null);
  const mutation = useMutation({
    mutationFn: send,
    onSuccess: (res) => {
      if (!res.ok) setError("Your message could not be sent. Please try again.");
    },
    onError: () => setError("Your message could not be sent. Please try again."),
  });
  const sent = mutation.isSuccess && mutation.data.ok;
  const mailtoOpened = mailtoLink !== null;

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const form = new FormData(e.currentTarget);
    const parsed = contactSchema.safeParse({
      name: String(form.get("name") ?? ""),
      email: String(form.get("email") ?? ""),
      message: String(form.get("message") ?? ""),
      trap: String(form.get("website") ?? ""),
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check the form.");
      return;
    }

    if (!import.meta.env.DEV) {
      if (parsed.data.trap) return;
      const subject = encodeURIComponent(`Portfolio message from ${parsed.data.name}`);
      const body = encodeURIComponent(
        `${parsed.data.message}\n\nFrom: ${parsed.data.name} <${parsed.data.email}>`,
      );
      const href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setMailtoLink(href);
      window.location.href = href;
      return;
    }

    mutation.mutate({ data: parsed.data });
  }

  const info = [
    { icon: MapPin, label: "Location", value: profile.location },
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: "Phone", value: profile.phone, href: profile.phoneHref },
  ];

  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-linear-to-br from-plum/30 to-card p-6 md:p-12">
        <div className="glow-orb pointer-events-none absolute -top-32 -right-24 size-96 opacity-50" />
        <div className="relative grid gap-12 lg:grid-cols-2">
          <div className="min-w-0">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary-glow">
              Contact
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-balance md:text-4xl">
              Have a role or project in mind?
            </h2>
            <p className="mt-4 text-muted-foreground">
              Send a message and it lands straight in my inbox.
            </p>
            <ul className="mt-8 space-y-3">
              {info.map(({ icon: Icon, label, value, href }) => (
                <li
                  key={label}
                  className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-xl border border-border bg-surface p-4"
                >
                  <span className="grid size-10 place-items-center rounded-lg bg-violet/25 text-primary-glow">
                    <Icon className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">{label}</p>
                    {href ? (
                      <a
                        href={href}
                        className="block truncate text-sm font-medium hover:text-primary-glow"
                        {...(href.startsWith("http")
                          ? { target: "_blank", rel: "noreferrer" }
                          : {})}
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="truncate text-sm font-medium">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 rounded-2xl border border-border bg-surface p-6">
            {sent || mailtoOpened ? (
              <div
                role="status"
                className="flex h-full flex-col items-center justify-center py-12 text-center"
              >
                <CircleCheck className="size-12 text-success" />
                <h3 className="mt-4 text-xl font-semibold">
                  {sent ? "Message sent" : "Email draft ready"}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {sent
                    ? "Thanks for reaching out — your message has been received."
                    : "Your email app should open with the message ready. If it didn't, use the button below."}
                </p>
                {mailtoOpened && mailtoLink ? (
                  <Button asChild className="mt-6 bg-gradient-primary shadow-glow hover:opacity-90">
                    <a href={mailtoLink}>Open email app</a>
                  </Button>
                ) : null}
                <Button
                  variant="outline"
                  className={mailtoOpened ? "mt-2" : "mt-6"}
                  onClick={() => {
                    setMailtoLink(null);
                    mutation.reset();
                  }}
                >
                  {sent ? "Send another message" : "Write another message"}
                </Button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" name="name" autoComplete="name" maxLength={120} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    maxLength={254}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" name="message" rows={5} maxLength={4000} required />
                </div>
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input id="website" name="website" tabIndex={-1} autoComplete="off" />
                </div>
                {error && (
                  <p role="alert" className="text-sm text-destructive">
                    {error}
                  </p>
                )}
                <Button
                  type="submit"
                  size="lg"
                  disabled={mutation.isPending}
                  className="w-full bg-gradient-primary shadow-glow hover:opacity-90"
                >
                  <Send /> {mutation.isPending ? "Sending…" : "Send Message"}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl items-center justify-center px-5 py-8 text-sm text-muted-foreground">
        <div className="flex items-center gap-3">
          <LogoMark />
          <span>© {new Date().getFullYear()} Harith Darwish. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
