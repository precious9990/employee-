// useEmployees.js
// A custom hook. It owns the employee data, the loading state and the error state,
// and gives pages simple functions to add, edit and delete employees.
import { useState, useEffect } from "react";
import {
  getEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee,
} from "../services/employeeService";
import { sortNewestFirst } from "../utils/helpers";

function useEmployees() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load all employees from the API
  async function loadEmployees() {
    setLoading(true);
    setError("");
    try {
      const data = await getEmployees();
      // Make sure we really got a list back
      setEmployees(Array.isArray(data) ? sortNewestFirst(data) : []);
    } catch (err) {
      setError(err.message || "Something went wrong while loading employees.");
    } finally {
      setLoading(false);
    }
  }

  // Runs once when the page opens
  useEffect(() => {
    loadEmployees();
  }, []);

  // These three throw an error if the API fails, so the page can show a message
  async function addEmployee(employeeData) {
    const created = await createEmployee(employeeData);
    setEmployees((current) => sortNewestFirst([created, ...current]));
    return created;
  }

  async function editEmployee(id, employeeData) {
    const updated = await updateEmployee(id, employeeData);
    setEmployees((current) =>
      sortNewestFirst(current.map((e) => (String(e.id) === String(id) ? updated : e)))
    );
    return updated;
  }

  async function removeEmployee(id) {
    await deleteEmployee(id);
    setEmployees((current) => current.filter((e) => String(e.id) !== String(id)));
  }

  return {
    employees,
    loading,
    error,
    loadEmployees,
    addEmployee,
    editEmployee,
    removeEmployee,
  };
}

export default useEmployees;
