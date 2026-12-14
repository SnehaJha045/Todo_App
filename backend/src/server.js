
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

// Important for secure cookies behind Render's proxy
app.set("trust proxy", 1);

// Middleware order
app.use(corsMiddleware);
app.use(jsonMiddleware);
app.use(sessionMiddleware);

// Routes
app.use("/api/tasks", taskRoutes);
app.use("/api/users", userRoutes);
app.use("/api/lists", listRoutes);

const PORT = process.env.PORT || 5000;

connectDB()
    .then(() => {
        app.listen(PORT, "0.0.0.0", () => {
            console.log("PORT variable:", process.env.PORT);
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error("Database connection failed:", error);
        process.exit(1);
    });

