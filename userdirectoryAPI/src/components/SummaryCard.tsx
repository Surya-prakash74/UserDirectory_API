interface SummaryCardProps {
  totalExpenses: number;
  numberOfExpenses: number;
  highestExpense: number;
}

function SummaryCard({
  totalExpenses,
  numberOfExpenses,
  highestExpense,
}: SummaryCardProps) {
  return (
    <div className="summary-grid">
      <div className="summary-card">
        <div className="summary-icon">
          💰
        </div>

        <div>
          <p>Total Expenses</p>

          <h2>
            ₹{totalExpenses.toFixed(2)}
          </h2>
        </div>
      </div>

      <div className="summary-card">
        <div className="summary-icon">
          📊
        </div>

        <div>
          <p>Number of Expenses</p>

          <h2>{numberOfExpenses}</h2>
        </div>
      </div>

      <div className="summary-card">
        <div className="summary-icon">
          🔝
        </div>

        <div>
          <p>Highest Expense</p>

          <h2>
            ₹{highestExpense.toFixed(2)}
          </h2>
        </div>
      </div>
    </div>
  );
}

export default SummaryCard;