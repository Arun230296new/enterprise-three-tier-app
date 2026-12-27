import StatusBadge from "./StatusBadge";

function TaskItem({ task, onDelete, onStatusChange }) {
  return (
    <article className="task-item">
      <div className="task-content">
        <h3>{task.title}</h3>
        <p>{task.description || "No description provided"}</p>

        <div className="task-meta">
          <StatusBadge status={task.status} />
          <span className={`priority ${task.priority}`}>
            {task.priority || "medium"} priority
          </span>
        </div>
      </div>

      <div className="task-actions">
        <select
          aria-label={`Change status of ${task.title}`}
          value={task.status}
          onChange={(event) => onStatusChange(task.id, {
            title: task.title,
            description: task.description || "",
            status: event.target.value,
            priority: task.priority || "medium"
          })}
        >
          <option value="pending">Pending</option>
          <option value="in_progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>

        <button
          type="button"
          className="delete-button"
          onClick={() => onDelete(task.id)}
        >
          Delete
        </button>
      </div>
    </article>
  );
}

export default TaskItem;
