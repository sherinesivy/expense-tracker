function Summary({ transactions }) {
  // loop through and add up all income
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, t) => acc + t.amount, 0);

  // loop through and add up all expenses
  const expenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0);

  // balance is simply income minus expenses
  const balance = income - expenses;

  return (
    <div className="summary">
      <div className="summary-card balance">
        <p>Balance</p>
        <h2>₹{balance.toFixed(2)}</h2>
      </div>
      <div className="summary-card income">
        <p>Income</p>
        <h2>₹{income.toFixed(2)}</h2>
      </div>
      <div className="summary-card expenses">
        <p>Expenses</p>
        <h2>₹{expenses.toFixed(2)}</h2>
      </div>
    </div>
  );
}

export default Summary;