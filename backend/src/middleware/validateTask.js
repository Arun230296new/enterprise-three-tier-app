const allowedStatuses = ["pending", "in_progress", "completed"];
const allowedPriorities = ["low", "medium", "high"];

function validateTask(req, res, next) {
  const { title, description, status, priority } = req.body;

  if (typeof title !== "string" || !title.trim()) {
    return res.status(400).json({
      success: false,
      message: "A valid task title is required"
    });
  }

  if (title.trim().length > 150) {
    return res.status(400).json({
      success: false,
      message: "Task title cannot exceed 150 characters"
    });
  }

  if (description !== undefined && typeof description !== "string") {
    return res.status(400).json({
      success: false,
      message: "Description must be a string"
    });
  }

  if (status !== undefined && !allowedStatuses.includes(status)) {
    return res.status(400).json({
      success: false,
      message: "Invalid task status"
    });
  }

  if (priority !== undefined && !allowedPriorities.includes(priority)) {
    return res.status(400).json({
      success: false,
      message: "Invalid task priority"
    });
  }

  req.body.title = title.trim();
  next();
}

function validateTaskId(req, res, next) {
  const id = req.params.id;

  if (!/^[1-9]\d*$/.test(id)) {
    return res.status(400).json({
      success: false,
      message: "A valid task ID is required"
    });
  }

  next();
}

module.exports = validateTask;
module.exports.validateTaskId = validateTaskId;