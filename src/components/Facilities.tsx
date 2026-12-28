import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { facilities, type Facility } from "../data/site";
import { cn } from "../utils/cn";
import { SmartImage } from "./ui/SmartImage";
import { SectionLabel } from "./ui/SectionLabel";
import { Reveal, RevealLines } from "./ui/Reveal";

type Enquire = (facility: Facility) => void;

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="border border-bone/25 bg-ink/40 px-3 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.16em]">
          {item}
        </li>
      ))}
    </ul>
  );
}

function AskButton({ facility, onEnquire, tabbable = true }: { facility: Facility; onEnquire: Enquire; tabbable?: boolean }) {
  return (
    <button
      type="button"
      tabIndex={tabbable ? 0 : -1}
      onClick={() => onEnquire(facility)}
      className="group/ask pointer-events-auto inline-flex min-h-11 items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-ember hover:text-bone"
    >
      Ask about {facility.short}
      <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover/ask:-translate-y-0.5 group-hover/ask:translate-x-0.5" />
    </button>
  );
}

export function Facilities({ onEnquire }: { onEnquire: Enquire }) {
  const [active, setActive] = useState(0);

  return (
    <section id="facilities" aria-labelledby="facilities-title" className="section-y border-t border-bone/10 bg-coal">
      <div className="shell">
        <div className="flex flex-col justify-between gap-4 md:gap-6 lg:flex-row lg:items-end lg:gap-8">
          <div>
            <SectionLabel index="02">Facilities</SectionLabel>
            <RevealLines
              id="facilities-title"
              className="display mt-5 text-section md:mt-6 md:text-[clamp(3.25rem,8vw,7rem)]"
              lines={["Five ways", <span key="2">to get <span className="text-ember">better.</span></span>]}
            />
          </div>
          <Reveal>
            <p className="max-w-lg text-pretty leading-relaxed text-ash lg:max-w-sm">
              Strength, stamina and movement, with guidance when you want it. Pick a zone to see what each one trains.
            </p>
          </Reveal>
        </div>

        {/* Desktop: expanding panels */}
        <Reveal className="mt-12 hidden h-[34rem] gap-1.5 lg:flex xl:mt-14 xl:h-[38rem] 3xl:h-[42rem]">
          {facilities.map((f, i) => {
            const open = active === i;
            return (
              <article
                key={f.title}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={cn(
                  "relative min-w-0 basis-0 overflow-hidden transition-[flex-grow] duration-700 ease-[cubic-bezier(.2,.8,.2,1)]",
                  open ? "grow-[3.6]" : "grow",
                )}
              >
                <SmartImage
                  id={f.image}
                  alt={f.alt}
                  sizes="70vw"
                  className="absolute inset-0"
                  imgClassName={cn(open ? "scale-100 grayscale-0" : "scale-110 grayscale brightness-75")}
                  style={{ objectPosition: f.position }}
                />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-transparent" />
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-expanded={open}
                  aria-label={`${f.title} details`}
                  className="absolute inset-0 focus-visible:outline-offset-[-3px]"
                />

                <span aria-hidden className={cn("absolute inset-x-0 top-0 h-1 origin-left bg-ember transition-transform duration-700", open ? "scale-x-100" : "scale-x-0")} />
                <span aria-hidden className="pointer-events-none absolute left-5 top-6 text-xs font-bold tracking-widest">
                  0{i + 1}
                </span>

                {/* Collapsed label */}
                <span
                  aria-hidden
                  className={cn(
                    "display pointer-events-none absolute bottom-7 left-1/2 -translate-x-1/2 rotate-180 whitespace-nowrap text-3xl transition-opacity duration-300 [writing-mode:vertical-rl]",
                    open ? "opacity-0" : "opacity-100 delay-300",
                  )}
                >
                  {f.short}
                </span>

                {/* Expanded content */}
                <div
                  className={cn(
                    "pointer-events-none absolute bottom-0 left-0 w-[23rem] p-7 transition-[opacity,translate,visibility] duration-500 xl:w-[31rem] xl:p-9",
                    open ? "visible translate-y-0 opacity-100 delay-200" : "invisible translate-y-4 opacity-0",
                  )}
                >
                  <h3 className="display text-5xl xl:text-6xl">{f.title}</h3>
                  <p className="mt-4 max-w-sm text-sm leading-relaxed text-bone/85">{f.description}</p>
                  <div className="mt-5">
                    <Tags items={f.focus} />
                  </div>
                  <div className="relative mt-4">
                    <AskButton facility={f} onEnquire={onEnquire} tabbable={open} />
                  </div>
                </div>
              </article>
            );
          })}
        </Reveal>

        {/* Mobile and tablet: stacked cards */}
        <ul className="mt-7 grid gap-3 sm:grid-cols-2 md:mt-10 md:gap-4 lg:hidden">
          {facilities.map((f, i) => (
            <li key={f.title} className={cn(i === 0 && "sm:col-span-2")}>
              <Reveal className="h-full">
                <article className="group relative flex h-full min-h-[19rem] flex-col justify-end overflow-hidden sm:min-h-[22rem] md:min-h-[24rem]">
                  <SmartImage
                    id={f.image}
                    alt={f.alt}
                    sizes={i === 0 ? "(min-width: 640px) 95vw, 125vw" : "(min-width: 640px) 78vw, 125vw"}
                    className="absolute inset-0"
                    imgClassName="group-hover:scale-105"
                    style={{ objectPosition: f.position }}
                  />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink from-10% via-ink/70 to-transparent" />
                  <span aria-hidden className="absolute left-5 top-5 bg-ember px-2 py-1 text-xs font-extrabold text-ink">
                    0{i + 1}
                  </span>
                  <div className="relative px-5 pb-3 pt-5 md:px-6 md:pb-4">
                    <h3 className="display text-3xl md:text-[2rem]">{f.title}</h3>
                    <p className="mt-2 max-w-md text-pretty text-sm leading-relaxed text-bone/85 md:mt-3">{f.description}</p>
                    <div className="mt-1 md:mt-2">
                      <AskButton facility={f} onEnquire={onEnquire} />
                    </div>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>

        <p className="mt-5 max-w-sm text-pretty text-xs leading-relaxed text-ash md:mt-6">
          Zone descriptions are indicative. Please confirm current equipment and availability with the gym.
        </p>
      </div>
    </section>
  );
}
