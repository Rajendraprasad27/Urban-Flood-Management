import { motion } from "framer-motion";
import Hero from "../components/Hero";
import DashboardWidgets from "../components/DashboardWidgets";
import WeatherCard from "../components/WeatherCard";
import PredictionCard from "../components/PredictionCard";
import TopRiskWards from "../components/TopRiskWards";
import AlertBanner from "../components/AlertBanner";

/* ── Section Wrapper with stagger ── */
const sectionVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: "easeOut" },
  }),
};

function Section({ index, children, className = "" }) {
  return (
    <motion.section
      custom={index}
      initial="hidden"
      animate="visible"
      variants={sectionVariants}
      className={className}
    >
      {children}
    </motion.section>
  );
}

/* ── Dashboard Page — Overview with Hero + Stat Widgets + Cards ── */
function Dashboard({ data, error }) {
  return (
    <div className="flex flex-col gap-6">
      {/* Connection warning */}
      {error && (
        <div
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium"
          style={{
            background: "rgba(255, 138, 0, 0.08)",
            border: "1px solid rgba(255, 138, 0, 0.2)",
            color: "#FF8A00",
          }}
        >
          ⚠ Backend offline — showing demo data. Start Flask server at http://127.0.0.1:5000
        </div>
      )}

      {/* Hero */}
      <Section index={0}>
        <Hero wards={data?.wards} />
      </Section>

      {/* Dashboard Widgets */}
      <Section index={1}>
        <DashboardWidgets data={data} />
      </Section>

      {/* Alert Banner + Top Risks Row */}
      <Section index={2} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 flex flex-col gap-6">
          <AlertBanner data={data} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <WeatherCard data={data} />
            <PredictionCard data={data} />
          </div>
        </div>
        <div className="lg:col-span-1">
          <TopRiskWards topRisks={data?.topRisks} />
        </div>
      </Section>
    </div>
  );
}

export default Dashboard;