import { useState, useMemo, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { fetchLiveData } from "./services/api";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Dashboard from "./pages/Dashboard";
import AnalyticsPage from "./pages/AnalyticsPage";
import MapPage from "./pages/MapPage";
import AlertsPage from "./pages/AlertsPage";
import SettingsPage from "./pages/SettingsPage";

/* ── Floating Particles ── */
function Particles() {
  const particles = useMemo(() => {
    return Array.from({ length: 18 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 15 + 12,
      delay: Math.random() * 10,
      opacity: Math.random() * 0.4 + 0.1,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size}px`,
            opacity: p.opacity,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

/* ── Futuristic Loading Screen ── */
function LoadingScreen() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6">
      <div className="relative">
        <div
          className="w-16 h-16 rounded-2xl animate-pulse-neon"
          style={{
            background: "linear-gradient(135deg, #00E5FF 0%, #2563EB 100%)",
            boxShadow: "0 0 40px rgba(0, 229, 255, 0.3)",
          }}
        />
        <div
          className="absolute inset-0 w-16 h-16 rounded-2xl animate-ping opacity-20"
          style={{ background: "#00E5FF" }}
        />
      </div>
      <div className="text-center">
        <h2
          className="text-lg font-bold tracking-widest text-cyan-400 mb-2"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          INITIALIZING
        </h2>
        <p className="text-xs text-gray-600 tracking-wide">
          Connecting to neural prediction engine...
        </p>
      </div>
      <div className="w-48 h-1 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.05)" }}>
        <div
          className="h-full rounded-full"
          style={{
            background: "linear-gradient(90deg, #00E5FF, #2563EB)",
            animation: "shimmer 1.5s ease-in-out infinite",
            width: "60%",
          }}
        />
      </div>
    </div>
  );
}

/* ── Page Transition Wrapper ── */
const pageTransition = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } },
  exit: { opacity: 0, y: -12, transition: { duration: 0.2, ease: "easeIn" } },
};

/* ── App ── */
function App() {
  const [activeSection, setActiveSection] = useState("dashboard");
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  /* Fetch backend data once at the top level */
  useEffect(() => {
    import("./services/api").then(({ fetchLiveData, fetchWardsData, fetchTopRisks }) => {
      Promise.all([fetchLiveData(), fetchWardsData(), fetchTopRisks()])
        .then(([live, wards, top]) => {
          setData({ ...live, wards, topRisks: top });
          setError(false);
        })
        .catch((err) => {
          console.error("Fetch Error:", err);
          setError(true);
          setData({
            status: "demo",
            city: "Bengaluru",
            temperature: 28.5,
            humidity: 72,
            rainfall: 12.4,
            prediction: "High Flood Risk",
            water_level: 95,
            blockage: true,
            wards: [],
            topRisks: [
              { Ward: "Horamavu", Zone: "Mahadevapura", RiskScore: 3.8, PredictedRiskLevel: "High", Latitude: 13.03, Longitude: 77.66 },
              { Ward: "Bellandur", Zone: "Mahadevapura", RiskScore: 3.5, PredictedRiskLevel: "High", Latitude: 12.93, Longitude: 77.67 },
              { Ward: "Koramangala", Zone: "South", RiskScore: 3.2, PredictedRiskLevel: "Medium", Latitude: 12.92, Longitude: 77.62 },
            ]
          });
        });
    });
  }, []);

  /* Render the active page */
  function renderPage() {
    switch (activeSection) {
      case "dashboard":
        return <Dashboard data={data} error={error} />;
      case "analytics":
        return <AnalyticsPage data={data} />;
      case "map":
        return <MapPage data={data} />;
      case "alerts":
        return <AlertsPage data={data} />;
      case "settings":
        return <SettingsPage />;
      default:
        return <Dashboard data={data} error={error} />;
    }
  }

  if (!data) return <LoadingScreen />;

  return (
    <div className="min-h-screen relative" style={{ background: "#020617" }}>
      {/* Background grid */}
      <div className="bg-grid" />

      {/* Floating particles */}
      <Particles />

      {/* Ambient glow orbs */}
      <div
        className="fixed top-0 right-0 w-[500px] h-[500px] rounded-full opacity-[0.03] blur-3xl pointer-events-none z-0"
        style={{ background: "radial-gradient(circle, #00E5FF, transparent 70%)" }}
      />
      <div
        className="fixed bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-[0.02] blur-3xl pointer-events-none z-0"
        style={{ background: "radial-gradient(circle, #2563EB, transparent 70%)" }}
      />

      {/* Mobile overlay when sidebar is open */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <Sidebar
        activeSection={activeSection}
        onNavigate={(id) => {
          setActiveSection(id);
          setSidebarOpen(false);
        }}
      />

      {/* Main Content */}
      <main className="relative z-10 transition-all duration-300 lg:ml-[220px] min-h-screen flex flex-col">
        <Navbar onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />

        <div className="flex-1 p-4 md:p-6 lg:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial="initial"
              animate="animate"
              exit="exit"
              variants={pageTransition}
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </div>

        <Footer />
      </main>
    </div>
  );
}

export default App;