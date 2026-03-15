export function analyzeExpenses(expenses) {
  let total = 0;
  const categories = {};
  const dailySpending = {};
  const monthlySpending = {};

  expenses.forEach((e) => {
    const amount = Number(e.amount);
    const date = new Date(e.date || Date.now());

    total += amount;

    // Categories
    if (!categories[e.category]) {
      categories[e.category] = 0;
    }
    categories[e.category] += amount;

    // Daily spending
    const dateStr = date.toISOString().split("T")[0];
    if (!dailySpending[dateStr]) {
      dailySpending[dateStr] = 0;
    }
    dailySpending[dateStr] += amount;

    // Monthly spending
    const monthStr = date.toISOString().substring(0, 7);
    if (!monthlySpending[monthStr]) {
      monthlySpending[monthStr] = 0;
    }
    monthlySpending[monthStr] += amount;
  });

  let topCategory = "None";
  let highest = 0;

  for (const cat in categories) {
    if (categories[cat] > highest) {
      highest = categories[cat];
      topCategory = cat;
    }
  }

  const dailyAverage =
    expenses.length > 0 ? Math.round(total / expenses.length) : 0;

  // Calculate weekly stats
  const today = new Date();
  const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
  const weeklyExpenses = expenses.filter((e) => {
    const expenseDate = new Date(e.date || Date.now());
    return expenseDate >= weekAgo && expenseDate <= today;
  });
  const weeklyTotal = weeklyExpenses.reduce((sum, e) => sum + Number(e.amount), 0);

  // Calculate monthly insights (current month)
  const currentDate = new Date();
  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();
  const monthStart = new Date(currentYear, currentMonth, 1);
  const monthEnd = new Date(currentYear, currentMonth + 1, 0);

  const monthlyExpenses = expenses.filter((e) => {
    const expenseDate = new Date(e.date || Date.now());
    return expenseDate >= monthStart && expenseDate <= monthEnd;
  });
  const monthlyTotal = monthlyExpenses.reduce((sum, e) => sum + Number(e.amount), 0);

  // Previous month comparison
  const prevMonthStart = new Date(currentYear, currentMonth - 1, 1);
  const prevMonthEnd = new Date(currentYear, currentMonth, 0);
  const prevMonthExpenses = expenses.filter((e) => {
    const expenseDate = new Date(e.date || Date.now());
    return expenseDate >= prevMonthStart && expenseDate <= prevMonthEnd;
  });
  const prevMonthTotal = prevMonthExpenses.reduce((sum, e) => sum + Number(e.amount), 0);

  // Find highest spending day
  let highestSpendingDay = { date: "N/A", amount: 0 };
  for (const day in dailySpending) {
    if (dailySpending[day] > highestSpendingDay.amount) {
      highestSpendingDay = { date: day, amount: dailySpending[day] };
    }
  }

  // Calculate average daily spending
  const avgDailySpending =
    Object.keys(dailySpending).length > 0
      ? Math.round(
          Object.values(dailySpending).reduce((a, b) => a + b, 0) /
            Object.keys(dailySpending).length
        )
      : 0;

  // Get recent transactions
  const recentTransactions = expenses.slice(-10).reverse();

  // Calculate monthly trend data (last 6 months)
  const monthlyTrend = [];
  for (let i = 5; i >= 0; i--) {
    const date = new Date(currentYear, currentMonth - i, 1);
    const year = date.getFullYear();
    const month = date.getMonth();
    const monthKey = `${year}-${String(month + 1).padStart(2, "0")}`;
    const monthLabel = date.toLocaleDateString("en-US", { month: "short", year: "2-digit" });
    
    monthlyTrend.push({
      month: monthLabel,
      amount: monthlySpending[monthKey] || 0,
    });
  }

  // Category distribution for pie chart
  const categoryDistribution = Object.entries(categories)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8) // Top 8 categories
    .map(([name, amount]) => ({
      name,
      value: amount,
      percentage: ((amount / total) * 100).toFixed(1),
    }));

  // Top spending categories
  const topSpendingCategories = Object.entries(categories)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, amount]) => ({
      name,
      amount,
    }));

  return {
    total,
    categories,
    topCategory,
    dailyAverage,
    avgDailySpending,
    weeklyTotal,
    monthlyTotal,
    prevMonthTotal,
    monthlyComparison: {
      current: monthlyTotal,
      previous: prevMonthTotal,
      change: monthlyTotal - prevMonthTotal,
      changePercentage:
        prevMonthTotal > 0
          ? (((monthlyTotal - prevMonthTotal) / prevMonthTotal) * 100).toFixed(1)
          : monthlyTotal > 0
          ? 100
          : 0,
    },
    highestSpendingDay,
    recentTransactions,
    categoryCount: Object.keys(categories).length,
    monthlyTrend,
    categoryDistribution,
    topSpendingCategories,
  };
}