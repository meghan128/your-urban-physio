import { useState, useRef, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, Info } from "lucide-react";

const HOURS = Array.from({ length: 14 }, (_, i) => 7 + i); // 7am – 8pm (start hours)

function fmt(h: number) {
  if (h === 12) return "12:00 PM";
  return h < 12 ? `${h}:00 AM` : `${h - 12}:00 PM`;
}

function duration(start: number, end: number) {
  const hrs = end - start;
  return hrs === 1 ? "1 hour" : `${hrs} hours`;
}

interface Props {
  startHour: number;
  endHour: number;
  onChange: (start: number, end: number) => void;
  unavailableHours?: number[];
  pricePerHour: number;
}

export default function DragTimeGrid({ startHour, endHour, onChange, unavailableHours = [], pricePerHour }: Props) {
  const [dragStart, setDragStart] = useState<number | null>(null);
  const [dragCurrent, setDragCurrent] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);

  // Derive preview selection during drag
  const previewStart = dragStart !== null && dragCurrent !== null ? Math.min(dragStart, dragCurrent) : null;
  const previewEnd = dragStart !== null && dragCurrent !== null ? Math.max(dragStart, dragCurrent) + 1 : null;

  const effectiveStart = isDragging && previewStart !== null ? previewStart : startHour;
  const effectiveEnd = isDragging && previewEnd !== null ? previewEnd : endHour;

  const isSlotSelected = (h: number) =>
    effectiveStart <= h && h < effectiveEnd;

  const isUnavailable = (h: number) => unavailableHours.includes(h);

  const handlePointerDown = useCallback((h: number) => {
    if (isUnavailable(h)) return;
    setDragStart(h);
    setDragCurrent(h);
    setIsDragging(true);
  }, [unavailableHours]);

  const handlePointerEnter = useCallback((h: number) => {
    if (!isDragging) return;
    if (isUnavailable(h)) return;
    setDragCurrent(h);
  }, [isDragging, unavailableHours]);

  const handlePointerUp = useCallback(() => {
    if (!isDragging || dragStart === null || dragCurrent === null) return;
    const s = Math.min(dragStart, dragCurrent);
    const e = Math.max(dragStart, dragCurrent) + 1;
    onChange(s, e);
    setIsDragging(false);
    setDragStart(null);
    setDragCurrent(null);
  }, [isDragging, dragStart, dragCurrent, onChange]);

  // Release on pointer up anywhere on page
  useEffect(() => {
    window.addEventListener("pointerup", handlePointerUp);
    return () => window.removeEventListener("pointerup", handlePointerUp);
  }, [handlePointerUp]);

  const nowHour = new Date().getHours();
  const isToday = true; // simplified; parent can pass date if needed

  const selectedHours = effectiveEnd - effectiveStart;
  const totalCost = selectedHours * pricePerHour;

  return (
    <div className="select-none" ref={gridRef}>
      {/* Legend */}
      <div className="flex items-center gap-4 mb-3 text-xs text-muted-foreground flex-wrap">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-sm bg-primary" />
          Selected
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-sm bg-muted border border-border" />
          Available
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-sm bg-muted/40 border border-border border-dashed" />
          Unavailable
        </div>
        <div className="flex items-center gap-1.5 ml-auto">
          <Info size={11} />
          Click & drag to select hours
        </div>
      </div>

      {/* Grid */}
      <div className="bg-white rounded-2xl border border-border overflow-hidden">
        {/* Header row */}
        <div className="grid grid-cols-[4.5rem_1fr] border-b border-border bg-muted/40 px-0">
          <div className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wide">Time</div>
          <div className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wide">Drag to select</div>
        </div>

        {/* Hour rows */}
        {HOURS.map((h, i) => {
          const selected = isSlotSelected(h);
          const unavail = isUnavailable(h);
          const isFirst = selected && !isSlotSelected(h - 1);
          const isLast = selected && !isSlotSelected(h + 1);

          return (
            <div
              key={h}
              className={`grid grid-cols-[4.5rem_1fr] border-b border-border last:border-0 ${unavail ? "cursor-not-allowed" : "cursor-pointer"}`}
              onPointerDown={() => handlePointerDown(h)}
              onPointerEnter={() => handlePointerEnter(h)}
            >
              {/* Time label */}
              <div className={`flex items-center gap-1.5 px-3 py-0 border-r border-border ${selected ? "bg-primary/10" : ""}`}>
                <Clock size={11} className={`shrink-0 ${selected ? "text-primary" : "text-muted-foreground"}`} />
                <span className={`text-xs font-medium whitespace-nowrap ${selected ? "text-primary font-semibold" : "text-muted-foreground"}`}>
                  {fmt(h)}
                </span>
              </div>

              {/* Slot bar */}
              <div className={`relative h-10 flex items-center px-3 transition-colors duration-75
                ${unavail
                  ? "bg-muted/40"
                  : selected
                    ? "bg-primary/15"
                    : "hover:bg-primary/5"
                }
              `}>
                {/* Selected fill */}
                {selected && (
                  <motion.div
                    layout
                    initial={{ scaleY: 0.6, opacity: 0 }}
                    animate={{ scaleY: 1, opacity: 1 }}
                    className={`absolute inset-x-2 inset-y-1 rounded-md bg-primary/20 border border-primary/40
                      ${isFirst ? "rounded-t-lg" : "rounded-t-none border-t-0"}
                      ${isLast ? "rounded-b-lg" : "rounded-b-none border-b-0"}
                    `}
                  />
                )}

                {/* Content */}
                <div className="relative z-10 flex items-center justify-between w-full">
                  {unavail ? (
                    <span className="text-xs text-muted-foreground/50 italic">Unavailable</span>
                  ) : selected ? (
                    <span className="text-xs font-semibold text-primary">
                      {isFirst ? `${fmt(h)} →` : isLast ? `→ ${fmt(h + 1)}` : ""}
                    </span>
                  ) : (
                    <span className="text-xs text-muted-foreground/60">Available</span>
                  )}

                  {/* Cost badge on last selected */}
                  {isLast && selected && (
                    <motion.span
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-xs font-bold text-primary bg-primary/10 border border-primary/25 rounded-full px-2 py-0.5 ml-auto"
                    >
                      ₹{totalCost}
                    </motion.span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary bar */}
      <AnimatePresence>
        {effectiveStart < effectiveEnd && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
            className="mt-3 flex items-center justify-between bg-primary text-white rounded-xl px-4 py-3"
          >
            <div className="flex items-center gap-2">
              <Clock size={15} />
              <span className="font-semibold text-sm">
                {fmt(effectiveStart)} – {fmt(effectiveEnd)}
              </span>
              <span className="text-white/70 text-sm">·</span>
              <span className="text-white/80 text-sm">{duration(effectiveStart, effectiveEnd)}</span>
            </div>
            <div className="font-bold text-lg">₹{effectiveEnd > effectiveStart ? (effectiveEnd - effectiveStart) * pricePerHour : 0}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
