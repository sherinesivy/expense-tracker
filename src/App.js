
import { useState, useEffect } from "react";
import "./App.css";
import Header from "./components/Header";
import Summary from "./components/Summary";
import AddTransaction from "./components/AddTransaction";
import TransactionList from "./components/TransactionList";
import Charts from "./components/Charts";


function App() {
  // This array holds ALL your transactions
  const [transactions, setTransactions] = useState(() => {
  const saved = localStorage.getItem("transactions");
  return saved ? JSON.parse(saved) : [];
});

  // This function adds a new transaction to the list
  const addTransaction = (newTransaction) => {
    setTransactions([...transactions, newTransaction]);
  };

  // This function deletes a transaction by its id
  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };
useEffect(() => {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}, [transactions]);


  return (
    <div className="app">
      <Header />
      <Summary transactions={transactions} />
      <AddTransaction onAdd={addTransaction} />
      <TransactionList transactions={transactions} onDelete={deleteTransaction} />
      <Charts transactions={transactions} />
    </div>
  );
}

export default App;