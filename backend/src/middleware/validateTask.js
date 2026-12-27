function validateTask(req, res, next) {
  const { title, description, status, priority } = req.body;

  if (!title || typeof title !== "string" || !title.trim()) {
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

  if (status !== undefined &&
      !["pending", "in_progress", "completed"].includes(status)) {
    return res.status(400).json({
      success: false,
      message: "Invalid task status"
    });
  }

  if (priority !== undefined &&
      !["low", "medium", "high"].includes(priority)) {
    return res.status(400).json({
      success: false,
      message: "Invalid task priority"
    });
  }

  req.body.title = title.trim();
  next();
}

module.exports = validateTask;
