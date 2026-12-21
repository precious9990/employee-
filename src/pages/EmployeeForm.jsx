// EmployeeForm.jsx
// One form used for BOTH adding (/employees/new) and editing (/employees/:id/edit).
import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import useEmployees from "../hooks/useEmployees";
import Icon from "../components/Icon";
import { DEPARTMENTS, STATUSES, todayString, getNextEmployeeId, APP_INFO } from "../utils/helpers";

function getEmptyForm() {
  return {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    department: "",
    position: "",
    employmentDate: todayString(),
    status: "Active",
  };
}

// Checks the form and returns an object of error messages (empty object = no errors)
function validateForm(formData, employees, editingId) {
  const errors = {};

  if (!formData.firstName.trim()) errors.firstName = "First name is required.";
  if (!formData.lastName.trim()) errors.lastName = "Last name is required.";

  const email = formData.email.trim().toLowerCase();
  if (!email) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email, like name@company.com.";
  } else {
    // Is another employee already using this email?
    const duplicate = employees.some(
      (employee) =>
        String(employee.email || "").toLowerCase() === email &&
        String(employee.id) !== String(editingId)
    );
    if (duplicate) errors.email = "This email is already used by another employee.";
  }

  if (!formData.department) errors.department = "Please choose a department.";
  if (!formData.position.trim()) errors.position = "Position is required.";
  if (!formData.employmentDate) errors.employmentDate = "Employment date is required.";
  if (!formData.status) errors.status = "Please choose a status.";

  return errors;
}

// A label + input wrapper that also shows the error message under the field
function FormField({ label, required, error, children }) {
  return (
    <div className="field">
      <label>
        {label} {required && <span className="required">*</span>}
      </label>
      {children}
      {error && <p className="field-error">{error}</p>}
    </div>
  );
}

function EmployeeForm() {
  const { id } = useParams(); // has a value only when editing
  const isEditing = Boolean(id);
  const navigate = useNavigate();
  const { employees, loading, error, loadEmployees, addEmployee, editEmployee } = useEmployees();

  const [formData, setFormData] = useState(getEmptyForm);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

  const employeeToEdit = isEditing
    ? employees.find((employee) => String(employee.id) === id)
    : undefined;

  // When editing, fill the form with the employee's current details
  useEffect(() => {
    if (employeeToEdit) {
      setFormData({
        firstName: employeeToEdit.firstName || "",
        lastName: employeeToEdit.lastName || "",
        email: employeeToEdit.email || "",
        phone: employeeToEdit.phone || "",
        department: employeeToEdit.department || "",
        position: employeeToEdit.position || "",
        employmentDate: String(employeeToEdit.employmentDate || "").slice(0, 10),
        status: employeeToEdit.status || "Active",
      });
    }
  }, [employeeToEdit]);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
    // Clear the error of the field being typed in
    if (errors[name]) setErrors({ ...errors, [name]: "" });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (saving) return; // stops double submitting

    const newErrors = validateForm(formData, employees, id);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    // Remove extra spaces before saving
    const cleanData = {
      ...formData,
      firstName: formData.firstName.trim(),
      lastName: formData.lastName.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      position: formData.position.trim(),
    };

    setSaving(true);
    setSaveError("");

    try {
      if (isEditing) {
        await editEmployee(id, { ...employeeToEdit, ...cleanData });
      } else {
        await addEmployee({
          ...cleanData,
          employeeId: getNextEmployeeId(employees, APP_INFO.idPrefix),
          dateAdded: todayString(),
        });
      }
      navigate("/employees", {
        state: {
          message: isEditing
            ? "Employee updated successfully."
            : "Employee added successfully.",
        },
      });
    } catch {
      setSaveError("Could not save the employee. Please check your connection and try again.");
      setSaving(false);
    }
  }

  if (loading) return <div className="notice">Loading form...</div>;

  if (error) {
    return (
      <div className="notice notice-error">
        <p>Could not load employees: {error}</p>
        <button className="btn" onClick={loadEmployees}>Try again</button>
      </div>
    );
  }

  if (isEditing && !employeeToEdit) {
    return (
      <div className="notice">
        Employee not found. <Link to="/employees">Back to employees</Link>
      </div>
    );
  }

  const displayId = isEditing
    ? employeeToEdit.employeeId
    : getNextEmployeeId(employees, APP_INFO.idPrefix);

  return (
    <>
      <Link to="/employees" className="back-link">
        <Icon name="back" size={16} /> Back to Employees
      </Link>

      <form className="form-card" onSubmit={handleSubmit} noValidate>
        {saveError && <div className="notice notice-error">{saveError}</div>}

        <h2>{isEditing ? "Edit employee details" : "New employee details"}</h2>
        <p className="form-note">Fields marked * are required.</p>

        <div className="form-grid">
          <FormField label="First Name" required error={errors.firstName}>
            <input
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              placeholder="e.g., Jordan"
              className={errors.firstName ? "input-error" : ""}
            />
          </FormField>

          <FormField label="Last Name" required error={errors.lastName}>
            <input
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              placeholder="e.g., Patel"
              className={errors.lastName ? "input-error" : ""}
            />
          </FormField>

          <FormField label="Work Email" required error={errors.email}>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="e.g., jordan.patel@company.com"
              className={errors.email ? "input-error" : ""}
            />
          </FormField>

          <FormField label="Phone Number" error={errors.phone}>
            <input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+1 (415) 555-0182"
            />
          </FormField>

          <FormField label="Employee ID">
            <input value={displayId} readOnly className="readonly mono" />
          </FormField>

          <FormField label="Department" required error={errors.department}>
            <select
              name="department"
              value={formData.department}
              onChange={handleChange}
              className={errors.department ? "input-error" : ""}
            >
              <option value="">Select department</option>
              {DEPARTMENTS.map((name) => (
                <option key={name} value={name}>{name}</option>
              ))}
            </select>
          </FormField>

          <FormField label="Position / Job Title" required error={errors.position}>
            <input
              name="position"
              value={formData.position}
              onChange={handleChange}
              placeholder="e.g., Senior Software Engineer"
              className={errors.position ? "input-error" : ""}
            />
          </FormField>

          <FormField label="Employment Status" required error={errors.status}>
            <select name="status" value={formData.status} onChange={handleChange}>
              {STATUSES.map((name) => (
                <option key={name} value={name}>{name}</option>
              ))}
            </select>
          </FormField>

          <FormField label="Employment Date" required error={errors.employmentDate}>
            <input
              type="date"
              name="employmentDate"
              value={formData.employmentDate}
              onChange={handleChange}
              className={errors.employmentDate ? "input-error" : ""}
            />
          </FormField>
        </div>

        <div className="form-buttons">
          <Link to="/employees" className="btn">Cancel</Link>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? "Saving..." : "Save Employee"}
          </button>
        </div>
      </form>
    </>
  );
}

export default EmployeeForm;
