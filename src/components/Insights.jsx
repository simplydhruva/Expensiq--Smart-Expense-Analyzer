import { analyzeExpenses } from "../utils/analyzer";
import SpendingInsights from "./SpendingInsights";
import RecentTransactions from "./RecentTransactions";
import { motion } from "framer-motion";

function Insights({ expenses, onDeleteExpense }) {

  // Separate expense transactions
  const expenseTransactions = expenses.filter(
    (e) => e.type === "expense" || !e.type
  );

  // Separate income transactions
  const incomeTransactions = expenses.filter(
    (e) => e.type === "income"
  );

  // Analyze only expenses for spending insights
  const data = analyzeExpenses(expenseTransactions);

  // Sort latest transactions (income + expense)
  const recentTransactions = [...expenses]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.4, duration: 0.5 }}
      className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10"
    >

      {/* Spending Insights */}

      <div className="lg:col-span-1">
        <SpendingInsights
          data={data}
          expenses={expenseTransactions}
          income={incomeTransactions}
        />
      </div>

      {/* Recent Transactions */}

      <div className="lg:col-span-1">
        <RecentTransactions
          transactions={recentTransactions}
          onDelete={onDeleteExpense}
        />
      </div>

    </motion.div>
  );
}

export default Insights;
