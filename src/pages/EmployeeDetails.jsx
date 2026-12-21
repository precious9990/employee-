// EmployeeDetails.jsx
// Shows everything about one employee. The id comes from the address: /employees/:id
import { useParams, useNavigate, Link } from "react-router-dom";
import useEmployees from "../hooks/useEmployees";
import StatusBadge from "../components/StatusBadge";
import Icon from "../components/Icon";
import { getFullName, formatDate } from "../utils/helpers";

function EmployeeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { employees, loading, error, loadEmployees, removeEmployee } = useEmployees();

  if (loading) return <div className="notice">Loading employee...</div>;

  if (error) {
    return (
      <div className="notice notice-error">
        <p>Could not load employees: {error}</p>
        <button className="btn" onClick={loadEmployees}>Try again</button>
      </div>
    );
  }

  const employee = employees.find((item) => String(item.id) === id);

  if (!employee) {
    return (
      <div className="notice">
        Employee not found. <Link to="/employees">Back to employees</Link>
      </div>
    );
  }

  const fullName = getFullName(employee);

  async function handleDelete() {
    const confirmed = window.confirm(`Delete ${fullName}? This cannot be undone.`);
    if (!confirmed) return;

    try {
      await removeEmployee(employee.id);
      navigate("/employees", { state: { message: `${fullName} was deleted.` } });
    } catch {
      window.alert("Could not delete the employee. Please try again.");
    }
  }

  const initials = `${(employee.firstName || " ")[0]}${(employee.lastName || " ")[0]}`.toUpperCase();

  return (
    <>
      <Link to="/employees" className="back-link">
        <Icon name="back" size={16} /> Back to Employees
      </Link>

      <div className="profile-card">
        <div className="profile-avatar">{initials}</div>
        <div className="profile-info">
          <div className="profile-name">
            <h2>{fullName}</h2>
            <StatusBadge status={employee.status} />
          </div>
          <p>{employee.position} - {employee.department}</p>
          <p className="mono">{employee.employeeId}</p>
        </div>
        <div className="profile-actions">
          <Link to={`/employees/${employee.id}/edit`} className="btn btn-primary">
            <Icon name="edit" size={16} /> Edit Employee
          </Link>
          <button className="btn btn-danger" onClick={handleDelete}>
            <Icon name="trash" size={16} /> Delete
          </button>
        </div>
      </div>

      <div className="details-grid">
        <section className="info-card">
          <h3>Employment Information</h3>
          <dl className="info-list">
            <div><dt>Employee ID</dt><dd className="mono">{employee.employeeId}</dd></div>
            <div><dt>Department</dt><dd>{employee.department}</dd></div>
            <div><dt>Position</dt><dd>{employee.position}</dd></div>
            <div><dt>Status</dt><dd>{employee.status}</dd></div>
            <div><dt>Employment Date</dt><dd>{formatDate(employee.employmentDate)}</dd></div>
            <div><dt>Date Added</dt><dd>{formatDate(employee.dateAdded)}</dd></div>
          </dl>
        </section>

        <section className="info-card">
          <h3>Contact Information</h3>
          <dl className="info-list single">
            <div><dt>Full Name</dt><dd>{fullName}</dd></div>
            <div><dt>Work Email</dt><dd className="break">{employee.email}</dd></div>
            <div><dt>Phone Number</dt><dd>{employee.phone || "-"}</dd></div>
          </dl>
        </section>
      </div>
    </>
  );
}

export default EmployeeDetails;
