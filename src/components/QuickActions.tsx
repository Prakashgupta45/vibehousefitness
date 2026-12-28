import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Phone } from "lucide-react";
import { business, whatsappLink } from "../data/site";
import { WhatsAppIcon } from "./ui/SocialIcons";

/**
 * Phone and tablet action bar plus the floating WhatsApp button.
 *
 * The button never changes position. Below 1024px it sits in an empty slot at the end of
 * the bar (and of the hero's bottom strip), above that in the page gutter, so it does not
 * cover content or other buttons at any scroll position.
 */
export function QuickActions({ onJoin }: { onJoin: () => void }) {
  const [docked, setDocked] = useState(false);

  useEffect(() => {
    // The bar takes over from the hero's bottom strip as soon as the visitor scrolls.
    const update = () => setDocked(window.scrollY > 48);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <>
      <AnimatePresence>
        {docked && (
          <motion.div
            key="bar"
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            exit={{ y: "110%" }}
            transition={{ duration: 0.35 }}
            className="action-dock fixed inset-x-0 bottom-0 z-40 grid grid-cols-[1fr_1fr_4.5rem] border-t border-bone/15 bg-ink/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-lg transition-opacity lg:hidden"
          >
            <a href={business.phoneHref} className="flex min-h-16 items-center justify-center gap-2 text-xs font-extrabold uppercase tracking-widest">
              <Phone aria-hidden className="size-4 text-ember" /> Call
            </a>
            <button type="button" onClick={onJoin} className="min-h-16 bg-ember text-xs font-extrabold uppercase tracking-widest text-ink">
              Join Now
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp (opens in a new tab)"
        className="wa-float group fixed bottom-[calc(0.375rem+env(safe-area-inset-bottom))] right-2.5 z-40 grid size-13 place-items-center rounded-full text-white transition-[opacity,scale] duration-300 hover:scale-105 active:scale-95 lg:bottom-6 lg:right-1.5 lg:size-11 xl:right-2 xl:size-14 2xl:right-6"
      >
        <span aria-hidden className="wa-pulse absolute inset-0 rounded-full bg-[#25D366]" />
        <span className="relative grid size-full place-items-center rounded-full bg-[#25D366] shadow-[0_8px_28px_rgba(0,0,0,0.45)]">
          <WhatsAppIcon className="size-7 lg:size-6 xl:size-8" />
        </span>
        <span
          aria-hidden
          className="pointer-events-none absolute right-full mr-3 translate-x-1 whitespace-nowrap rounded-md bg-bone px-3 py-2 text-xs font-extrabold text-ink opacity-0 shadow-lg transition-[opacity,translate] duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
        >
          Chat with us
        </span>
      </a>
    </>
  );
}
