import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { BRAND, JOURNEY_SLIDES } from "@/data/weddings";
import { useSwipeAndSweep } from "@/lib/use-interactive-media";
import { cn } from "@/lib/utils";
import { PostActions, PostHeader } from "./post-actions";

interface JourneyCarouselProps {
  onEnquire: () => void;
}

export function JourneyCarousel({ onEnquire }: JourneyCarouselProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const slide = JOURNEY_SLIDES[stepIndex];
  const progress = ((stepIndex + 1) / JOURNEY_SLIDES.length) * 100;

  const goTo = (nextIdx: number) => {
    setDirection(nextIdx >= stepIndex ? 1 : -1);
    setStepIndex(nextIdx);
  };

  const prev = () => {
    if (stepIndex > 0) goTo(stepIndex - 1);
  };

  const next = () => {
    if (stepIndex < JOURNEY_SLIDES.length - 1) goTo(stepIndex + 1);
  };

  const { bind, imageStyle, sheenStyle, isDragging } = useSwipeAndSweep({
    onNext: next,
    onPrev: prev,
  });

  return (
    <article className="border-b border-border/60 bg-background shadow-sm mb-2">
      <PostHeader subtitle="Our Process · From First Hello To Forever." />

      <div
        className={cn(
          "relative select-none overflow-hidden text-white bg-black touch-pan-y",
          isDragging ? "cursor-grabbing" : "cursor-grab"
        )}
        style={{ aspectRatio: "4 / 5" }}
        {...bind}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={slide.step}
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
              "linear-gradient(to bottom, rgba(36,5,8,0.72) 0%, rgba(36,5,8,0.28) 38%, rgba(36,5,8,0.72) 68%, rgba(36,5,8,0.95) 100%)",
          }}
        />

        <div className="absolute top-0 left-0 right-0 h-0.5 bg-white/15 z-20">
          <div
            className="h-full bg-[#f6f3e4] transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="relative z-20 h-full flex flex-col justify-between p-6">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-xs tracking-widest text-[#f6f3e4]">
              STEP {slide.step} / 0{JOURNEY_SLIDES.length}
            </span>
            {slide.highlight && (
              <span className="text-[10px] uppercase tracking-[0.18em] px-2.5 py-1 rounded-full bg-black/35 border border-[#f6f3e4]/25 text-[#f6f3e4]">
                {slide.highlight}
              </span>
            )}
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-amber-200 mb-1">
                {slide.eyebrow}
              </p>
              <h2 className="text-3xl font-serif font-semibold leading-snug">
                {slide.title}
              </h2>
            </div>

            <p className="text-sm text-white/85 leading-relaxed">{slide.description}</p>

            <div className="flex items-center justify-between pt-2">
              <div className="flex gap-1.5">
                {JOURNEY_SLIDES.map((s, idx) => (
                  <button
                    key={s.step}
                    type="button"
                    onClick={() => goTo(idx)}
                    aria-label={`Go to step ${s.step}`}
                    className={cn(
                      "h-1.5 rounded-full transition-all cursor-pointer",
                      idx === stepIndex ? "w-5 bg-[#f6f3e4]" : "w-1.5 bg-white/40"
                    )}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={prev}
                  disabled={stepIndex === 0}
                  aria-label="Previous step"
                  className="w-8 h-8 rounded-full border border-white/25 bg-black/40 flex items-center justify-center disabled:opacity-35 hover:bg-white/15 cursor-pointer"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={next}
                  disabled={stepIndex === JOURNEY_SLIDES.length - 1}
                  aria-label="Next step"
                  className="w-8 h-8 rounded-full border border-white/25 bg-black/40 flex items-center justify-center disabled:opacity-35 hover:bg-white/15 cursor-pointer"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <PostActions
        shareTitle={`${BRAND.name} — From First Hello To Forever`}
        shareText="Beautifully Planned. Effortlessly Celebrated — discover our 4-step wedding process at RP Weddings."
        onEnquire={onEnquire}
      />

      <div className="px-4 pb-5">
        <p className="text-sm text-muted-foreground leading-relaxed">
          <span className="font-semibold text-foreground">
            Beautifully Planned. Effortlessly Celebrated.
          </span>{" "}
          Swipe or drag through our four thoughtful stages — from our very first conversation to
          celebrating forever.
        </p>
      </div>
    </article>
  );
}
