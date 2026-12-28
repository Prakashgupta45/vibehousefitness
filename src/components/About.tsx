import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { scrollToSection } from "../lib/scroll";
import { SmartImage } from "./ui/SmartImage";
import { SectionLabel } from "./ui/SectionLabel";
import { Reveal, RevealLines, ease } from "./ui/Reveal";
import { Button } from "./ui/Button";

const principles = [
  { title: "Show up", text: "Consistency beats intensity that only lasts a week. The first win is walking through the door." },
  { title: "Train with intent", text: "Every session has a purpose: a lift to improve, a distance to cover, a rep to do cleaner." },
  { title: "Raise the bar", text: "Small, steady progress compounds. We would rather you get better for years than burn out in a month." },
];

export function About() {
  const [expanded, setExpanded] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // Relative to the photo's own height, so the drift stays in proportion on every screen.
  const float = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["16%", "-16%"]);

  return (
    <section id="about" aria-labelledby="about-title" className="section-y relative overflow-hidden">
      <div className="shell">
        <SectionLabel index="01">About the gym</SectionLabel>

        <RevealLines
          id="about-title"
          className="display mt-5 text-section md:mt-8 md:text-[clamp(3.25rem,9vw,8.5rem)]"
          lines={[
            "More than a workout.",
            <span key="2" className="block lg:pl-[16%]">
              It's your <span className="text-ember">standard.</span>
            </span>,
          ]}
        />

        <div className="mt-9 grid gap-10 md:mt-12 md:grid-cols-2 lg:mt-16 lg:grid-cols-12 lg:gap-8 xl:mt-20">
          {/* Image composition */}
          <div ref={ref} className="relative self-start pb-14 lg:col-span-6 lg:pb-20">
            <Reveal className="w-[82%]">
              <SmartImage
                id={14524649}
                alt="Woman curling a barbell under a studio light"
                sizes="(min-width: 768px) 68vw, 140vw"
                className="aspect-[4/5]"
                imgClassName="object-[68%_center]"
              />
            </Reveal>
            <motion.div style={{ y: float }} className="absolute bottom-0 right-0 w-[48%] border-8 border-ink">
              <SmartImage
                id={13863730}
                alt="Close-up of weight plates and bars on a gym rack"
                sizes="(min-width: 768px) 24vw, 45vw"
                className="aspect-[3/4]"
              />
            </motion.div>
            <span aria-hidden className="absolute -left-5 top-10 hidden h-40 w-1.5 bg-ember md:block" />
          </div>

          {/* Story */}
          <div className="md:self-center lg:col-span-5 lg:col-start-8">
            <Reveal>
              <p className="max-w-[34rem] text-pretty text-xl font-medium leading-snug lg:text-2xl">
                VIBEHOUSE FITNESS is a Dehradun gym on EC Road for people who want to feel stronger, move better and keep
                their word to themselves.
              </p>
              <p className="mt-5 max-w-[34rem] text-pretty leading-relaxed text-ash lg:mt-6">
                The name says it: a house with a vibe. A place where the energy in the room pulls you into one more set,
                where beginners are welcome to learn and regulars have space to push. No shortcuts, no show. Just the work,
                done well and done often.
              </p>
            </Reveal>

            <AnimatePresence initial={false}>
              {expanded && (
                <motion.div
                  id="about-more"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.5, ease }}
                  className="overflow-hidden"
                >
                  <ol className="mt-8 border-t border-bone/10">
                    {principles.map((p, i) => (
                      <li key={p.title} className="flex gap-5 border-b border-bone/10 py-5">
                        <span className="display text-3xl text-ember">{i + 1}</span>
                        <div>
                          <h3 className="display text-2xl">{p.title}</h3>
                          <p className="mt-1.5 text-sm leading-relaxed text-ash">{p.text}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                  <button
                    type="button"
                    onClick={() => scrollToSection("facilities")}
                    className="mt-5 min-h-11 text-sm font-bold text-ember underline underline-offset-4 hover:text-ember-hot"
                  >
                    See the training zones
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            <Reveal className="mt-7 lg:mt-10">
              <Button
                variant="outline"
                icon={expanded ? Minus : Plus}
                onClick={() => setExpanded((v) => !v)}
                aria-expanded={expanded}
                aria-controls="about-more"
              >
                {expanded ? "Show Less" : "Discover More"}
              </Button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
