import { useState } from "react";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  BarChart3,
  Map,
  AlertTriangle,
  Settings,
  Waves,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", id: "dashboard" },
  { icon: BarChart3, label: "Analytics", id: "analytics" },
  { icon: Map, label: "Live Map", id: "map" },
  { icon: AlertTriangle, label: "Alerts", id: "alerts" },
  { icon: Settings, label: "Settings", id: "settings" },
];

function Sidebar({ activeSection, onNavigate }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <motion.aside
      initial={{ x: -80, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed left-0 top-0 h-screen z-50 flex flex-col transition-all duration-300 ${
        collapsed ? "w-[72px]" : "w-[220px]"
      }`}
      style={{
        background: "linear-gradient(180deg, #071028 0%, #020617 100%)",
        borderRight: "1px solid rgba(0, 229, 255, 0.08)",
      }}
    >
      {/* Brand */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-white/5">
        <div
          className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center"
          style={{
            background: "linear-gradient(135deg, #00E5FF 0%, #2563EB 100%)",
            boxShadow: "0 0 20px rgba(0, 229, 255, 0.35)",
          }}
        >
          <Waves size={22} color="#fff" strokeWidth={2.5} />
        </div>
        {!collapsed && (
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h1
              className="text-sm font-bold tracking-wider"
              style={{ fontFamily: "var(--font-heading)", color: "#00E5FF" }}
            >
              FLOOD AI
            </h1>
            <p className="text-[10px] text-gray-500 tracking-wide">
              SMART CITY v2.0
            </p>
          </motion.div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 flex flex-col gap-1">
        {navItems.map((item) => {
          const isActive = activeSection === item.id;
          const Icon = item.icon;
          return (
            <motion.button
              key={item.id}
              whileHover={{ scale: 1.02, x: 2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onNavigate?.(item.id)}
              className={`relative flex items-center gap-3 px-3 py-3 rounded-xl cursor-pointer transition-all duration-300 group ${
                collapsed ? "justify-center" : ""
              }`}
              style={{
                background: isActive
                  ? "rgba(0, 229, 255, 0.08)"
                  : "transparent",
                border: isActive
                  ? "1px solid rgba(0, 229, 255, 0.2)"
                  : "1px solid transparent",
              }}
            >
              {/* Active indicator bar */}
              {isActive && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-6 rounded-r-full"
                  style={{
                    background: "#00E5FF",
                    boxShadow: "0 0 12px rgba(0, 229, 255, 0.6)",
                  }}
                />
              )}

              <Icon
                size={20}
                className="flex-shrink-0 transition-all duration-300"
                style={{
                  color: isActive ? "#00E5FF" : "#64748B",
                  filter: isActive
                    ? "drop-shadow(0 0 8px rgba(0, 229, 255, 0.5))"
                    : "none",
                }}
              />

              {!collapsed && (
                <span
                  className={`text-sm font-medium transition-colors duration-300 ${
                    isActive ? "text-cyan-300" : "text-gray-500 group-hover:text-gray-300"
                  }`}
                >
                  {item.label}
                </span>
              )}

              {/* Hover glow */}
              <div
                className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle at center, rgba(0, 229, 255, 0.04) 0%, transparent 70%)",
                }}
              />
            </motion.button>
          );
        })}
      </nav>

      {/* Collapse Toggle */}
      <div className="px-3 pb-4">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-gray-500 hover:text-cyan-400 transition-colors duration-300 cursor-pointer"
          style={{
            background: "rgba(0, 229, 255, 0.04)",
            border: "1px solid rgba(0, 229, 255, 0.08)",
          }}
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          {!collapsed && <span className="text-xs font-medium">Collapse</span>}
        </button>
      </div>

      {/* Bottom glow decoration */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(0, 229, 255, 0.3), transparent)",
        }}
      />
    </motion.aside>
  );
}

export default Sidebar;
