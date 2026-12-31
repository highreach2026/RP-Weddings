import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { assetUrl, BRAND, MICROCOPY } from "@/data/weddings";
import { useSwipeAndSweep } from "@/lib/use-interactive-media";
import { PostActions, PostHeader } from "./post-actions";

interface PackagesCardProps {
  onEnquire: (label: string) => void;
}

/**
 * Editorial Wedding Gallery teaser card ("Moments Worth Remembering.")
 * matching Section 5 of the RP Weddings Website Content guide.
 */
export function PackagesCard({ onEnquire }: PackagesCardProps) {
  const { bind, imageStyle, sheenStyle } = useSwipeAndSweep({
    onNext: () => {},
    onPrev: () => {},
  });

  return (
    <article className="border-b border-border/60 bg-background shadow-sm mb-2">
      <PostHeader subtitle="Our Wedding Gallery · Moments Worth Remembering." />

      <div
        className="relative bg-black overflow-hidden select-none"
        style={{ aspectRatio: "4 / 5" }}
        {...bind}
      >
        <img
          src={assetUrl("/images/cakolas-grand-aisle.jpg")}
          alt="Grand ivory and gold candlelit wedding aisle by RP Weddings"
          draggable={false}
          style={imageStyle}
          className="absolute inset-0 w-full h-full object-cover will-change-transform"
        />
        <div className="pointer-events-none absolute inset-0 z-10" style={sheenStyle} />
        <div
          className="absolute inset-0 z-10"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.12) 35%, rgba(36,5,8,0.8) 72%, rgba(36,5,8,0.95) 100%)",
          }}
        />
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-end text-center gap-3 px-6 pb-8 text-white">
          <p className="text-[10px] tracking-[0.26em] uppercase text-amber-200">
            {MICROCOPY.gallery}
          </p>
          <h2 className="text-3xl font-serif font-semibold leading-snug max-w-sm">
            Moments Worth Remembering.
          </h2>
          <p className="text-xs sm:text-sm text-white/85 max-w-sm leading-relaxed">
            Every picture tells a beautiful story. Every celebration leaves a lasting impression.
          </p>
          <div className="mt-1 flex flex-wrap items-center justify-center gap-2.5">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 rounded-full bg-[#f6f3e4] text-[#811419] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] hover:bg-white transition-colors"
            >
              Explore Our Gallery <ArrowRight size={14} />
            </Link>
            <button
              type="button"
              onClick={() => onEnquire("Curated Wedding Lookbook")}
              className="rounded-full border border-[#f6f3e4]/45 bg-black/35 px-5 py-2.5 text-xs uppercase tracking-[0.16em] text-[#f6f3e4] hover:bg-white/10 transition-colors cursor-pointer"
            >
              Request Lookbook
            </button>
          </div>
        </div>
      </div>

      <PostActions
        shareTitle={`${BRAND.name} — Moments Worth Remembering`}
        shareText="Every picture tells a beautiful story. Explore our wedding gallery at RP Weddings."
        onEnquire={() => onEnquire("Wedding Gallery Enquiry")}
      />

      <div className="px-4 pb-5">
        <p className="text-sm text-muted-foreground leading-relaxed">
          A glimpse of forever — stories through our lens across Udaipur, Jaipur, South Goa, and
          bespoke floral venues.
        </p>
      </div>
    </article>
  );
}
