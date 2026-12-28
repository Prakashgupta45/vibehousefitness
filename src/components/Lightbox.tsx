import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, LoaderCircle, X } from "lucide-react";
import { useDialog } from "../hooks/useDialog";
import { photo } from "../lib/images";

export type LightboxItem = { image: number; alt: string; category: string };

type Props = {
  items: LightboxItem[];
  index: number | null;
  onChange: (index: number) => void;
  onClose: () => void;
};

export function Lightbox({ items, index, onChange, onClose }: Props) {
  const open = index !== null;
  const ref = useDialog<HTMLDivElement>(open, onClose);
  const [status, setStatus] = useState<{ id: number; state: "ready" | "error" } | null>(null);
  const item = index !== null ? items[index] : null;
  const state = item && status?.id === item.image ? status.state : "loading";

  const step = (delta: number) => {
    if (index === null) return;
    onChange((index + delta + items.length) % items.length);
  };

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") onChange((index + 1) % items.length);
      if (e.key === "ArrowLeft") onChange((index - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", onKey);
    // Preload neighbours so navigation feels instant.
    [1, -1].forEach((d) => {
      new Image().src = photo(items[(index + d + items.length) % items.length].image, 1800);
    });
    return () => window.removeEventListener("keydown", onKey);
  }, [index, items, onChange]);

  const control =
    "grid size-12 place-items-center border border-bone/25 bg-ink/70 transition-colors hover:border-ember hover:bg-ember hover:text-ink";

  return (
    <AnimatePresence>
      {item && index !== null && (
        <motion.div
          ref={ref}
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex flex-col bg-ink/[0.97] backdrop-blur-md"
        >
          <div className="flex items-center justify-between gap-4 p-4 md:px-8">
            <p aria-live="polite" className="eyebrow text-ash">
              <span className="text-ember">{String(index + 1).padStart(2, "0")}</span> / {String(items.length).padStart(2, "0")}
              <span className="ml-4">{item.category}</span>
            </p>
            <button type="button" onClick={onClose} aria-label="Close image viewer" className={control}>
              <X aria-hidden className="size-5" />
            </button>
          </div>

          <div className="relative min-h-0 flex-1" onClick={(e) => e.target === e.currentTarget && onClose()}>
            {state === "loading" && (
              <div role="status" className="pointer-events-none absolute inset-0 grid place-items-center">
                <LoaderCircle aria-hidden className="size-8 animate-spin text-ember" />
                <span className="sr-only">Loading image</span>
              </div>
            )}
            {state === "error" && (
              <p className="absolute inset-0 grid place-items-center text-ash">This image could not be loaded.</p>
            )}
            <motion.img
              key={item.image}
              src={photo(item.image, 1800)}
              alt={item.alt}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.5}
              onDragEnd={(_, info) => {
                if (info.offset.x < -70) step(1);
                else if (info.offset.x > 70) step(-1);
              }}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: state === "ready" ? 1 : 0, scale: 1 }}
              transition={{ duration: 0.35 }}
              onLoad={() => setStatus({ id: item.image, state: "ready" })}
              onError={() => setStatus({ id: item.image, state: "error" })}
              className="absolute inset-0 m-auto max-h-full max-w-full cursor-grab touch-pan-y select-none object-contain px-2 active:cursor-grabbing md:px-24"
              draggable={false}
            />
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous image"
              className={`${control} absolute left-3 top-1/2 -translate-y-1/2 max-md:hidden`}
            >
              <ChevronLeft aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next image"
              className={`${control} absolute right-3 top-1/2 -translate-y-1/2 max-md:hidden`}
            >
              <ChevronRight aria-hidden />
            </button>
          </div>

          <div className="flex items-center justify-between gap-3 p-4 md:justify-center">
            <button type="button" onClick={() => step(-1)} aria-label="Previous image" className={`${control} shrink-0 md:hidden`}>
              <ChevronLeft aria-hidden />
            </button>
            <p className="text-center text-sm text-ash">{item.alt}</p>
            <button type="button" onClick={() => step(1)} aria-label="Next image" className={`${control} shrink-0 md:hidden`}>
              <ChevronRight aria-hidden />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
