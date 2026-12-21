// EmployeeCard.jsx
// One employee shown as a card (used instead of the table on small screens).
import { Link } from "react-router-dom";
import Icon from "./Icon";
import StatusBadge from "./StatusBadge";
import { getFullName, formatDate } from "../utils/helpers";

function EmployeeCard({ employee, showActions, onDelete }) {
  return (
    <div className="employee-card">
      <div className="card-top">
        <h3>{getFullName(employee)}</h3>
        <StatusBadge status={employee.status} />
      </div>

      <p className="card-position">
        {employee.position} - {employee.department}
      </p>
      <p className="card-email">{employee.email}</p>
      <p className="card-meta">
        {employee.employeeId} - Added {formatDate(employee.dateAdded)}
      </p>

      {showActions && (
        <div className="card-actions">
          <Link to={`/employees/${employee.id}`} className="btn btn-small">
            <Icon name="eye" size={15} /> View
          </Link>
          <Link to={`/employees/${employee.id}/edit`} className="btn btn-small">
            <Icon name="edit" size={15} /> Edit
          </Link>
          <button className="btn btn-small btn-danger" onClick={() => onDelete(employee)}>
            <Icon name="trash" size={15} /> Delete
          </button>
        </div>
      )}
    </div>
  );
}

export default EmployeeCard;
