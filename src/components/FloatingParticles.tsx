import { motion } from "framer-motion";

type FloatingParticlesProps = {
  count?: number;
  className?: string;
};

const particleTones = [
  "rgba(201, 157, 82, 0.32)",
  "rgba(255, 248, 237, 0.5)",
  "rgba(166, 118, 45, 0.22)",
  "rgba(159, 111, 97, 0.2)",
];

export default function FloatingParticles({
  count = 34,
  className = "",
}: FloatingParticlesProps) {
  const particles = Array.from({ length: count }, (_, index) => {
    const left = (index * 37) % 100;
    const top = (index * 53) % 100;
    const size = 3 + (index % 5) * 1.3;
    const delay = (index % 9) * 0.42;
    const duration = 5.5 + (index % 6) * 0.7;

    return {
      id: index,
      left,
      top,
      size,
      delay,
      duration,
      color: particleTones[index % particleTones.length],
    };
  });

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute rounded-full"
          style={{
            left: `${particle.left}%`,
            top: `${particle.top}%`,
            width: particle.size,
            height: particle.size,
            backgroundColor: particle.color,
            boxShadow: "0 0 18px rgba(201, 157, 82, 0.28)",
          }}
          animate={{
            y: [0, -18, 0],
            opacity: [0.15, 0.72, 0.15],
            scale: [0.9, 1.35, 0.9],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
