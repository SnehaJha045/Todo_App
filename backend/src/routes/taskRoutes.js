import express from "express";

import {
    getTasks,
    addTask,
    deleteTask,
    updateTask
} from "../controllers/taskController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", authMiddleware, getTasks);

router.post("/", authMiddleware, addTask);

router.delete("/:id", authMiddleware, deleteTask);

router.put("/:id", authMiddleware, updateTask);

export default router;
