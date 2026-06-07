import { motion } from "framer-motion";
import { ExternalLink, MapPin, Navigation } from "lucide-react";

const mapUrl =
  "https://www.google.com/maps/search/?api=1&query=Riyadh%20Saudi%20Arabia";

export default function Location() {
  return (
    <section className="relative z-10 px-4 py-10 sm:px-6 sm:py-14">
      <motion.div
        className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch"
        initial={{ opacity: 0, y: 34 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex flex-col justify-center rounded-[8px] border border-champagne/35 bg-ivory/88 p-6 shadow-silk sm:p-8">
          <div className="grid size-12 place-items-center rounded-[6px] border border-champagne/35 bg-pearl text-oldgold">
            <MapPin size={23} strokeWidth={1.7} />
          </div>
          <h2 className="mt-5 text-3xl font-bold text-oud sm:text-5xl">
            موقع الحفل
          </h2>
          <p className="mt-4 text-lg font-medium leading-8 text-espresso/78">
            قاعة الاحتفال
            <br />
            الرياض، المملكة العربية السعودية
          </p>
          <a
            href={mapUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-7 inline-flex w-fit items-center gap-2 rounded-[6px] border border-oldgold/50 bg-oldgold px-5 py-3 font-bold text-ivory shadow-[0_14px_28px_rgba(116,79,38,0.18)] transition hover:bg-oud focus:outline-none focus-visible:ring-2 focus-visible:ring-oldgold focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
          >
            <Navigation size={18} strokeWidth={1.8} />
            فتح الموقع على الخريطة
            <ExternalLink size={16} strokeWidth={1.8} />
          </a>
        </div>

        <div className="relative min-h-[330px] overflow-hidden rounded-[8px] border border-champagne/35 bg-[#efe3d0] shadow-silk">
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(166,118,45,0.12)_1px,transparent_1px),linear-gradient(0deg,rgba(166,118,45,0.12)_1px,transparent_1px)] bg-[size:48px_48px]" />
          <div className="absolute left-[-8%] top-[22%] h-10 w-[118%] rotate-[-8deg] bg-ivory/74 shadow-[0_16px_30px_rgba(116,79,38,0.08)]" />
          <div className="absolute right-[6%] top-[-8%] h-[116%] w-9 rotate-[14deg] bg-ivory/74 shadow-[0_16px_30px_rgba(116,79,38,0.08)]" />
          <div className="absolute bottom-[18%] left-[-10%] h-8 w-[120%] rotate-[18deg] bg-sage/20" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_55%_48%,rgba(255,248,237,0.74),transparent_18rem)]" />
          <motion.div
            className="absolute left-1/2 top-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-oldgold/35 bg-ivory text-oldgold shadow-gold"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <MapPin size={32} strokeWidth={1.6} />
          </motion.div>
          <div className="absolute bottom-5 right-5 rounded-[6px] border border-champagne/35 bg-ivory/86 px-4 py-3 text-sm font-bold text-oud shadow-[0_12px_24px_rgba(116,79,38,0.12)]">
            قاعة الاحتفال
          </div>
        </div>
      </motion.div>
    </section>
  );
}
