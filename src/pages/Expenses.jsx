import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import { Plus, Download, Search, Trash2, X, Calendar } from "lucide-react";
import { getCategoryIcon } from "../utils/categoryIcons";
import { categoryColors } from "../utils/colors";
import { CATEGORIES } from "../utils/constants";
import { useBudget } from "../utils/budgetContext";

function Expenses({ expenses, setExpenses }) {
  const { currency } = useBudget();

  const [form, setForm] = useState({
    amount: "",
    category: "",
    type: "expense",
    note: "",
    date: new Date().toISOString().split("T")[0],
  });

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formError, setFormError] = useState("");
  const [search, setSearch] = useState("");

  const addExpense = (e) => {
    e.preventDefault();
    setFormError("");

    if (!form.amount || !form.category) {
      setFormError("Please fill in amount and category");
      return;
    }

    if (isNaN(Number(form.amount)) || Number(form.amount) <= 0) {
      setFormError("Amount must be a valid positive number");
      return;
    }

    const newExpense = {
      id: Date.now(),
      ...form,
      amount: Number(form.amount),
    };

    setExpenses([...expenses, newExpense]);

    toast.success(
      `${form.type === "income" ? "Income" : "Expense"} added`,
      { icon: "✨" }
    );

    setForm({
      amount: "",
      category: "",
      type: "expense",
      note: "",
      date: new Date().toISOString().split("T")[0],
    });

    setIsFormOpen(false);
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((e) => e.id !== id));
    toast.success("Expense deleted", { icon: "🗑️" });
  };

  const exportCSV = () => {
    if (expenses.length === 0) {
      toast.error("No expenses to export");
      return;
    }

    const headers = ["Date", "Type", "Amount", "Category", "Note"];

    const rows = expenses.map((e) => [
      e.date,
      e.type,
      e.amount,
      e.category,
      e.note,
    ]);

    const csvContent =
      headers.join(",") + "\n" + rows.map((r) => r.join(",")).join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });

    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;
    a.download = "expenses.csv";
    a.click();

    window.URL.revokeObjectURL(url);

    toast.success("CSV exported");
  };

  const filteredExpenses = expenses.filter(
    (e) =>
      e.category.toLowerCase().includes(search.toLowerCase()) ||
      e.note.toLowerCase().includes(search.toLowerCase())
  );

  const sortedExpenses = [...filteredExpenses].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  const totalIncome = sortedExpenses
    .filter((e) => e.type === "income")
    .reduce((sum, e) => sum + e.amount, 0);

  const totalExpense = sortedExpenses
  .filter((e) => e.type === "expense" || !e.type)
  .reduce((sum, e) => sum + e.amount, 0);


  const balance = totalIncome - totalExpense;

  return (
    <div className="min-h-screen pb-20">

      {/* Header */}

      <div className="flex justify-between items-center mb-8">

        <div>
          <h1 className="text-4xl font-bold text-white">Expenses</h1>
          <p className="text-white/60 text-sm">
            Track and manage your spending
          </p>
        </div>

        <button
          onClick={exportCSV}
          className="flex items-center gap-2 px-5 py-2 bg-green-500/20 border border-green-500 text-green-400 rounded-lg"
        >
          <Download size={18} />
          Export CSV
        </button>

      </div>

      {/* Search */}

      <div className="relative mb-6">

        <Search className="absolute left-4 top-3 text-white/40" size={18} />

        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2 rounded-lg bg-slate-800 text-white border border-white/10"
        />

      </div>

      {/* Stats */}

      <div className="grid grid-cols-3 gap-4 mb-6">

        <div className="bg-white/5 p-4 rounded-lg">
          <p className="text-sm text-white/60">Income</p>
          <p className="text-green-400 font-bold text-xl">
            {currency}{totalIncome.toLocaleString()}
          </p>
        </div>

        <div className="bg-white/5 p-4 rounded-lg">
          <p className="text-sm text-white/60">Expenses</p>
          <p className="text-red-400 font-bold text-xl">
            {currency}{totalExpense.toLocaleString()}
          </p>
        </div>

        <div className="bg-white/5 p-4 rounded-lg">
          <p className="text-sm text-white/60">Balance</p>
          <p className="text-blue-400 font-bold text-xl">
            {currency}{balance.toLocaleString()}
          </p>
        </div>

      </div>

      {/* Expense List */}

      {sortedExpenses.map((expense) => {

        const Icon = getCategoryIcon(expense.category);

        const bgColor =
          categoryColors[expense.category] || "#95A5A6";

        return (

          <div
            key={expense.id}
            className="flex items-center gap-4 p-4 mb-2 rounded-lg bg-white/5"
          >

            <div
              className="p-3 rounded-lg"
              style={{
                backgroundColor: `${bgColor}20`,
                color: bgColor,
              }}
            >
              <Icon size={18} />
            </div>

            <div className="flex-1">
              <p className="text-white">{expense.category}</p>

              {expense.note && (
                <p className="text-sm text-white/50">{expense.note}</p>
              )}
            </div>

            <div>
              <p
                className={`font-bold ${
                  expense.type === "income"
                    ? "text-green-400"
                    : "text-red-400"
                }`}
              >
                {expense.type === "income" ? "+" : "-"}
                {currency}
                {expense.amount.toLocaleString()}
              </p>
            </div>

            <button
              onClick={() => deleteExpense(expense.id)}
              className="text-red-400"
            >
              <Trash2 size={18} />
            </button>

          </div>

        );

      })}

      {/* Floating Button */}

      <button
        onClick={() => setIsFormOpen(true)}
        className="fixed bottom-8 right-8 bg-blue-500 text-white p-4 rounded-full"
      >
        <Plus size={24} />
      </button>

      {/* Modal */}

      <AnimatePresence>
        {isFormOpen && (

          <div
            onClick={() => setIsFormOpen(false)}
            className="fixed inset-0 bg-black/50 flex items-center justify-center"
          >

            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-slate-900 p-6 rounded-xl w-96"
            >

              <h2 className="text-xl text-white mb-4">
                Add Transaction
              </h2>

              <form onSubmit={addExpense} className="space-y-3">

                {/* Type */}

                <select
                  value={form.type}
                  onChange={(e) =>
                    setForm({ ...form, type: e.target.value })
                  }
                  className="w-full p-2 rounded bg-slate-800 text-white"
                >
                  <option value="expense">Expense</option>
                  <option value="income">Income</option>
                </select>

                {/* Amount */}

                <input
                  type="number"
                  placeholder="Amount"
                  value={form.amount}
                  onChange={(e) =>
                    setForm({ ...form, amount: e.target.value })
                  }
                  className="w-full p-2 rounded bg-slate-800 text-white"
                />

                {/* Category */}

                <div className="flex gap-2">

                  <select
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value })
                    }
                    className="flex-1 p-2 rounded bg-slate-800 text-white"
                  >
                    <option value="">Category</option>

                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}

                  </select>

                  <input
                    type="text"
                    placeholder="Custom"
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value })
                    }
                    className="flex-1 p-2 rounded bg-slate-800 text-white"
                  />

                </div>

                {/* Note */}

                <input
                  type="text"
                  placeholder="Note"
                  value={form.note}
                  onChange={(e) =>
                    setForm({ ...form, note: e.target.value })
                  }
                  className="w-full p-2 rounded bg-slate-800 text-white"
                />

                {/* Date */}

                <input
                  type="date"
                  value={form.date}
                  onChange={(e) =>
                    setForm({ ...form, date: e.target.value })
                  }
                  className="w-full p-2 rounded bg-slate-800 text-white"
                />

                <button
                  type="submit"
                  className="w-full bg-blue-500 py-2 rounded text-white"
                >
                  Add
                </button>

              </form>

            </div>

          </div>

        )}
      </AnimatePresence>

    </div>
  );
}

export default Expenses;
