// employeeService.js
// This is the ONLY file that talks to the API.
// The API address comes from the VITE_API_URL variable (.env file or Vercel settings).

const API_URL = import.meta.env.VITE_API_URL;

// A small helper that every function below uses
async function request(path, options) {
  if (!API_URL) {
    throw new Error("VITE_API_URL is not set. Create a .env file (see README).");
  }

  const response = await fetch(`${API_URL}${path}`, options);

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json();
}

const jsonHeaders = { "Content-Type": "application/json" };

// GET - get all employees
export function getEmployees() {
  return request("/employees");
}

// POST - add a new employee
export function createEmployee(employee) {
  return request("/employees", {
    method: "POST",
    headers: jsonHeaders,
    body: JSON.stringify(employee),
  });
}

// PUT - update an existing employee
export function updateEmployee(id, employee) {
  return request(`/employees/${id}`, {
    method: "PUT",
    headers: jsonHeaders,
    body: JSON.stringify(employee),
  });
}

// DELETE - remove an employee
export function deleteEmployee(id) {
  return request(`/employees/${id}`, { method: "DELETE" });
}
