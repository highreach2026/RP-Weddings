import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import { BRAND, DIFFERENCE_SLIDES, WHY_CHOOSE_POINTS } from "@/data/weddings";
import { useSwipeAndSweep } from "@/lib/use-interactive-media";
import { cn } from "@/lib/utils";
import { PostActions, PostHeader } from "./post-actions";

interface DifferenceCardProps {
  onBookAppointment: () => void;
}

export function DifferenceCard({ onBookAppointment }: DifferenceCardProps) {
  const [idx, setIdx] = useState(0);
  const [direction, setDirection] = useState(1);

  const slide = DIFFERENCE_SLIDES[idx];

  const goTo = (nextIdx: number) => {
    setDirection(nextIdx >= idx ? 1 : -1);
    setIdx(nextIdx);
  };

  const prev = () => {
    if (idx > 0) goTo(idx - 1);
  };

  const next = () => {
    if (idx < DIFFERENCE_SLIDES.length - 1) goTo(idx + 1);
  };

  const { bind, imageStyle, sheenStyle, isDragging } = useSwipeAndSweep({
    onNext: next,
    onPrev: prev,
  });

  return (
    <article className="border-b border-border/60 bg-background shadow-sm mb-2">
      <PostHeader subtitle="Why Choose Us · Thoughtfully Yours. Perfectly Planned." />

      <div
        className={cn(
          "relative overflow-hidden bg-neutral-950 text-white select-none touch-pan-y",
          isDragging ? "cursor-grabbing" : "cursor-grab"
        )}
        style={{ aspectRatio: "4 / 5" }}
        {...bind}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={slide.title}
            initial={{ opacity: 0.35, x: direction * 36 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0.35, x: direction * -36 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <img
              src={slide.image}
              alt={slide.title}
              draggable={false}
              style={imageStyle}
              className="w-full h-full object-cover opacity-70 will-change-transform"
            />
          </motion.div>
        </AnimatePresence>

        <div className="pointer-events-none absolute inset-0 z-10" style={sheenStyle} />

        <div
          className="absolute inset-0 z-10"
          style={{
            background:
              "linear-gradient(to bottom, rgba(36,5,8,0.4) 0%, rgba(36,5,8,0.45) 45%, rgba(36,5,8,0.94) 100%)",
          }}
        />

        <div className="absolute top-3 right-3 bg-black/50 text-[#f6f3e4] text-[10px] tracking-widest uppercase px-2 py-0.5 rounded-sm z-20">
          {idx + 1}/{DIFFERENCE_SLIDES.length}
        </div>

        <button
          type="button"
          onClick={prev}
          disabled={idx === 0}
          aria-label="Previous slide"
          className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/45 flex items-center justify-center disabled:opacity-25 hover:bg-black/75 cursor-pointer"
        >
          <ChevronLeft size={18} />
        </button>

        <button
          type="button"
          onClick={next}
          disabled={idx === DIFFERENCE_SLIDES.length - 1}
          aria-label="Next slide"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/45 flex items-center justify-center disabled:opacity-25 hover:bg-black/75 cursor-pointer"
        >
          <ChevronRight size={18} />
        </button>

        <div className="absolute inset-x-0 bottom-0 z-20 p-6 space-y-3 text-center">
          <p className="text-[10px] uppercase tracking-[0.25em] text-amber-200">
            {slide.eyebrow}
          </p>
          <h3 className="text-2xl sm:text-3xl font-serif font-semibold leading-snug">
            {slide.title}
          </h3>
          <p className="text-sm text-white/85 leading-relaxed max-w-md mx-auto">
            {slide.body}
          </p>

          {slide.isFinalCta && (
            <div className="pt-2">
              <button
                type="button"
                onClick={onBookAppointment}
                className="bg-[#f6f3e4] text-[#811419] text-[11px] font-semibold tracking-widest uppercase px-6 py-2.5 rounded-full hover:bg-white transition-colors cursor-pointer"
              >
                Plan Your Wedding
              </button>
            </div>
          )}

          <div className="flex justify-center gap-1.5 pt-2">
            {DIFFERENCE_SLIDES.map((_, sIdx) => (
              <button
                key={sIdx}
                type="button"
                onClick={() => goTo(sIdx)}
                aria-label={`Slide ${sIdx + 1}`}
                className={cn(
                  "rounded-full transition-all cursor-pointer",
                  sIdx === idx ? "w-5 h-1.5 bg-[#f6f3e4]" : "w-1.5 h-1.5 bg-white/40"
                )}
              />
            ))}
          </div>
        </div>
      </div>

      <PostActions
        shareTitle={`${BRAND.name} — Thoughtfully Yours. Perfectly Planned.`}
        shareText="Personalised celebrations, creative concepts, attention to every detail, and seamless execution."
        onEnquire={onBookAppointment}
      />

      <div className="px-4 pb-5 space-y-3">
        <div>
          <h2
            className="text-lg font-bold mb-1 leading-snug tracking-wide uppercase text-foreground"
            style={{ fontFamily: "var(--font-serif)", letterSpacing: "0.06em" }}
          >
            THOUGHTFULLY YOURS. PERFECTLY PLANNED.
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            The difference is in the details — thoughtful by nature, exceptional by design.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
          {WHY_CHOOSE_POINTS.map((point) => (
            <div
              key={point}
              className="flex items-center gap-2 rounded-lg border border-border/60 bg-secondary/45 px-3 py-2 text-xs text-foreground/95"
            >
              <Check size={13} className="text-primary shrink-0" />
              <span>{point}</span>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}
