import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Play,
  ArrowRight,
  ArrowUpRight,
  Moon,
  Sun,
  Instagram,
  Mail,
  Plus,
  Minus,
  X,
  Loader2,
  Check,
  Asterisk,
} from "lucide-react";
import { RecentProjects } from "@/components/site/RecentProjects";
import { siteContent } from "@/data/admin-config";
import { SiteIcon } from "@/lib/icons";

export const Route = createFileRoute("/")({
  component: Index,
});

function useTheme() {
  const [theme, setTheme] = useState<"light" | "dark">(siteContent.theme.defaultMode);
  useEffect(() => {
    const initial = document.documentElement.classList.contains("dark") ? "dark" : "light";
    setTheme(initial);
  }, []);
  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };
  return { theme, toggle };
}

function Index() {
  const { theme, toggle } = useTheme();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showreelOpen, setShowreelOpen] = useState(false);

  const {
    branding,
    hero,
    assets,
    navigation,
    marquee,
    trustedBy,
    servicesSection,
    processSection,
    testimonialsSection,
    aboutSection,
    faqSection,
    contactSection,
    footer,
  } = siteContent;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <ShowreelModal
        open={showreelOpen}
        onClose={() => setShowreelOpen(false)}
        src={hero.showreelUrl ?? undefined}
      />

      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur transition-smooth">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
          <a href="#top" className="flex items-center gap-2 font-bold tracking-tight transition-smooth hover:opacity-80">
            <span className="grid h-8 w-8 place-items-center rounded-md bg-brand text-primary-foreground text-sm">
              {branding.initials}
            </span>
            <span className="hidden sm:inline">{branding.name}</span>
          </a>
          <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
            {navigation.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="text-muted-foreground transition-smooth hover:text-foreground"
              >
                {n.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button
              onClick={toggle}
              aria-label="Toggle theme"
              className="grid h-10 w-10 place-items-center rounded-full border border-border transition-smooth hover:bg-secondary"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <a
              href="#contact"
              className="hidden items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-smooth hover:scale-[1.03] md:inline-flex"
            >
              LET'S TALK <ArrowUpRight className="h-4 w-4" />
            </a>
            <button
              className="md:hidden grid h-10 w-10 place-items-center rounded-full border border-border transition-smooth"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menu"
            >
              {mobileOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            </button>
          </div>
        </div>
        <div
          className={`overflow-hidden border-t border-border transition-smooth md:hidden ${mobileOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0 border-transparent"}`}
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4">
            {navigation.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-2 py-3 text-sm font-medium transition-smooth hover:bg-secondary"
              >
                {n.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-semibold text-primary-foreground transition-smooth hover:scale-[1.02]"
            >
              LET'S TALK <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-7xl px-5 md:px-8">
        <section className="grid grid-cols-1 items-center gap-10 py-14 md:grid-cols-2 md:py-24">
          <div className="animate-fade-up">
            <p className="mb-5 text-xs font-bold tracking-[0.25em] text-brand">{hero.eyebrow}</p>
            <h1 className="text-4xl font-bold leading-[1.05] sm:text-5xl md:text-6xl lg:text-7xl">
              {hero.title}
            </h1>
            <p className="mt-6 max-w-md text-base text-muted-foreground">{hero.subtitle}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                onClick={() => setShowreelOpen(true)}
                className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-primary-foreground transition-smooth hover:scale-[1.03]"
              >
                <Play className="h-4 w-4 fill-current" /> {hero.ctaPrimary}
                <span className="ml-1 grid h-6 w-6 place-items-center rounded-full bg-primary-foreground/20">
                  <ArrowRight className="h-3 w-3" />
                </span>
              </button>
              <a
                href="#work"
                className="inline-flex items-center gap-2 text-sm font-semibold transition-smooth hover:text-brand"
              >
                {hero.ctaSecondary} <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
          <div className="relative aspect-square w-full animate-fade-up animation-delay-150">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-brand-soft/60 to-transparent blur-3xl" />
            <img
              src={assets.heroShape}
              alt="Motion sculpture"
              width={1024}
              height={1024}
              className="relative h-full w-full object-contain"
            />
            <button
              onClick={() => setShowreelOpen(true)}
              aria-label="Play showreel"
              className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-background/95 shadow-2xl backdrop-blur transition-smooth hover:scale-110"
            >
              <Play className="ml-1 h-6 w-6 fill-brand text-brand" />
            </button>
          </div>
        </section>
      </main>

      <section aria-label="Specialties" className="border-y border-border bg-surface py-5 overflow-hidden">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap text-lg font-bold tracking-wider text-muted-foreground sm:text-xl md:text-2xl">
          {[...marquee, ...marquee, ...marquee, ...marquee].map((t, i) => (
            <span key={i} className="flex items-center gap-10">
              <span className={i % 2 === 0 ? "text-foreground" : ""}>{t}</span>
              <Asterisk className="h-4 w-4 text-brand" />
            </span>
          ))}
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-5 md:px-8">
        <section className="border-b border-border py-8">
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4 text-lg font-semibold text-muted-foreground md:justify-between">
            <span className="text-xs font-bold tracking-[0.25em]">{trustedBy.label}</span>
            {trustedBy.brands.map((b) => (
              <span key={b} className="opacity-70 transition-smooth hover:opacity-100">
                {b}
              </span>
            ))}
          </div>
        </section>

        <RecentProjects />

        <section id="services" className="scroll-mt-24 border-t border-border py-16 md:py-24">
          <p className="mb-2 text-xs font-bold tracking-[0.25em] text-brand">{servicesSection.eyebrow}</p>
          <h2 className="mb-10 text-3xl font-bold md:text-4xl">{servicesSection.title}</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
            {servicesSection.items.map((s) => (
              <div
                key={s.title}
                className="rounded-2xl border border-border bg-surface p-6 transition-smooth hover:border-brand hover:-translate-y-0.5"
              >
                <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-brand/10 text-brand">
                  <SiteIcon name={s.icon} className="h-5 w-5" />
                </div>
                <h3 className="mb-2 text-sm font-bold uppercase tracking-wide">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="process" className="scroll-mt-24 border-t border-border py-16 md:py-24">
          <p className="mb-2 text-xs font-bold tracking-[0.25em] text-brand">{processSection.eyebrow}</p>
          <h2 className="mb-12 text-3xl font-bold md:text-4xl">{processSection.title}</h2>
          <div className="relative grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4">
            <div className="pointer-events-none absolute left-0 right-0 top-8 hidden h-px bg-border md:block" />
            {processSection.steps.map((p, i) => (
              <div key={p.title} className="relative text-center transition-smooth hover:-translate-y-1">
                <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full border-2 border-brand bg-background text-brand">
                  <SiteIcon name={p.icon} className="h-6 w-6" />
                </div>
                <div className="mb-2 text-xs font-bold text-brand">0{i + 1}</div>
                <h3 className="mb-2 text-sm font-bold uppercase tracking-wide">{p.title}</h3>
                <p className="mx-auto max-w-[16rem] text-sm text-muted-foreground">{p.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-t border-border py-16 md:py-24">
          <p className="mb-2 text-xs font-bold tracking-[0.25em] text-brand">{testimonialsSection.eyebrow}</p>
          <h2 className="mb-10 text-3xl font-bold md:text-4xl">{testimonialsSection.title}</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {testimonialsSection.items.map((t) => (
              <div
                key={t.name}
                className="rounded-2xl border border-border bg-surface p-6 transition-smooth hover:border-brand/40 hover:-translate-y-0.5"
              >
                <div className="mb-4 text-4xl leading-none text-brand">&ldquo;</div>
                <p className="mb-6 text-sm leading-relaxed">{t.quote}</p>
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-full bg-brand/20 text-sm font-bold text-brand">
                    {t.name[0]}
                  </div>
                  <div>
                    <div className="text-sm font-semibold">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="scroll-mt-24 border-t border-border py-16 md:py-24">
          <p className="mb-8 text-xs font-bold tracking-[0.25em] text-brand">{aboutSection.eyebrow}</p>
          <div className="grid grid-cols-1 gap-10 md:grid-cols-[280px_1fr_auto]">
            <div className="overflow-hidden rounded-2xl bg-surface">
              <img
                src={assets.portrait}
                alt={assets.portraitAlt}
                width={768}
                height={896}
                loading="lazy"
                className="h-full w-full object-cover transition-smooth duration-700 hover:scale-[1.02]"
              />
            </div>
            <div>
              <h2 className="text-2xl font-bold md:text-3xl">{aboutSection.heading}</h2>
              {aboutSection.paragraphs.map((para, i) => (
                <p key={i} className={`text-muted-foreground ${i === 0 ? "mt-5" : "mt-3"}`}>
                  {para}
                </p>
              ))}
              <a
                href="#contact"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-primary-foreground transition-smooth hover:scale-[1.03]"
              >
                {aboutSection.cta} <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
            <div className="flex flex-row justify-around gap-6 md:flex-col md:justify-start">
              {aboutSection.stats.map((s) => (
                <div key={s.label} className="flex items-center gap-3">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand">
                    <SiteIcon name={s.icon} className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xl font-bold">{s.value}</div>
                    <div className="text-xs text-muted-foreground">{s.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-border py-16 md:py-24">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-[1fr_2fr]">
            <div>
              <p className="mb-2 text-xs font-bold tracking-[0.25em] text-brand">{faqSection.eyebrow}</p>
              <h2 className="text-3xl font-bold md:text-4xl">{faqSection.title}</h2>
            </div>
            <div className="divide-y divide-border border-y border-border">
              {faqSection.items.map((f, i) => (
                <div key={f.question}>
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left text-sm font-semibold transition-smooth hover:text-brand"
                  >
                    <span>{f.question}</span>
                    <span className="transition-smooth" style={{ transform: openFaq === i ? "rotate(180deg)" : "rotate(0deg)" }}>
                      {openFaq === i ? <Minus className="h-4 w-4 shrink-0" /> : <Plus className="h-4 w-4 shrink-0" />}
                    </span>
                  </button>
                  <div className={`faq-answer ${openFaq === i ? "faq-answer--open" : ""}`}>
                    <div className="faq-answer-inner">
                      <p className="pb-5 text-sm text-muted-foreground">{f.answer}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ContactSection />
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 py-8 md:flex-row md:px-8">
          <div className="flex items-center gap-2 font-bold">
            <span className="grid h-8 w-8 place-items-center rounded-md bg-brand text-primary-foreground text-sm">
              {branding.initials}
            </span>
            <span>{branding.name}</span>
          </div>
          <div className="flex items-center gap-5 text-muted-foreground">
            {footer.social.map((s) =>
              s.platform === "behance" ? (
                <a
                  key={s.platform}
                  href={s.href}
                  aria-label={s.label}
                  className="font-bold transition-smooth hover:text-foreground"
                >
                  Bē
                </a>
              ) : s.platform === "email" ? (
                <a
                  key={s.platform}
                  href={s.href}
                  aria-label={s.label}
                  className="transition-smooth hover:text-foreground"
                >
                  <Mail className="h-5 w-5" />
                </a>
              ) : (
                <a
                  key={s.platform}
                  href={s.href}
                  aria-label={s.label}
                  className="transition-smooth hover:text-foreground"
                >
                  <Instagram className="h-5 w-5" />
                </a>
              ),
            )}
          </div>
          <div className="text-xs text-muted-foreground">{siteContent.meta.copyright}</div>
        </div>
      </footer>
    </div>
  );
}

function ShowreelModal({ open, onClose, src }: { open: boolean; onClose: () => void; src?: string }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;
  const yt = src?.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([^?&/]+)/);
  const vm = src?.match(/vimeo\.com\/(\d+)/);
  const embed = yt
    ? `https://www.youtube.com/embed/${yt[1]}?autoplay=1`
    : vm
      ? `https://player.vimeo.com/video/${vm[1]}?autoplay=1`
      : null;

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-black/80 p-4 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative aspect-video w-full max-w-5xl overflow-hidden rounded-2xl bg-black shadow-2xl animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition-smooth hover:bg-white/20"
        >
          <X className="h-5 w-5" />
        </button>
        {embed ? (
          <iframe
            src={embed}
            title="Showreel"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            className="h-full w-full"
          />
        ) : src ? (
          <video controls autoPlay src={src} className="h-full w-full bg-black" />
        ) : (
          <div className="grid h-full place-items-center text-center text-sm text-white/60">
            Add a showreel URL in admin-config.ts
          </div>
        )}
      </div>
    </div>
  );
}

function ContactSection() {
  const { contactSection } = siteContent;
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    setTimeout(() => setStatus("sent"), 900);
  };

  return (
    <section id="contact" className="scroll-mt-24 py-16 md:py-24">
      <div className="grid grid-cols-1 gap-10 rounded-3xl bg-brand p-6 text-primary-foreground md:grid-cols-2 md:p-12">
        <div>
          <p className="mb-2 text-xs font-bold tracking-[0.25em] opacity-70">{contactSection.eyebrow}</p>
          <h2 className="text-3xl font-bold leading-tight md:text-5xl">{contactSection.title}</h2>
          <p className="mt-4 max-w-md text-sm opacity-80">{contactSection.description}</p>
          <div className="mt-8 space-y-2 text-sm opacity-80">
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4" /> {contactSection.email}
            </div>
            <div className="flex items-center gap-2">
              <Instagram className="h-4 w-4" /> {contactSection.instagram}
            </div>
          </div>
        </div>
        <form onSubmit={onSubmit} className="rounded-2xl bg-background p-6 text-foreground md:p-8">
          {status === "sent" ? (
            <div className="grid place-items-center py-16 text-center animate-fade-in">
              <div className="mb-4 grid h-14 w-14 place-items-center rounded-full bg-brand/15 text-brand">
                <Check className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold">{contactSection.successTitle}</h3>
              <p className="mt-2 max-w-xs text-sm text-muted-foreground">{contactSection.successMessage}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="Name" name="name" required placeholder="Your name" />
                <Field label="Email" name="email" type="email" required placeholder="you@example.com" />
              </div>
              <Field label="Company" name="company" placeholder="Optional" />
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Project type
                </label>
                <select
                  name="type"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition-smooth focus:border-brand"
                >
                  {contactSection.projectTypes.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Message
                </label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  placeholder="Tell me about your project…"
                  className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition-smooth focus:border-brand"
                />
              </div>
              <button
                type="submit"
                disabled={status === "sending"}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-primary-foreground transition-smooth hover:scale-[1.02] disabled:opacity-70"
              >
                {status === "sending" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> SENDING…
                  </>
                ) : (
                  <>
                    {contactSection.submitLabel} <ArrowUpRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
        {required && <span className="ml-1 text-brand">*</span>}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none placeholder:text-muted-foreground/60 transition-smooth focus:border-brand"
      />
    </div>
  );
}
