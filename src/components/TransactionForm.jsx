import { useState } from "react";

function TransactionForm({ setTransactions }) {
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!text.trim()) {
      setError("Informe uma descrição");
      return;
    }

    if (!amount || Number(amount) === 0) {
      setError("O valor não pode ser zero");
      return;
    }

const newTransaction = {
  id: Date.now(),
  text,
  amount: Number(amount),
  date: new Date().toISOString(),
};


    setTransactions((prev) => [...prev, newTransaction]);

    setText("");
    setAmount("");
    setError("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Descrição"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <input
        type="number"
        placeholder="Valor (use negativo para saída)"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      {error && <p className="error">{error}</p>}

      <button type="submit">Adicionar</button>
    </form>
  );
}

export default TransactionForm;
