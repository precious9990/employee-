// StatCard.jsx
// One summary box on the dashboard (label, big number, icon).
import Icon from "./Icon";

function StatCard({ label, value, icon }) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <span className="stat-label">{label}</span>
        <span className="stat-icon">
          <Icon name={icon} />
        </span>
      </div>
      <div className="stat-value">{value}</div>
    </div>
  );
}

export default StatCard;
