import { motion } from "framer-motion";
import { Thermometer, Droplets, CloudRain, Wind } from "lucide-react";

function WeatherCard({ data }) {
  const metrics = [
    { icon: Thermometer, label: "Temperature", value: data?.temperature ?? "--", unit: "°C", color: "#FF8A00" },
    { icon: Droplets, label: "Humidity", value: data?.humidity ?? "--", unit: "%", color: "#2563EB" },
    { icon: CloudRain, label: "Rainfall", value: data?.rainfall ?? "--", unit: "mm/h", color: "#00E5FF" },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="glass-card p-6">
      <div className="flex items-center gap-2 mb-5">
        <Wind size={18} className="text-cyan-400" />
        <h2 className="text-sm font-bold tracking-wider text-cyan-400" style={{ fontFamily: "var(--font-heading)" }}>LIVE WEATHER</h2>
        <div className="ml-auto text-[10px] font-semibold text-gray-500 tracking-wide">{data?.city ?? "BENGALURU"}</div>
      </div>
      <div className="flex flex-col gap-4">
        {metrics.map((m) => {
          const Icon = m.icon;
          return (
            <div key={m.label} className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: `${m.color}12`, border: `1px solid ${m.color}25` }}>
                  <Icon size={17} style={{ color: m.color }} />
                </div>
                <span className="text-sm text-gray-400 font-medium">{m.label}</span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-xl font-bold" style={{ color: m.color, textShadow: `0 0 12px ${m.color}40` }}>{m.value}</span>
                <span className="text-xs text-gray-500">{m.unit}</span>
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}

export default WeatherCard;