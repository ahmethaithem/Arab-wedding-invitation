import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { CalendarDays, Clock3, MapPin, Shirt, Sparkles } from "lucide-react";

const details: Array<{
  title: string;
  value: string;
  icon: LucideIcon;
}> = [
  {
    title: "التاريخ",
    value: "15 November 2026",
    icon: CalendarDays,
  },
  {
    title: "الوقت",
    value: "9:00 مساءً",
    icon: Clock3,
  },
  {
    title: "المكان",
    value: "قاعة الاحتفال",
    icon: Sparkles,
  },
  {
    title: "المدينة",
    value: "الرياض، المملكة العربية السعودية",
    icon: MapPin,
  },
  {
    title: "الزي الرسمي",
    value: "رسمي / أنيق",
    icon: Shirt,
  },
];

export default function EventDetails() {
  return (
    <section className="relative z-10 px-4 py-10 sm:px-6 sm:py-14">
      <motion.div
        className="mx-auto max-w-6xl"
        initial={{ opacity: 0, y: 34 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-rosewood">تفاصيل المناسبة</p>
          <h2 className="mt-2 text-3xl font-bold text-oud sm:text-5xl">
            ليلة تليق بحضوركم
          </h2>
        </div>

        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {details.map((detail, index) => {
            const Icon = detail.icon;

            return (
              <motion.article
                key={detail.title}
                className="rounded-[8px] border border-champagne/35 bg-ivory/88 p-5 text-center shadow-[0_16px_36px_rgba(116,79,38,0.11)]"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="mx-auto grid size-11 place-items-center rounded-[6px] border border-champagne/35 bg-pearl text-oldgold">
                  <Icon size={21} strokeWidth={1.6} />
                </div>
                <h3 className="mt-4 text-sm font-bold text-oldgold">
                  {detail.title}
                </h3>
                <p
                  className="mt-2 min-h-12 text-base font-medium leading-7 text-oud"
                  dir={detail.value.includes("November") ? "ltr" : "rtl"}
                >
                  {detail.value}
                </p>
              </motion.article>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
