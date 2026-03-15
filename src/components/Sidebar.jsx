import { Home, Wallet, BarChart3, Settings, Moon, Sun, Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { useState } from "react";

function Sidebar() {
  const location = useLocation();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const mainItems = [
    { icon: Home, label: "Dashboard", path: "/" },
    { icon: Wallet, label: "Add Expense", path: "/expenses" },
  ];

  const insightsItems = [
    { icon: BarChart3, label: "Analytics", path: "/analytics" },
  ];

  const systemItems = [
    { icon: Settings, label: "Settings", path: "/settings" },
  ];

  const isActive = (path) => location.pathname === path;

  const NavSection = ({ title, items }) => (
    <div className="mb-8">
      {!isCollapsed && (
        <h3 className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-3 px-4">
          {title}
        </h3>
      )}
      <nav className="space-y-2">
        {items.map((item, index) => {
          const Icon = item.icon;
          const active = isActive(item.path);

          return (
            <Link key={item.path} to={item.path}>
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                whileHover={{ 
                  backgroundColor: "rgba(255, 255, 255, 0.1)"
                }}
                className={`relative flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  active
                    ? "bg-gradient-to-r from-blue-500/20 to-cyan-500/20 text-blue-300"
                    : "text-white/70 hover:text-white"
                } ${isCollapsed ? "justify-center" : ""}`}
                title={isCollapsed ? item.label : ""}
              >
                {active && (
                  <motion.div
                    layoutId="active-nav"
                    className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-xl border border-blue-500/30"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}

                <motion.div
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <Icon
                    size={20}
                    className="relative z-10 flex-shrink-0"
                  />
                </motion.div>
                
                {!isCollapsed && (
                  <span className="relative z-10 font-medium whitespace-nowrap">
                    {item.label}
                  </span>
                )}

                {active && !isCollapsed && (
                  <motion.div
                    layoutId="active-dot"
                    className="absolute right-3 w-2 h-2 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </motion.div>
            </Link>
          );
        })}
      </nav>
    </div>
  );

  return (
    <motion.div
      animate={{ width: isCollapsed ? "80px" : "280px" }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white border-r border-white/10 flex flex-col relative overflow-hidden"
    >
      {/* Logo Section */}
      <div className="p-6 flex items-center justify-between">
        {!isCollapsed && (
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.1 }}
          >
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Expensiq
            </h1>
            <p className="text-xs text-white/60 mt-1">Smart Expense Tracker</p>
          </motion.div>
        )}

        {/* Collapse Toggle Button */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-2 rounded-lg hover:bg-white/10 transition-colors flex-shrink-0"
          title={isCollapsed ? "Expand" : "Collapse"}
        >
          {isCollapsed ? <Menu size={20} /> : <X size={20} />}
        </motion.button>
      </div>

      {/* Navigation Sections */}
      <div className="flex-1 overflow-y-auto px-3">
        <NavSection title="Main" items={mainItems} />
        <NavSection title="Insights" items={insightsItems} />
        <NavSection title="System" items={systemItems} />
      </div>  
    </motion.div>
  );
}

export default Sidebar;