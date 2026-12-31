import { useRef, useState, type MouseEvent, type PointerEvent } from "react";
import { motion } from "framer-motion";
import { type HighlightItem } from "@/data/weddings";

interface HighlightRowProps {
  highlights: HighlightItem[];
  onOpen: (index: number) => void;
  visitedIds: Set<string>;
}

export function HighlightRow({ highlights, onOpen, visitedIds }: HighlightRowProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const dragState = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });

  // Track cursor X relative to viewport for smooth left-to-right bubble wave effect
  const [cursorX, setCursorX] = useState<number | null>(null);
  const [isDraggingRow, setIsDraggingRow] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    setCursorX(e.clientX);
  };

  const handleMouseLeave = () => {
    setCursorX(null);
    dragState.current.active = false;
    setIsDraggingRow(false);
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const container = scrollRef.current;
    if (!container) return;
    dragState.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: container.scrollLeft,
      moved: false,
    };
    setIsDraggingRow(true);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    setCursorX(e.clientX);
    if (!dragState.current.active || !scrollRef.current) return;
    const dx = e.clientX - dragState.current.startX;
    if (Math.abs(dx) > 5) {
      dragState.current.moved = true;
    }
    scrollRef.current.scrollLeft = dragState.current.scrollLeft - dx;
  };

  const handlePointerUp = () => {
    dragState.current.active = false;
    setIsDraggingRow(false);
  };

  const getBubbleMotion = (idx: number) => {
    if (cursorX === null) {
      return { scale: 1, y: 0, glow: 0 };
    }
    const el = itemRefs.current[idx];
    if (!el) return { scale: 1, y: 0, glow: 0 };
    const rect = el.getBoundingClientRect();
    const center = rect.left + rect.width / 2;
    const distance = Math.abs(cursorX - center);
    const radius = 150;
    if (distance >= radius) return { scale: 1, y: 0, glow: 0 };

    // Smooth cosine bell wave across bubbles as mouse sweeps left-to-right
    const proximity = Math.cos((distance / radius) * (Math.PI / 2));
    const intensity = proximity * proximity;
    return {
      scale: 1 + intensity * 0.19,
      y: -intensity * 7,
      glow: intensity,
    };
  };

  return (
    <div
      ref={scrollRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className={`w-full overflow-x-auto scrollbar-hide select-none ${
        isDraggingRow ? "cursor-grabbing" : "cursor-grab"
      }`}
    >
      <div className="flex gap-4 px-4 pt-6 pb-4 w-max">
        {highlights.map((item, idx) => {
          const visited = visitedIds.has(item.id);
          const wave = getBubbleMotion(idx);

          return (
            <motion.button
              key={item.id}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              type="button"
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{
                opacity: 1,
                scale: wave.scale,
                y: wave.y,
              }}
              transition={{
                type: "spring",
                stiffness: 360,
                damping: 22,
                mass: 0.55,
              }}
              onClick={() => {
                if (dragState.current.moved) return;
                onOpen(idx);
              }}
              className="flex flex-col items-center gap-1.5 cursor-pointer group shrink-0 w-[84px] will-change-transform"
            >
              <div
                className={`p-[2.5px] rounded-full transition-shadow duration-200 ${
                  visited
                    ? "bg-gradient-to-tr from-neutral-300/60 to-neutral-400/60"
                    : "bg-gradient-to-tr from-amber-300 via-[#f6f3e4] to-amber-500"
                }`}
                style={{
                  boxShadow:
                    wave.glow > 0.05
                      ? `0 8px 22px -4px rgba(246, 243, 228, ${(wave.glow * 0.48).toFixed(2)})`
                      : "none",
                }}
              >
                <div className="p-[2px] rounded-full bg-background">
                  <div
                    className={`w-20 h-20 rounded-full flex items-center justify-center overflow-hidden transition-all duration-300 ${
                      visited ? "opacity-65 grayscale" : ""
                    }`}
                    style={{ backgroundColor: item.bgColor }}
                  >
                    {item.iconUrl ? (
                      <img
                        src={item.iconUrl}
                        alt={item.label}
                        width={80}
                        height={80}
                        draggable={false}
                        className={
                          item.iconUrl.endsWith(".svg")
                            ? "w-full h-full object-contain p-2 rounded-full"
                            : "w-full h-full object-cover rounded-full"
                        }
                      />
                    ) : (
                      <span
                        className="text-center leading-tight px-1 whitespace-pre-line font-serif font-semibold"
                        style={{
                          fontSize: "0.72rem",
                          letterSpacing: "0.08em",
                          color: item.iconColor ?? "#f6f3e4",
                        }}
                      >
                        {item.iconText}
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <span
                className={`text-[11px] w-[84px] truncate text-center leading-tight transition-colors duration-200 ${
                  visited
                    ? "text-foreground/45"
                    : wave.glow > 0.35
                      ? "text-foreground font-medium"
                      : "text-foreground/80"
                }`}
              >
                {item.label}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
