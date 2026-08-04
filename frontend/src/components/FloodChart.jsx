import { motion } from "framer-motion";
import { BarChart3 } from "lucide-react";
import {
  AreaChart, Area, LineChart, Line, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";

const rainfallData = [
  { year: "2019", rainfall: 900, predicted: 870 },
  { year: "2020", rainfall: 1200, predicted: 1150 },
  { year: "2021", rainfall: 1500, predicted: 1420 },
  { year: "2022", rainfall: 1100, predicted: 1180 },
  { year: "2023", rainfall: 1700, predicted: 1650 },
  { year: "2024", rainfall: 1400, predicted: 1500 },
  { year: "2025", rainfall: 1600, predicted: 1580 },
];

const waterLevelData = [
  { time: "00:00", level: 45 }, { time: "04:00", level: 52 },
  { time: "08:00", level: 78 }, { time: "12:00", level: 95 },
  { time: "16:00", level: 82 }, { time: "20:00", level: 68 },
  { time: "24:00", level: 55 },
];

const floodRiskData = [
  { month: "Jan", risk: 20 }, { month: "Feb", risk: 15 },
  { month: "Mar", risk: 25 }, { month: "Apr", risk: 35 },
  { month: "May", risk: 55 }, { month: "Jun", risk: 85 },
  { month: "Jul", risk: 95 }, { month: "Aug", risk: 90 },
  { month: "Sep", risk: 70 }, { month: "Oct", risk: 50 },
  { month: "Nov", risk: 30 }, { month: "Dec", risk: 20 },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="px-3 py-2 rounded-lg" style={{ background: "rgba(7,16,40,0.95)", border: "1px solid rgba(0,229,255,0.2)" }}>
      <p className="text-xs font-semibold text-cyan-400 mb-1">{label}</p>
      {payload.map((p, i) => (
        <p key={i} className="text-xs" style={{ color: p.color }}>{p.name}: {p.value}</p>
      ))}
    </div>
  );
};

function FloodChart() {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <div className="flex items-center gap-2 mb-6">
        <BarChart3 size={18} className="text-cyan-400" />
        <h2 className="text-sm font-bold tracking-wider text-cyan-400" style={{ fontFamily: "var(--font-heading)" }}>ANALYTICS CHARTS</h2>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Rainfall Trend */}
        <div className="glass-card p-5">
          <h3 className="text-xs font-semibold text-gray-400 tracking-wide mb-4 uppercase">Rainfall Trend (mm)</h3>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={rainfallData}>
              <defs>
                <linearGradient id="cyanGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00E5FF" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#00E5FF" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="blueGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2563EB" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#2563EB" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="year" tick={{ fill: "#64748B", fontSize: 11 }} axisLine={{ stroke: "rgba(255,255,255,0.06)" }} />
              <YAxis tick={{ fill: "#64748B", fontSize: 11 }} axisLine={{ stroke: "rgba(255,255,255,0.06)" }} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: "11px", color: "#64748B" }} />
              <Area type="monotone" dataKey="rainfall" stroke="#00E5FF" fill="url(#cyanGrad)" strokeWidth={2} name="Actual" animationDuration={1500} />
              <Area type="monotone" dataKey="predicted" stroke="#2563EB" fill="url(#blueGrad)" strokeWidth={2} strokeDasharray="5 5" name="Predicted" animationDuration={1500} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        {/* Water Level */}
        <div className="glass-card p-5">
          <h3 className="text-xs font-semibold text-gray-400 tracking-wide mb-4 uppercase">Water Level (cm) — Today</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={waterLevelData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="time" tick={{ fill: "#64748B", fontSize: 11 }} axisLine={{ stroke: "rgba(255,255,255,0.06)" }} />
              <YAxis tick={{ fill: "#64748B", fontSize: 11 }} axisLine={{ stroke: "rgba(255,255,255,0.06)" }} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="level" stroke="#FF8A00" strokeWidth={2.5} dot={{ fill: "#FF8A00", r: 3 }} name="Level" animationDuration={1500} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        {/* Flood Risk by Month */}
        <div className="glass-card p-5 lg:col-span-2">
          <h3 className="text-xs font-semibold text-gray-400 tracking-wide mb-4 uppercase">Monthly Flood Risk Index (%)</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={floodRiskData}>
              <defs>
                <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00E5FF" stopOpacity={0.8} />
                  <stop offset="100%" stopColor="#2563EB" stopOpacity={0.4} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="month" tick={{ fill: "#64748B", fontSize: 11 }} axisLine={{ stroke: "rgba(255,255,255,0.06)" }} />
              <YAxis tick={{ fill: "#64748B", fontSize: 11 }} axisLine={{ stroke: "rgba(255,255,255,0.06)" }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="risk" fill="url(#barGrad)" radius={[4, 4, 0, 0]} name="Risk %" animationDuration={1500} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </motion.div>
  );
}

export default FloodChart;