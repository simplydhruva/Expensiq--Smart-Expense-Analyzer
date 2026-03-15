# Navigation & Routing Guide

## 🗺️ App Routes

```
/                    → Dashboard (Homepage)
/expenses            → Add & Manage Expenses
/analytics           → Analytics & Insights
/settings            → Settings & Configuration
```

---

## 📍 Navigation Structure

### Sidebar Sections

#### **MAIN**
- **Dashboard** → `/`
  - Overview of all expenses
  - Budget progress tracking
  - Key metrics
  - Charts and recent transactions

- **Add Expense** → `/expenses`
  - View all expenses
  - Add new expenses
  - Search and filter
  - Delete expenses
  - Export data

#### **INSIGHTS**
- **Analytics** → `/analytics`
  - Comprehensive spending analysis
  - 6-month trends
  - Category breakdowns
  - Month comparisons
  - Top categories

#### **SYSTEM**
- **Settings** → `/settings`
  - Profile management
  - Budget configuration
  - Currency selection
  - Theme selection
  - Data export/import
  - Data reset

---

## 🔗 Component Dependency Tree

```
App.jsx (Routes)
├── BudgetProvider (Global Context)
│   ├── Sidebar
│   │   ├── Navigation Links
│   │   └── Theme Toggle
│   │
│   └── Routes
│       ├── Route "/"
│       │   └── Dashboard
│       │       ├── Header
│       │       ├── DashboardCards
│       │       │   ├── BudgetProgress (uses BudgetContext)
│       │       │   └── StatCard (4 cards, uses currency)
│       │       ├── Charts
│       │       │   ├── PieChart (category breakdown)
│       │       │   ├── BarChart (top categories)
│       │       │   └── LineChart (trend)
│       │       └── Insights
│       │           ├── SpendingInsights
│       │           └── RecentTransactions (uses currency)
│       │
│       ├── Route "/expenses"
│       │   └── Expenses Page
│       │       ├── Search/Filter
│       │       ├── Stats (uses currency)
│       │       ├── Expense List (uses currency)
│       │       ├── FAB (+) Button
│       │       └── Add Expense Modal
│       │           └── Form (Category, Amount, Date, Note)
│       │
│       ├── Route "/analytics"
│       │   └── Analytics Page
│       │       ├── Key Insights (4 cards)
│       │       ├── Month Comparison
│       │       ├── Spending Trend Chart
│       │       ├── Category Distribution Pie
│       │       ├── Top 5 Categories Bar
│       │       └── All Categories List
│       │
│       └── Route "/settings"
│           └── Settings Page
│               ├── Profile Settings
│               │   ├── Name Editor
│               │   └── Email Editor
│               ├── Monthly Budget
│               │   ├── Input Field
│               │   └── Update Button
│               ├── Currency Selection
│               │   └── 5 Currency Options
│               ├── Theme Selection
│               │   ├── Dark Mode Button
│               │   └── Light Mode Button
│               ├── Data Management
│               │   ├── Export JSON Button
│               │   ├── Export CSV Button
│               │   └── Reset Data Button
│               └── About Section
```

---

## 🔄 Data Flow

### Global State Management (BudgetContext)

```javascript
BudgetContext provides:
├── budget: number (monthly budget)
├── currency: string (₹, $, €, £, ¥)
├── userName: string
├── userEmail: string
└── Update functions
    ├── updateBudget(amount)
    ├── updateCurrency(symbol)
    └── updateUserProfile(name, email)
```

### Data Persistence

```
LocalStorage Keys:
├── "expenses" → Array of expense objects
├── "monthlyBudget" → Number
├── "currency" → String symbol
├── "userName" → String
└── "userEmail" → String
```

---

## 🎯 Component Communication

### Props Flow

```
App.jsx
├── Sidebar ← (darkMode, setDarkMode)
│
└── Dashboard ← (expenses)
    ├── DashboardCards ← (expenses)
    │   → Uses useBudget() for currency
    │
    ├── Charts ← (expenses)
    │   → Uses useBudget() for currency
    │
    └── Insights ← (expenses, onDeleteExpense)
        → Uses useBudget() for currency
```

### Context Hooks

```javascript
// Used in components:
import { useBudget } from "../utils/budgetContext"

const {
  budget,           // Current monthly budget
  currency,         // Selected currency symbol
  userName,         // User's name
  userEmail,        // User's email
  updateBudget,     // Function to update budget
  updateCurrency,   // Function to update currency
  updateUserProfile // Function to update profile
} = useBudget()
```

---

## 📊 Page-Specific Features

### Dashboard Page
- **Location**: `/`
- **Key Components**:
  - Budget Progress (with warning indicators)
  - 4 stat cards (Total, Average, Top Category, Weekly)
  - Category breakdown pie chart
  - Top categories bar chart
  - Spending trend line chart
  - Recent transactions list

### Expenses Page
- **Location**: `/expenses`
- **Key Features**:
  - Search/filter by category or note
  - Statistics grid (Total, Count, Average)
  - List of all expenses with:
    - Category icon
    - Amount (with currency)
    - Date
    - Note
    - Delete button
  - Add expense modal with form
  - Export CSV button

### Analytics Page
- **Location**: `/analytics`
- **Key Features**:
  - 4 insight cards (Monthly, Daily Avg, Highest Day, Top Category)
  - Month comparison (Current vs Previous with % change)
  - 6-month spending trend line chart
  - Category distribution pie chart
  - Top 5 categories bar chart
  - Complete category breakdown with percentages

### Settings Page
- **Location**: `/settings`
- **Key Features**:
  - Profile editor (name, email)
  - Budget setter with current amount display
  - Currency selector (5 options)
  - Theme toggle (Dark/Light)
  - Data export (JSON, CSV)
  - Data reset with confirmation
  - About section

---

## 🎨 Styling & Theme

### Color Scheme
- **Primary**: Blue/Cyan gradient
- **Background**: Dark slate (slate-900)
- **Text**: White/White with transparency
- **Accent**: Category-specific colors

### Responsive Breakpoints
- **sm**: Stack single column (mobile)
- **md**: 2 column grid (tablet)
- **lg**: 3-4 column grid (desktop)
- **xl**: Full utilization with side panels

---

## ⚡ Performance Optimizations

### Memoization
- Components use `motion.div` from Framer Motion
- Animations optimized for 60fps
- Charts use ResponsiveContainer for responsive sizing

### Data Caching
- Analyzer functions process data once per render
- localStorage caching reduces API calls
- Context prevents prop drilling

### Lazy Loading
- Charts render only when visible
- Modal forms rendered on-demand
- Page transitions use AnimatePresence

---

## 🔐 Data Security

### Storage
- All data in browser localStorage
- No server-side transmission
- User controls all data
- Can export/delete anytime

### Validation
- Amount field: positive numbers only
- Category field: required selection
- Email field: optional, not validated
- Budget field: non-negative numbers

---

## 🚀 Navigation Tips

### Keyboard Navigation
- Sidebar links are clickable/keyboard navigable
- Form inputs support Tab navigation
- Buttons support Enter key

### Visual Feedback
- Active page highlighted in sidebar
- Loading states during transitions
- Toast notifications for actions
- Hover effects on interactive elements

### Mobile Navigation
- Sidebar remains accessible on mobile
- Touch-friendly button sizes (min 48px)
- Modals adapt to screen size
- Charts scroll horizontally if needed

---

## 📋 Routing Implementation

```javascript
// App.jsx
<BrowserRouter>
  <BudgetProvider>
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/expenses" element={<Expenses />} />
      <Route path="/analytics" element={<Analytics />} />
      <Route path="/settings" element={<SettingsPage />} />
    </Routes>
  </BudgetProvider>
</BrowserRouter>
```

---

## 🔗 External Dependencies Used

```json
{
  "react": "^19.2.4",
  "react-router-dom": "^7.13.1",
  "framer-motion": "^12.36.0",
  "lucide-react": "^0.577.0",
  "recharts": "^3.8.0",
  "react-hot-toast": "^2.6.0",
  "chart.js": "^4.5.1",
  "react-chartjs-2": "^5.3.1"
}
```

---

## 📱 User Journey

```
1. User opens app → Dashboard page
2. Sees BudgetProgress (if budget set)
3. Views expense overview and charts
4. Clicks "Add Expense" → Modal opens
5. Fills form → Expense saved + toast notification
6. Can navigate to:
   - Expenses page to see list
   - Analytics for detailed analysis
   - Settings to configure preferences
7. All changes auto-saved to localStorage
```

---

## 🎓 Code Example: Adding a New Route

```javascript
// 1. Create new component page
function NewPage() {
  return <div>New Page Content</div>
}

// 2. Add to App.jsx routes
<Route path="/new-page" element={<NewPage />} />

// 3. Add to Sidebar navigation
const mainItems = [
  // ... existing items
  { icon: IconName, label: "New Page", path: "/new-page" }
]

// 4. Component automatically uses BudgetContext
const { budget, currency } = useBudget()
```

---

This guide provides a complete overview of the navigation structure, data flow, and component hierarchy of your enhanced expense tracker!
