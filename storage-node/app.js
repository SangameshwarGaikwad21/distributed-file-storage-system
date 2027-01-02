import express from "express";
import { config } from "dotenv";
import {storageRoutes} from "./routes/stroage-routes.js";

const app = express();
config();

app.use(express.json());

app.get("/health", (req, res) => {
    return res.status(200).json({
        success: true,
        message: "Storage node is running",
        nodeId: process.env.NODE_ID
    });
});

app.use("/api/v1/storage", storageRoutes);

export default app;