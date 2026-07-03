import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import {
  countProjectsInCategory,
  getVisibleCategories,
  siteContent,
  type Category,
} from "@/data/admin-config";

export function RecentProjects() {
  const cats = getVisibleCategories();
  const { workSection } = siteContent;
  const count = countProjectsInCategory;

  const [big, top, bottom, wide] = [cats[0], cats[1], cats[2], cats[3]];

  return (
    <section id="work" className="py-16 md:py-24 scroll-mt-24">
      <div className="mb-10">
        <p className="mb-3 flex items-center gap-2 text-xs font-bold tracking-[0.3em] text-[color:var(--brand)]">
          <span>◆</span> {workSection.eyebrow}
        </p>
        <h2 className="text-4xl font-bold md:text-6xl">
          {workSection.title}{" "}
          <span className="bg-gradient-to-r from-[color:var(--brand)] via-primary to-[color:var(--brand-soft)] bg-clip-text text-transparent">
            {workSection.titleHighlight}
          </span>
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:grid-rows-[minmax(320px,auto)_minmax(320px,auto)]">
        {big && <BentoCard c={big} count={count(big.slug)} className="md:row-span-2" />}
        {top && <BentoCard c={top} count={count(top.slug)} compact />}
        {bottom && <BentoCard c={bottom} count={count(bottom.slug)} compact />}
        {wide && <BentoCard c={wide} count={count(wide.slug)} className="md:col-span-2" />}
      </div>
    </section>
  );
}

function BentoCard({
  c,
  count,
  className = "",
  compact = false,
}: {
  c: Category;
  count: number;
  className?: string;
  compact?: boolean;
}) {
  return (
    <Link
      to="/work/$category"
      params={{ category: c.slug }}
      className={`group relative flex min-h-[280px] flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#0d0e1a] p-6 transition-smooth hover:border-[color:var(--brand)]/60 md:p-8 ${className}`}
    >
      {c.cover_url && (
        <img
          src={c.cover_url}
          alt=""
          loading="lazy"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-40 transition-smooth duration-700 group-hover:scale-105"
        />
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />

      <div className="relative flex items-start justify-between">
        <p className="text-[10px] font-bold tracking-[0.3em] text-white/70">
          {c.num} / {c.label}
        </p>
        <span className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/[0.06] text-white transition-smooth group-hover:bg-white group-hover:text-black">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>

      <div className="relative">
        <h3
          className={`font-bold text-white ${compact ? "text-2xl md:text-3xl" : "text-3xl md:text-5xl"}`}
        >
          {c.title}
        </h3>
        {c.description && (
          <p className="mt-2 max-w-md font-mono text-xs leading-relaxed text-white/70 md:text-sm">
            {c.description}
          </p>
        )}
        <p className="mt-4 text-[10px] font-bold tracking-[0.3em] text-white/80">
          VIEW {count} {count === 1 ? "WORK" : "WORKS"} <span className="ml-1">↗</span>
        </p>
      </div>
    </Link>
  );
}
