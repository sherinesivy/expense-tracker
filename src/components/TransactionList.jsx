function TransactionList({ transactions, onDelete }) {
  if (transactions.length === 0) {
    return <p className="empty">No transactions yet. Add one above! 🌸</p>;
  }

  return (
    <div className="transaction-list">
      <h3>Transactions</h3>
      {transactions.map((t) => (
        <div key={t.id} className={`transaction-item ${t.type}`}>
          <div className="transaction-info">
            <span className="transaction-text">{t.text}</span>
            <span className="transaction-date">{t.date}</span>
          </div>
          <div className="transaction-right">
            <span className="transaction-amount">
              {t.type === "expense" ? "-" : "+"}₹{t.amount.toFixed(2)}
            </span>
            <button onClick={() => onDelete(t.id)}>✕</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TransactionList;