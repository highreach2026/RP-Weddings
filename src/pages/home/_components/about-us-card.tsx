import { ArrowRight } from "lucide-react";
import { ABOUT_CONTENT, BRAND } from "@/data/weddings";
import { useSwipeAndSweep } from "@/lib/use-interactive-media";
import { PostActions, PostHeader } from "./post-actions";

interface AboutUsCardProps {
  onPlanClick: () => void;
}

export function AboutUsCard({ onPlanClick }: AboutUsCardProps) {
  const { bind, imageStyle, sheenStyle } = useSwipeAndSweep({
    onNext: () => {},
    onPrev: () => {},
  });

  return (
    <article className="border-b border-border/60 bg-background shadow-sm mb-2">
      <PostHeader subtitle={ABOUT_CONTENT.eyebrow} />

      <div
        className="relative overflow-hidden bg-black select-none"
        style={{ aspectRatio: "4 / 5" }}
        {...bind}
      >
        <img
          src={ABOUT_CONTENT.image}
          alt={ABOUT_CONTENT.imageAlt}
          draggable={false}
          style={imageStyle}
          className="w-full h-full object-cover will-change-transform"
        />
        <div className="pointer-events-none absolute inset-0 z-10" style={sheenStyle} />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.22) 0%, rgba(0,0,0,0.12) 34%, rgba(40,6,9,0.78) 68%, rgba(40,6,9,0.95) 100%)",
          }}
        />

        <div className="absolute inset-x-0 bottom-0 z-20 p-6 text-white space-y-3">
          <p className="text-[10px] uppercase tracking-[0.26em] text-amber-200/95">
            {ABOUT_CONTENT.subtitle}
          </p>
          <h2 className="text-3xl sm:text-4xl font-serif font-semibold leading-tight">
            {ABOUT_CONTENT.heading}
          </h2>
          <p className="text-sm font-serif italic text-amber-100/95">
            {ABOUT_CONTENT.lead}
          </p>
          <p className="text-sm text-white/85 leading-relaxed">
            {ABOUT_CONTENT.body}
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={onPlanClick}
              className="inline-flex items-center gap-2 rounded-full bg-[#f6f3e4] text-[#811419] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] hover:bg-white transition-colors cursor-pointer"
            >
              {ABOUT_CONTENT.ctaText} <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>

      <PostActions
        shareTitle={`${BRAND.name} — ${ABOUT_CONTENT.heading}`}
        shareText={ABOUT_CONTENT.body}
        onEnquire={onPlanClick}
      />

      <div className="px-4 pb-5">
        <p className="text-sm text-muted-foreground leading-relaxed">
          <span className="font-semibold text-foreground">{BRAND.shortName}</span>{" "}
          {ABOUT_CONTENT.closing}
        </p>
      </div>
    </article>
  );
}
