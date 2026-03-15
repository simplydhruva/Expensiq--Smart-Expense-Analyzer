import { motion } from "framer-motion";
import { useState } from "react";
import toast from "react-hot-toast";
import {
  Settings,
  User,
  DollarSign,
  Moon,
  Sun,
  RotateCcw,
  Download,
  Bell,
  LogOut,
} from "lucide-react";
import { useBudget } from "../utils/budgetContext";

function SettingSection({ icon: Icon, title, description, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-white/10 rounded-2xl p-6 mb-6"
    >
      <div className="flex items-center gap-4 mb-4">
        <div className="p-3 rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-500/20">
          <Icon size={24} className="text-blue-300" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-white">{title}</h3>
          <p className="text-sm text-white/60">{description}</p>
        </div>
      </div>
      {children}
    </motion.div>
  );
}

function SettingsPage({ expenses, setExpenses}) {
  const {
    budget,
    updateBudget,
    currency,
    updateCurrency,
    userName,
    userEmail,
    updateUserProfile,
  } = useBudget();

  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(userName);
  const [editEmail, setEditEmail] = useState(userEmail);
  const [budgetInput, setBudgetInput] = useState(budget);
  const [selectedCurrency, setSelectedCurrency] = useState(currency);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const currencyOptions = [
    { symbol: "₹", label: "Indian Rupee (₹)" },
    { symbol: "$", label: "US Dollar ($)" },
    { symbol: "€", label: "Euro (€)" },
    { symbol: "£", label: "British Pound (£)" },
    { symbol: "¥", label: "Japanese Yen (¥)" },
  ];

  const handleProfileUpdate = () => {
    if (!editName.trim()) {
      toast.error("Name cannot be empty");
      return;
    }
    updateUserProfile(editName, editEmail);
    setIsEditing(false);
    toast.success("Profile updated successfully!");
  };

  const handleBudgetUpdate = () => {
    const numBudget = Number(budgetInput);
    if (isNaN(numBudget) || numBudget < 0) {
      toast.error("Please enter a valid budget amount");
      return;
    }
    updateBudget(numBudget);
    toast.success("Budget updated successfully!");
  };

  const handleCurrencyChange = (newCurrency) => {
    setSelectedCurrency(newCurrency);
    updateCurrency(newCurrency);
    toast.success(`Currency changed to ${newCurrency}`);
  };

  const handleResetData = () => {
    setExpenses([]);
    toast.success("All expenses have been deleted!");
    setShowResetConfirm(false);
  };

  const handleExportJSON = () => {
    if (expenses.length === 0) {
      toast.error("No expenses to export!");
      return;
    }

    const dataStr = JSON.stringify(expenses, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `expenses-${new Date().toISOString().split("T")[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success("Expenses exported as JSON!");
  };

  const handleExportCSV = () => {
    if (expenses.length === 0) {
      toast.error("No expenses to export!");
      return;
    }

    const headers = ["Date", "Amount", "Category", "Note"];
    const rows = expenses.map((e) => [
      e.date || new Date().toLocaleDateString(),
      e.amount,
      e.category,
      e.note || "",
    ]);

    let csvContent = headers.join(",") + "\n";
    csvContent += rows.map((r) => r.map((cell) => `"${cell}"`).join(",")).join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `expenses-${new Date().toISOString().split("T")[0]}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success("Expenses exported as CSV!");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-3xl space-y-8"
    >
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">
          Settings
        </h1>
        <p className="text-white/60">Manage your profile and app preferences</p>
      </div>

      {/* Profile Settings */}
      <SettingSection
        icon={User}
        title="Profile Settings"
        description="Update your personal information"
      >
        {!isEditing ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
              <div>
                <p className="text-sm text-white/60">Name</p>
                <p className="text-lg font-medium text-white">{editName}</p>
              </div>
              <button
                onClick={() => setIsEditing(true)}
                className="px-4 py-2 rounded-lg bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 transition-colors"
              >
                Edit
              </button>
            </div>
            <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
              <div>
                <p className="text-sm text-white/60">Email</p>
                <p className="text-lg font-medium text-white">
                  {editEmail || "No email set"}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Full Name
              </label>
              <input
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-blue-400"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Email
              </label>
              <input
                type="email"
                value={editEmail}
                onChange={(e) => setEditEmail(e.target.value)}
                className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-blue-400"
                placeholder="your@email.com"
              />
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleProfileUpdate}
                className="flex-1 px-4 py-2 rounded-lg bg-green-500/20 hover:bg-green-500/30 text-green-300 transition-colors font-medium"
              >
                Save
              </button>
              <button
                onClick={() => {
                  setIsEditing(false);
                  setEditName(userName);
                  setEditEmail(userEmail);
                }}
                className="flex-1 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </SettingSection>

      {/* Budget Settings */}
      <SettingSection
        icon={DollarSign}
        title="Monthly Budget"
        description="Set your desired monthly spending limit"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Budget Amount
            </label>
            <div className="flex gap-2">
              <input
                type="number"
                value={budgetInput}
                onChange={(e) => setBudgetInput(e.target.value)}
                placeholder="0"
                className="flex-1 px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-blue-400"
              />
              <button
                onClick={handleBudgetUpdate}
                className="px-6 py-2 rounded-lg bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 transition-colors font-medium"
              >
                Update
              </button>
            </div>
          </div>
          {budget > 0 && (
            <p className="text-sm text-green-300 bg-green-500/20 border border-green-500/30 rounded-lg px-3 py-2">
              ✓ Your monthly budget is set to {currency}
              {budget.toLocaleString()}
            </p>
          )}
        </div>
      </SettingSection>

      {/* Currency Settings */}
      <SettingSection
        icon={DollarSign}
        title="Currency"
        description="Choose your preferred currency"
      >
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {currencyOptions.map((option) => (
            <button
              key={option.symbol}
              onClick={() => handleCurrencyChange(option.symbol)}
              className={`p-4 rounded-lg border-2 transition-all ${
                selectedCurrency === option.symbol
                  ? "border-blue-400 bg-blue-500/20 text-blue-300"
                  : "border-white/10 bg-white/5 text-white hover:bg-white/10"
              }`}
            >
              <p className="font-bold text-xl mb-1">{option.symbol}</p>
              <p className="text-xs text-white/60">{option.label.split("(")[0].trim()}</p>
            </button>
          ))}
        </div>
      </SettingSection>

      {/* Data Management */}
      <SettingSection
        icon={Download}
        title="Data Management"
        description="Export or reset your data"
      >
        <div className="space-y-3">
          <div className="flex gap-3">
            <button
              onClick={handleExportJSON}
              className="flex-1 p-3 rounded-lg bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 transition-colors font-medium flex items-center justify-center gap-2"
            >
              <Download size={18} />
              Export as JSON
            </button>
            <button
              onClick={handleExportCSV}
              className="flex-1 p-3 rounded-lg bg-green-500/20 hover:bg-green-500/30 text-green-300 transition-colors font-medium flex items-center justify-center gap-2"
            >
              <Download size={18} />
              Export as CSV
            </button>
          </div>

          {!showResetConfirm ? (
            <button
              onClick={() => setShowResetConfirm(true)}
              className="w-full p-3 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-300 transition-colors font-medium flex items-center justify-center gap-2"
            >
              <RotateCcw size={18} />
              Reset All Data
            </button>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 bg-red-500/20 border border-red-500/30 rounded-lg"
            >
              <p className="text-white mb-3 font-medium">
                Are you sure you want to delete all expenses? This action cannot be undone.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={handleResetData}
                  className="flex-1 px-4 py-2 rounded-lg bg-red-500/50 hover:bg-red-500/70 text-red-200 transition-colors font-medium"
                >
                  Yes, Delete All
                </button>
                <button
                  onClick={() => setShowResetConfirm(false)}
                  className="flex-1 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </SettingSection>

      {/* About */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-white/10 rounded-2xl p-6 text-center"
      >
        <h3 className="text-lg font-bold text-white mb-2">Expensiq</h3>
        <p className="text-white/60">Smart Expense Tracker v1.0</p>
        <p className="text-xs text-white/40 mt-2">
          Track, analyze, and manage your expenses with ease
        </p>
      </motion.div>
    </motion.div>
  );
}

export default SettingsPage;
