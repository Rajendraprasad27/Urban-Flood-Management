import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Zap, AlertCircle, Info } from "lucide-react";

function WardPredictor({ wards }) {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState(null);

  const handleSearch = (e) => {
    const val = e.target.value;
    setQuery(val);
    
    if (val.length > 2) {
      const match = wards.find(w => 
        w.Ward?.toLowerCase().includes(val.toLowerCase())
      );
      setResult(match || null);
    } else {
      setResult(null);
    }
  };

  const riskColors = {
      4: "#FF3B5C", // Critical
      3: "#FF3B5C", // High (using red for both for impact)
      2: "#EAB308", // Medium
      1: "#00FFB2", // Low
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl blur opacity-20 group-focus-within:opacity-40 transition duration-1000"></div>
        <div className="relative flex items-center bg-gray-950 border border-white/10 rounded-2xl overflow-hidden px-4 py-3 shadow-2xl">
          <Search className="text-gray-500 mr-3" size={20} />
          <input 
            type="text"
            placeholder="Enter ward name for AI prediction (e.g. Whitefield, Bellandur...)"
            className="bg-transparent border-none outline-none text-gray-200 placeholder-gray-600 w-full text-sm font-medium"
            value={query}
            onChange={handleSearch}
          />
          <div className="flex items-center gap-2 ml-2">
            <span className="text-[10px] font-bold text-gray-700 tracking-tighter uppercase border border-gray-800 px-1.5 py-0.5 rounded">
                Neural Engine v1
            </span>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            className="absolute top-full left-0 right-0 mt-4 z-[999] glass-card p-6 border-cyan-500/30"
            style={{ 
                background: "#020617",
                boxShadow: `0 20px 40px rgba(0,0,0,0.6), 0 0 30px ${riskColors[result.RiskScore]}20`,
                border: `1px solid ${riskColors[result.RiskScore]}30`
            }}
          >
            <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center border transition-colors duration-500"
                         style={{ 
                             background: `${riskColors[result.RiskScore]}10`,
                             borderColor: `${riskColors[result.RiskScore]}30` 
                         }}>
                        <Zap size={24} style={{ color: riskColors[result.RiskScore] }} />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-white tracking-tight">
                            {result.Ward}
                        </h3>
                        <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">
                            {result.Zone} Prediction
                        </p>
                    </div>
                </div>
                <div className="text-right">
                    <div className="text-[10px] font-bold text-gray-600 uppercase mb-1 tracking-widest">
                        Confidence
                    </div>
                    <div className="flex gap-0.5">
                        {[1, 2, 3, 4, 5].map(i => (
                            <div key={i} className={`w-3 h-1 rounded-full ${i <= 4 ? 'bg-cyan-500' : 'bg-white/10'}`} />
                        ))}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                {[
                    { label: 'Rainfall', value: `${result.Rainfall}mm`, color: '#00E5FF' },
                    { label: 'Temp', value: `${result.Temperature}°C`, color: '#FF8A00' },
                    { label: 'Humidity', value: `${result.Humidity}%`, color: '#2563EB' },
                    { label: 'Wind', value: `${result.WindSpeed}km/h`, color: '#94a3b8' },
                ].map((stat, i) => (
                    <div key={i} className="bg-white/[0.03] rounded-xl p-3 border border-white/5">
                        <div className="text-[9px] font-bold text-gray-600 uppercase mb-1">{stat.label}</div>
                        <div className="text-sm font-bold" style={{ color: stat.color }}>{stat.value}</div>
                    </div>
                ))}
            </div>

            <div className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                <div className="flex items-center gap-3">
                    <AlertCircle size={18} style={{ color: riskColors[result.RiskScore] }} />
                    <div>
                        <div className="text-[10px] font-bold text-gray-500 uppercase tracking-tighter">AI Predicted Risk Level</div>
                        <div className="text-md font-black uppercase italic" style={{ color: riskColors[result.RiskScore] }}>
                            {result.RiskScore >= 4 ? 'Critical' : result.RiskScore >= 3 ? 'High' : result.RiskScore >= 2 ? 'Medium' : 'Low'}
                        </div>
                    </div>
                </div>
                <div className="h-10 w-px bg-white/10 mx-4 hidden sm:block"></div>
                <div className="flex items-center gap-2">
                    <Info size={14} className="text-gray-600" />
                    <p className="text-[10px] text-gray-500 max-w-[140px] leading-tight">
                        Based on live sensor feeds and geographic flood patterns.
                    </p>
                </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default WardPredictor;
