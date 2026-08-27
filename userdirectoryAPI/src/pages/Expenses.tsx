import { useMemo, useState } from "react";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";
import SummaryCard from "../components/SummaryCard";
import type { Expense } from "../types/Expense";

function Expenses() {
  const [expenses, setExpenses] = useState<Expense[]>([
    {
      id: 1,
      description: "Grocery Shopping",
      category: "Food",
      amount: 2500,
      date: "2026-08-20",
    },
    {
      id: 2,
      description: "Bus Pass",
      category: "Transport",
      amount: 800,
      date: "2026-08-21",
    },
    {
      id: 3,
      description: "New Shoes",
      category: "Shopping",
      amount: 3200,
      date: "2026-08-22",
    },
  ]);

  const [selectedCategory, setSelectedCategory] =
    useState<string>("");

  const categories: string[] = Array.from(
    new Set(
      expenses.map(
        (expense) => expense.category
      )
    )
  );

  const handleAddExpense = (
    description: string,
    category: string,
    amount: number,
    date: string
  ): void => {
    const newExpense: Expense = {
      id: Date.now(),
      description,
      category,
      amount,
      date,
    };

    setExpenses((previousExpenses) => [
      ...previousExpenses,
      newExpense,
    ]);
  };

  const handleDeleteExpense = (
    id: number
  ): void => {
    setExpenses((previousExpenses) =>
      previousExpenses.filter(
        (expense) => expense.id !== id
      )
    );
  };

  const filteredExpenses: Expense[] =
    selectedCategory === ""
      ? expenses
      : expenses.filter(
          (expense) =>
            expense.category ===
            selectedCategory
        );

  const totalExpenses: number = useMemo(() => {
    return filteredExpenses.reduce(
      (total, expense) =>
        total + expense.amount,
      0
    );
  }, [filteredExpenses]);

  const highestExpense: number = useMemo(() => {
    if (filteredExpenses.length === 0) {
      return 0;
    }

    return Math.max(
      ...filteredExpenses.map(
        (expense) => expense.amount
      )
    );
  }, [filteredExpenses]);

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Expense Tracker</h1>

          <p>
            Track, manage and analyze your
            expenses.
          </p>
        </div>

        <div className="header-badge">
          {expenses.length} Expenses
        </div>
      </div>

      <SummaryCard
        totalExpenses={totalExpenses}
        numberOfExpenses={
          filteredExpenses.length
        }
        highestExpense={highestExpense}
      />

      <div className="expense-layout">
        <ExpenseForm
          onAddExpense={handleAddExpense}
        />

        <div className="expense-list-section">
          <div className="list-header">
            <div>
              <h2>Expense List</h2>

              <p>
                {filteredExpenses.length} expense
                {filteredExpenses.length !== 1
                  ? "s"
                  : ""}
              </p>
            </div>

            <select
              value={selectedCategory}
              onChange={(event) =>
                setSelectedCategory(
                  event.target.value
                )
              }
            >
              <option value="">
                All Categories
              </option>

              {categories.map((category) => (
                <option
                  key={category}
                  value={category}
                >
                  {category}
                </option>
              ))}
            </select>
          </div>

          <ExpenseList
            expenses={filteredExpenses}
            onDeleteExpense={
              handleDeleteExpense
            }
          />
        </div>
      </div>
    </div>
  );
}

export default Expenses;