import { useCallback, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Maximize2 } from "lucide-react";
import { gallery, type GalleryCategory } from "../data/site";
import { cn } from "../utils/cn";
import { SmartImage } from "./ui/SmartImage";
import { SectionLabel } from "./ui/SectionLabel";
import { Reveal, RevealLines } from "./ui/Reveal";
import { Lightbox } from "./Lightbox";

const filters: ("All" | GalleryCategory)[] = ["All", "Lifting", "The Floor", "Conditioning"];

export function Gallery() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [index, setIndex] = useState<number | null>(null);
  const items = useMemo(() => (filter === "All" ? gallery : gallery.filter((g) => g.category === filter)), [filter]);
  const close = useCallback(() => setIndex(null), []);
  const all = filter === "All";

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="section-y">
      <div className="shell">
        <SectionLabel index="06">Gallery</SectionLabel>
        <div className="mt-5 flex flex-col justify-between gap-6 md:mt-6 lg:flex-row lg:items-end lg:gap-8">
          <RevealLines
            id="gallery-title"
            className="display text-section md:text-[clamp(3.25rem,8vw,7rem)]"
            lines={["Iron, sweat", <span key="2">& <span className="text-ember">focus.</span></span>]}
          />
          <Reveal>
            <div role="group" aria-label="Filter gallery" className="flex gap-1.5 max-sm:justify-between sm:gap-2">
              {filters.map((f) => (
                <button
                  key={f}
                  type="button"
                  aria-pressed={filter === f}
                  onClick={() => setFilter(f)}
                  className={cn(
                    "min-h-11 whitespace-nowrap border px-2 text-[0.6875rem] font-extrabold uppercase tracking-[0.02em] transition-colors max-sm:grow sm:px-4 sm:tracking-[0.16em]",
                    filter === f ? "border-ember bg-ember text-ink" : "border-bone/20 text-ash hover:border-bone/60 hover:text-bone",
                  )}
                >
                  {f}
                </button>
              ))}
            </div>
            <p className="mt-3 text-xs text-ash lg:text-right">Illustrative stock photography, not the actual gym.</p>
          </Reveal>
        </div>

        <motion.ul
          key={filter}
          initial="hidden"
          animate="show"
          transition={{ staggerChildren: 0.05 }}
          className={cn(
            "mt-7 grid grid-flow-dense grid-cols-2 gap-2 md:mt-10 md:gap-3 lg:mt-12",
            all
              ? "auto-rows-[8.75rem] sm:auto-rows-[10.5rem] md:auto-rows-[11.5rem] md:grid-cols-4 lg:auto-rows-[15rem] 3xl:auto-rows-[18rem]"
              : "auto-rows-[13rem] md:auto-rows-[17rem] lg:auto-rows-[22rem] 3xl:auto-rows-[26rem]",
            !all && (items.length === 4 ? "md:grid-cols-4" : "md:grid-cols-3"),
          )}
        >
          {items.map((item, i) => (
            <motion.li
              key={item.image}
              variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
              className={cn(all && item.span, !all && items.length % 2 === 1 && i === 0 && "col-span-2 md:col-span-1")}
            >
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Open image: ${item.alt}`}
                className="group relative block size-full overflow-hidden text-left focus-visible:outline-offset-[-3px]"
              >
                <SmartImage
                  id={item.image}
                  alt=""
                  sizes={all && item.span.includes("col-span-2") ? "(min-width: 768px) 52vw, 100vw" : "(min-width: 768px) 42vw, 90vw"}
                  className="absolute inset-0"
                  imgClassName="group-hover:scale-110 group-focus-visible:scale-110"
                />
                <span
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent transition-colors duration-500 group-hover:bg-ink/35"
                />
                <span
                  aria-hidden
                  className="absolute inset-3 border border-ember/0 transition-all duration-500 group-hover:inset-2 group-hover:border-ember/90"
                />
                <span
                  aria-hidden
                  className="absolute right-4 top-4 grid size-10 place-items-center bg-ember text-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  <Maximize2 className="size-4" />
                </span>
                <span aria-hidden className="eyebrow absolute bottom-3 left-3 tracking-[0.16em] md:bottom-4 md:left-4 md:tracking-[0.22em]">
                  {item.category}
                </span>
              </button>
            </motion.li>
          ))}
        </motion.ul>
      </div>

      <Lightbox items={items} index={index} onChange={setIndex} onClose={close} />
    </section>
  );
}
