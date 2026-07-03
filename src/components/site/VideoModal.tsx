import { useEffect } from "react";
import { X, Monitor, Wand2, Clock, Play } from "lucide-react";
import type { Project } from "@/data/admin-config";

function isYouTube(url: string) {
  return /youtu\.?be/.test(url);
}
function isVimeo(url: string) {
  return /vimeo\.com/.test(url);
}
function toEmbed(url: string): string | null {
  const yt = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([^?&/]+)/);
  if (yt) return `https://www.youtube.com/embed/${yt[1]}?autoplay=1`;
  const vm = url.match(/vimeo\.com\/(\d+)/);
  if (vm) return `https://player.vimeo.com/video/${vm[1]}?autoplay=1`;
  return null;
}

export function VideoModal({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const url = project.video_url ?? "";
  const embedUrl = url && (isYouTube(url) || isVimeo(url)) ? toEmbed(url) : null;

  return (
    <div className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-black/85 p-4 backdrop-blur-sm animate-fade-in" onClick={onClose}>
      <div
        className="relative my-8 w-full max-w-5xl overflow-hidden rounded-2xl bg-[#0b0b0b] shadow-2xl animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 z-20 grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition-colors hover:bg-white/20"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Player */}
        <div className="relative aspect-video w-full bg-black">
          {embedUrl ? (
            <iframe
              src={embedUrl}
              title={project.title}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              className="h-full w-full"
            />
          ) : url ? (
            <video
              key={url}
              controls
              autoPlay
              src={url}
              poster={project.poster_url ?? undefined}
              className="h-full w-full bg-black"
            />
          ) : (
            <div
              className="relative grid h-full w-full place-items-center bg-cover bg-center"
              style={{ backgroundImage: project.poster_url ? `url(${project.poster_url})` : undefined }}
            >
              <div className="absolute inset-0 bg-black/60" />
              <div className="relative text-center text-white">
                <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-white/20 backdrop-blur">
                  <Play className="ml-1 h-6 w-6 fill-white" />
                </div>
                <p className="text-sm opacity-70">Video coming soon.</p>
              </div>
            </div>
          )}
        </div>

        {/* Description card — matches screenshot 1 */}
        <div className="bg-[#0b0b0b] px-6 py-7 text-white md:px-10 md:py-9">
          <div className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.3em] text-white/70">
            <span className="text-[color:var(--brand)]">◆</span> SELECTED WORK
          </div>
          <h3 className="text-2xl font-bold md:text-3xl">{project.title}</h3>
          {project.description && (
            <p className="mt-3 max-w-2xl text-sm text-white/70 md:text-base">{project.description}</p>
          )}

          <div className="my-6 h-px w-full bg-white/10" />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <MetaBlock icon={<Monitor className="h-4 w-4" />} label="Format" value={project.format || "—"} />
            <div>
              <div className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.3em] text-white/60">
                <Wand2 className="h-4 w-4 text-[color:var(--brand)]" /> Software
              </div>
              <div className="flex flex-wrap gap-2">
                {project.software.length ? project.software.map((s) => (
                  <span key={s} className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-xs">{s}</span>
                )) : <span className="text-xs text-white/50">—</span>}
              </div>
            </div>
            <MetaBlock icon={<Clock className="h-4 w-4" />} label="Delivery" value={project.delivery || "—"} />
          </div>
        </div>
      </div>
    </div>
  );
}

function MetaBlock({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div>
      <div className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.3em] text-white/60">
        <span className="text-[color:var(--brand)]">{icon}</span> {label}
      </div>
      <div className="text-sm text-white/90">{value}</div>
    </div>
  );
}