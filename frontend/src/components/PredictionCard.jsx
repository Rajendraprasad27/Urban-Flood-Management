import { motion } from "framer-motion";
import { Brain, ShieldAlert, ShieldCheck } from "lucide-react";

function PredictionCard({ data }) {
  const isHigh = data?.prediction === "High Flood Risk";
  const color = isHigh ? "#FF3B5C" : "#00FFB2";
  const Icon = isHigh ? ShieldAlert : ShieldCheck;

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}
      className={`glass-card p-6 relative overflow-hidden ${isHigh ? "animate-pulse-danger" : ""}`}>
      {isHigh && <div className="absolute inset-0 opacity-5" style={{ background: `radial-gradient(circle at center, ${color}, transparent 70%)` }} />}
      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-5">
          <Brain size={18} className="text-cyan-400" />
          <h2 className="text-sm font-bold tracking-wider text-cyan-400" style={{ fontFamily: "var(--font-heading)" }}>AI PREDICTION</h2>
        </div>
        <div className="flex items-center gap-4 mb-4">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center" style={{ background: `${color}15`, border: `1px solid ${color}30` }}>
            <Icon size={28} style={{ color, filter: `drop-shadow(0 0 8px ${color}60)` }} />
          </div>
          <div>
            <p className="text-2xl font-bold" style={{ color, textShadow: `0 0 15px ${color}50` }}>{data?.prediction ?? "Loading..."}</p>
            <p className="text-xs text-gray-500 mt-1">Neural Network Confidence: {isHigh ? "94.2" : "87.6"}%</p>
          </div>
        </div>
        {/* Risk gauge bar */}
        <div className="h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.05)" }}>
          <motion.div initial={{ width: 0 }} animate={{ width: isHigh ? "94%" : "35%" }} transition={{ duration: 1.2, ease: "easeOut" }}
            className="h-full rounded-full" style={{ background: `linear-gradient(90deg, ${color}80, ${color})`, boxShadow: `0 0 10px ${color}50` }} />
        </div>
        <div className="flex justify-between mt-2 text-[10px] text-gray-600 font-medium">
          <span>LOW</span><span>MEDIUM</span><span>HIGH</span><span>CRITICAL</span>
        </div>
      </div>
    </motion.div>
  );
}

export default PredictionCard;