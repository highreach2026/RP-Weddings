import { Quote } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { BRAND, TESTIMONIAL_SLIDES } from "@/data/weddings";

export default function Testimonials() {
  return (
    <PageShell>
      {({ openAppointment }) => (
        <div className="px-4 py-6 space-y-6">
          <div className="space-y-1">
            <p className="text-[10px] uppercase tracking-[0.24em] text-primary">
              Testimonials
            </p>
            <h1 className="text-3xl font-serif font-semibold text-foreground">
              Words That Stay With Us.
            </h1>
            <p className="text-sm text-muted-foreground leading-relaxed">
              The most beautiful celebrations are remembered through the people who experienced
              them.
            </p>
          </div>

          <div className="space-y-4">
            {TESTIMONIAL_SLIDES.map((item) => (
              <article
                key={item.id}
                className="rounded-xl border border-border/70 bg-background overflow-hidden shadow-sm"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.couple}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 space-y-3">
                  <Quote className="w-5 h-5 text-primary" />
                  <p className="text-base font-serif italic text-foreground leading-relaxed">
                    “{item.quote}”
                  </p>
                  <div className="pt-2 border-t border-border/50 flex items-center justify-between text-xs">
                    <span className="font-semibold text-foreground">{item.couple}</span>
                    <span className="text-muted-foreground">
                      {item.venue} · {item.origin}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="rounded-xl border border-border bg-secondary/40 p-5 text-center space-y-3">
            <h3 className="text-xl font-serif font-semibold">
              Every Great Love Story Deserves A Celebration.
            </h3>
            <p className="text-xs text-muted-foreground">
              Let&apos;s create yours together with {BRAND.name}.
            </p>
            <button
              type="button"
              onClick={() => openAppointment(`${BRAND.name} Consultation`)}
              className="rounded-full bg-primary text-primary-foreground px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] hover:opacity-90 cursor-pointer"
            >
              Let&apos;s Plan Your Wedding
            </button>
          </div>
        </div>
      )}
    </PageShell>
  );
}
