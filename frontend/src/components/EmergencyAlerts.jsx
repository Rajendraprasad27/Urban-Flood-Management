import { motion } from "framer-motion";
import { AlertTriangle, AlertOctagon, Clock } from "lucide-react";
import { useState, useEffect } from "react";
import { fetchAlerts } from "../services/api";

function EmergencyAlerts() {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAlerts = async () => {
      try {
        const data = await fetchAlerts();
        setAlerts(data);
      } catch (err) {
        console.error("Failed to load alerts:", err);
      } finally {
        setLoading(false);
      }
    };
    loadAlerts();
    const interval = setInterval(loadAlerts, 60000); // Refresh every minute
    return () => clearInterval(interval);
  }, []);

  if (loading && alerts.length === 0) {
    return (
      <div className="glass-card p-6 animate-pulse">
        <div className="h-4 bg-white/5 rounded w-1/4 mb-6"></div>
        <div className="space-y-3">
          <div className="h-20 bg-white/5 rounded-xl"></div>
          <div className="h-20 bg-white/5 rounded-xl"></div>
        </div>
      </div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="glass-card p-6">
      <div className="flex items-center gap-2 mb-6">
        <AlertTriangle size={18} className="text-cyan-400" />
        <h2 className="text-sm font-bold tracking-wider text-cyan-400" style={{ fontFamily: "var(--font-heading)" }}>EMERGENCY ALERTS</h2>
        <span className={`ml-auto status-badge ${alerts.length > 0 ? 'critical' : 'online'}`}>
          {alerts.length} Active
        </span>
      </div>
      
      {alerts.length === 0 ? (
        <div className="text-center py-8 text-gray-500 text-sm italic">
          No critical flood threats detected at this time.
        </div>
      ) : (
        <div className="flex flex-col gap-3 max-h-80 overflow-y-auto pr-1">
          {alerts.map((alert, i) => {
            const Icon = alert.severity === "critical" ? AlertOctagon : AlertTriangle;
            return (
              <motion.div key={alert.id || i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                className="p-4 rounded-xl" style={{ background: `${alert.color}06`, border: `1px solid ${alert.color}18` }}>
                <div className="flex items-start gap-3">
                  <Icon size={18} style={{ color: alert.color, flexShrink: 0, marginTop: 2 }} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-200">{alert.title}</p>
                    <p className="text-xs mt-1" style={{ color: alert.color }}>{alert.prediction}</p>
                    <div className="flex items-center gap-1 mt-2 text-gray-600">
                      <Clock size={11} />
                      <span className="text-[10px]">{alert.time}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </motion.div>
  );
}

export default EmergencyAlerts;
