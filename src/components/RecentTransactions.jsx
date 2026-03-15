import { motion } from "framer-motion";
import { getCategoryIcon } from "../utils/categoryIcons";
import { categoryColors } from "../utils/colors";
import { Trash2 } from "lucide-react";
import { useBudget } from "../utils/budgetContext";

export default function RecentTransactions({
  transactions,
  onDelete,
  maxItems = 5,
}) {
  const { currency } = useBudget();

  const displayTransactions = transactions.slice(0, maxItems);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.4 },
    },
  };

  if (displayTransactions.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 p-6 border border-white/10"
      >
        <h3 className="text-lg font-semibold text-white mb-4">
          Recent Transactions
        </h3>

        <p className="text-center text-white/60 py-8">
          No transactions yet. Start adding income or expenses!
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 p-6 border border-white/10"
    >
      <h3 className="text-lg font-semibold text-white mb-4">
        Recent Transactions
      </h3>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-3"
      >
        {displayTransactions.map((transaction) => {
          const Icon = getCategoryIcon(transaction.category);
          const bgColor =
            categoryColors[transaction.category] || "#95A5A6";

          const isIncome = transaction.type === "income";

          return (
            <motion.div
              key={transaction.id}
              variants={itemVariants}
              whileHover={{ x: 5, transition: { duration: 0.2 } }}
              className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-all group cursor-pointer"
            >

              {/* Icon */}

              <div
                className="p-2.5 rounded-lg flex-shrink-0"
                style={{
                  backgroundColor: `${bgColor}20`,
                  color: bgColor,
                }}
              >
                <Icon size={20} />
              </div>

              {/* Category + Note */}

              <div className="flex-1 min-w-0">

                <p className="text-sm font-medium text-white truncate">
                  {transaction.category || "Other"}
                </p>

                <p className="text-xs text-white/60 truncate">
                  {transaction.note || "No note"}
                </p>

              </div>

              {/* Amount */}

              <div className="text-right flex-shrink-0">

                <p
                  className={`text-sm font-semibold ${
                    isIncome ? "text-green-400" : "text-red-400"
                  }`}
                >
                  {isIncome ? "+" : "-"}
                  {currency}
                  {Number(transaction.amount).toLocaleString()}
                </p>

              </div>

              {/* Delete Button */}

              {onDelete && (
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => onDelete(transaction.id)}
                  className="p-2 opacity-0 group-hover:opacity-100 hover:bg-red-500/20 rounded-lg transition-all flex-shrink-0"
                >
                  <Trash2 size={16} className="text-red-400" />
                </motion.button>
              )}

            </motion.div>
          );
        })}
      </motion.div>
    </motion.div>
  );
}
