import { AnimatePresence, motion } from "framer-motion";
import { Check, Info } from "lucide-react";
import { useState } from "react";
import { formatINR, plans, type PlanId } from "../data/site";
import { cn } from "../utils/cn";
import { SectionLabel } from "./ui/SectionLabel";
import { Reveal, RevealLines } from "./ui/Reveal";
import { Button } from "./ui/Button";

type View = "total" | "monthly";

type Props = {
  selected: PlanId;
  onSelect: (id: PlanId) => void;
  onJoin: (id: PlanId) => void;
};

export function Membership({ selected, onSelect, onJoin }: Props) {
  const [view, setView] = useState<View>("total");
  const monthlyRate = plans[0].price;

  return (
    <section id="membership" aria-labelledby="membership-title" className="section-y relative overflow-hidden">
      <p
        aria-hidden
        className="display text-outline pointer-events-none absolute -right-4 top-10 hidden text-[15rem] opacity-30 md:block"
      >
        Join
      </p>
      <div className="shell relative">
        <SectionLabel index="05">Membership</SectionLabel>
        <div className="mt-5 flex flex-col justify-between gap-6 md:mt-6 md:flex-row md:items-end md:gap-8">
          <RevealLines
            id="membership-title"
            className="display text-section md:text-[clamp(3.25rem,8vw,7rem)]"
            lines={["Commit to", <span key="2">the <span className="text-ember">process.</span></span>]}
          />

          <Reveal>
            <div role="group" aria-label="Price display" className="inline-flex border border-bone/20 bg-ink p-1">
              {(
                [
                  ["total", "Plan total"],
                  ["monthly", "Per month"],
                ] as [View, string][]
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={view === value}
                  onClick={() => setView(value)}
                  className={cn(
                    "relative min-h-11 px-5 text-[0.68rem] font-extrabold uppercase tracking-[0.16em] transition-colors",
                    view === value ? "text-ink" : "text-ash hover:text-bone",
                  )}
                >
                  {view === value && <motion.span layoutId="price-toggle" className="absolute inset-0 bg-bone" />}
                  <span className="relative">{label}</span>
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-6 md:mt-8 lg:mt-10">
          <p className="flex max-w-[31rem] items-start gap-3 border-l-2 border-ember bg-char px-4 py-3 text-sm leading-relaxed text-bone/85">
            <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-ember" />
            <span>
              <strong className="font-extrabold uppercase tracking-wider text-ember">Demo pricing.</strong> All prices and
              inclusions below are samples for this website proposal. They are not the gym's actual rates.
            </span>
          </p>
        </Reveal>

        {/* Stacked on phones, side by side from tablet up so the plans can be compared */}
        <div className="mt-6 grid items-stretch gap-4 md:mt-12 md:grid-cols-3 md:gap-0 lg:mt-14">
          {plans.map((plan, i) => {
            const rec = !!plan.recommended;
            const isSelected = selected === plan.id;
            const perMonth = plan.price / plan.months;
            const saving = Math.round((1 - perMonth / monthlyRate) * 100);
            const shown = view === "total" ? plan.price : perMonth;
            const period = view === "monthly" || plan.months === 1 ? "/ month" : `/ ${plan.months} months`;

            return (
              <Reveal key={plan.id} delay={i * 0.1} className={cn("h-full", rec && "md:relative md:z-10 md:-my-5 md:h-[calc(100%+2.5rem)]")}>
                <article
                  onClick={() => onSelect(plan.id)}
                  aria-labelledby={`plan-${plan.id}`}
                  className={cn(
                    "relative flex h-full cursor-pointer flex-col border p-5 transition-[border-color,background-color,translate] duration-300 hover:-translate-y-1.5 sm:p-7 md:p-5 lg:p-7 xl:p-9",
                    rec
                      ? "border-ember bg-ember text-ink md:py-10 lg:py-12 xl:py-14"
                      : cn("bg-coal", isSelected ? "border-ember" : "border-bone/12 hover:border-bone/40"),
                  )}
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3 id={`plan-${plan.id}`} className="display text-4xl md:text-3xl xl:text-4xl">
                      {plan.name}
                    </h3>
                    <button
                      type="button"
                      onClick={() => onSelect(plan.id)}
                      aria-pressed={isSelected}
                      aria-label={`Select ${plan.name} plan`}
                      className={cn(
                        "grid size-11 shrink-0 place-items-center rounded-full border-2 transition-colors",
                        rec ? "border-ink focus-visible:outline-ink" : isSelected ? "border-ember" : "border-bone/30",
                        isSelected && (rec ? "bg-ink text-ember" : "bg-ember text-ink"),
                      )}
                    >
                      {isSelected && <Check aria-hidden className="size-5" strokeWidth={3} />}
                    </button>
                  </div>

                  <div className="mt-2 flex min-h-7 flex-wrap content-start items-center gap-1.5 md:mt-3 md:min-h-15 lg:min-h-7 lg:gap-2">
                    {rec && (
                      <span className="bg-ink px-2.5 py-1 text-[0.6875rem] font-extrabold uppercase tracking-[0.1em] text-ember">
                        Recommended
                      </span>
                    )}
                    <span
                      className={cn(
                        "border px-2.5 py-1 text-[0.6875rem] font-extrabold uppercase tracking-[0.1em]",
                        rec ? "border-ink/50" : "border-bone/25 text-ash",
                      )}
                    >
                      Demo pricing
                    </span>
                  </div>

                  <p className={cn("mt-3 text-sm font-medium md:min-h-10 lg:mt-4 lg:min-h-0", rec ? "text-ink" : "text-ash")}>{plan.tagline}</p>

                  <div className="mt-5 lg:mt-8">
                    <p className="flex flex-wrap items-end gap-x-2 gap-y-1 md:flex-col md:flex-nowrap md:items-start md:gap-2">
                      <AnimatePresence mode="popLayout" initial={false}>
                        <motion.span
                          key={shown}
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={{ y: -20, opacity: 0 }}
                          className="display text-6xl tabular-nums md:text-[3.4rem] lg:text-7xl xl:text-8xl"
                        >
                          {formatINR(shown)}
                        </motion.span>
                      </AnimatePresence>
                      <span className="whitespace-nowrap pb-1 text-xs font-bold uppercase tracking-wider md:pb-0 md:tracking-widest">{period}</span>
                    </p>
                    <p className={cn("mt-2 min-h-5 text-xs font-bold leading-relaxed md:min-h-10 xl:min-h-5", rec ? "text-ink" : "text-ember")}>
                      {saving > 0 ? `Sample saving of ${saving}% compared with monthly` : "Pay month to month"}
                    </p>
                  </div>

                  <ul className={cn("mb-6 mt-5 flex-1 space-y-2.5 border-t pt-5 text-sm lg:mb-9 lg:mt-8 lg:space-y-3 lg:pt-7", rec ? "border-ink/25" : "border-bone/12")}>
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex gap-3 font-medium">
                        <Check aria-hidden className={cn("mt-0.5 size-4 shrink-0", rec ? "text-ink" : "text-ember")} />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Button
                    variant={rec ? "dark" : "primary"}
                    onClick={(e) => {
                      e.stopPropagation();
                      onJoin(plan.id);
                    }}
                    className="w-full"
                    aria-label={`Join now with the ${plan.name} plan`}
                  >
                    Join Now
                  </Button>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
