import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, UserRound } from "lucide-react";
import { testimonials } from "../data/site";
import { cn } from "../utils/cn";
import { SectionLabel } from "./ui/SectionLabel";
import { Reveal, ease } from "./ui/Reveal";

function Story({ item }: { item: (typeof testimonials)[number] }) {
  return (
    <>
      <blockquote className="max-w-[46rem] text-pretty text-lg font-medium leading-snug sm:text-xl md:text-2xl xl:text-3xl">
        {item.quote}
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-4 md:mt-8">
        <span className="grid size-12 shrink-0 place-items-center border border-bone/25 text-ash">
          <UserRound aria-hidden className="size-5" />
        </span>
        <span>
          <span className="block font-extrabold">{item.name}</span>
          <span className="block text-sm text-ash">{item.detail}</span>
        </span>
      </figcaption>
    </>
  );
}

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const item = testimonials[index];
  const step = (d: number) => setIndex((i) => (i + d + testimonials.length) % testimonials.length);
  const control = "grid size-12 place-items-center border border-bone/25 transition-colors hover:border-ember hover:bg-ember hover:text-ink";

  return (
    <section aria-labelledby="testimonials-title" className="section-y border-y border-bone/10 bg-coal">
      <div className="shell grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <SectionLabel index="07">Member voices</SectionLabel>
          <Reveal>
            <h2 id="testimonials-title" className="display mt-5 text-section md:mt-6 md:text-7xl lg:text-6xl xl:text-7xl">
              Stories in <span className="text-ember">progress.</span>
            </h2>
            <p className="mt-4 max-w-md text-pretty text-sm leading-relaxed text-ash lg:mt-6 lg:max-w-xs">
              These are placeholders, not real reviews. Genuine member feedback will be added with permission.
            </p>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-8">
          <div className="relative border border-dashed border-bone/25 p-5 sm:p-7 md:p-9 xl:p-12">
            <div className="flex items-start justify-between gap-4">
              <p className="eyebrow bg-ember px-3 py-2 text-ink">Demo testimonial</p>
              <Quote aria-hidden className="size-10 text-ember/60 md:size-16 xl:size-20" strokeWidth={1.2} />
            </div>

            <div className="mt-5 grid md:mt-6">
              {/* Invisible copies hold the card at the height of the longest quote, so it never jumps or leaves a gap */}
              {testimonials.map((t) => (
                <div key={t.quote} aria-hidden className="invisible col-start-1 row-start-1">
                  <Story item={t} />
                </div>
              ))}
              <div aria-live="polite" className="col-start-1 row-start-1">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.figure
                    key={index}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ duration: 0.35, ease }}
                  >
                    <Story item={item} />
                  </motion.figure>
                </AnimatePresence>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between gap-2 border-t border-bone/10 pt-5 md:mt-8 md:pt-6">
              <div className="flex">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`Show testimonial ${i + 1}`}
                    aria-current={i === index}
                    className="group grid h-11 w-11 place-items-center sm:w-12"
                  >
                    <span className={cn("h-1 w-7 transition-colors sm:w-8", i === index ? "bg-ember" : "bg-bone/20 group-hover:bg-bone/50")} />
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => step(-1)} aria-label="Previous testimonial" className={control}>
                  <ChevronLeft aria-hidden className="size-5" />
                </button>
                <button type="button" onClick={() => step(1)} aria-label="Next testimonial" className={control}>
                  <ChevronRight aria-hidden className="size-5" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
