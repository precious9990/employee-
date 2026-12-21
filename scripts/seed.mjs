// Run with: npm run seed
// Sends the sample employees from db.json to your API (MockAPI) using POST.
// It needs VITE_API_URL inside your .env file. Needs Node 20.6 or newer.
import { readFileSync } from "node:fs";

const apiUrl = process.env.VITE_API_URL;
if (!apiUrl) {
  console.log("VITE_API_URL is missing. Create a .env file first (see .env.example).");
  process.exit(1);
}

const data = JSON.parse(readFileSync("db.json", "utf-8"));

for (const employee of data.employees) {
  const { id, ...employeeWithoutId } = employee; // the API creates its own id
  const response = await fetch(`${apiUrl}/employees`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(employeeWithoutId),
  });
  console.log(response.ok ? "Added" : "FAILED", employee.firstName, employee.lastName);
}
console.log("Done.");
