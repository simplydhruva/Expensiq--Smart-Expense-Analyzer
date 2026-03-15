import { createContext, useContext, useState, useEffect } from "react";

export const BudgetContext = createContext();

export const useBudget = () => {
  const context = useContext(BudgetContext);
  if (!context) {
    throw new Error("useBudget must be used within BudgetProvider");
  }
  return context;
};

export function BudgetProvider({ children }) {
  const [budget, setBudget] = useState(() => {
    const saved = localStorage.getItem("monthlyBudget");
    return saved ? JSON.parse(saved) : 0;
  });

  const [currency, setCurrency] = useState(() => {
    const saved = localStorage.getItem("currency");
    return saved ? JSON.parse(saved) : "₹";
  });

  const [userName, setUserName] = useState(() => {
    const saved = localStorage.getItem("userName");
    return saved ? JSON.parse(saved) : "User";
  });

  const [userEmail, setUserEmail] = useState(() => {
    const saved = localStorage.getItem("userEmail");
    return saved ? JSON.parse(saved) : "";
  });

  useEffect(() => {
    localStorage.setItem("monthlyBudget", JSON.stringify(budget));
  }, [budget]);

  useEffect(() => {
    localStorage.setItem("currency", JSON.stringify(currency));
  }, [currency]);

  useEffect(() => {
    localStorage.setItem("userName", JSON.stringify(userName));
  }, [userName]);

  useEffect(() => {
    localStorage.setItem("userEmail", JSON.stringify(userEmail));
  }, [userEmail]);

  const updateBudget = (newBudget) => {
    setBudget(Math.max(0, newBudget));
  };

  const updateCurrency = (newCurrency) => {
    setCurrency(newCurrency);
  };

  const updateUserProfile = (name, email) => {
    setUserName(name);
    setUserEmail(email);
  };

  return (
    <BudgetContext.Provider
      value={{
        budget,
        updateBudget,
        currency,
        updateCurrency,
        userName,
        userEmail,
        updateUserProfile,
      }}
    >
      {children}
    </BudgetContext.Provider>
  );
}
