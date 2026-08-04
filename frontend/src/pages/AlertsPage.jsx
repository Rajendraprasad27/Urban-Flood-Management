import { motion } from "framer-motion";
import EmergencyAlerts from "../components/EmergencyAlerts";
import AlertBanner from "../components/AlertBanner";
import { AlertTriangle, ShieldAlert, Bell, Clock } from "lucide-react";
import { useState, useEffect } from "react";
import { fetchAlerts } from "../services/api";

const sectionVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: "easeOut" },
  }),
};

function Section({ index, children, className = "" }) {
  return (
    <motion.section
      custom={index}
      initial="hidden"
      animate="visible"
      variants={sectionVariants}
      className={className}
    >
      {children}
    </motion.section>
  );
}

function AlertsPage({ data }) {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      const alertData = await fetchAlerts();
      setAlerts(alertData);
    };
    loadData();
    const interval = setInterval(loadData, 60000);
    return () => clearInterval(interval);
  }, []);

  const criticalCount = alerts.filter(a => a.severity === 'critical').length;
  const warningCount = alerts.filter(a => a.severity === 'warning').length;

  return (
    <div className="flex flex-col gap-6 pb-12">
      {/* Page Header */}
      <Section index={0}>
        <div className="flex items-center justify-between">
          <div>
            <h1
              className="text-2xl font-bold tracking-wider gradient-text"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              ALERTS
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Real-time emergency notifications and AI monitoring
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className={`status-badge ${alerts.length > 0 ? 'critical' : 'online'}`}>
              <AlertTriangle size={12} />
              <span>{alerts.length} Active Alerts</span>
            </div>
          </div>
        </div>
      </Section>

      {/* Summary Stats */}
      <Section index={1} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-card p-5 flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: "rgba(255,59,92,0.1)", border: "1px solid rgba(255,59,92,0.2)" }}>
            <ShieldAlert size={22} style={{ color: "#FF3B5C" }} />
          </div>
          <div>
            <p className="text-2xl font-bold" style={{ color: "#FF3B5C" }}>{criticalCount}</p>
            <p className="text-xs text-gray-500">Critical Alerts</p>
          </div>
        </div>
        <div className="glass-card p-5 flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: "rgba(255,138,0,0.1)", border: "1px solid rgba(255,138,0,0.2)" }}>
            <Bell size={22} style={{ color: "#FF8A00" }} />
          </div>
          <div>
            <p className="text-2xl font-bold" style={{ color: "#FF8A00" }}>{warningCount}</p>
            <p className="text-xs text-gray-500">Warnings Detected</p>
          </div>
        </div>
        <div className="glass-card p-5 flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: "rgba(0,255,178,0.1)", border: "1px solid rgba(0,255,178,0.2)" }}>
            <Clock size={22} style={{ color: "#00FFB2" }} />
          </div>
          <div>
            <p className="text-2xl font-bold" style={{ color: "#00FFB2" }}>100%</p>
            <p className="text-xs text-gray-500">AI Engine Uptime</p>
          </div>
        </div>
      </Section>

      {/* Live Alert Banner */}
      <Section index={2}>
        <AlertBanner data={data} />
      </Section>

      {/* Emergency Alerts Component */}
      <Section index={3}>
        <EmergencyAlerts />
      </Section>
    </div>
  );
}

export default AlertsPage;
