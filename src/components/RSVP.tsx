import { motion } from "framer-motion";
import { Check, UserRound } from "lucide-react";
import { FormEvent, useState } from "react";
import DownloadableInvitation from "./DownloadableInvitation";

export default function RSVP() {
  const [name, setName] = useState("");
  const [guestsCount, setGuestsCount] = useState(1);
  const [attendance, setAttendance] = useState("yes");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const displayName = name.trim() || "ضيف كريم";

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <section className="relative z-10 px-4 pb-20 pt-10 sm:px-6 sm:pb-24">
      <motion.div
        className="mx-auto max-w-4xl rounded-[8px] border border-champagne/35 bg-ivory/92 p-5 shadow-silk sm:p-8"
        initial={{ opacity: 0, y: 34 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="mx-auto max-w-2xl text-center">
          <div className="mx-auto grid size-12 place-items-center rounded-[6px] border border-champagne/35 bg-pearl text-oldgold">
            <UserRound size={23} strokeWidth={1.7} />
          </div>
          <h2 className="mt-5 text-3xl font-bold text-oud sm:text-5xl">
            تأكيد الحضور
          </h2>
        </div>

        {!isSubmitted ? (
          <form onSubmit={handleSubmit} className="mt-8 grid gap-5">
            <label className="grid gap-2 text-right font-bold text-oud">
              الاسم الثلاثي أو اسم العائلة
              <input
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="rounded-[6px] border border-champagne/35 bg-pearl px-4 py-3 font-medium text-espresso outline-none transition focus:border-oldgold focus:bg-ivory"
                placeholder="اكتب الاسم هنا"
              />
            </label>

            <label className="grid gap-2 text-right font-bold text-oud">
              عدد المرافقين
              <input
                type="number"
                min={0}
                max={20}
                value={guestsCount}
                onChange={(event) =>
                  setGuestsCount(Math.max(0, Number(event.target.value)))
                }
                className="rounded-[6px] border border-champagne/35 bg-pearl px-4 py-3 font-medium text-espresso outline-none transition focus:border-oldgold focus:bg-ivory"
              />
            </label>

            <fieldset className="rounded-[8px] border border-champagne/35 bg-pearl/70 p-4">
              <legend className="px-2 font-bold text-oud">تأكيد الحضور</legend>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <label className="flex cursor-pointer items-center gap-3 rounded-[6px] border border-champagne/30 bg-ivory px-4 py-3 font-medium text-espresso">
                  <input
                    type="radio"
                    name="attendance"
                    value="yes"
                    checked={attendance === "yes"}
                    onChange={(event) => setAttendance(event.target.value)}
                    className="accent-oldgold"
                  />
                  نعم، سأحضر
                </label>
                <label className="flex cursor-pointer items-center gap-3 rounded-[6px] border border-champagne/30 bg-ivory px-4 py-3 font-medium text-espresso">
                  <input
                    type="radio"
                    name="attendance"
                    value="no"
                    checked={attendance === "no"}
                    onChange={(event) => setAttendance(event.target.value)}
                    className="accent-oldgold"
                  />
                  أعتذر عن عدم الحضور
                </label>
              </div>
            </fieldset>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-[6px] border border-oldgold/50 bg-oldgold px-5 py-3 font-bold text-ivory shadow-[0_14px_28px_rgba(116,79,38,0.18)] transition hover:bg-oud focus:outline-none focus-visible:ring-2 focus-visible:ring-oldgold focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
            >
              <Check size={18} strokeWidth={1.8} />
              تأكيد الحضور
            </button>
          </form>
        ) : (
          <motion.div
            className="mt-8 rounded-[8px] border border-champagne/35 bg-pearl p-6 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mx-auto grid size-12 place-items-center rounded-full bg-oldgold text-ivory">
              <Check size={24} strokeWidth={1.8} />
            </div>
            <p className="mt-4 text-2xl font-bold text-oud">
              {attendance === "yes"
                ? "تم تأكيد حضوركم بنجاح"
                : "تم استلام ردكم بنجاح"}
            </p>
            <p className="mx-auto mt-3 max-w-xl text-base leading-8 text-espresso/75">
              يمكنكم تحميل بطاقة الدعوة وإبرازها عند الدخول
            </p>
            <div className="mt-6">
              <DownloadableInvitation
                guestName={displayName}
                guestsCount={guestsCount}
              />
            </div>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
