import { motion } from "framer-motion";

export default function MetricCard({ title, value, subtitle, icon: Icon }) {
  return (
    <motion.div className="metric-card" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
      <div className="metric-icon">{Icon && <Icon size={20} />}</div>
      <span>{title}</span>
      <strong>{value}</strong>
      <small>{subtitle}</small>
    </motion.div>
  );
}
