import { motion } from "framer-motion";
import { Search, Wind, Droplets, Thermometer, CloudRain } from "lucide-react";
import { useState } from "react";

function WardTable({ wards }) {
  const [searchTerm, setSearchTerm] = useState("");

  if (!wards || wards.length === 0) return null;

  const filteredWards = wards.filter(w => 
    w.Ward?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    w.Zone?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="glass-card p-6 overflow-hidden flex flex-col gap-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-bold text-gray-200 tracking-wide uppercase">
            Real-Time Ward Monitor
          </h3>
          <p className="text-[10px] text-gray-500 font-medium tracking-wider">
            LIVE SENSOR DATA FROM {wards.length} WARDS
          </p>
        </div>

        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-cyan-400 transition-colors" size={14} />
          <input 
            type="text" 
            placeholder="Search Ward or Zone..." 
            className="bg-black/40 border border-white/10 rounded-lg py-2 pl-9 pr-4 text-xs text-gray-300 focus:outline-none focus:border-cyan-500/50 w-full md:w-64 transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-white/5">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-white/[0.02] border-b border-white/5">
              <th className="px-4 py-3 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Ward Info</th>
              <th className="px-4 py-3 text-[10px] font-bold text-gray-500 uppercase tracking-widest text-center">Rainfall</th>
              <th className="px-4 py-3 text-[10px] font-bold text-gray-500 uppercase tracking-widest text-center">Temp</th>
              <th className="px-4 py-3 text-[10px] font-bold text-gray-500 uppercase tracking-widest text-center">Humidity</th>
              <th className="px-4 py-3 text-[10px] font-bold text-gray-500 uppercase tracking-widest text-center">Wind</th>
              <th className="px-4 py-3 text-[10px] font-bold text-gray-500 uppercase tracking-widest text-right">Risk</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {filteredWards.map((ward, idx) => (
              <tr key={idx} className="hover:bg-white/[0.02] transition-colors group">
                <td className="px-4 py-3">
                  <div className="text-sm font-bold text-gray-200">{ward.Ward}</div>
                  <div className="text-[9px] text-gray-600 font-bold uppercase">{ward.Zone}</div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-center gap-1.5">
                    <CloudRain size={12} className="text-cyan-500" />
                    <span className="text-xs font-bold text-cyan-400">{ward.Rainfall}</span>
                    <span className="text-[9px] text-gray-600">mm</span>
                  </div>
                </td>
                <td className="px-4 py-3">
                   <div className="flex items-center justify-center gap-1.5">
                    <Thermometer size={12} className="text-orange-500" />
                    <span className="text-xs font-bold text-orange-400">{ward.Temperature}°</span>
                  </div>
                </td>
                <td className="px-4 py-3">
                   <div className="flex items-center justify-center gap-1.5">
                    <Droplets size={12} className="text-blue-500" />
                    <span className="text-xs font-bold text-blue-400">{ward.Humidity}%</span>
                  </div>
                </td>
                <td className="px-4 py-3">
                   <div className="flex items-center justify-center gap-1.5">
                    <Wind size={12} className="text-gray-500" />
                    <span className="text-xs font-bold text-gray-400">{ward.WindSpeed}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-right">
                  <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase border ${
                    ward.RiskScore >= 3 ? 'bg-red-500/10 text-red-500 border-red-500/30' :
                    ward.RiskScore >= 2 ? 'bg-yellow-500/10 text-yellow-500 border-yellow-500/30' :
                    'bg-cyan-500/10 text-cyan-500 border-cyan-500/30'
                  }`}>
                    {ward.RiskScore >= 3 ? 'High' : ward.RiskScore >= 2 ? 'Medium' : 'Low'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {filteredWards.length === 0 && (
        <div className="py-12 text-center">
            <p className="text-xs text-gray-600 font-medium">No wards matching your search criteria.</p>
        </div>
      )}
    </div>
  );
}

export default WardTable;
