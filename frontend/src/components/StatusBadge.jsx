function StatusBadge({ status }) {
  const labels = {
    pending: "Pending",
    in_progress: "In Progress",
    completed: "Completed"
  };

  return (
    <span className={`status-badge ${status || "pending"}`}>
      {labels[status] || "Pending"}
    </span>
  );
}

export default StatusBadge;
