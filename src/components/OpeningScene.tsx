import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import envelopePaper from "../envelopeReferencePaper.png";
import waxSeal from "../waxSealClean.png";

type OpeningSceneProps = {
  onReveal: () => void;
  onComplete: () => void;
};

const ease = [0.22, 1, 0.36, 1] as const;
const introText = "اضغط على الختم لفتح الدعوة";
const panelShadow =
  "0 34px 90px rgba(42, 35, 28, 0.2), 0 12px 34px rgba(42, 35, 28, 0.1)";

const panels = [
  {
    id: "left",
    className: "left-0",
    backgroundPosition: "left center",
    motion: {
      x: ["0%", "-4%", "-54%", "-116%"],
      rotateY: [0, -3, -12, -20],
      scale: [1, 1, 0.985, 0.94],
      opacity: [1, 1, 0.82, 0],
      filter: [
        "blur(0px)",
        "blur(0px)",
        "blur(1px)",
        "blur(4px)",
      ],
    },
  },
  {
    id: "right",
    className: "right-0",
    backgroundPosition: "right center",
    motion: {
      x: ["0%", "4%", "54%", "116%"],
      rotateY: [0, 3, 12, 20],
      scale: [1, 1, 0.985, 0.94],
      opacity: [1, 1, 0.82, 0],
      filter: [
        "blur(0px)",
        "blur(0px)",
        "blur(1px)",
        "blur(4px)",
      ],
    },
  },
];

export default function OpeningScene({
  onReveal,
  onComplete,
}: OpeningSceneProps) {
  const [isOpening, setIsOpening] = useState(false);

  useEffect(() => {
    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;

    window.scrollTo({ left: 0, top: 0, behavior: "auto" });
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
    };
  }, []);

  useEffect(() => {
    if (!isOpening) {
      return;
    }

    const revealTimer = window.setTimeout(onReveal, 920);
    const completeTimer = window.setTimeout(onComplete, 2520);

    return () => {
      window.clearTimeout(revealTimer);
      window.clearTimeout(completeTimer);
    };
  }, [isOpening, onComplete, onReveal]);

  return (
    <motion.section
      className={`fixed inset-0 z-50 grid h-[100dvh] place-items-center overflow-hidden bg-transparent ${
        isOpening ? "pointer-events-none" : ""
      }`}
      exit={{ opacity: 1, transition: { duration: 0 } }}
    >
      <motion.div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 44%, rgba(255,255,255,0.92), rgba(246,243,238,0.96) 22rem, rgba(224,219,210,0.96) 100%)",
        }}
        animate={isOpening ? { opacity: [1, 1, 0] } : { opacity: 1 }}
        transition={{
          duration: isOpening ? 0.58 : 0.35,
          delay: isOpening ? 0.68 : 0,
          ease,
          times: isOpening ? [0, 0.35, 1] : undefined,
        }}
      />

      <motion.div
        className="relative h-[100dvh] w-full max-w-[560px] overflow-visible"
        style={{
          perspective: "1500px",
          transformStyle: "preserve-3d",
        }}
        animate={{
          boxShadow: isOpening ? "0 0 0 rgba(42,35,28,0)" : panelShadow,
        }}
        transition={{ duration: 0.48, delay: isOpening ? 0.82 : 0, ease }}
      >
        <div
          className="absolute inset-0"
          style={{ transformStyle: "preserve-3d" }}
        >
          {panels.map((panel) => (
            <motion.div
              key={panel.id}
              className={`absolute top-0 h-full w-1/2 overflow-hidden ${panel.className}`}
              style={{
                backgroundImage: `url(${envelopePaper})`,
                backgroundPosition: panel.backgroundPosition,
                backgroundRepeat: "no-repeat",
                backgroundSize: "200% 100%",
                transformOrigin:
                  panel.id === "left" ? "100% 50%" : "0% 50%",
                willChange: "transform, opacity, filter",
              }}
              animate={
                isOpening
                  ? panel.motion
                  : {
                      x: "0%",
                      rotateY: 0,
                      scale: 1,
                      opacity: 1,
                      filter: "blur(0px)",
                    }
              }
              transition={{
                duration: isOpening ? 1.55 : 0.35,
                delay: isOpening ? 0.62 : 0,
                ease,
                times: isOpening ? [0, 0.28, 0.72, 1] : undefined,
              }}
            >
              <div
                aria-hidden="true"
                className={`absolute inset-0 ${
                  panel.id === "left"
                    ? "bg-[linear-gradient(to_right,rgba(255,255,255,0.04),rgba(255,255,255,0.18)_76%,rgba(62,50,42,0.1)_100%)]"
                    : "bg-[linear-gradient(to_left,rgba(255,255,255,0.04),rgba(255,255,255,0.16)_76%,rgba(62,50,42,0.12)_100%)]"
                }`}
              />
            </motion.div>
          ))}
        </div>

        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 z-20 w-[46px] -translate-x-1/2"
          style={{
            background:
              "linear-gradient(to right, transparent 0%, rgba(40,35,31,0.18) 36%, rgba(255,255,255,0.2) 49%, rgba(40,35,31,0.26) 56%, transparent 100%)",
            mixBlendMode: "multiply",
          }}
          animate={
            isOpening
              ? { opacity: [1, 0.74, 0], scaleX: [1, 1.15, 0.8] }
              : { opacity: 1, scaleX: 1 }
          }
          transition={{
            duration: isOpening ? 0.72 : 0.35,
            delay: isOpening ? 0.42 : 0,
            ease,
            times: isOpening ? [0, 0.46, 1] : undefined,
          }}
        />

        <div className="absolute inset-0 z-30">
          <div className="absolute left-1/2 top-[45.5%] -translate-x-1/2 -translate-y-1/2">
            <motion.button
              type="button"
              aria-label={introText}
              disabled={isOpening}
              onClick={() => setIsOpening(true)}
              className="relative size-[clamp(140px,27vw,178px)] border-0 bg-transparent p-0 outline-none ring-0 focus-visible:ring-2 focus-visible:ring-[#8a6b42]"
              animate={
                isOpening
                  ? {
                      scale: [1, 1.08, 1.08],
                      opacity: [1, 1, 0],
                      filter: [
                        "drop-shadow(0 18px 28px rgba(43,33,23,0.3))",
                        "drop-shadow(0 22px 34px rgba(142,102,48,0.42))",
                        "drop-shadow(0 22px 34px rgba(142,102,48,0.42))",
                      ],
                    }
                  : {
                      scale: [1, 1.014, 1],
                      opacity: 1,
                      filter:
                        "drop-shadow(0 18px 28px rgba(43,33,23,0.3))",
                    }
              }
              transition={
                isOpening
                  ? {
                      duration: 0.6,
                      times: [0, 0.42, 1],
                      ease,
                    }
                  : {
                      duration: 2.8,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }
              }
            >
              <img
                src={waxSeal}
                alt=""
                className="h-full w-full object-contain"
                draggable="false"
              />
            </motion.button>
          </div>

          <motion.p
            className="absolute inset-x-0 px-4 text-center font-arabic text-[clamp(1rem,2.7vw,1.18rem)] font-semibold leading-7 text-[#6f5132] drop-shadow-[0_1px_8px_rgba(255,248,237,0.75)]"
            style={{ top: "calc(45.5% + clamp(80px, 15vw, 102px))" }}
            animate={
              isOpening ? { opacity: 0, y: 8 } : { opacity: 1, y: 0 }
            }
            transition={{ duration: 0.34, ease }}
          >
            {introText}
          </motion.p>
        </div>
      </motion.div>
    </motion.section>
  );
}
