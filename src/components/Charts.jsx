import {
  PieChart,
  Pie,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { motion } from "framer-motion";
import { useBudget } from "../utils/budgetContext";
import { chartColors } from "../utils/colors";

function Charts({ expenses }) {
  const { currency } = useBudget();

  /* ---------------- Expense Categories ---------------- */

  const expenseCategories = expenses
    .filter((e) => e.type === "expense" || !e.type)
    .reduce((acc, e) => {
      acc[e.category] = (acc[e.category] || 0) + e.amount;
      return acc;
    }, {});

  const pieData = Object.entries(expenseCategories).map(([name, value]) => ({
    name,
    value,
  }));

  /* ---------------- Top Categories ---------------- */

  const barData = [...pieData]
    .sort((a, b) => b.value - a.value)
    .slice(0, 5)
    .map((item) => ({
      name: item.name,
      amount: item.value,
    }));

  /* ---------------- Income vs Expense Trend ---------------- */

  const lineData = expenses.slice(-30).map((e, index) => ({
    name: `Day ${index + 1}`,
    income: e.type === "income" ? e.amount : 0,
    expense: e.type === "expense" || !e.type ? e.amount : 0,
  }));

  /* ---------------- Tooltip ---------------- */

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload[0]) {
      return (
        <div className="bg-slate-900 border border-white/20 rounded-lg p-3">
          <p className="text-white text-sm font-medium">
            {currency}
            {payload[0].value.toLocaleString()}
          </p>
          {payload[0].payload.name && (
            <p className="text-white/60 text-xs">{payload[0].payload.name}</p>
          )}
        </div>
      );
    }
    return null;
  };

  /* ---------------- Empty State ---------------- */

  if (expenses.length === 0) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 p-6 border border-white/10 flex items-center justify-center h-80"
          >
            <p className="text-white/60 text-center">
              Add transactions to see charts
            </p>
          </div>
        ))}
      </div>
    );
  }

  /* ---------------- Charts ---------------- */

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mb-10"
    >

      {/* Category Pie Chart */}

      <div className="rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 p-6 border border-white/10">
        <h2 className="text-lg font-semibold text-white mb-4">
          Category Breakdown
        </h2>

        <ResponsiveContainer width="100%" height={300}>
          <PieChart>

            <Pie
              data={pieData}
              dataKey="value"
              cx="50%"
              cy="50%"
              outerRadius={100}
              label={({ name, value }) =>
                `${name}: ${currency}${value}`
              }
            >

              {pieData.map((entry, index) => (
                <Cell
                  key={index}
                  fill={chartColors[index % chartColors.length]}
                />
              ))}

            </Pie>

            <Tooltip content={<CustomTooltip />} />

          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Top Categories Bar Chart */}

      <div className="rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 p-6 border border-white/10">
        <h2 className="text-lg font-semibold text-white mb-4">
          Top Categories
        </h2>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={barData}>

            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />

            <XAxis
              dataKey="name"
              stroke="rgba(255,255,255,0.6)"
              style={{ fontSize: "12px" }}
            />

            <YAxis
              stroke="rgba(255,255,255,0.6)"
              style={{ fontSize: "12px" }}
            />

            <Tooltip content={<CustomTooltip />} />

            <Bar dataKey="amount">

              {barData.map((entry, index) => (
                <Cell
                  key={index}
                  fill={chartColors[index % chartColors.length]}
                />
              ))}

            </Bar>

          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Income vs Expense Trend */}

      <div className="rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 p-6 border border-white/10 lg:col-span-2 xl:col-span-1">
        <h2 className="text-lg font-semibold text-white mb-4">
          Income vs Expense
        </h2>

        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={lineData}>

            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />

            <XAxis
              dataKey="name"
              hide
            />

            <YAxis stroke="rgba(255,255,255,0.6)" />

            <Tooltip content={<CustomTooltip />} />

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

    </motion.div>
  );
}

export default Charts;
