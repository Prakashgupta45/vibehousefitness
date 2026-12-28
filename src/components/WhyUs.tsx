import { Compass, Dumbbell, Flame, Users } from "lucide-react";
import { SmartImage } from "./ui/SmartImage";
import { SectionLabel } from "./ui/SectionLabel";
import { Reveal, RevealLines } from "./ui/Reveal";

const reasons = [
  {
    icon: Dumbbell,
    title: "Modern equipment",
    text: "Train with equipment chosen for real progress, from your first guided set to your heaviest working weight.",
  },
  {
    icon: Users,
    title: "Supportive environment",
    text: "A room where asking for a spot or a form check is normal, and where every level of experience belongs.",
  },
  {
    icon: Flame,
    title: "Training-focused atmosphere",
    text: "The kind of energy that keeps phones down and effort up. Come in, lock in and leave better than you arrived.",
  },
  {
    icon: Compass,
    title: "Personalised guidance",
    text: "Your goals, history and schedule are yours. Guidance is shaped around them, not a one-size template.",
  },
];

export function WhyUs() {
  return (
    <section aria-labelledby="why-title" className="section-y">
      <div className="shell grid gap-8 md:gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionLabel index="03">Why choose us</SectionLabel>
            <RevealLines
              id="why-title"
              className="display mt-5 text-section md:mt-6 md:text-[clamp(3.25rem,7vw,6.5rem)]"
              lines={["Built for", "people who", <span key="3" className="text-ember">keep going.</span>]}
            />
            <Reveal className="mt-10 hidden lg:block">
              <SmartImage
                id={5497493}
                alt="Gymnastic ring hanging in a dimly lit training space"
                sizes="40vw"
                className="aspect-[16/10] max-w-md"
              />
            </Reveal>
          </div>
        </div>

        {/* One column on phones, two on tablets, one beside the sticky headline on desktop */}
        <ul className="md:max-lg:grid md:max-lg:grid-cols-2 md:max-lg:gap-x-10 lg:col-span-6 lg:col-start-7">
          {reasons.map((r, i) => (
            <li key={r.title} className="border-t border-bone/15 last:border-b md:max-lg:last:border-b-0">
              <Reveal>
                <div className="group relative grid grid-cols-[auto_1fr] gap-x-5 py-7 md:py-9 lg:gap-x-8 lg:py-11 xl:gap-x-10 xl:py-12">
                  <span
                    aria-hidden
                    className="absolute inset-x-0 -top-px h-px origin-left scale-x-0 bg-ember transition-transform duration-700 group-hover:scale-x-100"
                  />
                  <span className="grid size-12 place-items-center border border-bone/20 text-ember transition-colors duration-300 group-hover:border-ember group-hover:bg-ember group-hover:text-ink lg:size-16">
                    <r.icon aria-hidden className="size-6" strokeWidth={1.6} />
                  </span>
                  <div>
                    <p aria-hidden className="text-xs font-bold tracking-[0.2em] text-ash">
                      0{i + 1}
                    </p>
                    <h3 className="display mt-1.5 text-3xl lg:mt-2 lg:text-4xl xl:text-5xl">{r.title}</h3>
                    <p className="mt-2.5 max-w-md text-pretty leading-relaxed text-ash lg:mt-4">{r.text}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
