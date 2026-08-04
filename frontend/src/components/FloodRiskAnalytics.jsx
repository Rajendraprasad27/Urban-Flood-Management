import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";

const riskLevels = [
  { label: "Low Risk", pct: 25, color: "#00FFB2", zones: "BTM Layout, Indiranagar" },
  { label: "Medium Risk", pct: 50, color: "#FF8A00", zones: "Whitefield, Marathahalli" },
  { label: "High Risk", pct: 75, color: "#FF3B5C", zones: "Silk Board, Bellandur" },
  { label: "Critical", pct: 95, color: "#FF3B5C", zones: "Outer Ring Road" },
];

function FloodRiskAnalytics() {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="glass-card p-6">
      <div className="flex items-center gap-2 mb-6">
        <ShieldCheck size={18} className="text-cyan-400" />
        <h2 className="text-sm font-bold tracking-wider text-cyan-400" style={{ fontFamily: "var(--font-heading)" }}>FLOOD RISK ANALYTICS</h2>
      </div>
      <div className="flex flex-col gap-5">
        {riskLevels.map((r, i) => (
          <div key={r.label}>
            <div className="flex justify-between mb-1.5">
              <div>
                <span className="text-sm font-semibold text-gray-300">{r.label}</span>
                <span className="text-[10px] text-gray-600 ml-2">{r.zones}</span>
              </div>
              <span className="text-sm font-bold" style={{ color: r.color }}>{r.pct}%</span>
            </div>
            <div className="h-2.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.04)" }}>
              <motion.div initial={{ width: 0 }} animate={{ width: `${r.pct}%` }} transition={{ duration: 1, delay: i * 0.15, ease: "easeOut" }}
                className="h-full rounded-full" style={{ background: `linear-gradient(90deg, ${r.color}70, ${r.color})`, boxShadow: `0 0 8px ${r.color}40` }} />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default FloodRiskAnalytics;
