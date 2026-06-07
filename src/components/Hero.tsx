import { motion } from "framer-motion";
import mainPhoto from "../mainPhoto.png";

type HeroProps = {
  isRevealed: boolean;
};

export default function Hero({ isRevealed }: HeroProps) {
  return (
    <motion.section
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-14 text-center sm:py-16"
      initial={{ opacity: 0.35, scale: 1.02 }}
      animate={{
        opacity: isRevealed ? 1 : 0.35,
        scale: isRevealed ? 1 : 1.02,
      }}
      transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.img
        src={mainPhoto}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-[50%_18%]"
        style={{ transformOrigin: "50% 26%" }}
        initial={{ scale: 1.18 }}
        animate={{ scale: isRevealed ? 1.1 : 1.18 }}
        transition={{ duration: 5.5, ease: "easeOut" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ivory/18 via-[#f6dfbd]/18 to-[#f8ead6]/62" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,248,237,0.1)_0%,rgba(255,248,237,0.08)_34%,rgba(95,59,29,0.24)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ivory to-transparent" />

      <motion.div
        className="relative z-10 mx-auto mt-36 max-w-4xl sm:mt-44"
        initial={{ opacity: 0, y: 34, filter: "blur(10px)" }}
        animate={
          isRevealed
            ? { opacity: 1, y: 0, filter: "blur(0px)" }
            : { opacity: 0, y: 34, filter: "blur(10px)" }
        }
        transition={{ delay: 0.2, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="absolute inset-x-8 top-10 -z-10 h-72 rounded-full bg-ivory/30 blur-3xl" />
        <h1
          dir="ltr"
          className="hero-names-font text-7xl font-normal leading-[0.84] text-ivory sm:text-9xl sm:leading-[0.82] md:text-[9.5rem]"
        >
          <span className="block">Ahmed</span>
          <span className="my-0 block text-6xl text-champagne sm:text-7xl md:text-8xl">
            &
          </span>
          <span className="block">Fatimah</span>
        </h1>
        <div className="mx-auto my-4 h-px w-32 bg-gradient-to-r from-transparent via-champagne to-transparent sm:my-5" />
        <p
          dir="ltr"
          className="mx-auto mt-3 font-names text-2xl font-bold text-[#6f492b] luxury-text-shadow sm:text-4xl"
        >
          15 November 2026
        </p>
      </motion.div>

      <motion.div
        aria-hidden="true"
        className="absolute bottom-8 left-1/2 z-10 h-12 w-px -translate-x-1/2 overflow-hidden bg-ivory/38"
        animate={{ opacity: [0.35, 1, 0.35] }}
        transition={{ duration: 2.3, repeat: Infinity, ease: "easeInOut" }}
      >
        <motion.span
          className="block h-5 w-px bg-champagne"
          animate={{ y: [-20, 52] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </motion.section>
  );
}
