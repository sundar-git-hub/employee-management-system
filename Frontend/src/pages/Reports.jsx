function Reports() {
  return (
    <div
      style={{
        minHeight: "70vh",
        color: "white",
        textAlign: "center",
        padding: "50px",
      }}
    >
      <h1>📑 Employee Reports</h1>

      <br />

      <div className="card">
        <h3>Monthly Employee Report</h3>
        <p>Generate Employee Summary</p>

        <button className="save-btn">
          Download Report
        </button>
      </div>
    </div>
  );
}

export default Reports;