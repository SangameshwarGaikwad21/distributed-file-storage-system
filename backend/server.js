import "dotenv/config";
import app from "./app.js";
import pool from "./config/db.js";

const PORT = process.env.PORT || 3000;

const startServer = async () => {
    try {
        // Check database connection
        const result = await pool.query("SELECT NOW() AS current_time");

        console.log("Database connected successfully!");
        console.log(result.rows[0]);

        // Start Express server
        const server = app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });

        server.on("error", (error) => {
            console.error("HTTP server failed:", error.message);
            process.exit(1);
        });

    } catch (error) {
        console.error("Startup failed:", error.message);
        await pool.end();
        process.exit(1);
    }
};

startServer();