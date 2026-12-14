import dotenv from "dotenv";
dotenv.config();

import express from "express";
import connectDB from "./config/db.js";

import taskRoutes from "./routes/taskRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import listRoutes from "./routes/listRoutes.js";

import corsMiddleware from "./middleware/corsMiddleware.js";
import jsonMiddleware from "./middleware/jsonMiddleware.js";
import sessionMiddleware from "./middleware/sessionMiddleware.js";

const app = express();

// Middleware
app.use(corsMiddleware);
app.use(jsonMiddleware);
app.use(sessionMiddleware);

// Routes
app.use("/api/tasks", taskRoutes);
app.use("/api/users", userRoutes);
app.use("/api/lists", listRoutes);

// Start server
const PORT = 5000;

connectDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error("Database connection failed:", error);
        process.exit(1);
    });
       
