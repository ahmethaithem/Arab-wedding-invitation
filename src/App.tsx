import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useState, type CSSProperties } from "react";
import backgroundImage from "./backgrownd.png";
import Countdown from "./components/Countdown";
import EventDetails from "./components/EventDetails";
import FloatingParticles from "./components/FloatingParticles";
import FormalInvitation from "./components/FormalInvitation";
import Hero from "./components/Hero";
import Location from "./components/Location";
import MusicToggle from "./components/MusicToggle";
import OpeningScene from "./components/OpeningScene";
import RSVP from "./components/RSVP";
import SectionDivider from "./components/SectionDivider";

export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [showOpening, setShowOpening] = useState(true);

  const handleOpeningReveal = useCallback(() => {
    window.scrollTo({ left: 0, top: 0, behavior: "auto" });
    setIsOpened(true);
  }, []);

  const handleOpeningComplete = useCallback(() => {
    setShowOpening(false);
  }, []);

  return (
    <div
      dir="rtl"
      className="luxury-page-shell relative min-h-screen overflow-x-hidden bg-ivory font-arabic text-espresso"
    >
      <AnimatePresence>
        {showOpening && (
          <OpeningScene
            onReveal={handleOpeningReveal}
            onComplete={handleOpeningComplete}
          />
        )}
      </AnimatePresence>

      <main aria-hidden={!isOpened ? "true" : undefined}>
        <Hero isRevealed={isOpened} />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isOpened ? 1 : 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="stationery-sections site-floral-background relative bg-gradient-to-b from-ivory via-[#f7ead8] to-ivory"
          style={
            { "--site-floral-image": `url(${backgroundImage})` } as CSSProperties
          }
        >
          <FloatingParticles className="opacity-40" count={24} />
          <FormalInvitation />
          <div className="formal-countdown-transition">
            <SectionDivider />
          </div>
          <Countdown />
          <SectionDivider />
          <EventDetails />
          <SectionDivider />
          <Location />
          <SectionDivider />
          <RSVP />
        </motion.div>
      </main>
      <MusicToggle />
    </div>
  );
}
