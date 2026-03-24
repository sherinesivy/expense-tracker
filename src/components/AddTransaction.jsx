import { useState } from "react";

const categories = [
  { label: "🍜 Food & Drinks", value: "food" },
  { label: "🛍️ Shopping", value: "shopping" },
  { label: "✈️ Travel", value: "travel" },
  { label: "💊 Health", value: "health" },
  { label: "🎬 Entertainment", value: "entertainment" },
  { label: "📚 Education", value: "education" },
  { label: "🏠 Rent & Bills", value: "bills" },
  { label: "💰 Income", value: "income" },
  { label: "🎁 Other", value: "other" },
];

function AddTransaction({ onAdd }) {
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense"); // "expense" or "income"
  const [category, setCategory] = useState("food");

  const handleSubmit = (e) => {
    e.preventDefault(); // stops page from refreshing

    if (!text || !amount) return; // don't add if fields are empty

    const newTransaction = {
      id: Date.now(), // unique id using timestamp
      text,
      amount: parseFloat(amount),
      type,
      category,
      date: new Date().toLocaleDateString(),
    };

    onAdd(newTransaction); // sends it up to App.jsx

    // reset the form
    setText("");
    setAmount("");
  };

  return (
    <div className="add-transaction">
      <h3>Add Transaction</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Description (e.g. coffee)"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((cat) => (
            <option key={cat.value} value={cat.value}>
              {cat.label}
            </option>
          ))}
        </select>
        <button type="submit">Add</button>
      </form>
    </div>
  );
}

export default AddTransaction;