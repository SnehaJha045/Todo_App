import cors from "cors";

const corsMiddleware = cors({
    origin: ["http://localhost:5173",
     "https://todo-app-five-beige-17.vercel.app"],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
});

export default corsMiddleware;