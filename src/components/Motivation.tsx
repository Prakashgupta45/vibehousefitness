import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { SmartImage } from "./ui/SmartImage";
import { Button } from "./ui/Button";

const words = "Your only competition is who you were yesterday.".split(" ");
const accent = new Set(["who", "you", "were", "yesterday."]);

function Word({ word, index, progress }: { word: string; index: number; progress: MotionValue<number> }) {
  const start = index / words.length;
  const opacity = useTransform(progress, [start, start + 1 / words.length], [0.18, 1]);
  return (
    <motion.span style={{ opacity }} className={accent.has(word) ? "text-ember" : undefined}>
      {word}{" "}
    </motion.span>
  );
}

export function Motivation({ onJoin }: { onJoin: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const { scrollYProgress: textProgress } = useScroll({ target: textRef, offset: ["start 0.9", "end 0.6"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-8%", "8%"]);

  return (
    <section ref={ref} aria-labelledby="motivation-title" className="grain relative isolate overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-x-0 -inset-y-[10%] -z-20">
        <SmartImage
          id={15373908}
          alt="Lifter setting up for a deadlift in a busy strength gym"
          sizes="(min-width: 1024px) 115vw, (min-width: 640px) 170vw, 270vw"
          className="size-full"
          imgClassName="object-[45%_center]"
        />
      </motion.div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-ink/65" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-ink via-transparent to-ink" />
      <div aria-hidden className="absolute inset-0 -z-10 mix-blend-color bg-gradient-to-tr from-burnt/60 via-transparent to-transparent" />

      {/* Sized so the full statement is readable in one screen */}
      <div className="shell flex min-h-[34rem] flex-col justify-center py-16 md:min-h-[42rem] md:py-20 xl:min-h-[46rem] 3xl:min-h-[56rem]">
        <p className="eyebrow mb-5 flex items-center gap-3 md:mb-8">
          <span aria-hidden className="h-0.5 w-8 bg-ember" />
          The mindset
        </p>
        <h2 id="motivation-title" ref={textRef} className="display max-w-[11.5em] text-[clamp(2.8rem,14.2vw,5rem)] sm:text-[clamp(4.4rem,11vw,11rem)]">
          {words.map((word, i) =>
            reduce ? (
              <span key={`${word}-${i}`} className={accent.has(word) ? "text-ember" : undefined}>
                {word}{" "}
              </span>
            ) : (
              <Word key={`${word}-${i}`} word={word} index={i} progress={textProgress} />
            ),
          )}
        </h2>

        <div className="mt-8 flex flex-col gap-6 border-t border-bone/20 pt-6 md:mt-12 md:flex-row md:items-center md:justify-between md:gap-8 md:pt-8">
          <ul className="flex flex-wrap gap-x-5 gap-y-2.5 lg:gap-x-10">
            {["Show up.", "Put in the work.", "Repeat."].map((item, i) => (
              <li key={item} className="display flex items-baseline gap-2 text-2xl lg:gap-3 lg:text-4xl">
                <span aria-hidden className="font-sans text-xs font-bold text-ember">
                  0{i + 1}
                </span>
                {item}
              </li>
            ))}
          </ul>
          <Button onClick={onJoin} className="shrink-0 self-start md:self-auto">
            Start Today
          </Button>
        </div>
      </div>
    </section>
  );
}
