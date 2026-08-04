import { motion } from "framer-motion";
import { Search, Bell, Activity, User, Menu } from "lucide-react";
import { useState } from "react";

function Navbar({ onMenuToggle }) {
  const [searchFocused, setSearchFocused] = useState(false);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="sticky top-0 z-40 flex items-center justify-between gap-4 px-6 py-3"
      style={{
        background: "rgba(7, 16, 40, 0.6)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(0, 229, 255, 0.06)",
      }}
    >
      {/* Left — Mobile menu + Search */}
      <div className="flex items-center gap-4 flex-1">
        <button
          onClick={onMenuToggle}
          className="lg:hidden p-2 rounded-lg text-gray-400 hover:text-cyan-400 transition-colors cursor-pointer"
        >
          <Menu size={20} />
        </button>

        <div
          className={`relative flex items-center transition-all duration-300 ${
            searchFocused ? "w-full max-w-md" : "w-64"
          }`}
        >
          <Search
            size={16}
            className="absolute left-3 text-gray-500 pointer-events-none"
          />
          <input
            type="text"
            placeholder="Search zones, alerts, sensors..."
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm text-gray-200 placeholder-gray-600 outline-none transition-all duration-300"
            style={{
              background: "rgba(0, 229, 255, 0.04)",
              border: searchFocused
                ? "1px solid rgba(0, 229, 255, 0.3)"
                : "1px solid rgba(0, 229, 255, 0.08)",
              boxShadow: searchFocused
                ? "0 0 20px rgba(0, 229, 255, 0.1)"
                : "none",
            }}
          />
        </div>
      </div>

      {/* Right — Status + Notifications + Profile */}
      <div className="flex items-center gap-3">
        {/* System Status */}
        <div className="status-badge online hidden sm:inline-flex">
          <span
            className="w-2 h-2 rounded-full"
            style={{
              background: "#00FFB2",
              boxShadow: "0 0 8px rgba(0, 255, 178, 0.6)",
              animation: "pulse-neon 2s ease-in-out infinite",
            }}
          />
          <Activity size={12} />
          <span>ONLINE</span>
        </div>

        {/* Notification Bell */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="relative p-2.5 rounded-xl text-gray-400 hover:text-cyan-400 transition-colors cursor-pointer"
          style={{
            background: "rgba(0, 229, 255, 0.04)",
            border: "1px solid rgba(0, 229, 255, 0.08)",
          }}
        >
          <Bell size={18} />
          {/* Notification dot */}
          <span
            className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full"
            style={{
              background: "#FF3B5C",
              boxShadow: "0 0 8px rgba(255, 59, 92, 0.6)",
              animation: "pulse-danger 1.5s ease-in-out infinite",
            }}
          />
        </motion.button>

        {/* User Profile */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2.5 pl-1.5 pr-3 py-1.5 rounded-xl cursor-pointer transition-all duration-300"
          style={{
            background: "rgba(0, 229, 255, 0.04)",
            border: "1px solid rgba(0, 229, 255, 0.08)",
          }}
        >
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, #00E5FF 0%, #2563EB 100%)",
            }}
          >
            <User size={16} color="#fff" />
          </div>
          <div className="hidden md:block text-left">
            <p className="text-xs font-semibold text-gray-200">Admin</p>
            <p className="text-[10px] text-gray-500">Control Center</p>
          </div>
        </motion.button>
      </div>
    </motion.header>
  );
}

export default Navbar;