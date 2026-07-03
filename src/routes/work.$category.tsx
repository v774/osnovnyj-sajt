import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowUpRight, Play } from "lucide-react";
import {
  getCategoryBySlug,
  getProjectsByCategory,
  getVisibleCategories,
  siteContent,
  type Project,
} from "@/data/admin-config";
import { VideoModal } from "@/components/site/VideoModal";

export const Route = createFileRoute("/work/$category")({
  component: CategoryPage,
});

function CategoryPage() {
  const { category } = Route.useParams();
  const cats = getVisibleCategories();
  const projects = getProjectsByCategory(category);
  const [playing, setPlaying] = useState<Project | null>(null);

  const cat = getCategoryBySlug(category);
  if (!cat) throw notFound();

  useEffect(() => {
    document.title = `${cat.title} — ${siteContent.meta.siteName}`;
  }, [cat.title]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium transition-smooth hover:bg-secondary"
          >
            <ArrowLeft className="h-4 w-4" /> Back
          </Link>
          <Link to="/" className="flex items-center gap-2 font-bold">
            <span className="grid h-8 w-8 place-items-center rounded-md bg-brand text-primary-foreground text-sm">
              {siteContent.branding.initials}
            </span>
            <span className="hidden sm:inline">{siteContent.branding.name}</span>
          </Link>
          <a
            href="/#contact"
            className="hidden items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-smooth hover:scale-[1.03] md:inline-flex"
          >
            LET'S TALK <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 pb-20 md:px-8">
        <section className="py-12 md:py-20">
          <p className="mb-4 text-xs font-bold tracking-[0.3em] text-muted-foreground">
            {cat.num} / {cat.label}
          </p>
          <h1 className="text-5xl font-bold leading-[1] md:text-7xl">
            <span className="bg-gradient-to-r from-[color:var(--brand)] via-primary to-[color:var(--brand-soft)] bg-clip-text text-transparent">
              {cat.title}
            </span>
          </h1>
          {cat.description && (
            <p className="mt-4 max-w-2xl text-sm text-muted-foreground md:text-base">{cat.description}</p>
          )}
        </section>

        {projects.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border p-12 text-center text-sm text-muted-foreground">
            No projects in this category yet.
          </div>
        ) : (
          <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <ProjectCard key={p.id} p={p} onOpen={() => setPlaying(p)} />
            ))}
          </section>
        )}

        <section className="mt-16 border-t border-border pt-8">
          <p className="mb-4 text-xs font-bold tracking-[0.3em] text-muted-foreground">● CATEGORIES</p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {cats.map((c) => {
              const isActive = c.slug === category;
              return (
                <Link
                  key={c.id}
                  to="/work/$category"
                  params={{ category: c.slug }}
                  className={`block rounded-2xl border p-4 transition-smooth ${
                    isActive ? "border-brand bg-brand/10" : "border-border bg-surface hover:border-brand/60"
                  }`}
                >
                  <div className="mb-2 text-[10px] font-bold tracking-widest text-muted-foreground">
                    {c.num} / {c.label}
                  </div>
                  <div className={`text-sm font-semibold ${isActive ? "text-brand" : ""}`}>{c.title}</div>
                </Link>
              );
            })}
          </div>
        </section>
      </main>

      {playing && <VideoModal project={playing} onClose={() => setPlaying(null)} />}
    </div>
  );
}

function ProjectCard({ p, onOpen }: { p: Project; onOpen: () => void }) {
  const [wRaw, hRaw] = (p.aspect_ratio || "16/9").split("/");
  const aspect = wRaw && hRaw ? `${wRaw} / ${hRaw}` : "16 / 9";
  const style: React.CSSProperties = { aspectRatio: aspect };
  if (p.width) style.maxWidth = `${p.width}px`;

  return (
    <button
      onClick={onOpen}
      className="group overflow-hidden rounded-2xl border border-border bg-surface text-left transition-smooth hover:border-brand"
    >
      <div className="relative overflow-hidden" style={style}>
        {p.poster_url ? (
          <img
            src={p.poster_url}
            alt={p.title}
            loading="lazy"
            className="h-full w-full object-cover transition-smooth duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="grid h-full w-full place-items-center bg-black/40 text-xs text-muted-foreground">
            No preview
          </div>
        )}
        <div className="absolute inset-0 bg-black/20 opacity-0 transition-smooth group-hover:opacity-100" />
        <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-xs font-semibold text-black opacity-0 shadow-lg transition-smooth group-hover:opacity-100">
          <Play className="h-3 w-3 fill-current" /> Watch
        </div>
      </div>
      <div className="p-4">
        {p.tags.length > 0 && (
          <div className="mb-1 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
            {p.tags.join(" · ")}
          </div>
        )}
        <div className="text-sm font-semibold">{p.title}</div>
        {p.description && (
          <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{p.description}</p>
        )}
      </div>
    </button>
  );
}
