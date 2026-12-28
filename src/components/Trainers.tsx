import { ArrowUpRight } from "lucide-react";
import { trainers } from "../data/site";
import { cn } from "../utils/cn";
import { SmartImage } from "./ui/SmartImage";
import { SectionLabel } from "./ui/SectionLabel";
import { Reveal, RevealLines } from "./ui/Reveal";

export function Trainers({ onEnquire }: { onEnquire: (focus: string) => void }) {
  return (
    <section id="trainers" aria-labelledby="trainers-title" className="section-y border-t border-bone/10 bg-coal">
      <div className="shell">
        <div className="flex flex-col justify-between gap-4 md:gap-6 lg:flex-row lg:items-end lg:gap-8">
          <div>
            <SectionLabel index="04">Trainers</SectionLabel>
            <RevealLines
              id="trainers-title"
              className="display mt-5 text-section md:mt-6 md:text-[clamp(3.25rem,8vw,7rem)]"
              lines={["In your", <span key="2" className="text-ember">corner.</span>]}
            />
          </div>
          <Reveal className="max-w-lg lg:max-w-sm">
            <p className="text-pretty leading-relaxed text-ash">
              Good coaching meets you where you are. These are sample profiles showing how your training team will be
              presented.
            </p>
            <p className="eyebrow mt-4 inline-block border border-ember/60 px-3 py-2 tracking-[0.14em] text-ember sm:tracking-[0.26em]">
              Demo profiles · Stock photography
            </p>
          </Reveal>
        </div>

        <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 md:mt-10 md:gap-x-5 md:gap-y-10 lg:mt-14 lg:grid-cols-4 lg:gap-x-4">
          {trainers.map((t, i) => (
            <li key={t.name} className={cn(i % 2 === 1 && "lg:mt-16")}>
              <Reveal delay={i * 0.08}>
                <article className="group">
                  <div className="relative">
                    <SmartImage
                      id={t.image}
                      alt={t.alt}
                      sizes="(min-width: 1024px) 26vw, 50vw"
                      className="aspect-[3/4] md:max-lg:aspect-[5/6]"
                      imgClassName="grayscale group-hover:grayscale-0 group-focus-within:grayscale-0 group-hover:scale-105"
                    />
                    <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-transparent" />
                    {/* Bottom corner on phones, where the top would cover the trainer's face */}
                    <span className="absolute bottom-0 left-0 bg-bone px-1.5 py-1 text-[0.6875rem] font-extrabold uppercase tracking-[0.02em] text-ink sm:bottom-auto sm:top-0 sm:px-3 sm:py-1.5 sm:tracking-[0.16em]">
                      Demo profile
                    </span>
                    <button
                      type="button"
                      onClick={() => onEnquire(t.role)}
                      aria-label={`Enquire about ${t.role}`}
                      className="absolute bottom-2.5 right-2.5 grid size-11 place-items-center bg-ember text-ink transition-[background-color,translate] duration-300 hover:bg-bone group-hover:-translate-y-1 sm:bottom-4 sm:right-4 sm:size-12"
                    >
                      <ArrowUpRight aria-hidden className="size-5" />
                    </button>
                  </div>
                  <div className="relative border-b border-bone/15 pb-4 pt-3.5 sm:pb-5 sm:pt-5">
                    <span aria-hidden className="absolute bottom-[-1px] left-0 h-0.5 w-10 bg-ember transition-all duration-500 group-hover:w-full" />
                    <p className="eyebrow tracking-[0.04em] text-ember sm:tracking-[0.2em] xl:tracking-[0.26em]">{t.role}</p>
                    <h3 className="display mt-1.5 text-2xl sm:mt-2 sm:text-4xl lg:text-3xl xl:text-4xl">{t.name}</h3>
                    <p className="mt-1.5 text-pretty text-xs leading-relaxed text-ash sm:mt-2 sm:text-sm">{t.note}</p>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
