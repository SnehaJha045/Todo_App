import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import taskRoutes from "./routes/taskRoutes.js";
import userRoutes from "./routes/userRoutes.js";

const app = express();

// Middleware
app.use(cors({
    origin:"http://localhost:5173"
}));
app.use(express.json());

// Connect routes
app.use("/api/tasks", taskRoutes);
app.use("/api/users", userRoutes);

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

       
