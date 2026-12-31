import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { BRAND, TESTIMONIAL_SLIDES } from "@/data/weddings";
import { useSwipeAndSweep } from "@/lib/use-interactive-media";
import { cn } from "@/lib/utils";
import { PostActions, PostHeader } from "./post-actions";

interface SocialProofHookCardProps {
  onEnquire: () => void;
}

export function SocialProofHookCard({ onEnquire }: SocialProofHookCardProps) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const slide = TESTIMONIAL_SLIDES[index];
  const progressPct = ((index + 1) / TESTIMONIAL_SLIDES.length) * 100;

  const goTo = (nextIdx: number) => {
    setDirection(nextIdx >= index ? 1 : -1);
    setIndex(nextIdx);
  };

  const prev = () => {
    if (index > 0) goTo(index - 1);
  };

  const next = () => {
    if (index < TESTIMONIAL_SLIDES.length - 1) goTo(index + 1);
  };

  const { bind, imageStyle, sheenStyle, isDragging } = useSwipeAndSweep({
    onNext: next,
    onPrev: prev,
  });

  return (
    <article className="border-b border-border/60 bg-background shadow-sm mb-2">
      <PostHeader subtitle="Words That Stay With Us." />

      <div
        className={cn(
          "relative select-none overflow-hidden bg-neutral-950 text-white touch-pan-y",
          isDragging ? "cursor-grabbing" : "cursor-grab"
        )}
        style={{ aspectRatio: "4 / 5" }}
        {...bind}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={slide.id}
            initial={{ opacity: 0.35, x: direction * 36 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0.35, x: direction * -36 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <img
              src={slide.image}
              alt={slide.couple}
              draggable={false}
              style={imageStyle}
              className="w-full h-full object-cover will-change-transform"
            />
          </motion.div>
        </AnimatePresence>

        <div className="pointer-events-none absolute inset-0 z-10" style={sheenStyle} />

        <div
          className="absolute inset-0 z-10"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.18) 35%, rgba(36,5,8,0.8) 72%, rgba(36,5,8,0.96) 100%)",
          }}
        />

        {/* Top progress bar */}
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-white/15 z-20">
          <div
            className="h-full bg-[#f6f3e4] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Top label + count */}
        <div className="absolute top-3 left-4 right-4 z-20 flex items-center justify-between">
          <span className="text-[10px] uppercase tracking-[0.22em] text-[#f6f3e4]/90 bg-black/45 px-2.5 py-0.5 rounded-full">
            Testimonials
          </span>
          <div className="rounded-sm bg-black/50 px-2 py-0.5 text-[10px] tracking-widest uppercase text-white/90">
            {index + 1}/{TESTIMONIAL_SLIDES.length}
          </div>
        </div>

        {/* Quote content */}
        <div className="absolute inset-x-0 bottom-0 z-20 p-6 space-y-3">
          <Quote className="w-7 h-7 text-[#f6f3e4]/80" />
          <p className="text-lg sm:text-xl font-serif italic leading-relaxed text-white">
            “{slide.quote}”
          </p>
          <div className="pt-2 border-t border-white/15 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold tracking-wide text-[#f6f3e4]">
                {slide.couple}
              </p>
              <p className="text-xs text-white/75">
                {slide.venue} · {slide.origin}
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={prev}
                disabled={index === 0}
                aria-label="Previous couple review"
                className="w-8 h-8 rounded-full border border-white/25 bg-black/40 flex items-center justify-center disabled:opacity-35 hover:bg-white/15 cursor-pointer"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={next}
                disabled={index === TESTIMONIAL_SLIDES.length - 1}
                aria-label="Next couple review"
                className="w-8 h-8 rounded-full border border-white/25 bg-black/40 flex items-center justify-center disabled:opacity-35 hover:bg-white/15 cursor-pointer"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <PostActions
        shareTitle={`${BRAND.name} — Words That Stay With Us`}
        shareText={`"${slide.quote}" — ${slide.couple}`}
        onEnquire={onEnquire}
      />

      <div className="px-4 pb-5">
        <p className="text-sm text-muted-foreground leading-relaxed">
          <span className="font-semibold text-foreground">Words That Stay With Us.</span> The
          most beautiful celebrations are remembered through the people who experienced them.
        </p>
      </div>
    </article>
  );
}
