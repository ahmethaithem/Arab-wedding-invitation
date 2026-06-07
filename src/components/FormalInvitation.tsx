import { motion } from "framer-motion";
import quteBg from "../qute.png";

export default function FormalInvitation() {
  return (
    <section className="relative z-10 px-4 py-8 sm:px-6 sm:py-12">
      <motion.div
        className="mx-auto max-w-[760px]"
        initial={{ opacity: 0, y: 42, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.24 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="relative aspect-[1024/1792] overflow-hidden rounded-[8px] border border-champagne/35 bg-ivory shadow-gold">
          <img
            src={quteBg}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-x-[8%] bottom-[8%] top-[27%] flex items-stretch justify-center text-center sm:inset-x-[9%] sm:bottom-[9%]">
            <div className="formal-copy flex h-full max-w-[94%] flex-col justify-around overflow-hidden text-oud">
              <p className="font-bold text-oldgold">بسم الله الرحمن الرحيم</p>
              <p className="formal-verse mx-auto max-w-[94%] font-semibold text-oldgold">
                ﴿وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنْفُسِكُمْ
                أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم
                مَّوَدَّةً وَرَحْمَةً﴾
              </p>
              <div className="mx-auto h-px w-28 bg-gradient-to-r from-transparent via-champagne to-transparent sm:w-40" />
              <div className="space-y-1 font-semibold text-espresso sm:space-y-2.5">
                <p>يتشرف السيد عبد العزيز وحرمه الكريمة</p>
                <p>بدعوة جنابكم الكريم</p>
                <p>لمشاركتهم فرحة حفل زفاف أبنائهم</p>
                <p>وتشريفهم بحضور هذه المناسبة السعيدة</p>
                <p>سائلين الله أن يديم الأفراح والمسرات</p>
                <p>ويجعل أيامكم عامرة بالمحبة والسعادة</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
