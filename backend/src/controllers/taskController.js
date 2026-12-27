const taskService = require("../services/taskService");

async function getAllTasks(req, res) {
  const tasks = await taskService.getAllTasks();
  res.status(200).json({ success: true, data: tasks });
}

async function getTaskById(req, res) {
  const task = await taskService.getTaskById(req.params.id);

  if (!task) {
    return res.status(404).json({
      success: false,
      message: "Task not found"
    });
  }

  res.status(200).json({ success: true, data: task });
}

async function createTask(req, res) {
  const task = await taskService.createTask(req.body);
  res.status(201).json({ success: true, data: task });
}

async function updateTask(req, res) {
  const task = await taskService.updateTask(req.params.id, req.body);

  if (!task) {
    return res.status(404).json({
      success: false,
      message: "Task not found"
    });
  }

  res.status(200).json({ success: true, data: task });
}

async function deleteTask(req, res) {
  const deleted = await taskService.deleteTask(req.params.id);

  if (!deleted) {
    return res.status(404).json({
      success: false,
      message: "Task not found"
    });
  }

  res.status(200).json({
    success: true,
    message: "Task deleted successfully"
  });
}

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
};
