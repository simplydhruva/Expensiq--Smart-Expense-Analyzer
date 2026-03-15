import { motion } from "framer-motion";
import { BarChart3, TrendingUp, Calendar, Target, Wallet } from "lucide-react";
import { analyzeExpenses } from "../utils/analyzer";
import { useBudget } from "../utils/budgetContext";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const COLORS = [
  "#3b82f6",
  "#06b6d4",
  "#8b5cf6",
  "#ec4899",
  "#f59e0b",
  "#10b981",
  "#ef4444",
  "#6366f1",
];

function Analytics({ expenses }) {
  const { currency } = useBudget();

  /* ---------------- Separate Income & Expenses ---------------- */

  const expenseTransactions = expenses.filter(
    (e) => e.type === "expense" || !e.type
  );

  const incomeTransactions = expenses.filter(
    (e) => e.type === "income"
  );

  const totalIncome = incomeTransactions.reduce(
    (sum, e) => sum + e.amount,
    0
  );

  const totalExpense = expenseTransactions.reduce(
    (sum, e) => sum + e.amount,
    0
  );

  const balance = totalIncome - totalExpense;

  const data = analyzeExpenses(expenseTransactions);

  /* ---------------- Charts Data ---------------- */

  const pieData = Object.entries(data.categories).map(([name, value]) => ({
    name,
    value,
  }));

  const topCategories = pieData
    .sort((a, b) => b.value - a.value)
    .slice(0, 5)
    .map((item) => ({
      name: item.name,
      amount: item.value,
    }));

  const trendData = expenses.slice(-30).map((e, index) => ({
    name: `Day ${index + 1}`,
    income: e.type === "income" ? e.amount : 0,
    expense: e.type === "expense" || !e.type ? e.amount : 0,
  }));

  const InsightCard = ({ icon: Icon, title, value, subtitle, color }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`${color} border border-white/10 rounded-xl p-4 flex items-start gap-3`}
    >
      <div className="p-2 rounded-lg bg-white/10">
        <Icon size={20} className="text-white" />
      </div>

      <div className="flex-1">
        <p className="text-sm text-white/70">{title}</p>
        <p className="text-xl font-bold text-white">{value}</p>
        <p className="text-xs text-white/60">{subtitle}</p>
      </div>
    </motion.div>
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >

      {/* Header */}

      <div>
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">
          Analytics
        </h1>
        <p className="text-white/60">
          Comprehensive financial insights
        </p>
      </div>

      {/* Key Insights */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">

        <InsightCard
          icon={TrendingUp}
          title="Income"
          value={`${currency}${totalIncome.toLocaleString()}`}
          subtitle="Money received"
          color="bg-green-500/20"
        />

        <InsightCard
          icon={BarChart3}
          title="Expenses"
          value={`${currency}${totalExpense.toLocaleString()}`}
          subtitle="Money spent"
          color="bg-red-500/20"
        />

        <InsightCard
          icon={Wallet}
          title="Balance"
          value={`${currency}${balance.toLocaleString()}`}
          subtitle={balance >= 0 ? "Positive cashflow" : "Negative cashflow"}
          color="bg-blue-500/20"
        />

        <InsightCard
          icon={Target}
          title="Top Category"
          value={data.topCategory}
          subtitle={`${currency}${data.categories[data.topCategory] || 0}`}
          color="bg-purple-500/20"
        />

      </div>

      {/* Charts */}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Income vs Expense Trend */}

        <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-white/10 rounded-2xl p-6">

          <h3 className="text-lg font-bold text-white mb-4">
            Cashflow Trend
          </h3>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={trendData}>

              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />

              <XAxis hide />

              <YAxis stroke="rgba(255,255,255,0.5)" />

              <Tooltip
                formatter={(value) =>
                  `${currency}${value.toLocaleString()}`
                }
              />

              <Line
                type="monotone"
                dataKey="income"
                stroke="#22c55e"
                strokeWidth={3}
                dot={false}
              />

              <Line
                type="monotone"
                dataKey="expense"
                stroke="#ef4444"
                strokeWidth={3}
                dot={false}
              />

            </LineChart>
          </ResponsiveContainer>

        </div>

        {/* Category Pie Chart */}

        <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-white/10 rounded-2xl p-6">

          <h3 className="text-lg font-bold text-white mb-4">
            Category Breakdown
          </h3>

          <ResponsiveContainer width="100%" height={300}>
            <PieChart>

              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                dataKey="value"
                label={({ name, value }) =>
                  `${name}: ${currency}${value}`
                }
              >

                {pieData.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}

              </Pie>

              <Tooltip
                formatter={(value) =>
                  `${currency}${value.toLocaleString()}`
                }
              />

            </PieChart>
          </ResponsiveContainer>

        </div>

      </div>

      {/* Top Categories */}

      <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-white/10 rounded-2xl p-6">

        <h3 className="text-lg font-bold text-white mb-4">
          Top Spending Categories
        </h3>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={topCategories}>

            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />

            <XAxis stroke="rgba(255,255,255,0.5)" />

            <YAxis stroke="rgba(255,255,255,0.5)" />

            <Tooltip
              formatter={(value) =>
                `${currency}${value.toLocaleString()}`
              }
            />

            <Bar dataKey="amount" fill="#3b82f6" radius={[8, 8, 0, 0]} />

          </BarChart>
        </ResponsiveContainer>

      </div>

    </motion.div>
  );
}

export default Analytics;
