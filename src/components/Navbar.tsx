import { useEffect, useState, type MouseEvent } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, MessageCircle, Phone, X } from "lucide-react";
import { business, navLinks, whatsappLink } from "../data/site";
import { useScrollSpy } from "../hooks/useScrollSpy";
import { useDialog } from "../hooks/useDialog";
import { scrollToSection } from "../lib/scroll";
import { cn } from "../utils/cn";
import { Logo } from "./ui/Logo";
import { Button } from "./ui/Button";
import { ease } from "./ui/Reveal";

const ids = navLinks.map((l) => l.id);

export function Navbar({ onJoin }: { onJoin: () => void }) {
  const active = useScrollSpy(ids);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const drawerRef = useDialog<HTMLDivElement>(open, () => setOpen(false));
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const close = () => desktop.matches && setOpen(false);
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  const go = (id: string) => (event: MouseEvent) => {
    event.preventDefault();
    const wasOpen = open;
    setOpen(false);
    // Wait for the drawer to release the scroll lock before moving.
    window.setTimeout(() => scrollToSection(id), wasOpen ? 60 : 0);
  };

  const join = () => {
    const wasOpen = open;
    setOpen(false);
    window.setTimeout(onJoin, wasOpen ? 60 : 0);
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-500",
          scrolled ? "border-bone/10 bg-ink/85 backdrop-blur-xl" : "border-transparent bg-gradient-to-b from-ink/70 to-transparent",
        )}
      >
        <nav
          aria-label="Primary"
          className={cn(
            "shell flex items-center justify-between gap-3 transition-[height] duration-500",
            scrolled ? "h-14 lg:h-16" : "h-16 lg:h-20",
          )}
        >
          <a
            href="#home"
            onClick={go("home")}
            aria-label="VIBEHOUSE FITNESS, back to top"
            className="flex min-h-11 shrink-0 items-center"
          >
            <Logo compact />
          </a>

          <ul className="hidden items-center lg:flex">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={go(link.id)}
                  aria-current={active === link.id ? "location" : undefined}
                  className={cn(
                    "relative block px-2 py-3 text-[0.68rem] font-bold uppercase tracking-[0.14em] transition-colors xl:px-4",
                    active === link.id ? "text-bone" : "text-ash hover:text-bone",
                  )}
                >
                  {link.label}
                  {active === link.id && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-2 bottom-0.5 h-0.5 bg-ember xl:inset-x-4"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <Button
              onClick={join}
              className="min-h-11 gap-2 whitespace-nowrap px-3.5 text-[0.6875rem] tracking-[0.1em] max-sm:[&>svg]:hidden sm:px-5 sm:text-xs sm:tracking-[0.18em]"
            >
              Join Now
            </Button>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="grid size-11 place-items-center border border-bone/20 transition-colors hover:border-ember hover:text-ember lg:hidden"
            >
              <Menu aria-hidden className="size-5" />
            </button>
          </div>
        </nav>
        <motion.div aria-hidden style={{ scaleX: progress }} className="absolute inset-x-0 bottom-[-1px] h-px origin-left bg-ember" />
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="drawer"
            className="fixed inset-0 z-[60] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div aria-hidden onClick={() => setOpen(false)} className="absolute inset-0 bg-ink/70 backdrop-blur-sm" />
            <motion.div
              ref={drawerRef}
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.45, ease }}
              className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col overflow-y-auto border-l border-bone/10 bg-coal"
            >
              <div className="flex h-16 shrink-0 items-center justify-between border-b border-bone/10 px-5 sm:px-6">
                <Logo />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="grid size-11 place-items-center border border-bone/20 hover:border-ember hover:text-ember"
                >
                  <X aria-hidden className="size-5" />
                </button>
              </div>

              <ul className="flex-1 px-5 py-3 sm:px-6">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.id}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.12 + i * 0.05, ease }}
                    className="border-b border-bone/10"
                  >
                    <a
                      href={`#${link.id}`}
                      onClick={go(link.id)}
                      aria-current={active === link.id ? "location" : undefined}
                      className={cn(
                        "display flex items-baseline justify-between py-3 text-3xl transition-colors hover:text-ember sm:text-4xl",
                        active === link.id && "text-ember",
                      )}
                    >
                      {link.label}
                      <span aria-hidden className="font-sans text-[0.65rem] font-bold tracking-widest text-ash">
                        0{i + 1}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>

              <div className="space-y-3 p-5 sm:p-6">
                <Button onClick={join} className="w-full">
                  Join Now
                </Button>
                <div className="grid grid-cols-2 gap-3">
                  <Button variant="outline" icon={Phone} href={business.phoneHref} className="px-3">
                    Call
                  </Button>
                  <Button variant="outline" icon={MessageCircle} href={whatsappLink()} target="_blank" rel="noreferrer" className="px-3">
                    WhatsApp
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
