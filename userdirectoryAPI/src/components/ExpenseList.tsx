import type { Expense } from "../types/Expense";

interface ExpenseListProps {
  expenses: Expense[];
  onDeleteExpense: (id: number) => void;
}

function ExpenseList({
  expenses,
  onDeleteExpense,
}: ExpenseListProps) {
  if (expenses.length === 0) {
    return (
      <div className="no-expenses">
        <div className="empty-icon">💸</div>

        <h2>No Expenses Found</h2>

        <p>
          Add an expense or change your category filter.
        </p>
      </div>
    );
  }

  return (
    <div className="expense-list">
      {expenses.map((expense) => (
        <div
          className="expense-item"
          key={expense.id}
        >
          <div className="expense-details">
            <h3>{expense.description}</h3>

            <div className="expense-meta">
              <span className="category-badge">
                {expense.category}
              </span>

              <span>
                {new Date(
                  expense.date
                ).toLocaleDateString()}
              </span>
            </div>
          </div>

          <div className="expense-actions">
            <strong>
              ₹{expense.amount.toFixed(2)}
            </strong>

            <button
              className="delete-button"
              onClick={() =>
                onDeleteExpense(expense.id)
              }
              title="Delete expense"
            >
              🗑️
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ExpenseList;