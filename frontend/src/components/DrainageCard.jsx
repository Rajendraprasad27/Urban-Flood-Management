import { motion } from "framer-motion";
import { Waves, AlertCircle, CheckCircle2 } from "lucide-react";

function DrainageCard({ data }) {
  const level = data?.water_level ?? 0;
  const blocked = data?.blockage ?? false;
  const pct = Math.min((level / 150) * 100, 100);
  const barColor = level > 90 ? "#FF3B5C" : level > 60 ? "#FF8A00" : "#00FFB2";

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }} className="glass-card p-6">
      <div className="flex items-center gap-2 mb-5">
        <Waves size={18} className="text-cyan-400" />
        <h2 className="text-sm font-bold tracking-wider text-cyan-400" style={{ fontFamily: "var(--font-heading)" }}>SMART DRAINAGE</h2>
      </div>
      {/* Water level bar */}
      <div className="mb-4">
        <div className="flex justify-between mb-2">
          <span className="text-xs text-gray-500">Water Level</span>
          <span className="text-sm font-bold" style={{ color: barColor }}>{level} cm</span>
        </div>
        <div className="h-3 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.05)" }}>
          <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 1.2, ease: "easeOut" }}
            className="h-full rounded-full" style={{ background: `linear-gradient(90deg, ${barColor}80, ${barColor})`, boxShadow: `0 0 10px ${barColor}40` }} />
        </div>
      </div>
      {/* Blockage status */}
      <div className="flex items-center gap-3 p-3 rounded-xl" style={{ background: blocked ? "rgba(255,59,92,0.08)" : "rgba(0,255,178,0.06)", border: blocked ? "1px solid rgba(255,59,92,0.2)" : "1px solid rgba(0,255,178,0.15)" }}>
        {blocked ? <AlertCircle size={18} style={{ color: "#FF3B5C" }} /> : <CheckCircle2 size={18} style={{ color: "#00FFB2" }} />}
        <div>
          <p className="text-sm font-semibold" style={{ color: blocked ? "#FF3B5C" : "#00FFB2" }}>{blocked ? "Blockage Detected" : "No Blockage"}</p>
          <p className="text-[10px] text-gray-500">Sensor ID: BLR-DRN-042</p>
        </div>
      </div>
    </motion.div>
  );
}

export default DrainageCard;