import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, MapPin } from "lucide-react";
import { business } from "../data/site";
import { scrollToSection } from "../lib/scroll";
import { SmartImage } from "./ui/SmartImage";
import { Button } from "./ui/Button";
import { ease } from "./ui/Reveal";

const lines = [
  { text: "Built by", accent: false },
  { text: "Discipline.", accent: false },
  { text: "Defined by", accent: false },
  { text: "Strength.", accent: true },
];

/** Compact on phones so both actions share one row, full size from tablet up. */
const cta =
  "gap-2 whitespace-nowrap px-3.5 text-[0.6875rem] tracking-[0.07em] max-[349px]:[&>svg]:hidden min-[23.75rem]:px-4 min-[23.75rem]:tracking-[0.1em] sm:gap-3 sm:px-6 sm:text-xs sm:tracking-[0.18em]";

export function Hero({ onJoin }: { onJoin: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 140]);
  const fade = useTransform(scrollYProgress, [0.25, 0.9], [1, 0.25]);

  return (
    <section
      id="home"
      ref={ref}
      aria-labelledby="hero-title"
      className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink"
    >
      {/* Photograph */}
      <motion.div style={{ y: imageY }} className="hero-photo absolute right-0 top-0 -z-20 h-[62%] w-full sm:h-[72%] short:sm:h-full short:sm:w-[72%] lg:h-full lg:w-[76%]">
        <motion.div
          initial={{ scale: 1.14, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.8, ease }}
          className="size-full"
        >
          <SmartImage
            id={5327534}
            alt="Athlete preparing for a barbell squat inside a dark, fully racked gym"
            priority
            sizes="(min-width: 1024px) and (max-aspect-ratio: 1/1) 200vw, (min-width: 1024px) 100vw, (min-width: 640px) 150vw, 205vw"
            className="size-full"
            imgClassName="object-[43%_center] brightness-[1.2] contrast-[1.08] sm:object-[47%_center]"
          />
        </motion.div>
      </motion.div>

      {/* Light and shade */}
      <div
        aria-hidden
        className="hero-veil absolute inset-0 -z-10 lg:bg-gradient-to-t lg:from-ink lg:via-ink/10 lg:to-transparent"
      />
      <div aria-hidden className="absolute inset-y-0 left-0 -z-10 hidden w-3/4 bg-gradient-to-r from-ink from-30% via-ink/70 to-transparent lg:block" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 mix-blend-soft-light bg-[radial-gradient(55%_60%_at_88%_45%,#ff5a1f,transparent_70%)]"
      />
      <div
        aria-hidden
        className="absolute -bottom-40 -left-40 -z-10 size-[34rem] rounded-full bg-ember/20 blur-[130px]"
      />

      {/* Vertical editorial wordmark */}
      <p
        aria-hidden
        className="display text-outline pointer-events-none absolute right-3 top-28 hidden text-[7rem] tracking-[0.08em] [writing-mode:vertical-rl] xl:block"
      >
        Dehradun
      </p>

      <motion.div style={{ opacity: fade }} className="shell flex flex-1 flex-col justify-end pb-5 pt-32 sm:pb-8 sm:pt-28 short:sm:pb-4 short:sm:pt-20 lg:justify-center lg:pb-6 lg:pt-24">
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease }}
          className="eyebrow mb-3 flex items-center gap-3 whitespace-nowrap text-bone/80 max-[349px]:tracking-[0.14em] sm:mb-5 short:hidden"
        >
          <span aria-hidden className="h-0.5 w-8 bg-ember" />
          Vibehouse Fitness · Dalanwala
        </motion.p>

        <h1
          id="hero-title"
          className="display text-[clamp(2.75rem,min(16vw,13svh),7rem)] lg:text-[clamp(4.5rem,min(9.6vw,15.5svh),11rem)]"
        >
          {lines.map((line, i) => (
            <span key={line.text} className="-my-[0.03em] block overflow-hidden py-[0.03em]">
              <motion.span
                className={line.accent ? "block text-ember" : "block"}
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 0.3 + i * 0.12, ease }}
              >
                {line.text}{" "}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9, ease }}
          className="mt-4 flex flex-col gap-4 sm:mt-7 sm:gap-7 short:sm:mt-4 short:sm:gap-4 xl:flex-row xl:items-end xl:gap-12"
        >
          <p className="max-w-sm border-l border-bone/25 pl-4 text-sm leading-relaxed text-bone/80 sm:pl-5 md:text-base short:sm:max-w-none">
            Your fitness journey starts here. Train harder, grow stronger, become unstoppable.
          </p>
          <div className="flex gap-2.5 sm:gap-3">
            <Button onClick={() => scrollToSection("facilities")} className={cta}>
              Explore the Gym
            </Button>
            <Button variant="outline" onClick={onJoin} className={cta}>
              Join the Vibe
            </Button>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.8 }}
        className="border-t border-bone/10"
      >
        {/* Same height as the bottom action bar, with the same lane left free for the WhatsApp button */}
        <div className="shell flex h-16 items-center justify-between gap-3 text-xs text-ash max-lg:pr-[4.75rem] md:gap-6">
          <a
            href={business.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="flex min-h-11 min-w-0 items-center gap-2 transition-colors hover:text-bone"
          >
            <MapPin aria-hidden className="size-4 shrink-0 text-ember" />
            <span className="truncate">
              <span className="max-sm:hidden">Drona Tower, </span>EC Road, Dehradun
            </span>
          </a>
          <span className="hidden tabular-nums tracking-widest md:block">{business.coordinates}</span>
          <button
            type="button"
            onClick={() => scrollToSection("about")}
            className="eyebrow group flex min-h-11 shrink-0 items-center gap-3 text-bone/80 hover:text-ember"
          >
            Scroll
            <span aria-hidden className="relative flex h-10 w-6 justify-center overflow-hidden border border-bone/25 group-hover:border-ember">
              <motion.span
                className="absolute top-0"
                animate={reduce ? { y: 12 } : { y: [-16, 40] }}
                transition={reduce ? { duration: 0 } : { duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              >
                <ArrowDown className="size-4 text-ember" />
              </motion.span>
            </span>
          </button>
        </div>
      </motion.div>
    </section>
  );
}
