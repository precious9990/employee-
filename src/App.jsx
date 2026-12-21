// App.jsx
// The main layout (sidebar + header + page) and the list of routes (pages).
import { useState, useEffect } from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import EmployeeDetails from "./pages/EmployeeDetails";
import EmployeeForm from "./pages/EmployeeForm";
import { APP_INFO } from "./utils/helpers";

// Decides the title shown in the header for each page
function getPageInfo(pathname, adminName) {
  if (pathname === "/") {
    return { title: "Dashboard Overview", subtitle: `Welcome back, ${adminName}` };
  }
  if (pathname === "/employees") return { title: "Employee Management" };
  if (pathname === "/employees/new") return { title: "Add Employee" };
  if (pathname.endsWith("/edit")) return { title: "Edit Employee" };
  if (pathname.startsWith("/employees/")) return { title: "Employee Details" };
  return { title: "Page not found" };
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false); // mobile menu open or closed
  const location = useLocation();

  // Close the mobile menu whenever the page changes
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const pageInfo = getPageInfo(location.pathname, APP_INFO.adminName);

  return (
    <div className="app">
      <Sidebar
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        organizationName={APP_INFO.organizationName}
      />

      <div className="main">
        <Header
          title={pageInfo.title}
          subtitle={pageInfo.subtitle}
          adminName={APP_INFO.adminName}
          adminRole={APP_INFO.adminRole}
          onMenuClick={() => setMenuOpen(true)}
        />

        <main className="content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/employees" element={<Employees />} />
            <Route path="/employees/new" element={<EmployeeForm />} />
            <Route path="/employees/:id" element={<EmployeeDetails />} />
            <Route path="/employees/:id/edit" element={<EmployeeForm />} />
            <Route
              path="*"
              element={
                <div className="notice">
                  This page does not exist. <Link to="/">Go to the dashboard</Link>
                </div>
              }
            />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;
