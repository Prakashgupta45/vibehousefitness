import { ArrowUpRight, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { business, whatsappLink } from "../data/site";
import { SectionLabel } from "./ui/SectionLabel";
import { Reveal, RevealLines } from "./ui/Reveal";
import { Button } from "./ui/Button";
import { MapEmbed } from "./ui/MapEmbed";
import { InstagramIcon } from "./ui/SocialIcons";
import { EnquiryForm, type Prefill } from "./EnquiryForm";

/** Keeps the two contact buttons on one row in narrow columns. */
const pair =
  "gap-2 whitespace-nowrap px-2 text-[0.6875rem] tracking-[0.06em] xl:gap-3 xl:px-4 xl:text-xs xl:tracking-[0.18em]";

export function Contact({ prefill }: { prefill: Prefill }) {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section-y">
      <div className="shell">
        <SectionLabel index="08">Contact</SectionLabel>
        <RevealLines
          id="contact-title"
          className="display mt-5 text-section md:mt-6 md:text-[clamp(3.25rem,9vw,8.5rem)]"
          lines={[
            <span key="1">
              <span className="block sm:inline">Walk in.</span> <span className="block text-ember sm:inline">Level up.</span>
            </span>,
          ]}
        />

        <div className="mt-9 grid gap-9 md:mt-12 md:gap-10 lg:mt-14 lg:grid-cols-12">
          {/* Tablet: details beside the map. Desktop: stacked next to the form. */}
          <Reveal className="md:max-lg:grid md:max-lg:grid-cols-2 md:max-lg:gap-8 lg:col-span-5">
            <div>
              <h3 className="display text-3xl">{business.name}</h3>
              <ul className="mt-4 border-t border-bone/12 md:mt-6">
                <li>
                  <a
                    href={business.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-start gap-4 border-b border-bone/12 py-5"
                  >
                    <MapPin aria-hidden className="mt-1 size-5 shrink-0 text-ember" />
                    <span className="flex-1">
                      <span className="eyebrow block text-ash">Visit</span>
                      <address className="mt-1.5 not-italic leading-relaxed">
                        {business.addressLines.map((l) => (
                          <span key={l} className="block">
                            {l}
                          </span>
                        ))}
                      </address>
                      <span className="mt-2 inline-block text-sm font-bold text-ember underline-offset-4 group-hover:underline">
                        Open in Google Maps
                      </span>
                    </span>
                    <ArrowUpRight aria-hidden className="size-5 text-ash transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-ember" />
                  </a>
                </li>
                <li>
                  <a href={business.phoneHref} className="group flex items-center gap-4 border-b border-bone/12 py-5">
                    <Phone aria-hidden className="size-5 shrink-0 text-ember" />
                    <span className="flex-1">
                      <span className="eyebrow block text-ash">Call</span>
                      <span className="display mt-1 block whitespace-nowrap text-3xl tracking-wide group-hover:text-ember sm:text-4xl md:text-3xl xl:text-4xl">
                        {business.phoneDisplay}
                      </span>
                    </span>
                    <ArrowUpRight aria-hidden className="size-5 text-ash group-hover:text-ember" />
                  </a>
                </li>
                <li>
                  <a
                    href={business.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 border-b border-bone/12 py-5"
                  >
                    <span className="text-ember">
                      <InstagramIcon />
                    </span>
                    <span className="flex-1">
                      <span className="eyebrow block text-ash">Follow us on Instagram</span>
                      <span className="mt-1.5 block font-bold group-hover:text-ember">@vibehousefitness</span>
                    </span>
                    <ArrowUpRight aria-hidden className="size-5 text-ash group-hover:text-ember" />
                  </a>
                </li>
              </ul>

              <div className="mt-5 grid grid-cols-2 gap-2.5 md:mt-6 xl:gap-3">
                <Button href={whatsappLink()} target="_blank" rel="noreferrer" icon={MessageCircle} className={pair}>
                  WhatsApp Us
                </Button>
                <Button variant="outline" href={business.directionsUrl} target="_blank" rel="noreferrer" icon={Navigation} className={pair}>
                  Directions
                </Button>
              </div>
            </div>

            <MapEmbed
              title="Map showing VIBEHOUSE FITNESS on EC Road, Dehradun"
              className="mt-5 h-56 md:max-lg:mt-0 md:max-lg:h-full lg:mt-6 lg:h-72"
            />
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <EnquiryForm prefill={prefill} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
