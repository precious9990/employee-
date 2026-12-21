// Header.jsx
// The white bar at the top: menu button (mobile), page title and admin name.
import Icon from "./Icon";

function Header({ title, subtitle, adminName, adminRole, onMenuClick }) {
  // Make initials from the name, e.g. "Sarah Jenkins" -> "SJ"
  const initials = adminName
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <header className="header">
      <button className="menu-button" onClick={onMenuClick} aria-label="Open menu">
        <Icon name="menu" />
      </button>

      <div className="header-title">
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>

      <div className="admin">
        <div className="admin-text">
          <strong>{adminName}</strong>
          <span>{adminRole}</span>
        </div>
        <div className="avatar">{initials}</div>
      </div>
    </header>
  );
}

export default Header;
