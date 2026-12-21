// helpers.js
// Small shared pieces: lists used in dropdowns, and simple helper functions.

export const DEPARTMENTS = [
  "Engineering",
  "Product Design",
  "People Operations",
  "Finance",
  "Marketing",
  "Operations",
  "Sales",
  "Customer Support",
];

export const STATUSES = ["Active", "Inactive"];

// Fixed app details (these used to live on a Settings page)
export const APP_INFO = {
  adminName: "Ubani precious",
  adminRole: "HR Administrator",
  organizationName: "Employee Corp.",
  idPrefix: "EMP-",
};

export function getFullName(employee) {
  return `${employee.firstName || ""} ${employee.lastName || ""}`.trim();
}

// "2026-12-08" -> "Dec 8, 2026"
export function formatDate(dateString) {
  if (!dateString) return "-";
  const date = new Date(String(dateString).slice(0, 10) + "T00:00:00");
  if (isNaN(date.getTime())) return "-";
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

// Today's date as "2026-12-21" (the format a date input needs)
export function todayString() {
  return new Date().toISOString().slice(0, 10);
}

// "EMP-1042" -> 1042
function getIdNumber(employeeId) {
  return parseInt(String(employeeId || "").replace(/\D/g, ""), 10) || 0;
}

// Newest employees first
export function sortNewestFirst(employees) {
  return [...employees].sort((a, b) => {
    const dateA = String(a.dateAdded || "");
    const dateB = String(b.dateAdded || "");
    if (dateA !== dateB) return dateB.localeCompare(dateA);
    return getIdNumber(b.employeeId) - getIdNumber(a.employeeId);
  });
}

// Finds the highest ID number and adds 1, e.g. EMP-1016 -> EMP-1017
export function getNextEmployeeId(employees, prefix) {
  let highest = 1000;
  employees.forEach((employee) => {
    const number = getIdNumber(employee.employeeId);
    if (number > highest) highest = number;
  });
  return `${prefix}${highest + 1}`;
}
