import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import Sidebar from "./components/Sidebar";
import DashboardCards from "./components/DashboardCards";
import Charts from "./components/Charts";
import Insights from "./components/Insights";
import Expenses from "./pages/Expenses";
import Analytics from "./pages/Analytics";
import SettingsPage from "./pages/Settings";
import ToastProvider from "./components/ToastProvider";
import { BudgetProvider } from "./utils/budgetContext";

function Dashboard({ expenses }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">
          Dashboard
        </h1>
        <p className="text-white/60">Welcome back! Here's your expense overview</p>
      </motion.div>

      <DashboardCards expenses={expenses} />

      <Charts expenses={expenses} />

      <Insights expenses={expenses} />
    </motion.div>
  );
}

function App() {
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem("expenses");
    return saved ? JSON.parse(saved) : [];
  });

  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  return (
    <BudgetProvider>
      <BrowserRouter>
        <div className="flex bg-slate-900 min-h-screen text-white">
          <Sidebar darkMode={darkMode} setDarkMode={setDarkMode} />

          <div className="flex-1 p-10 overflow-y-auto">
            <AnimatePresence mode="wait">
              <Routes>
                <Route
                  path="/"
                  element={<Dashboard expenses={expenses} />}
                />

                <Route
                  path="/expenses"
                  element={
                    <Expenses
                      expenses={expenses}
                      setExpenses={setExpenses}
                    />
                  }
                />

                <Route
                  path="/analytics"
                  element={<Analytics expenses={expenses} />}
                />

                <Route
                  path="/settings"
                  element={
                    <SettingsPage
                      expenses={expenses}
                      setExpenses={setExpenses}
                      darkMode={darkMode}
                      setDarkMode={setDarkMode}
                    />
                  }
                />
              </Routes>
            </AnimatePresence>
          </div>
        </div>
        <ToastProvider />
      </BrowserRouter>
    </BudgetProvider>
  );
}

export default App;