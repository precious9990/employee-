// Sidebar.jsx
// The charcoal navigation menu. On small screens it slides in when isOpen is true.
import { NavLink } from "react-router-dom";
import Icon from "./Icon";

// NavLink tells us if the link matches the current page
function linkClass({ isActive }) {
  return isActive ? "nav-link active" : "nav-link";
}

function Sidebar({ isOpen, onClose, organizationName }) {
  return (
    <>
      {isOpen && <div className="overlay" onClick={onClose}></div>}

      <aside className={isOpen ? "sidebar open" : "sidebar"}>
        <div className="brand">
          <div className="brand-logo">
            <Icon name="users" />
          </div>
          <div>
            <div className="brand-name">Employee</div>
            <div className="brand-org">{organizationName}</div>
          </div>
        </div>

        <nav className="nav">
          <NavLink to="/" end className={linkClass}>
            <Icon name="dashboard" /> Dashboard
          </NavLink>
          <NavLink to="/employees" className={linkClass}>
            <Icon name="users" /> Employees
          </NavLink>
        </nav>
      </aside>
    </>
  );
}

export default Sidebar;
