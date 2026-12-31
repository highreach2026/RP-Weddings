import { useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { GALLERY_ITEMS, MICROCOPY } from "@/data/weddings";

const CATEGORIES = [
  "All",
  "Crimson & Gold",
  "Cakolas Pavilion",
  "Ramada Mehendi",
  "Pastel & Details",
] as const;

export default function Gallery() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const items = GALLERY_ITEMS.filter(
    (item) => category === "All" || item.category === category
  );

  const activePhoto = lightboxIdx !== null ? items[lightboxIdx] : null;

  const handlePrev = () => {
    setLightboxIdx((i) => (i !== null ? Math.max(0, i - 1) : null));
  };

  const handleNext = () => {
    setLightboxIdx((i) => (i !== null ? Math.min(items.length - 1, i + 1) : null));
  };

  return (
    <PageShell>
      {({ openAppointment }) => (
        <div className="px-4 py-6 space-y-6">
          <div className="space-y-1">
            <p className="text-[10px] uppercase tracking-[0.24em] text-primary">
              {MICROCOPY.gallery}
            </p>
            <h1 className="text-3xl font-serif font-semibold text-foreground">
              Moments Worth Remembering.
            </h1>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Every picture tells a beautiful story. Every celebration leaves a lasting impression.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => {
                  setCategory(option);
                  setLightboxIdx(null);
                }}
                className={`px-4 py-1.5 rounded-full text-xs uppercase tracking-wider border transition-colors cursor-pointer ${
                  category === option
                    ? "bg-primary text-primary-foreground border-primary font-medium"
                    : "border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {option}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group relative aspect-[4/5] rounded-lg overflow-hidden bg-muted text-left cursor-pointer border border-border/40"
              >
                <img
                  src={item.url}
                  alt={item.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                <div className="absolute bottom-2.5 left-2.5 right-2.5 text-white">
                  <p className="text-[10px] uppercase tracking-wider text-amber-200">
                    {item.category}
                  </p>
                  <p className="text-xs font-serif font-medium leading-tight mt-0.5">
                    {item.title}
                  </p>
                </div>
              </button>
            ))}
          </div>

          <div className="rounded-xl border border-border bg-secondary/40 p-5 text-center space-y-3">
            <p className="text-[10px] uppercase tracking-[0.22em] text-primary">
              A Glimpse Of Forever.
            </p>
            <h3 className="text-xl font-serif font-semibold">
              Let&apos;s Create Your Forever.
            </h3>
            <p className="text-xs text-muted-foreground max-w-sm mx-auto">
              Share your vision, preferred destination, and season to receive a bespoke lookbook
              curated around your love story.
            </p>
            <button
              type="button"
              onClick={() => openAppointment("Custom Wedding Lookbook")}
              className="rounded-full bg-primary text-primary-foreground px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] hover:opacity-90 cursor-pointer"
            >
              Let&apos;s Plan Your Wedding
            </button>
          </div>

          {activePhoto && lightboxIdx !== null && (
            <div
              className="fixed inset-0 z-50 bg-black/92 flex items-center justify-center p-4"
              onClick={() => setLightboxIdx(null)}
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close photo"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-white/25 cursor-pointer"
              >
                <X size={18} />
              </button>

              {lightboxIdx > 0 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePrev();
                  }}
                  aria-label="Previous photo"
                  className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-white/25 cursor-pointer"
                >
                  <ChevronLeft size={20} />
                </button>
              )}

              {lightboxIdx < items.length - 1 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNext();
                  }}
                  aria-label="Next photo"
                  className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-white/25 cursor-pointer"
                >
                  <ChevronRight size={20} />
                </button>
              )}

              <div
                className="max-w-md w-full space-y-3"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={activePhoto.url}
                  alt={activePhoto.alt}
                  className="w-full max-h-[76vh] object-contain rounded-lg"
                />
                <div className="text-center space-y-1">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-amber-200">
                    {activePhoto.category} · {lightboxIdx + 1}/{items.length}
                  </p>
                  <p className="text-sm font-serif text-white/95">
                    {activePhoto.caption}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </PageShell>
  );
}
