import { motion } from "framer-motion";
import MapView from "../components/MapView";
import DashboardWidgets from "../components/DashboardWidgets";
import WardTable from "../components/WardTable";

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

/* ── Live Map Page — Full map view with flood zones ── */
function MapPage({ data }) {
  return (
    <div className="flex flex-col gap-6">
      {/* Page Header */}
      <Section index={0}>
        <div className="flex items-center justify-between">
          <div>
            <h1
              className="text-2xl font-bold tracking-wider gradient-text"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              LIVE MAP
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Real-time flood zone monitoring across Bengaluru
            </p>
          </div>
          <div className="status-badge online">
            <span
              className="w-2 h-2 rounded-full"
              style={{
                background: "#00FFB2",
                boxShadow: "0 0 6px rgba(0,255,178,0.6)",
              }}
            />
            <span>TRACKING</span>
          </div>
        </div>
      </Section>

      {/* Quick Stats */}
      <Section index={1}>
        <DashboardWidgets data={data} />
      </Section>

      {/* Map */}
      <Section index={2}>
        <MapView topRisks={data?.topRisks} />
      </Section>

      {/* Ward Data Table */}
      <Section index={3}>
        <WardTable wards={data?.wards} />
      </Section>
    </div>
  );
}

export default MapPage;
