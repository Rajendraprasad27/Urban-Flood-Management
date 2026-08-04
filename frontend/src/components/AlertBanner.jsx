import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle, AlertOctagon, Info } from "lucide-react";

function AlertBanner({ data }) {
  const isHigh = data?.prediction === "High Flood Risk";
  const alerts = [];
  if (isHigh) {
    alerts.push({ type: "critical", icon: AlertOctagon, title: "CRITICAL: High Flood Risk in Bengaluru", desc: "AI model detected elevated flood probability. Immediate precautions recommended.", time: "Just now", color: "#FF3B5C" });
  }
  alerts.push({ type: "warning", icon: AlertTriangle, title: `Water Level: ${data?.water_level ?? 0} cm`, desc: data?.blockage ? "Drainage blockage detected in zone BLR-042." : "Drainage system operating within normal parameters.", time: "2 min ago", color: data?.blockage ? "#FF8A00" : "#00FFB2" });
  alerts.push({ type: "info", icon: Info, title: "AI Monitoring Active", desc: "Neural prediction engine is analyzing real-time sensor data across 12 zones.", time: "5 min ago", color: "#00E5FF" });

  return (
    <AnimatePresence>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="flex flex-col gap-3">
        {alerts.map((alert, i) => {
          const Icon = alert.icon;
          return (
            <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
              className={`glass-card flex items-start gap-4 p-4 ${alert.type === "critical" ? "animate-pulse-danger" : ""}`}
              style={{ borderLeft: `3px solid ${alert.color}` }}>
              <div className="w-9 h-9 rounded-lg flex-shrink-0 flex items-center justify-center mt-0.5" style={{ background: `${alert.color}12`, border: `1px solid ${alert.color}25` }}>
                <Icon size={18} style={{ color: alert.color }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-200">{alert.title}</p>
                <p className="text-xs text-gray-500 mt-1">{alert.desc}</p>
              </div>
              <span className="text-[10px] text-gray-600 flex-shrink-0 mt-1">{alert.time}</span>
            </motion.div>
          );
        })}
      </motion.div>
    </AnimatePresence>
  );
}

export default AlertBanner;