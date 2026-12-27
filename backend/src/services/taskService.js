const { executeQuery } = require("./databaseService");

async function getAllTasks() {
  return executeQuery(
    "SELECT * FROM tasks ORDER BY created_at DESC"
  );
}

async function getTaskById(id) {
  const rows = await executeQuery(
    "SELECT * FROM tasks WHERE id = ?",
    [id]
  );

  return rows[0] || null;
}

async function createTask(task) {
  const result = await executeQuery(
    `INSERT INTO tasks
      (title, description, status, priority)
     VALUES (?, ?, ?, ?)`,
    [
      task.title,
      task.description ?? null,
      task.status ?? "pending",
      task.priority ?? "medium"
    ]
  );

  return getTaskById(result.insertId);
}

async function updateTask(id, task) {
  const existingTask = await getTaskById(id);

  if (!existingTask) {
    return null;
  }

  const updatedTask = {
    title: task.title,
    description: task.description !== undefined
      ? task.description
      : existingTask.description,
    status: task.status ?? existingTask.status,
    priority: task.priority ?? existingTask.priority
  };

  await executeQuery(
    `UPDATE tasks
     SET title = ?, description = ?, status = ?, priority = ?
     WHERE id = ?`,
    [
      updatedTask.title,
      updatedTask.description,
      updatedTask.status,
      updatedTask.priority,
      id
    ]
  );

  return getTaskById(id);
}

async function deleteTask(id) {
  const result = await executeQuery(
    "DELETE FROM tasks WHERE id = ?",
    [id]
  );

  return result.affectedRows > 0;
}

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
};