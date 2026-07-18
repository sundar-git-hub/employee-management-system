import Dashboard from "../components/Dashboard";
import AddEmployee from "../components/AddEmployee";

function DashboardPage() {
  return (
    <div className="main-container">
      <Dashboard />
      <AddEmployee />
    </div>
  );
}

export default DashboardPage;