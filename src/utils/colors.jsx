export const categoryColors = {
  Food: "#FF6B6B",
  Groceries: "#4ECDC4",
  Transportation: "#45B7D1",
  Entertainment: "#F7DC6F",
  Healthcare: "#E74C3C",
  Education: "#3498DB",
  Shopping: "#9B59B6",
  Travel: "#1ABC9C",
  Utilities: "#34495E",
  Housing: "#E67E22",
  Gifts: "#E91E63",
  Other: "#95A5A6",
  Phone: "#3498DB",
  Fitness: "#2ECC71",
};

export const spendingLevelColors = (amount, budget) => {
  const percentage = (amount / budget) * 100;
  if (percentage <= 33) return "text-green-400"; // Low spending
  if (percentage <= 66) return "text-yellow-400"; // Moderate
  return "text-red-400"; // Overspending
};

export const spendingLevelBg = (amount, budget) => {
  const percentage = (amount / budget) * 100;
  if (percentage <= 33) return "bg-green-500/20"; // Low spending
  if (percentage <= 66) return "bg-yellow-500/20"; // Moderate
  return "bg-red-500/20"; // Overspending
};

export const chartColors = [
  "#FF6B6B",
  "#4ECDC4",
  "#45B7D1",
  "#F7DC6F",
  "#E74C3C",
  "#3498DB",
  "#9B59B6",
  "#1ABC9C",
];
