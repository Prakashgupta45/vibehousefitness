import { useEffect, useState } from "react";
import { ArrowUp, MapPin, Navigation } from "lucide-react";
import { business, navLinks, whatsappLink } from "../data/site";
import { scrollToSection } from "../lib/scroll";
import { Logo } from "./ui/Logo";
import { Button } from "./ui/Button";
import { MapEmbed } from "./ui/MapEmbed";
import { FacebookIcon, InstagramIcon, YoutubeIcon } from "./ui/SocialIcons";

// Profiles the gym has not supplied yet. Instagram is a real link below.
const socials = [
  { name: "Facebook", icon: FacebookIcon },
  { name: "YouTube", icon: YoutubeIcon },
];

export function Footer() {
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (!notice) return;
    const t = window.setTimeout(() => setNotice(""), 3500);
    return () => window.clearTimeout(t);
  }, [notice]);

  return (
    <footer className="relative overflow-hidden border-t border-bone/12 bg-ink pb-[calc(5.5rem+env(safe-area-inset-bottom))] pt-12 md:pt-16 lg:pb-10 lg:pt-20">
      <div className="shell">
        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          <div className="sm:col-span-2 lg:col-span-5">
            <Logo />
            <p className="display mt-6 max-w-sm text-3xl md:max-w-none md:text-4xl lg:mt-8 lg:max-w-sm">
              Built by discipline. <span className="text-ember max-md:block">Defined by strength.</span>
            </p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-3">
            <h2 className="eyebrow text-ash">Quick links</h2>
            <ul className="mt-2 grid grid-cols-2 gap-x-6 lg:mt-3">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(l.id);
                    }}
                    className="flex min-h-11 items-center text-sm font-semibold transition-[color,translate] hover:translate-x-1 hover:text-ember lg:min-h-10"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <h2 className="eyebrow text-ash">Contact</h2>
            <address className="mt-4 text-sm not-italic leading-relaxed">
              <p className="max-w-sm text-pretty">{business.addressShort}</p>
              <p className="mt-1 flex flex-wrap gap-x-5 font-bold">
                <a href={business.phoneHref} className="inline-flex min-h-11 items-center hover:text-ember">
                  {business.phoneDisplay}
                </a>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center text-ember underline underline-offset-4"
                >
                  WhatsApp
                </a>
              </p>
            </address>

            <h2 className="eyebrow mt-5 text-ash">Follow us</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={business.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Instagram (opens in a new tab)"
                className="flex h-12 items-center gap-3 border border-ember px-4 text-xs font-extrabold uppercase tracking-[0.18em] text-ember transition-colors hover:bg-ember hover:text-ink"
              >
                <InstagramIcon />
                Follow us
              </a>
              {socials.map(({ name, icon: Icon }) => (
                <button
                  key={name}
                  type="button"
                  aria-label={`${name} (link coming soon)`}
                  onClick={() => setNotice(`${name} profile link to be added by the gym.`)}
                  className="grid size-12 place-items-center border border-bone/20 transition-colors hover:border-ember hover:bg-ember hover:text-ink"
                >
                  <Icon />
                </button>
              ))}
            </div>
            <p role="status" className="mt-3 min-h-5 text-sm text-ember">
              {notice}
            </p>
          </div>
        </div>

        {/* Location map */}
        <div className="mt-7 grid gap-6 border-t border-bone/12 pt-8 md:mt-10 md:grid-cols-12 md:items-center md:gap-8 md:pt-10 lg:mt-14 lg:gap-10">
          <div className="md:col-span-5 lg:col-span-4">
            <h2 className="eyebrow flex items-center gap-2 text-ash">
              <MapPin aria-hidden className="size-4 text-ember" /> Our location
            </h2>
            <p className="display mt-3 text-3xl xl:text-4xl">Find us on EC Road.</p>
            <address className="mt-3 text-sm not-italic leading-relaxed text-bone/85 md:mt-4">
              {business.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <Button
              href={business.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              icon={Navigation}
              className="mt-5 md:mt-6"
            >
              Get Directions
            </Button>
          </div>
          <MapEmbed
            title="Footer map: VIBEHOUSE FITNESS, Drona Tower, EC Road, Dehradun"
            className="aspect-[3/2] w-full rounded-2xl sm:aspect-[16/9] md:col-span-7 md:aspect-[4/3] lg:col-span-8 lg:aspect-[21/9]"
          />
        </div>

        <p aria-hidden className="display text-outline mt-8 select-none whitespace-nowrap text-center text-[21vw] leading-[0.85] md:mt-12 xl:text-[18rem] 3xl:text-[23rem]">
          Vibehouse
        </p>

        <div className="mt-6 flex flex-col gap-3 border-t border-bone/12 pt-5 text-xs leading-relaxed text-ash md:mt-8 md:pt-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
          <p>© {new Date().getFullYear()} VIBEHOUSE FITNESS. All rights reserved.</p>
          <p className="max-w-sm text-pretty lg:text-center">
            Website proposal demo. Photography is illustrative stock imagery. Pricing, trainer profiles and testimonials are
            samples.
          </p>
          <button
            type="button"
            onClick={() => scrollToSection("home")}
            className="eyebrow flex min-h-11 shrink-0 items-center gap-2 self-start whitespace-nowrap text-bone hover:text-ember lg:self-auto"
          >
            Back to top <ArrowUp aria-hidden className="size-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
