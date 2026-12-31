import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { BRAND, MICROCOPY, SERVICES } from "@/data/weddings";
import { useSwipeAndSweep } from "@/lib/use-interactive-media";
import { cn } from "@/lib/utils";
import { PostActions, PostHeader } from "./post-actions";

interface ServicesCardProps {
  onEnquire: (serviceLabel: string) => void;
}

export function ServicesCard({ onEnquire }: ServicesCardProps) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const service = SERVICES[index];
  const progress = ((index + 1) / SERVICES.length) * 100;

  const goTo = (nextIdx: number) => {
    setDirection(nextIdx >= index ? 1 : -1);
    setIndex(nextIdx);
  };

  const prev = () => {
    if (index > 0) goTo(index - 1);
  };

  const next = () => {
    if (index < SERVICES.length - 1) goTo(index + 1);
  };

  const { bind, imageStyle, sheenStyle, isDragging } = useSwipeAndSweep({
    onNext: next,
    onPrev: prev,
  });

  return (
    <article className="border-b border-border/60 bg-background shadow-sm mb-2">
      <PostHeader subtitle="Our Services · Every Detail. Beautifully Planned." />

      {/* Quick service switcher pills */}
      <div className="px-4 pb-3 overflow-x-auto scrollbar-hide">
        <div className="flex gap-1.5 w-max">
          {SERVICES.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => goTo(idx)}
              className={cn(
                "px-3 py-1 rounded-full text-[11px] tracking-wide border transition-all cursor-pointer whitespace-nowrap",
                idx === index
                  ? "bg-primary text-primary-foreground border-primary font-medium"
                  : "border-border/80 text-muted-foreground hover:text-foreground hover:border-foreground/40"
              )}
            >
              {item.number} · {item.title}
            </button>
          ))}
        </div>
      </div>

      <div
        className={cn(
          "relative bg-black overflow-hidden select-none touch-pan-y",
          isDragging ? "cursor-grabbing" : "cursor-grab"
        )}
        style={{ aspectRatio: "4 / 5" }}
        {...bind}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={service.id}
            initial={{ opacity: 0.35, x: direction * 36 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0.35, x: direction * -36 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <img
              src={service.image}
              alt={service.title}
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
              "linear-gradient(to bottom, rgba(0,0,0,0.42) 0%, rgba(0,0,0,0.14) 34%, rgba(36,5,8,0.78) 68%, rgba(36,5,8,0.95) 100%)",
          }}
        />

        {/* Progress indicator */}
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-white/15 z-20">
          <div
            className="h-full bg-[#f6f3e4] transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Top labels */}
        <div className="absolute top-3.5 left-4 right-4 z-20 flex items-center justify-between">
          <span className="text-[10px] uppercase tracking-[0.22em] px-2.5 py-1 rounded-full bg-black/45 backdrop-blur-xs border border-white/20 text-[#f6f3e4]">
            Service {service.number} / 0{SERVICES.length}
          </span>
          <span className="text-[10px] italic text-amber-200/95 bg-black/40 px-2.5 py-1 rounded-full">
            One vision. Endless possibilities.
          </span>
        </div>

        {/* Desktop & mobile prev/next */}
        <button
          type="button"
          onClick={prev}
          disabled={index === 0}
          aria-label="Previous service"
          className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/45 text-white flex items-center justify-center disabled:opacity-25 hover:bg-black/75 transition-colors cursor-pointer"
        >
          <ChevronLeft size={18} />
        </button>

        <button
          type="button"
          onClick={next}
          disabled={index === SERVICES.length - 1}
          aria-label="Next service"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/45 text-white flex items-center justify-center disabled:opacity-25 hover:bg-black/75 transition-colors cursor-pointer"
        >
          <ChevronRight size={18} />
        </button>

        {/* Bottom service overlay */}
        <div className="absolute inset-x-0 bottom-0 z-20 p-6 text-white space-y-3">
          <p className="text-[10px] uppercase tracking-[0.25em] text-amber-200 flex items-center gap-1.5">
            <Sparkles size={11} /> {service.tagline}
          </p>
          <h2 className="text-3xl font-serif font-semibold leading-tight">
            {service.title}
          </h2>
          <p className="text-xs sm:text-sm text-white/85 leading-relaxed max-w-md">
            {service.description}
          </p>
          <div className="pt-1 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onEnquire(service.title)}
              className="rounded-full bg-[#f6f3e4] text-[#811419] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] hover:bg-white transition-colors cursor-pointer"
            >
              Enquire · {service.title.split(" ")[0]}
            </button>
            <div className="flex items-center gap-1.5">
              {SERVICES.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goTo(idx)}
                  aria-label={`View ${item.title}`}
                  className={cn(
                    "h-1.5 rounded-full transition-all cursor-pointer",
                    idx === index ? "w-5 bg-[#f6f3e4]" : "w-1.5 bg-white/40 hover:bg-white/70"
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <PostActions
        shareTitle={`${BRAND.name} — ${service.title}`}
        shareText={`${service.title}: ${service.description}`}
        onEnquire={() => onEnquire(service.title)}
      />

      <div className="px-4 pb-5">
        <p className="text-sm text-muted-foreground leading-relaxed">
          <span className="font-semibold text-foreground">{MICROCOPY.services}</span> Drag left
          or right across our six signature services — from destination curation and bespoke
          décor to guest hospitality and seamless wedding coordination.
        </p>
      </div>
    </article>
  );
}
