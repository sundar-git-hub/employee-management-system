import { useEffect, useState } from "react";
import { getEmployees } from "../services/EmployeeService";
import "./Dashboard.css";

function Dashboard() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    getEmployees()
      .then((response) => {
        setEmployees(response.data);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  const totalEmployees = employees.length;

  const departments = new Set(
    employees.map((emp) => emp.department)
  ).size;

  const averageSalary =
    employees.length > 0
      ? Math.round(
          employees.reduce(
            (sum, emp) => sum + Number(emp.salary),
            0
          ) / employees.length
        )
      : 0;

  const highestSalary =
    employees.length > 0
      ? Math.max(
          ...employees.map((emp) =>
            Number(emp.salary)
          )
        )
      : 0;

  return (
    <div className="dashboard-container">

      <div className="dashboard-card">
        <div className="card-icon">👥</div>
        <h3>Total Employees</h3>
        <h1>{totalEmployees}</h1>
      </div>

      <div className="dashboard-card">
        <div className="card-icon">🏢</div>
        <h3>Departments</h3>
        <h1>{departments}</h1>
      </div>

      <div className="dashboard-card">
        <div className="card-icon">💰</div>
        <h3>Average Salary</h3>
        <h1>₹{averageSalary}</h1>
      </div>

      <div className="dashboard-card">
        <div className="card-icon">📈</div>
        <h3>Highest Salary</h3>
        <h1>₹{highestSalary}</h1>
      </div>

    </div>
  );
}

export default Dashboard;