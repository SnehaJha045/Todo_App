import cors from "cors";

const allowedOrigins = [
    "http://localhost:5173",
    process.env.FRONTEND_URL
];

const corsMiddleware = cors({
    origin: allowedOrigins,
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
});

export default corsMiddleware;