import { motion } from "framer-motion";

interface EditorialDividerProps {
  phrase: string;
  label?: string;
}

export function EditorialDivider({ phrase, label }: EditorialDividerProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.45 }}
      className="px-6 py-7 text-center select-none"
    >
      <div className="flex items-center justify-center gap-3 mb-2">
        <span className="h-px w-10 bg-foreground/25" />
        <span className="text-[10px] tracking-[0.28em] uppercase text-foreground/65">
          {label ?? "RP Weddings"}
        </span>
        <span className="h-px w-10 bg-foreground/25" />
      </div>
      <p
        className="text-xl sm:text-2xl italic text-foreground/95 leading-snug"
        style={{ fontFamily: "var(--font-serif)" }}
      >
        “{phrase}”
      </p>
    </motion.div>
  );
}
