// Dashboard.jsx
// Shows the statistics (calculated from the API data) and the 6 newest employees.
import { Link } from "react-router-dom";
import useEmployees from "../hooks/useEmployees";
import StatCard from "../components/StatCard";
import EmployeeTable from "../components/EmployeeTable";
import EmployeeCard from "../components/EmployeeCard";
import Icon from "../components/Icon";

function Dashboard() {
  const { employees, loading, error, loadEmployees } = useEmployees();

  if (loading) return <div className="notice">Loading dashboard...</div>;

  if (error) {
    return (
      <div className="notice notice-error">
        <p>Could not load employees: {error}</p>
        <button className="btn" onClick={loadEmployees}>Try again</button>
      </div>
    );
  }

  // All numbers are calculated from the employee list, nothing is typed by hand
  const total = employees.length;
  const active = employees.filter((e) => e.status === "Active").length;
  const inactive = employees.filter((e) => e.status === "Inactive").length;
  const departments = new Set(employees.map((e) => e.department)).size;
  const recentEmployees = employees.slice(0, 6); // list is already newest first

  return (
    <>
      <div className="stats-grid">
        <StatCard label="Total Employees" value={total} icon="users" />
        <StatCard label="Active Employees" value={active} icon="check" />
        <StatCard label="Inactive Employees" value={inactive} icon="pause" />
        <StatCard label="Departments" value={departments} icon="building" />
      </div>

      <div className="section-head">
        <div>
          <h2>Recently Added Employees</h2>
          <p>Latest hires and onboarding records</p>
        </div>
        <div className="section-buttons">
          <Link to="/employees" className="link-button">
            View All Employees <Icon name="arrow" size={16} />
          </Link>
          <Link to="/employees/new" className="btn btn-primary">
            <Icon name="plus" size={16} /> Add Employee
          </Link>
        </div>
      </div>

      {recentEmployees.length === 0 ? (
        <div className="notice">No employees yet. Add your first employee to get started.</div>
      ) : (
        <>
          <EmployeeTable employees={recentEmployees} detailed={false} />
          <div className="card-list">
            {recentEmployees.map((employee) => (
              <EmployeeCard key={employee.id} employee={employee} showActions={false} />
            ))}
          </div>
        </>
      )}
    </>
  );
}

export default Dashboard;
