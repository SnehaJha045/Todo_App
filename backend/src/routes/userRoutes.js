
import express from "express";

import {
    registerUser,
    loginUser,
    getUsers,
    getUserById,
    updateUser,
    deleteUser
} from "../controllers/userController.js";

const router = express.Router();

// Registration
router.post("/register", registerUser);

// Login
router.post("/login", loginUser);

// Get all users
router.get("/", getUsers);

// Get single user
router.get("/:id", getUserById);

router.put("/:id", updateUser);

// Delete user
router.delete("/:id", deleteUser);

export default router;
