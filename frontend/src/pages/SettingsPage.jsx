import { motion } from "framer-motion";
import { Settings, Monitor, Database, Wifi, Bell, Shield, Palette, Globe } from "lucide-react";
import { useState } from "react";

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
    <motion.section custom={index} initial="hidden" animate="visible" variants={sectionVariants} className={className}>
      {children}
    </motion.section>
  );
}

function Toggle({ enabled, onToggle }) {
  return (
    <button onClick={onToggle} className="relative w-11 h-6 rounded-full cursor-pointer transition-colors duration-300" style={{ background: enabled ? "rgba(0,229,255,0.3)" : "rgba(255,255,255,0.08)", border: enabled ? "1px solid rgba(0,229,255,0.5)" : "1px solid rgba(255,255,255,0.1)" }}>
      <span className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full transition-all duration-300" style={{ transform: enabled ? "translateX(20px)" : "translateX(0)", background: enabled ? "#00E5FF" : "#64748B", boxShadow: enabled ? "0 0 8px rgba(0,229,255,0.5)" : "none" }} />
    </button>
  );
}

/* ── Settings Page ── */
function SettingsPage() {
  const [settings, setSettings] = useState({
    notifications: true,
    autoRefresh: true,
    darkMap: true,
    aiAdvisor: true,
    soundAlerts: false,
    dataSharing: false,
  });

  const toggle = (key) => setSettings((s) => ({ ...s, [key]: !s[key] }));

  const settingGroups = [
    {
      title: "MONITORING",
      icon: Monitor,
      items: [
        { key: "autoRefresh", label: "Auto-Refresh Data", desc: "Automatically refresh sensor data every 30 seconds", icon: Database },
        { key: "aiAdvisor", label: "AI Smart Advisor", desc: "Enable AI-powered flood predictions and recommendations", icon: Shield },
        { key: "darkMap", label: "Dark Map Theme", desc: "Use CartoDB Dark Matter tiles for the live map", icon: Globe },
      ],
    },
    {
      title: "NOTIFICATIONS",
      icon: Bell,
      items: [
        { key: "notifications", label: "Push Notifications", desc: "Receive real-time alerts for critical flood events", icon: Bell },
        { key: "soundAlerts", label: "Sound Alerts", desc: "Play audio alerts for high-priority warnings", icon: Wifi },
        { key: "dataSharing", label: "Data Sharing", desc: "Share anonymized data with urban planning agencies", icon: Palette },
      ],
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* Page Header */}
      <Section index={0}>
        <div>
          <h1 className="text-2xl font-bold tracking-wider gradient-text" style={{ fontFamily: "var(--font-heading)" }}>SETTINGS</h1>
          <p className="text-sm text-gray-500 mt-1">Configure system preferences and monitoring options</p>
        </div>
      </Section>

      {/* System Info */}
      <Section index={1}>
        <div className="glass-card p-6">
          <div className="flex items-center gap-2 mb-5">
            <Settings size={18} className="text-cyan-400" />
            <h2 className="text-sm font-bold tracking-wider text-cyan-400" style={{ fontFamily: "var(--font-heading)" }}>SYSTEM INFO</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: "Version", value: "v2.4.0" },
              { label: "AI Engine", value: "Neural v3.1" },
              { label: "API Endpoint", value: "127.0.0.1:5000" },
              { label: "Uptime", value: "99.97%" },
            ].map((info) => (
              <div key={info.label} className="p-4 rounded-xl" style={{ background: "rgba(0,229,255,0.03)", border: "1px solid rgba(0,229,255,0.06)" }}>
                <p className="text-[10px] text-gray-600 uppercase tracking-wider mb-1">{info.label}</p>
                <p className="text-sm font-bold text-gray-200">{info.value}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Setting Groups */}
      {settingGroups.map((group, gi) => (
        <Section key={group.title} index={gi + 2}>
          <div className="glass-card p-6">
            <div className="flex items-center gap-2 mb-5">
              <group.icon size={18} className="text-cyan-400" />
              <h2 className="text-sm font-bold tracking-wider text-cyan-400" style={{ fontFamily: "var(--font-heading)" }}>{group.title}</h2>
            </div>
            <div className="flex flex-col gap-1">
              {group.items.map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={item.key} className="flex items-center justify-between p-4 rounded-xl transition-colors duration-200 hover:bg-white/[0.02]">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "rgba(0,229,255,0.06)", border: "1px solid rgba(0,229,255,0.1)" }}>
                        <Icon size={18} className="text-gray-400" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-200">{item.label}</p>
                        <p className="text-xs text-gray-500 mt-0.5">{item.desc}</p>
                      </div>
                    </div>
                    <Toggle enabled={settings[item.key]} onToggle={() => toggle(item.key)} />
                  </div>
                );
              })}
            </div>
          </div>
        </Section>
      ))}
    </div>
  );
}

export default SettingsPage;
