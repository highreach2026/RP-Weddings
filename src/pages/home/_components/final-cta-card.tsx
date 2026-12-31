import { Calendar } from "lucide-react";
import { BRAND, FINAL_CTA_CONTENT } from "@/data/weddings";
import { useSwipeAndSweep } from "@/lib/use-interactive-media";
import { PostActions, PostHeader } from "./post-actions";

interface FinalCtaCardProps {
  onPlanWedding: () => void;
}

export function FinalCtaCard({ onPlanWedding }: FinalCtaCardProps) {
  const { bind, imageStyle, sheenStyle } = useSwipeAndSweep({
    onNext: () => {},
    onPrev: () => {},
  });

  return (
    <article className="border-b border-border/60 bg-background shadow-sm mb-2">
      <PostHeader subtitle="Ready For Your Beautiful Beginning?" />

      <div
        className="relative overflow-hidden bg-black select-none"
        style={{ aspectRatio: "4 / 5" }}
        {...bind}
      >
        <img
          src={FINAL_CTA_CONTENT.image}
          alt={FINAL_CTA_CONTENT.imageAlt}
          draggable={false}
          style={imageStyle}
          className="w-full h-full object-cover will-change-transform"
        />
        <div className="pointer-events-none absolute inset-0 z-10" style={sheenStyle} />
        <div
          className="absolute inset-0 z-10"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.22) 0%, rgba(0,0,0,0.18) 38%, rgba(40,6,9,0.82) 72%, rgba(40,6,9,0.96) 100%)",
          }}
        />

        <div className="absolute inset-0 z-20 flex flex-col items-center justify-end text-center p-6 pb-9 text-white space-y-3">
          <p className="text-[10px] uppercase tracking-[0.26em] text-amber-200">
            {FINAL_CTA_CONTENT.eyebrow}
          </p>
          <h2 className="text-3xl sm:text-4xl font-serif font-semibold leading-tight max-w-md">
            {FINAL_CTA_CONTENT.heading}
          </h2>
          <p className="text-sm text-white/85 leading-relaxed max-w-sm">
            {FINAL_CTA_CONTENT.description}
          </p>
          <button
            type="button"
            onClick={onPlanWedding}
            className="mt-2 inline-flex items-center gap-2 rounded-full bg-[#f6f3e4] text-[#811419] px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] hover:bg-white transition-colors cursor-pointer shadow-lg"
          >
            <Calendar size={14} /> {FINAL_CTA_CONTENT.ctaText}
          </button>
        </div>
      </div>

      <PostActions
        shareTitle={`${BRAND.name} — ${FINAL_CTA_CONTENT.heading}`}
        shareText={FINAL_CTA_CONTENT.description}
        onEnquire={onPlanWedding}
      />

      <div className="px-4 pb-5 text-center">
        <p className="text-sm text-muted-foreground leading-relaxed">
          Every great love story deserves a celebration. We&apos;d love to be part of yours.
        </p>
      </div>
    </article>
  );
}
