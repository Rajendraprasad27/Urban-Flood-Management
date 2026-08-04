import { Waves } from "lucide-react";

function Footer() {
  return (
    <footer className="relative mt-8 py-6 px-6">
      {/* Top separator */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(0,229,255,0.2), transparent)" }} />
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-gray-600">
          <Waves size={14} style={{ color: "#00E5FF" }} />
          <span className="text-xs font-medium">Urban Flood Management AI © 2026</span>
        </div>
        <div className="flex items-center gap-4 text-[10px] text-gray-600 tracking-wide">
          <span>v2.4.0</span>
          <span className="w-1 h-1 rounded-full bg-gray-700" />
          <span>Neural Engine Active</span>
          <span className="w-1 h-1 rounded-full bg-gray-700" />
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#00FFB2", boxShadow: "0 0 4px rgba(0,255,178,0.6)" }} />
            All Systems Operational
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;