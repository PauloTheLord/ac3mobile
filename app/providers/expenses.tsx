import React, { createContext, useContext, useState } from 'react';

export type Expense = {
  id: string;
  description: string;
  amount: number;
};

type ExpensesContextType = {
  expenses: Expense[];
  addExpense: (payload: Omit<Expense, 'id'>) => void;
  removeExpense: (id: string) => void;
};

const ExpensesContext = createContext<ExpensesContextType | undefined>(undefined);

export const ExpensesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [expenses, setExpenses] = useState<Expense[]>([]);

  function addExpense(payload: Omit<Expense, 'id'>) {
    const newExpense: Expense = { id: Date.now().toString(), ...payload };
    setExpenses((s) => [newExpense, ...s]);
  }

  function removeExpense(id: string) {
    setExpenses((s) => s.filter((e) => e.id !== id));
  }

  return (
    <ExpensesContext.Provider value={{ expenses, addExpense, removeExpense }}>
      {children}
    </ExpensesContext.Provider>
  );
};

export function useExpenses() {
  const ctx = useContext(ExpensesContext);
  if (!ctx) throw new Error('useExpenses must be used within ExpensesProvider');
  return ctx;
}
