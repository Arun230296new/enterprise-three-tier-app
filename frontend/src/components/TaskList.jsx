import TaskItem from "./TaskItem";

function TaskList({ tasks, onDelete, onStatusChange, loading }) {
  if (loading) {
    return <p className="message">Loading tasks...</p>;
  }

  if (tasks.length === 0) {
    return <p className="message">No tasks available. Create your first task.</p>;
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onDelete={onDelete}
          onStatusChange={onStatusChange}
        />
      ))}
    </div>
  );
}

export default TaskList;
