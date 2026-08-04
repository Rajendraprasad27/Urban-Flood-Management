import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { MapContainer, TileLayer, Popup, CircleMarker } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix leaflet default icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const riskColors = { 
    Critical: "#FF3B5C", 
    High: "#FF8A00", 
    Medium: "#EAB308", 
    Low: "#00FFB2" 
};

function MapView({ topRisks }) {
  // Center of Bengaluru
  const center = [12.9716, 77.5946];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.5 }} 
      className="glass-card p-6"
    >
      <div className="flex items-center gap-2 mb-5">
        <MapPin size={18} className="text-cyan-400" />
        <h2 className="text-sm font-bold tracking-wider text-cyan-400 uppercase" style={{ fontFamily: "var(--font-heading)" }}>
            Neural Risk Map
        </h2>
        <div className="ml-auto flex items-center gap-4">
          {Object.entries(riskColors).map(([k, v]) => (
            <div key={k} className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full" style={{ background: v, boxShadow: `0 0 6px ${v}60` }} />
              <span className="text-[10px] text-gray-500 capitalize">{k}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl overflow-hidden" style={{ border: "1px solid rgba(0,229,255,0.08)" }}>
        <MapContainer 
          center={center} 
          zoom={11} 
          style={{ height: "450px", width: "100%" }} 
          zoomControl={true}
        >
          <TileLayer 
            attribution="&copy; CartoDB" 
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" 
          />
          
          {topRisks && topRisks.map((ward, i) => {
            const riskLevel = ward.PredictedRiskLevel || "Low";
            const color = riskColors[riskLevel];
            const pos = [ward.Latitude, ward.Longitude];
            
            return (
                <CircleMarker 
                    key={i} 
                    center={pos} 
                    radius={15}
                    pathOptions={{ 
                        color: color, 
                        fillColor: color, 
                        fillOpacity: 0.4, 
                        weight: 2 
                    }}
                >
                    <Popup className="cyber-popup">
                        <div style={{ fontFamily: "Inter, sans-serif", color: "#f8fafc", background: "#0f172a", padding: "5px" }}>
                            <div className="text-[10px] text-gray-500 font-bold uppercase mb-1">
                                {ward.Zone}
                            </div>
                            <strong className="text-sm" style={{ color }}>{ward.Ward}</strong>
                            <div className="mt-2 pt-2 border-t border-white/10 flex justify-between gap-4">
                                <div>
                                    <span className="text-[9px] text-gray-400 block uppercase">Risk Score</span>
                                    <span className="text-xs font-bold" style={{ color }}>{parseFloat(ward.RiskScore || ward.PredictedRiskScore).toFixed(1)}</span>
                                </div>
                                <div>
                                    <span className="text-[9px] text-gray-400 block uppercase">Status</span>
                                    <span className="text-[10px] font-bold uppercase" style={{ color }}>{riskLevel}</span>
                                </div>
                            </div>
                        </div>
                    </Popup>
                </CircleMarker>
            );
          })}
        </MapContainer>
      </div>
      
      <div className="mt-4 flex items-center justify-between text-[10px] text-gray-600 font-bold tracking-widest uppercase">
          <span>AI Prediction Engine v1.0</span>
          <span>Source: KSNDMC Live Feed</span>
      </div>
    </motion.div>
  );
}

export default MapView;