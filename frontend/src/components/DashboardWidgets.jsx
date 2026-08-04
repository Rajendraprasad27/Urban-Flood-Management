import { motion } from "framer-motion";
import {
  CloudRain,
  Thermometer,
  Droplets,
  AlertTriangle,
} from "lucide-react";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  show: { opacity: 1, y: 0, scale: 1 },
};

function StatCard({ icon: Icon, label, value, unit, color, glowColor }) {
  return (
    <motion.div
      variants={item}
      whileHover={{
        scale: 1.03,
        boxShadow: `0 0 30px ${glowColor}`,
      }}
      className="glass-card p-5 flex flex-col gap-3 cursor-default"
    >
      <div className="flex items-center justify-between">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{
            background: `${color}12`,
            border: `1px solid ${color}30`,
          }}
        >
          <Icon size={20} style={{ color }} />
        </div>
        <div
          className="text-[10px] font-bold tracking-wider px-2 py-1 rounded-md"
          style={{
            color,
            background: `${color}10`,
          }}
        >
          LIVE
        </div>
      </div>

      <div>
        <p className="text-xs text-gray-500 font-medium tracking-wide uppercase mb-1">
          {label}
        </p>
        <div className="flex items-baseline gap-1">
          <span
            className="text-2xl font-bold"
            style={{ color, textShadow: `0 0 15px ${glowColor}` }}
          >
            {value}
          </span>
          {unit && (
            <span className="text-sm text-gray-500 font-medium">{unit}</span>
          )}
        </div>
      </div>

      {/* Bottom accent line */}
      <div
        className="h-0.5 rounded-full mt-auto"
        style={{
          background: `linear-gradient(90deg, ${color}, transparent)`,
          opacity: 0.4,
        }}
      />
    </motion.div>
  );
}

function DashboardWidgets({ data }) {
  const riskZones = data?.risk_count ?? 0;

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
    >
      <StatCard
        icon={CloudRain}
        label="Rainfall"
        value={data?.rainfall ?? 0}
        unit="mm"
        color="#00E5FF"
        glowColor="rgba(0, 229, 255, 0.15)"
      />
      <StatCard
        icon={Thermometer}
        label="Temperature"
        value={data?.temperature ?? 0}
        unit="°C"
        color="#FF8A00"
        glowColor="rgba(255, 138, 0, 0.15)"
      />
      <StatCard
        icon={Droplets}
        label="Humidity"
        value={data?.humidity ?? 0}
        unit="%"
        color="#2563EB"
        glowColor="rgba(37, 99, 235, 0.15)"
      />
      <StatCard
        icon={AlertTriangle}
        label="Active Risk Zones"
        value={riskZones}
        unit="zones"
        color="#FF3B5C"
        glowColor="rgba(255, 59, 92, 0.15)"
      />
    </motion.div>
  );
}

export default DashboardWidgets;
