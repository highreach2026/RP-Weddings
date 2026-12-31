import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";
import { BRAND, HERO_CONTENT, HERO_STATS } from "@/data/weddings";
import { useSwipeAndSweep } from "@/lib/use-interactive-media";
import { PostActions, PostHeader } from "./post-actions";

interface HeroHookCardProps {
  onBookClick: () => void;
}

export function HeroHookCard({ onBookClick }: HeroHookCardProps) {
  const { bind, imageStyle, sheenStyle } = useSwipeAndSweep({
    onNext: () => {},
    onPrev: () => {},
  });

  return (
    <article className="border-b border-border/60 bg-background shadow-sm mb-2">
      <PostHeader subtitle="Luxury Destination Wedding Planners" />

      <div
        className="relative overflow-hidden select-none bg-black"
        style={{ aspectRatio: "9 / 16" }}
        {...bind}
      >
        <img
          src={HERO_CONTENT.image}
          alt={HERO_CONTENT.imageAlt}
          draggable={false}
          style={imageStyle}
          className="w-full h-full object-cover will-change-transform"
        />

        <div className="pointer-events-none absolute inset-0 z-10" style={sheenStyle} />

        <div
          className="absolute inset-0 z-10"
          style={{
            background:
              "linear-gradient(to bottom, rgba(25,4,6,0.52) 0%, rgba(25,4,6,0.12) 34%, rgba(35,6,9,0.55) 66%, rgba(35,6,9,0.93) 100%)",
          }}
        />

        <div
          className="absolute inset-0 opacity-[0.03] z-10"
          style={{
            backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="absolute inset-0 z-20 flex flex-col justify-between p-6 text-white"
        >
          <div className="pt-2">
            <span
              className="inline-block text-[10px] uppercase tracking-[0.28em] px-3 py-1 rounded-full border border-[#f6f3e4]/35 bg-black/35 backdrop-blur-sm"
              style={{ color: "#f6f3e4" }}
            >
              {HERO_CONTENT.badge}
            </span>
          </div>

          <div className="space-y-5">
            <div className="space-y-2">
              <p
                className="text-2xl sm:text-3xl leading-none"
                style={{ fontFamily: "var(--font-script)", color: "#f6f3e4" }}
              >
                {HERO_CONTENT.scriptEyebrow}
              </p>
              <h1 className="text-4xl sm:text-5xl font-serif font-semibold leading-[1.08] tracking-wide">
                {HERO_CONTENT.headline}
              </h1>
              <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-md">
                {HERO_CONTENT.description}
              </p>
            </div>

            <div className="grid grid-cols-4 gap-2 py-3 border-y border-[#f6f3e4]/20">
              {HERO_STATS.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-lg sm:text-xl font-serif font-semibold text-[#f6f3e4]">
                    {stat.value}
                  </p>
                  <p className="text-[9px] uppercase tracking-[0.14em] text-white/75">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
              <button
                type="button"
                onClick={onBookClick}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-md bg-[#f6f3e4] text-[#811419] px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] hover:bg-white transition-colors cursor-pointer"
              >
                <Calendar size={14} /> {HERO_CONTENT.primaryCta}
              </button>
              <Link
                to="/gallery"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-[#f6f3e4]/45 bg-black/35 backdrop-blur-sm px-5 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[#f6f3e4] hover:bg-[#f6f3e4]/15 transition-colors"
              >
                {HERO_CONTENT.secondaryCta} <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>

      <PostActions
        shareTitle={`${BRAND.name} — ${HERO_CONTENT.headline}`}
        shareText={HERO_CONTENT.description}
        onEnquire={onBookClick}
      />

      <div className="px-4 pb-5">
        <p className="text-sm text-muted-foreground leading-relaxed">
          <span className="font-semibold text-foreground">{BRAND.handle}</span>{" "}
          {HERO_CONTENT.footerNote}
        </p>
      </div>
    </article>
  );
}
