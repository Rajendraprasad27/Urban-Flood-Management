import { motion } from "framer-motion";
import { Brain, RefreshCw, Lightbulb, TrendingUp, Shield } from "lucide-react";
import { useState } from "react";

const advisories = [
  { icon: Shield, text: "Deploy flood barriers at Silk Board Junction — 94% probability of water surge in next 6 hours.", priority: "high" },
  { icon: TrendingUp, text: "Increase pump capacity at Bellandur drainage station by 40% to handle projected inflow.", priority: "medium" },
  { icon: Lightbulb, text: "Reroute traffic from Outer Ring Road. Predictive model shows waterlogging within 3 hours.", priority: "high" },
  { icon: Shield, text: "All residential zones in BTM Layout are currently safe. Continue standard monitoring.", priority: "low" },
];

function AIAdvisor({ data }) {
  const [loading, setLoading] = useState(false);

  const handleRecalculate = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  const priorityColors = { high: "#FF3B5C", medium: "#FF8A00", low: "#00FFB2" };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
      className="glass-card p-6 relative overflow-hidden gradient-border">
      {/* Ambient glow */}
      <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full opacity-10 blur-3xl pointer-events-none" style={{ background: "radial-gradient(circle, #00E5FF, transparent 70%)" }} />
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Brain size={18} className="text-cyan-400" />
            <h2 className="text-sm font-bold tracking-wider text-cyan-400" style={{ fontFamily: "var(--font-heading)" }}>AI SMART ADVISOR</h2>
          </div>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={handleRecalculate}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold text-cyan-400 cursor-pointer"
            style={{ background: "rgba(0,229,255,0.08)", border: "1px solid rgba(0,229,255,0.2)" }}>
            <RefreshCw size={13} className={loading ? "animate-spin" : ""} />
            {loading ? "Analyzing..." : "Recalculate"}
          </motion.button>
        </div>
        <div className="flex flex-col gap-3">
          {advisories.map((a, i) => {
            const Icon = a.icon;
            const c = priorityColors[a.priority];
            return (
              <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                className="flex items-start gap-3 p-3 rounded-xl" style={{ background: `${c}06`, border: `1px solid ${c}15` }}>
                <Icon size={16} style={{ color: c, flexShrink: 0, marginTop: 3 }} />
                <p className="text-sm text-gray-300 leading-relaxed">{a.text}</p>
              </motion.div>
            );
          })}
        </div>
        <div className="mt-4 pt-4 border-t border-white/5 flex items-center gap-2 text-[10px] text-gray-600">
          <Brain size={12} />
          <span>Powered by Neural Flood Prediction Engine v2.4 — Last updated: {new Date().toLocaleTimeString()}</span>
        </div>
      </div>
    </motion.div>
  );
}

export default AIAdvisor;
