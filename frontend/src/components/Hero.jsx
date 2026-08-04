import { motion } from "framer-motion";
import { Radar, Zap } from "lucide-react";
import WardPredictor from "./WardPredictor";

function Hero({ wards }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="relative rounded-2xl p-8 md:p-12"
      style={{
        background: "linear-gradient(135deg, #071028 0%, #0c1a3a 40%, #071028 100%)",
        border: "1px solid rgba(0, 229, 255, 0.08)",
      }}
    >
      {/* Animated glow orbs */}
      <div
        className="absolute -top-20 -right-20 w-80 h-80 rounded-full opacity-20 blur-3xl"
        style={{
          background: "radial-gradient(circle, #00E5FF 0%, transparent 70%)",
          animation: "pulse-neon 4s ease-in-out infinite",
        }}
      />
      <div
        className="absolute -bottom-20 -left-20 w-60 h-60 rounded-full opacity-15 blur-3xl"
        style={{
          background: "radial-gradient(circle, #2563EB 0%, transparent 70%)",
          animation: "pulse-neon 5s ease-in-out infinite 1s",
        }}
      />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0, 229, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 229, 255, 0.03) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 max-w-3xl">
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6"
          style={{
            background: "rgba(0, 229, 255, 0.08)",
            border: "1px solid rgba(0, 229, 255, 0.2)",
          }}
        >
          <span
            className="w-2 h-2 rounded-full"
            style={{
              background: "#00FFB2",
              boxShadow: "0 0 8px rgba(0, 255, 178, 0.6)",
            }}
          />
          <span className="text-xs font-semibold text-cyan-400 tracking-wide">
            AI MONITORING ACTIVE
          </span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight mb-4"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          <span className="gradient-text">PREDICTING</span>
          <br />
          <span className="text-white">URBAN RESILIENCE</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-gray-400 text-base md:text-lg max-w-xl mb-10 leading-relaxed"
        >
          Neural-powered flood prediction engine monitoring Bengaluru&apos;s
          urban infrastructure in real-time with AI-driven flood-risk intelligence.
        </motion.p>

        {/* AI Prediction Bar */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.7 }}
           className="mb-10"
        >
            <WardPredictor wards={wards} />
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-wrap gap-3"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(0, 229, 255, 0.3)" }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white cursor-pointer transition-all duration-300"
            style={{
              background: "linear-gradient(135deg, #00E5FF 0%, #2563EB 100%)",
              boxShadow: "0 0 20px rgba(0, 229, 255, 0.2)",
            }}
          >
            <Radar size={18} />
            Live Monitor
          </motion.button>
          <motion.button
            whileHover={{
              scale: 1.05,
              borderColor: "rgba(0, 229, 255, 0.4)",
            }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-cyan-400 cursor-pointer transition-all duration-300"
            style={{
              background: "rgba(0, 229, 255, 0.06)",
              border: "1px solid rgba(0, 229, 255, 0.2)",
            }}
          >
            <Zap size={18} />
            AI Analysis
          </motion.button>
        </motion.div>
      </div>

      {/* Decorative circuit lines */}
      <div className="absolute bottom-0 right-0 w-1/3 h-full opacity-10 pointer-events-none hidden lg:block">
        <svg viewBox="0 0 400 400" className="w-full h-full">
          <defs>
            <linearGradient id="circuit-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#2563EB" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          <path d="M50 350 L50 250 L150 250 L150 150 L250 150 L250 50 L350 50" fill="none" stroke="url(#circuit-gradient)" strokeWidth="2" />
          <path d="M100 350 L100 200 L200 200 L200 100 L300 100" fill="none" stroke="url(#circuit-gradient)" strokeWidth="1.5" />
          <circle cx="150" cy="250" r="4" fill="#00E5FF" opacity="0.6" />
          <circle cx="250" cy="150" r="4" fill="#00E5FF" opacity="0.6" />
          <circle cx="350" cy="50" r="4" fill="#00E5FF" opacity="0.6" />
          <circle cx="200" cy="200" r="3" fill="#2563EB" opacity="0.5" />
          <circle cx="300" cy="100" r="3" fill="#2563EB" opacity="0.5" />
        </svg>
      </div>
    </motion.section>
  );
}

export default Hero;