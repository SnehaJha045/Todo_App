import express from "express";

import {
    getTasks,
    addTask,
    deleteTask,
    updateTask
} from "../controllers/taskController.js";

const router = express.Router();

// GET all tasks
router.get("/", getTasks);

// POST a new task
router.post("/", addTask);

// DELETE a task
router.delete("/:id", deleteTask);

//update a task
router.put("/:id", updateTask);

export default router;