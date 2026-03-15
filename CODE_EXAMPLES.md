# Code Examples & Integration Guide

## 🔧 Using BudgetContext in Components

### Basic Setup

```javascript
import { useBudget } from "../utils/budgetContext"

function MyComponent() {
  const { budget, currency, userName } = useBudget()
  
  return (
    <div>
      <p>Welcome, {userName}!</p>
      <p>Budget: {currency}{budget.toLocaleString()}</p>
    </div>
  )
}
```

---

## 💰 Working with Budget

### Display Budget Progress

```javascript
import { useBudget } from "../utils/budgetContext"
import BudgetProgress from "../components/BudgetProgress"

function Dashboard({ expenses }) {
  const { currency } = useBudget()
  
  // Calculate monthly total
  const currentDate = new Date()
  const monthStart = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1)
  const monthlyTotal = expenses
    .filter(e => new Date(e.date) >= monthStart)
    .reduce((sum, e) => sum + e.amount, 0)
  
  return (
    <>
      <BudgetProgress 
        monthlyTotal={monthlyTotal} 
        currency={currency} 
      />
    </>
  )
}
```

### Update Budget

```javascript
function SettingsPage() {
  const { budget, updateBudget } = useBudget()
  const [input, setInput] = useState(budget)
  
  const handleBudgetUpdate = () => {
    const newBudget = Number(input)
    if (!isNaN(newBudget) && newBudget >= 0) {
      updateBudget(newBudget)
      toast.success("Budget updated!")
    }
  }
  
  return (
    <input 
      type="number" 
      value={input} 
      onChange={(e) => setInput(e.target.value)}
    />
  )
}
```

---

## 💱 Currency Management

### Get Current Currency

```javascript
function PriceDisplay({ amount }) {
  const { currency } = useBudget()
  
  return <span>{currency}{amount.toLocaleString()}</span>
}
```

### Change Currency

```javascript
function CurrencySelector() {
  const { currency, updateCurrency } = useBudget()
  
  const currencies = [
    { symbol: "₹", name: "Indian Rupee" },
    { symbol: "$", name: "US Dollar" },
    { symbol: "€", name: "Euro" },
  ]
  
  return (
    <div>
      {currencies.map(curr => (
        <button
          key={curr.symbol}
          onClick={() => updateCurrency(curr.symbol)}
          style={{
            color: currency === curr.symbol ? "blue" : "black"
          }}
        >
          {curr.symbol} {curr.name}
        </button>
      ))}
    </div>
  )
}
```

---

## 👤 User Profile

### Get Profile Info

```javascript
function ProfileCard() {
  const { userName, userEmail } = useBudget()
  
  return (
    <div className="profile-card">
      <h2>{userName}</h2>
      <p>{userEmail || "No email set"}</p>
    </div>
  )
}
```

### Update Profile

```javascript
function ProfileEditor() {
  const { userName, userEmail, updateUserProfile } = useBudget()
  const [name, setName] = useState(userName)
  const [email, setEmail] = useState(userEmail)
  
  const handleSave = () => {
    updateUserProfile(name, email)
    toast.success("Profile updated!")
  }
  
  return (
    <>
      <input value={name} onChange={e => setName(e.target.value)} />
      <input value={email} onChange={e => setEmail(e.target.value)} />
      <button onClick={handleSave}>Save</button>
    </>
  )
}
```

---

## 📊 Analytics Integration

### Using Enhanced Analyzer

```javascript
import { analyzeExpenses } from "../utils/analyzer"

function AnalyticsPage({ expenses }) {
  const data = analyzeExpenses(expenses)
  
  // Access new analytics properties:
  console.log(data.monthlyTrend)           // Array with 6 months
  console.log(data.categoryDistribution)   // Array with percentages
  console.log(data.topSpendingCategories)  // Top 5 categories
  console.log(data.monthlyComparison)      // Current vs Previous
  console.log(data.highestSpendingDay)     // { date, amount }
  
  return (
    <>
      <h1>This month: {data.monthlyTotal}</h1>
      <h1>Last month: {data.prevMonthTotal}</h1>
      <h1>Change: {data.monthlyComparison.changePercentage}%</h1>
    </>
  )
}
```

### Displaying Monthly Trend

```javascript
import { LineChart, Line, ... } from "recharts"
import { analyzeExpenses } from "../utils/analyzer"

function TrendChart({ expenses }) {
  const data = analyzeExpenses(expenses)
  
  return (
    <LineChart data={data.monthlyTrend}>
      <XAxis dataKey="month" />
      <YAxis />
      <Line type="monotone" dataKey="amount" stroke="#3b82f6" />
    </LineChart>
  )
}
```

### Category Distribution

```javascript
import { PieChart, Pie, Cell } from "recharts"
import { analyzeExpenses } from "../utils/analyzer"

function CategoryBreakdown({ expenses }) {
  const data = analyzeExpenses(expenses)
  const COLORS = ["#3b82f6", "#06b6d4", "#8b5cf6", "#ec4899", "#f59e0b"]
  
  return (
    <PieChart>
      <Pie data={data.categoryDistribution} dataKey="value">
        {data.categoryDistribution.map((entry, index) => (
          <Cell key={index} fill={COLORS[index % COLORS.length]} />
        ))}
      </Pie>
    </PieChart>
  )
}
```

---

## 🎨 Animations with Framer Motion

### Page Transitions

```javascript
import { motion } from "framer-motion"

function PageTemplate({ title, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h1>{title}</h1>
      {children}
    </motion.div>
  )
}
```

### Staggered List

```javascript
function ExpenseList({ expenses }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }
  
  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.3 },
    },
  }
  
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {expenses.map(expense => (
        <motion.div key={expense.id} variants={itemVariants}>
          {expense.category}: {expense.amount}
        </motion.div>
      ))}
    </motion.div>
  )
}
```

---

## 📥 Data Export/Import

### Export as JSON

```javascript
function ExportButton({ expenses }) {
  const handleExportJSON = () => {
    const dataStr = JSON.stringify(expenses, null, 2)
    const blob = new Blob([dataStr], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = `expenses-${new Date().toISOString().split("T")[0]}.json`
    link.click()
    URL.revokeObjectURL(url)
  }
  
  return <button onClick={handleExportJSON}>Export JSON</button>
}
```

### Export as CSV

```javascript
function ExportCSVButton({ expenses }) {
  const handleExportCSV = () => {
    const headers = ["Date", "Amount", "Category", "Note"]
    const rows = expenses.map(e => [
      e.date || new Date().toLocaleDateString(),
      e.amount,
      e.category,
      e.note || ""
    ])
    
    let csvContent = headers.join(",") + "\n"
    csvContent += rows
      .map(r => r.map(cell => `"${cell}"`).join(","))
      .join("\n")
    
    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = `expenses-${new Date().toISOString().split("T")[0]}.csv`
    link.click()
  }
  
  return <button onClick={handleExportCSV}>Export CSV</button>
}
```

---

## 🎯 Budget Alerts

### Create Warning Toast

```javascript
import toast from "react-hot-toast"
import { useBudget } from "../utils/budgetContext"

function BudgetWarning({ monthlyTotal }) {
  const { budget } = useBudget()
  
  useEffect(() => {
    if (budget > 0) {
      const percentage = (monthlyTotal / budget) * 100
      
      if (percentage > 100) {
        toast.error(`❌ Budget exceeded by ${percentage - 100}%`)
      } else if (percentage >= 75) {
        toast((t) => (
          <span>
            ⚠️ You've used {percentage.toFixed(1)}% of your budget
          </span>
        ))
      }
    }
  }, [monthlyTotal, budget])
  
  return null
}
```

---

## 🔍 Search & Filter

### Filter Expenses

```javascript
function ExpenseSearch({ expenses }) {
  const [search, setSearch] = useState("")
  
  const filtered = expenses.filter(e =>
    e.category.toLowerCase().includes(search.toLowerCase()) ||
    e.note.toLowerCase().includes(search.toLowerCase())
  )
  
  return (
    <>
      <input
        placeholder="Search by category or note..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <p>Found {filtered.length} expenses</p>
      {filtered.map(e => (
        <div key={e.id}>{e.category}</div>
      ))}
    </>
  )
}
```

### Sort by Date

```javascript
function SortedExpenses({ expenses }) {
  const sorted = [...expenses].sort(
    (a, b) => new Date(b.date || Date.now()) - new Date(a.date || Date.now())
  )
  
  return (
    <div>
      {sorted.map(e => (
        <div key={e.id}>{e.date}: {e.category}</div>
      ))}
    </div>
  )
}
```

---

## 🏗️ Custom Hook Example

### Create Reusable Budget Hook

```javascript
function useBudgetStatus(monthlyTotal) {
  const { budget } = useBudget()
  
  const percentage = budget > 0 ? (monthlyTotal / budget) * 100 : 0
  const remaining = Math.max(budget - monthlyTotal, 0)
  const isExceeded = monthlyTotal > budget
  const isWarning = percentage >= 75 && percentage < 100
  
  const getStatus = () => {
    if (isExceeded) return "danger"
    if (isWarning) return "warning"
    return "safe"
  }
  
  return { percentage, remaining, status: getStatus() }
}

// Usage:
function Dashboard() {
  const monthlyTotal = 45000
  const { percentage, remaining, status } = useBudgetStatus(monthlyTotal)
  
  return (
    <div style={{ color: status === "danger" ? "red" : "green" }}>
      {percentage}% used
      {remaining} remaining
    </div>
  )
}
```

---

## 📱 Responsive Grid Example

### Responsive Dashboard Cards

```javascript
function ResponsiveDashboard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard title="Total" value={5000} />
      <StatCard title="Average" value={150} />
      <StatCard title="Top Category" value="Food" />
      <StatCard title="This Week" value={1200} />
    </div>
  )
}

// At different breakpoints:
// Mobile: 1 column
// Tablet: 2 columns
// Desktop: 4 columns
```

---

## 🎯 Form Validation

### Expense Form Validation

```javascript
function AddExpenseForm({ onSubmit }) {
  const [form, setForm] = useState({
    amount: "",
    category: "",
    note: "",
    date: new Date().toISOString().split("T")[0]
  })
  const [error, setError] = useState("")
  
  const handleSubmit = (e) => {
    e.preventDefault()
    setError("")
    
    // Validation
    if (!form.amount || !form.category) {
      setError("Amount and category are required")
      return
    }
    
    const amount = Number(form.amount)
    if (isNaN(amount) || amount <= 0) {
      setError("Amount must be a positive number")
      return
    }
    
    if (amount > 1000000) {
      setError("Amount seems too large")
      return
    }
    
    onSubmit(form)
  }
  
  return (
    <form onSubmit={handleSubmit}>
      <input
        type="number"
        value={form.amount}
        onChange={(e) => setForm({ ...form, amount: e.target.value })}
        placeholder="Enter amount"
      />
      <select
        value={form.category}
        onChange={(e) => setForm({ ...form, category: e.target.value })}
      >
        <option value="">Select category</option>
        {/* Category options */}
      </select>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <button type="submit">Add</button>
    </form>
  )
}
```

---

## 🔐 Local Storage Utilities

### Getting Data

```javascript
function getExpenses() {
  const saved = localStorage.getItem("expenses")
  return saved ? JSON.parse(saved) : []
}

function getBudget() {
  const saved = localStorage.getItem("monthlyBudget")
  return saved ? JSON.parse(saved) : 0
}

function getCurrency() {
  const saved = localStorage.getItem("currency")
  return saved ? JSON.parse(saved) : "₹"
}
```

### Setting Data

```javascript
function saveExpenses(expenses) {
  localStorage.setItem("expenses", JSON.stringify(expenses))
}

function saveBudget(budget) {
  localStorage.setItem("monthlyBudget", JSON.stringify(budget))
}

function saveCurrency(currency) {
  localStorage.setItem("currency", JSON.stringify(currency))
}
```

### Clearing Data

```javascript
function clearAllData() {
  localStorage.removeItem("expenses")
  localStorage.removeItem("monthlyBudget")
  localStorage.removeItem("currency")
  localStorage.removeItem("userName")
  localStorage.removeItem("userEmail")
  window.location.reload()
}
```

---

## 🚀 Performance Optimization

### Memoized Component

```javascript
import { memo } from "react"

const ExpenseCard = memo(({ expense }) => {
  return (
    <div>
      <h3>{expense.category}</h3>
      <p>₹{expense.amount}</p>
    </div>
  )
})

export default ExpenseCard
```

### Lazy Loading Chart

```javascript
import { lazy, Suspense } from "react"

const AnalyticsChart = lazy(() => import("./AnalyticsChart"))

function Dashboard() {
  return (
    <Suspense fallback={<div>Loading chart...</div>}>
      <AnalyticsChart />
    </Suspense>
  )
}
```

---

These examples should help you understand and extend the smart expense analyzer with the new features!
