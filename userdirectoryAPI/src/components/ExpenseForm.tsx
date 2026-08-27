import { useState } from "react";

interface ExpenseFormData {
  description: string;
  category: string;
  amount: string;
  date: string;
}

interface ExpenseFormProps {
  onAddExpense: (
    description: string,
    category: string,
    amount: number,
    date: string
  ) => void;
}

function ExpenseForm({ onAddExpense }: ExpenseFormProps) {
  const [formData, setFormData] = useState<ExpenseFormData>({
    description: "",
    category: "",
    amount: "",
    date: "",
  });

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement
    >
  ): void => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (
    event: React.FormEvent<HTMLFormElement>
  ): void => {
    event.preventDefault();

    if (
      !formData.description.trim() ||
      !formData.category ||
      !formData.amount ||
      !formData.date
    ) {
      alert("Please fill all fields.");
      return;
    }

    const amount = Number(formData.amount);

    if (amount <= 0) {
      alert("Amount must be greater than 0.");
      return;
    }

    onAddExpense(
      formData.description.trim(),
      formData.category,
      amount,
      formData.date
    );

    setFormData({
      description: "",
      category: "",
      amount: "",
      date: "",
    });
  };

  return (
    <div className="expense-form-card">
      <div className="card-title">
        <h2>Add Expense</h2>
        <p>Enter your expense details below.</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="description">
            Description
          </label>

          <input
            id="description"
            name="description"
            type="text"
            placeholder="e.g. Grocery shopping"
            value={formData.description}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">
            Category
          </label>

          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
          >
            <option value="">
              Select category
            </option>

            <option value="Food">Food</option>
            <option value="Transport">Transport</option>
            <option value="Shopping">Shopping</option>
            <option value="Bills">Bills</option>
            <option value="Entertainment">
              Entertainment
            </option>
            <option value="Health">Health</option>
            <option value="Education">Education</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="amount">
              Amount
            </label>

            <input
              id="amount"
              name="amount"
              type="number"
              min="0"
              step="0.01"
              placeholder="0.00"
              value={formData.amount}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="date">
              Date
            </label>

            <input
              id="date"
              name="date"
              type="date"
              value={formData.date}
              onChange={handleChange}
            />
          </div>
        </div>

        <button
          type="submit"
          className="add-expense-button"
        >
          + Add Expense
        </button>
      </form>
    </div>
  );
}

export default ExpenseForm;