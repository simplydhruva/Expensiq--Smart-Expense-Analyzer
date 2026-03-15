import { motion } from "framer-motion";
import { AlertCircle } from "lucide-react";
import { useBudget } from "../utils/budgetContext";

function BudgetProgress({ monthlyTotal, currency }) {
  const { budget } = useBudget();

  if (budget === 0) {
    return null;
  }

  const percentage = Math.min((monthlyTotal / budget) * 100, 100);
  const remaining = Math.max(budget - monthlyTotal, 0);
  const isExceeded = monthlyTotal > budget;
  const isWarning = percentage >= 75 && percentage < 100;

  const getColor = () => {
    if (isExceeded) return "from-red-500 to-red-400";
    if (isWarning) return "from-yellow-500 to-orange-400";
    return "from-green-500 to-emerald-400";
  };

  const getBackgroundColor = () => {
    if (isExceeded) return "bg-red-500/20";
    if (isWarning) return "bg-yellow-500/20";
    return "bg-green-500/20";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className={`${getBackgroundColor()} border border-white/10 rounded-2xl p-6 mb-8`}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-white mb-1">Monthly Budget</h3>
          <p className="text-sm text-white/70">
            {currency}
            {monthlyTotal.toLocaleString()} of {currency}
            {budget.toLocaleString()}
          </p>
        </div>
        {isExceeded && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="flex items-center gap-2 text-red-300"
          >
            <AlertCircle size={20} />
            <span className="text-sm font-medium">Budget Exceeded</span>
          </motion.div>
        )}
      </div>

      {/* Progress Bar */}
      <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden mb-3">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className={`h-full bg-gradient-to-r ${getColor()} rounded-full shadow-lg`}
        />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="text-xs text-white/60 mb-1">Remaining</p>
          <p className="text-lg font-bold text-white">
            {currency}
            {remaining.toLocaleString()}
          </p>
        </div>
        <div>
          <p className="text-xs text-white/60 mb-1">Used</p>
          <p className="text-lg font-bold text-white">{percentage.toFixed(1)}%</p>
        </div>
      </div>

      {/* Warning Message */}
      {isWarning && (
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 text-sm text-yellow-300 bg-yellow-500/20 border border-yellow-500/30 rounded-lg px-3 py-2"
        >
          ⚠️ You've used {percentage.toFixed(1)}% of your budget. Be careful with your spending!
        </motion.p>
      )}

      {isExceeded && (
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 text-sm text-red-300 bg-red-500/20 border border-red-500/30 rounded-lg px-3 py-2"
        >
          ❌ You've exceeded your budget by {currency}
          {Math.abs(remaining).toLocaleString()}. Consider reducing expenses.
        </motion.p>
      )}
    </motion.div>
  );
}

export default BudgetProgress;
