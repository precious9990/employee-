// EmployeeTable.jsx
// The employee table (desktop). If "detailed" is true it also shows Date Added and Actions.
import { Link } from "react-router-dom";
import Icon from "./Icon";
import StatusBadge from "./StatusBadge";
import { getFullName, formatDate } from "../utils/helpers";

function EmployeeTable({ employees, detailed, onDelete }) {
  return (
    <div className="table-card">
      <table>
        <thead>
          <tr>
            <th>Employee ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Position</th>
            <th>Status</th>
            {detailed && <th>Date Added</th>}
            {detailed && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id}>
              <td className="cell-id">{employee.employeeId}</td>
              <td className="cell-name">{getFullName(employee)}</td>
              <td className="cell-email">{employee.email}</td>
              <td>{employee.department}</td>
              <td>{employee.position}</td>
              <td>
                <StatusBadge status={employee.status} />
              </td>
              {detailed && <td>{formatDate(employee.dateAdded)}</td>}
              {detailed && (
                <td>
                  <div className="actions">
                    <Link to={`/employees/${employee.id}`} className="icon-btn" title="View" aria-label="View employee">
                      <Icon name="eye" />
                    </Link>
                    <Link to={`/employees/${employee.id}/edit`} className="icon-btn" title="Edit" aria-label="Edit employee">
                      <Icon name="edit" />
                    </Link>
                    <button className="icon-btn danger" title="Delete" aria-label="Delete employee" onClick={() => onDelete(employee)}>
                      <Icon name="trash" />
                    </button>
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeeTable;
