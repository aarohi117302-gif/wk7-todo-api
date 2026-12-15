const express = require("express");
const {
  validId,
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");

const router = express.Router();

// CREATE
router.post("/", createTask);

// READ ALL (optional ?completed=true|false)
router.get("/", getTasks);

// READ ONE
router.get("/:id", validId, getTaskById);

// UPDATE
router.patch("/:id", validId, updateTask);

// DELETE
router.delete("/:id", validId, deleteTask);

module.exports = router;