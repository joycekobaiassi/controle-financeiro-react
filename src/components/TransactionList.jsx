function TransactionList({ transactions }) {
 const formatDate = (date) => {
  if (!date) return "";
  return new Date(date).toLocaleDateString("pt-BR");
};

  return (
    <div>
      <h3>Transações</h3>
      <ul>
        {transactions.map((t) => (
          <li key={t.id} className={t.amount < 0 ? "minus" : "plus"}>
            <span>{t.text}</span>
            <small> {formatDate(t.date)}</small>
            <span> — R$ {Math.abs(t.amount).toFixed(2)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TransactionList;
