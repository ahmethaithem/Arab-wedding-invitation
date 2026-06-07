import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import timingBg from "../forTiming.png";

const targetTime = new Date("2026-11-15T21:00:00+03:00").getTime();

function getTimeLeft() {
  const distance = Math.max(targetTime - Date.now(), 0);

  return {
    days: Math.floor(distance / (1000 * 60 * 60 * 24)),
    hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((distance / (1000 * 60)) % 60),
    seconds: Math.floor((distance / 1000) % 60),
  };
}

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);

  useEffect(() => {
    const interval = window.setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => window.clearInterval(interval);
  }, []);

  const items = [
    { label: "يوم", value: timeLeft.days },
    { label: "ساعة", value: timeLeft.hours },
    { label: "دقيقة", value: timeLeft.minutes },
    { label: "ثانية", value: timeLeft.seconds },
  ];

  return (
    <section className="relative z-10 px-4 py-10 sm:px-6">
      <motion.div
        className="relative mx-auto max-w-6xl overflow-hidden rounded-[8px] border border-champagne/30 bg-pearl shadow-silk"
        initial={{ opacity: 0, y: 34 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <img
          src={timingBg}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-ivory/86 via-ivory/68 to-pearl/82" />
        <div className="relative px-4 py-9 text-center sm:px-8 sm:py-12">
          <p dir="ltr" className="text-sm font-medium text-rosewood">
            15 November 2026
          </p>
          <h2 className="mt-2 text-3xl font-bold text-oud sm:text-5xl">
            العد التنازلي لليلة العمر
          </h2>
          <div
            className="mx-auto mt-8 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
            aria-live="polite"
          >
            {items.map((item) => (
              <div
                key={item.label}
                className="rounded-[6px] border border-champagne/45 bg-ivory/86 px-3 py-4 shadow-[0_12px_28px_rgba(116,79,38,0.11)] backdrop-blur"
              >
                <div className="font-names text-4xl font-semibold text-oldgold sm:text-5xl">
                  {String(item.value).padStart(2, "0")}
                </div>
                <div className="mt-1 text-sm font-medium text-oud sm:text-base">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
