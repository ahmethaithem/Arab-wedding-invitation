import { motion } from "framer-motion";

export default function SectionDivider() {
  return (
    <motion.div
      aria-hidden="true"
      className="relative z-10 flex items-center justify-center px-6 py-7 sm:py-10"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="flex w-full max-w-[520px] items-center justify-center text-oldgold">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-champagne/65 to-oldgold/55" />
        <svg
          className="mx-3 h-9 w-40 shrink-0 sm:mx-4 sm:h-10 sm:w-52"
          viewBox="0 0 220 42"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M9 21C27 21 32 11 44 11C55 11 58 21 70 21C82 21 87 13 96 13C104 13 107 18 110 21C113 18 116 13 124 13C133 13 138 21 150 21C162 21 165 11 176 11C188 11 193 21 211 21"
            stroke="currentColor"
            strokeOpacity="0.56"
            strokeWidth="1.05"
            strokeLinecap="round"
          />
          <path
            d="M16 21C30 21 36 30 48 30C59 30 63 21 73 21M147 21C157 21 161 30 172 30C184 30 190 21 204 21"
            stroke="currentColor"
            strokeOpacity="0.38"
            strokeWidth="1"
            strokeLinecap="round"
          />
          <path
            d="M110 5C113.4 12.2 119.8 17.6 128 21C119.8 24.4 113.4 29.8 110 37C106.6 29.8 100.2 24.4 92 21C100.2 17.6 106.6 12.2 110 5Z"
            fill="currentColor"
            fillOpacity="0.1"
            stroke="currentColor"
            strokeOpacity="0.88"
            strokeWidth="1"
          />
          <path
            d="M110 11C112.2 15.4 116.4 18.9 122 21C116.4 23.1 112.2 26.6 110 31C107.8 26.6 103.6 23.1 98 21C103.6 18.9 107.8 15.4 110 11Z"
            stroke="currentColor"
            strokeOpacity="0.94"
            strokeWidth="1"
          />
          <path
            d="M82 21C90 21 94 16 99 10M82 21C90 21 94 26 99 32M138 21C130 21 126 16 121 10M138 21C130 21 126 26 121 32"
            stroke="currentColor"
            strokeOpacity="0.56"
            strokeWidth="1"
            strokeLinecap="round"
          />
          <path
            d="M52 21C57 15 62 15 67 21C62 27 57 27 52 21ZM168 21C163 15 158 15 153 21C158 27 163 27 168 21Z"
            stroke="currentColor"
            strokeOpacity="0.46"
            strokeWidth="1"
          />
          <circle cx="110" cy="21" r="2.2" fill="currentColor" fillOpacity="0.72" />
          <circle cx="70" cy="21" r="1.4" fill="currentColor" fillOpacity="0.34" />
          <circle cx="150" cy="21" r="1.4" fill="currentColor" fillOpacity="0.34" />
        </svg>
        <div className="h-px flex-1 bg-gradient-to-l from-transparent via-champagne/65 to-oldgold/55" />
      </div>
    </motion.div>
  );
}
