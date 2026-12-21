// StatusBadge.jsx
// Shows "Active" (sage) or "Inactive" (grey) as a small label.
function StatusBadge({ status }) {
  const className = status === "Active" ? "badge badge-active" : "badge badge-inactive";
  return (
    <span className={className}>
      <span className="badge-dot"></span>
      {status}
    </span>
  );
}

export default StatusBadge;
