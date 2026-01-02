function Balance({ total }) {
  return (
    <div>
      <h2>Saldo Atual</h2>
      <p>R$ {total.toFixed(2)}</p>
    </div>
  );
}

export default Balance;
