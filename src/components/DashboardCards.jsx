import { TrendingUp, TrendingDown, Wallet, Zap } from "lucide-react";
import { analyzeExpenses } from "../utils/analyzer";
import { useBudget } from "../utils/budgetContext";
import StatCard from "./StatCard";
import BudgetProgress from "./BudgetProgress";

function DashboardCards({ expenses }) {
  const data = analyzeExpenses(expenses);
  const { currency } = useBudget();

  // Separate income and expense
  const totalIncome = expenses
    .filter((e) => e.type === "income")
    .reduce((sum, e) => sum + e.amount, 0);

  const totalExpense = expenses
    .filter((e) => e.type === "expense" || !e.type)
    .reduce((sum, e) => sum + e.amount, 0);

  const balance = totalIncome - totalExpense;

  const expenseCategories = expenses
  .filter((e) => e.type === "expense" || !e.type)
  .reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + e.amount;
    return acc;
  }, {});

const topExpenseCategory =
  Object.entries(expenseCategories).sort((a, b) => b[1] - a[1])[0] || ["None", 0];


  const cards = [
    {
      title: "Income",
      value: `${currency}${totalIncome.toLocaleString()}`,
      subtitle: "money received",
      icon: TrendingUp,
      gradient: "from-green-500/30 via-emerald-400/20 to-teal-500/30",
      delay: 0,
    },
    {
      title: "Expenses",
      value: `${currency}${totalExpense.toLocaleString()}`,
      subtitle: `${expenses.length} transactions`,
      icon: TrendingDown,
      gradient: "from-red-500/30 via-orange-400/20 to-rose-500/30",
      delay: 0.1,
    },
    {
      title: "Balance",
      value: `${currency}${balance.toLocaleString()}`,
      subtitle: balance >= 0 ? "Positive cashflow" : "Negative cashflow",
      icon: Wallet,
      gradient: "from-blue-500/30 via-blue-400/20 to-cyan-500/30",
      delay: 0.2,
    },
    {
  title: "Top Category",
  value: topExpenseCategory[0] === "None" ? "—" : topExpenseCategory[0],
  subtitle: `${currency}${topExpenseCategory[1].toLocaleString()}`,
  icon: Zap,
  gradient: "from-purple-500/30 via-purple-400/20 to-pink-500/30",
  delay: 0.3,
}
,
  ];

  return (
    <div className="space-y-6 mb-10">
      {/* Budget Progress */}
      <BudgetProgress monthlyTotal={totalExpense} currency={currency} />

      {/* Dashboard Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, index) => (
          <StatCard key={index} {...card} />
        ))}
      </div>
    </div>
  );
}

export default DashboardCards;
