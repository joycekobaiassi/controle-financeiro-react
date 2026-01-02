import { useState, useEffect } from "react";
import Header from "./components/Header";
import Summary from "./components/Summary";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";

function App() {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("transactions"));
    if (saved) {
      setTransactions(saved);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const income = transactions
    .filter((t) => t.amount > 0)
    .reduce((acc, t) => acc + t.amount, 0);

  const expense = transactions
    .filter((t) => t.amount < 0)
    .reduce((acc, t) => acc + t.amount, 0);

  const total = income + expense;
const handleClear = () => {
  const confirm = window.confirm("Tem certeza que deseja apagar tudo?");
  if (confirm) {
    setTransactions([]);
    localStorage.removeItem("transactions");
  }
};
  return (
    <>
      <Header />
      <Summary income={income} expense={expense} total={total} />
      <button onClick={() => handleClear()} className="btn-clear">
  Limpar tudo
</button>
      <TransactionForm setTransactions={setTransactions} />
      <TransactionList transactions={transactions} />
      <p>Meu primeiro app React</p>
    </>
  );
}

export default App;
