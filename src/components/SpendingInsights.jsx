import { motion } from "framer-motion";
import { Sparkles, AlertCircle, TrendingUp } from "lucide-react";

export default function SpendingInsights({ data, expenses, income = [] }) {
  const insights = [];

  const totalIncome = income.reduce((sum, e) => sum + e.amount, 0);
  const totalExpense = data.total || 0;

  if (expenses.length === 0) {
    insights.push({
      type: "info",
      icon: Sparkles,
      message: "Start adding transactions to see insights!",
      color: "from-blue-500 to-cyan-500",
    });
  } else {

    /* High Spending Warning */

    if (totalExpense > 5000) {
      const percentage = Math.round((totalExpense / 5000) * 100);

      insights.push({
        type: "warning",
        icon: AlertCircle,
        message: `You're spending ${percentage}% of a typical monthly budget! 🔥`,
        color: "from-red-500 to-rose-500",
      });
    }

    /* Top Category */

    if (data.topCategory !== "None" && totalExpense > 0) {
      const categoryValue = data.categories[data.topCategory] || 0;

      const percentage = Math.round(
        (categoryValue / totalExpense) * 100
      );

      insights.push({
        type: "info",
        icon: TrendingUp,
        message: `${data.topCategory} accounts for ${percentage}% of your spending 💰`,
        color: "from-yellow-500 to-orange-500",
      });
    }

    /* Weekly Comparison */

    if (data.weeklyTotal < data.monthlyTotal / 4) {
      insights.push({
        type: "success",
        icon: Sparkles,
        message: "Great spending control this week! 🎯",
        color: "from-green-500 to-emerald-500",
      });
    }

    /* Income vs Expense Insight */

    if (totalIncome > 0) {
      const balance = totalIncome - totalExpense;

      if (balance > 0) {
        insights.push({
          type: "success",
          icon: TrendingUp,
          message: `You're saving ${balance.toLocaleString()} this period. Nice work! 💸`,
          color: "from-green-500 to-emerald-500",
        });
      } else {
        insights.push({
          type: "warning",
          icon: AlertCircle,
          message: `You're overspending by ${Math.abs(balance).toLocaleString()}. Watch your budget!`,
          color: "from-red-500 to-rose-500",
        });
      }
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >

      <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
        <Sparkles size={20} />
        Smart Insights
      </h3>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-3"
      >

        {insights.map((insight, index) => {
          const Icon = insight.icon;

          return (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              className={`rounded-xl bg-gradient-to-r ${insight.color} p-0.5`}
            >

              <div className="bg-slate-900 rounded-xl p-4 flex items-center gap-3">

                <div className="flex-shrink-0">
                  <Icon size={24} className="text-white" />
                </div>

                <p className="text-sm text-white">
                  {insight.message}
                </p>

              </div>

            </motion.div>
          );
        })}

      </motion.div>

    </motion.div>
  );
}
