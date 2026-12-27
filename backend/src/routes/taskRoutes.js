const express = require("express");
const taskController = require("../controllers/taskController");
const asyncHandler = require("../utils/asyncHandler");
const validateTask = require("../middleware/validateTask");

const router = express.Router();

router.get("/", asyncHandler(taskController.getAllTasks));
router.get("/:id", asyncHandler(taskController.getTaskById));
router.post("/", validateTask, asyncHandler(taskController.createTask));
router.put("/:id", validateTask, asyncHandler(taskController.updateTask));
router.delete("/:id", asyncHandler(taskController.deleteTask));

module.exports = router;
