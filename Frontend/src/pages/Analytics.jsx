function Analytics() {
  return (
    <div
      style={{
        minHeight: "70vh",
        padding: "50px",
        color: "white",
        textAlign: "center",
      }}
    >
      <h1>📊 Analytics Dashboard</h1>

      <br />

      <div className="card">
        <h3>Total Employees</h3>
        <h2>250</h2>
      </div>

      <br />

      <div className="card">
        <h3>Average Salary</h3>
        <h2>₹54,000</h2>
      </div>

      <br />

      <div className="card">
        <h3>Departments</h3>
        <h2>12</h2>
      </div>
    </div>
  );
}

export default Analytics;