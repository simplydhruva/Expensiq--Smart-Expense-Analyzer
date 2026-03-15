import { motion } from "framer-motion";

export default function StatCard({
  icon: Icon,
  title,
  value,
  subtitle,
  gradient,
  delay = 0,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${gradient} p-6 shadow-lg backdrop-blur-xl border border-white/10`}
    >
      <div className="absolute inset-0 opacity-5 bg-noise" />

      <div className="relative z-10 flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-white/70 mb-1">{title}</p>
          <h3 className="text-3xl font-bold text-white mb-1">{value}</h3>
          {subtitle && (
            <p className="text-xs text-white/60">{subtitle}</p>
          )}
        </div>

        {Icon && (
          <div className="flex-shrink-0 p-3 rounded-lg bg-white/10">
            <Icon size={24} className="text-white" />
          </div>
        )}
      </div>

      {/* Animated border effect */}
      <motion.div
        className="absolute inset-0 rounded-2xl border border-white/20"
        animate={{
          boxShadow: [
            "inset 0 0 0 0px rgba(255, 255, 255, 0.1)",
            "inset 0 0 20px 0px rgba(255, 255, 255, 0.1)",
            "inset 0 0 0 0px rgba(255, 255, 255, 0.1)",
          ],
        }}
        transition={{ duration: 3, repeat: Infinity }}
      />
    </motion.div>
  );
}
