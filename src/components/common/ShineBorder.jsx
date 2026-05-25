import { motion } from "framer-motion";

export function ShineBorder() {
  return (
    <div className="pointer-events-none absolute inset-0 rounded-[inherit] overflow-hidden">
      {/* base border */}
      <div className="absolute inset-0 rounded-[inherit] border border-blue-200" />

      {/* animated shine */}
      <motion.div
        className="absolute top-0 h-full w-[120px]"
        initial={{ left: "-30%" }}
        animate={{ left: "120%" }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.9), transparent)",
          filter: "blur(18px)",
          transform: "skewX(-20deg)",
        }}
      />
    </div>
  );
}
