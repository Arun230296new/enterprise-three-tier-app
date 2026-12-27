const express = require("express");
const taskController = require("../controllers/taskController");
const asyncHandler = require("../utils/asyncHandler");
const validateTask = require("../middleware/validateTask");
const { validateTaskId } = validateTask;

const router = express.Router();

router.get("/", asyncHandler(taskController.getAllTasks));
router.get("/:id", validateTaskId, asyncHandler(taskController.getTaskById));
router.post("/", validateTask, asyncHandler(taskController.createTask));
router.put("/:id", validateTaskId, validateTask, asyncHandler(taskController.updateTask));
router.delete("/:id", validateTaskId, asyncHandler(taskController.deleteTask));

module.exports = router;