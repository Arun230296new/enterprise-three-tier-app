function TaskForm({ onSubmit, submitting }) {
  async function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const created = await onSubmit({
      title: formData.get("title"),
      description: formData.get("description"),
      status: formData.get("status"),
      priority: formData.get("priority")
    });

    if (created) {
      form.reset();
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h2>Create New Task</h2>

      <label htmlFor="title">Task title</label>
      <input
        id="title"
        name="title"
        type="text"
        maxLength="150"
        placeholder="Enter task title"
        required
      />

      <label htmlFor="description">Description</label>
      <textarea
        id="description"
        name="description"
        placeholder="Describe the task"
        rows="3"
      />

      <div className="form-row">
        <div>
          <label htmlFor="status">Status</label>
          <select id="status" name="status" defaultValue="pending">
            <option value="pending">Pending</option>
            <option value="in_progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <div>
          <label htmlFor="priority">Priority</label>
          <select id="priority" name="priority" defaultValue="medium">
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
      </div>

      <button type="submit" disabled={submitting}>
        {submitting ? "Creating..." : "Create Task"}
      </button>
    </form>
  );
}

export default TaskForm;