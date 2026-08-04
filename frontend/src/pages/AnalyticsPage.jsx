import { motion } from "framer-motion";
import FloodRiskAnalytics from "../components/FloodRiskAnalytics";
import AIAdvisor from "../components/AIAdvisor";
import FloodChart from "../components/FloodChart";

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

/* ── Analytics Page — Charts + Risk Analytics + AI Advisor ── */
function AnalyticsPage({ data }) {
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
              ANALYTICS
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Flood risk analysis, rainfall trends, and AI predictions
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
            <span>DATA LIVE</span>
          </div>
        </div>
      </Section>

      {/* Flood Risk Analytics */}
      <Section index={1}>
        <FloodRiskAnalytics />
      </Section>

      {/* Analytics Charts */}
      <Section index={2}>
        <FloodChart />
      </Section>

      {/* AI Advisor */}
      <Section index={3}>
        <AIAdvisor data={data} />
      </Section>
    </div>
  );
}

export default AnalyticsPage;
