import { motion } from "framer-motion";
import { AlertCircle, TrendingUp, MapPin } from "lucide-react";

const item = {
  hidden: { opacity: 0, x: -20 },
  show: { opacity: 1, x: 0 },
};

function TopRiskWards({ topRisks }) {
  if (!topRisks || topRisks.length === 0) return null;

  return (
    <div className="glass-card p-6 h-full">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center border border-red-500/20">
            <AlertCircle className="text-red-500" size={22} />
          </div>
          <div>
            <h3 className="text-sm font-bold text-gray-200 tracking-wide uppercase">
              Highest Risk Areas
            </h3>
            <p className="text-[10px] text-gray-500 font-medium tracking-wider">
              TOP 5 WARDS BY AI PREDICTION
            </p>
          </div>
        </div>
        <div className="text-red-500/40">
            <TrendingUp size={24} />
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {topRisks.map((ward, idx) => (
          <motion.div
            key={idx}
            variants={item}
            initial="hidden"
            animate="show"
            transition={{ delay: idx * 0.1 }}
            className="group relative flex items-center gap-4 p-3 rounded-xl bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.05] hover:border-red-500/30 transition-all duration-300"
          >
            <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-gray-900 flex items-center justify-center text-xs font-bold text-gray-400 border border-white/10 group-hover:border-red-500/50 group-hover:text-red-500 transition-colors">
              {idx + 1}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="text-sm font-bold text-gray-200 truncate group-hover:text-white transition-colors">
                  {ward.Ward}
                </span>
                <span className="px-1.5 py-0.5 rounded-md bg-white/5 text-[9px] font-bold text-gray-500 uppercase">
                  {ward.Zone?.split(' ')[0]}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin size={10} className="text-gray-600" />
                <span className="text-[10px] text-gray-500 font-medium">
                  Lat: {parseFloat(ward.Latitude).toFixed(2)} | Lon: {parseFloat(ward.Longitude).toFixed(2)}
                </span>
              </div>
            </div>

            <div className="text-right">
              <div className="text-xs font-bold mb-0.5" 
                   style={{ 
                       color: ward.RiskScore >= 3 ? '#FF3B5C' : ward.RiskScore >= 2 ? '#EAB308' : '#00FFB2',
                       textShadow: `0 0 10px ${ward.RiskScore >= 3 ? 'rgba(255, 59, 92, 0.4)' : 'transparent'}` 
                   }}>
                {parseFloat(ward.RiskScore || ward.PredictedRiskScore || 0).toFixed(1)}
              </div>
              <div className="text-[9px] font-bold text-gray-600 uppercase tracking-tighter">
                {ward.RiskScore >= 4 ? 'Critical' : 
                 ward.RiskScore >= 3 ? 'High' : 
                 ward.RiskScore >= 2 ? 'Medium' : 'Low'}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-6 pt-6 border-t border-white/5 flex items-center justify-between">
          <span className="text-[10px] text-gray-600 font-bold tracking-widest uppercase">
              System Confidence
          </span>
          <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map(i => (
                  <div key={i} className={`w-3 h-1 rounded-full ${i <= 4 ? 'bg-red-500/60' : 'bg-white/10'}`} />
              ))}
          </div>
      </div>
    </div>
  );
}

export default TopRiskWards;
