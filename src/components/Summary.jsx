function Summary({ income, expense, total }) {
  return (
    <div className="row my-4">
      <div className="col-md-4">
        <div className="card text-bg-success mb-3">
          <div className="card-body">
            <h5 className="card-title">Entradas</h5>
            <p className="card-text">
              R$ {income.toFixed(2)}
            </p>
          </div>
        </div>
      </div>

      <div className="col-md-4">
        <div className="card text-bg-danger mb-3">
          <div className="card-body">
            <h5 className="card-title">Saídas</h5>
            <p className="card-text">
              R$ {Math.abs(expense).toFixed(2)}
            </p>
          </div>
        </div>
      </div>

      <div className="col-md-4">
        <div className="card text-bg-primary mb-3">
          <div className="card-body">
            <h5 className="card-title">Saldo</h5>
            <p className="card-text">
              R$ {total.toFixed(2)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Summary;
