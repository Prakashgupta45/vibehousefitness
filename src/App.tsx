import { useCallback, useState } from "react";
import { MotionConfig } from "framer-motion";
import type { Facility, PlanId } from "./data/site";
import { scrollToSection } from "./lib/scroll";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Marquee } from "./components/Marquee";
import { About } from "./components/About";
import { Facilities } from "./components/Facilities";
import { WhyUs } from "./components/WhyUs";
import { Trainers } from "./components/Trainers";
import { Membership } from "./components/Membership";
import { Motivation } from "./components/Motivation";
import { Gallery } from "./components/Gallery";
import { Testimonials } from "./components/Testimonials";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { QuickActions } from "./components/QuickActions";
import type { Prefill } from "./components/EnquiryForm";

export default function App() {
  const [plan, setPlan] = useState<PlanId>("quarterly");
  const [prefill, setPrefill] = useState<Prefill>({ nonce: 0 });

  /** Pre-fills the enquiry form and takes the visitor to it. */
  const enquire = useCallback((data: Omit<Prefill, "nonce">) => {
    setPrefill((p) => ({ ...data, nonce: p.nonce + 1 }));
    scrollToSection("contact");
  }, []);

  const chooseMembership = useCallback(() => scrollToSection("membership"), []);

  const joinWithPlan = (id: PlanId) => {
    setPlan(id);
    enquire({ plan: id });
  };

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only z-[80] bg-ember px-4 py-3 font-bold text-ink focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
      >
        Skip to content
      </a>
      <Navbar onJoin={chooseMembership} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero onJoin={chooseMembership} />
        <Marquee />
        <About />
        <Facilities
          onEnquire={(f: Facility) => enquire({ message: `I would like to know more about ${f.title}.` })}
        />
        <WhyUs />
        <Trainers onEnquire={(focus) => enquire({ message: `I would like to know more about ${focus}.` })} />
        <Membership selected={plan} onSelect={setPlan} onJoin={joinWithPlan} />
        <Motivation onJoin={() => enquire({ plan })} />
        <Gallery />
        <Testimonials />
        <Contact prefill={prefill} />
      </main>
      <Footer />
      <QuickActions onJoin={chooseMembership} />
    </MotionConfig>
  );
}
