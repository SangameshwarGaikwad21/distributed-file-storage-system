import express from "express";
import { config } from "dotenv";

config();

const app = express();

app.use(express.json({ limit: "10kb" }));

app.get("/health-check", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Backend is running",
    });
});

export default app;
