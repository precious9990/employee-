// Employees.jsx
// The employee list: search, filters, and View / Edit / Delete.
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import useEmployees from "../hooks/useEmployees";
import EmployeeTable from "../components/EmployeeTable";
import EmployeeCard from "../components/EmployeeCard";
import Icon from "../components/Icon";
import { DEPARTMENTS, STATUSES, getFullName } from "../utils/helpers";

function Employees() {
  const location = useLocation();
  const { employees, loading, error, loadEmployees, removeEmployee } = useEmployees();

  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [status, setStatus] = useState("All");
  // A success message can arrive from the form page (after saving)
  const [message, setMessage] = useState(location.state?.message || "");
  const [actionError, setActionError] = useState("");

  // Filter the list by search text, department and status
  const searchText = search.trim().toLowerCase();
  const filteredEmployees = employees.filter((employee) => {
    const matchesSearch =
      getFullName(employee).toLowerCase().includes(searchText) ||
      String(employee.email || "").toLowerCase().includes(searchText);
    const matchesDepartment = department === "All" || employee.department === department;
    const matchesStatus = status === "All" || employee.status === status;
    return matchesSearch && matchesDepartment && matchesStatus;
  });

  async function handleDelete(employee) {
    const name = getFullName(employee);
    const confirmed = window.confirm(`Delete ${name}? This cannot be undone.`);
    if (!confirmed) return;

    try {
      await removeEmployee(employee.id);
      setMessage(`${name} was deleted.`);
      setActionError("");
    } catch {
      setMessage("");
      setActionError("Could not delete the employee. Please try again.");
    }
  }

  if (loading) return <div className="notice">Loading employees...</div>;

  if (error) {
    return (
      <div className="notice notice-error">
        <p>Could not load employees: {error}</p>
        <button className="btn" onClick={loadEmployees}>Try again</button>
      </div>
    );
  }

  return (
    <>
      {message && <div className="notice notice-success">{message}</div>}
      {actionError && <div className="notice notice-error">{actionError}</div>}

      <div className="toolbar">
        <div className="search-box">
          <Icon name="search" size={17} />
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label="Search employees"
          />
        </div>

        <select value={department} onChange={(event) => setDepartment(event.target.value)} aria-label="Filter by department">
          <option value="All">All Departments</option>
          {DEPARTMENTS.map((name) => (
            <option key={name} value={name}>{name}</option>
          ))}
        </select>

        <select value={status} onChange={(event) => setStatus(event.target.value)} aria-label="Filter by status">
          <option value="All">All Statuses</option>
          {STATUSES.map((name) => (
            <option key={name} value={name}>{name}</option>
          ))}
        </select>

        <Link to="/employees/new" className="btn btn-primary">
          <Icon name="plus" size={16} /> Add Employee
        </Link>
      </div>

      {filteredEmployees.length === 0 ? (
        <div className="notice">
          {employees.length === 0
            ? "No employees yet. Click Add Employee to create the first one."
            : "No employees match your search or filters. Try changing them."}
        </div>
      ) : (
        <>
          <EmployeeTable employees={filteredEmployees} detailed={true} onDelete={handleDelete} />

          <div className="card-list">
            {filteredEmployees.map((employee) => (
              <EmployeeCard key={employee.id} employee={employee} showActions={true} onDelete={handleDelete} />
            ))}
          </div>
        </>
      )}
    </>
  );
}

export default Employees;
