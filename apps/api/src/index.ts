/**
 * Entry point for the Daily Planner API.
 * Bootstraps Express app and starts the HTTP server.
 */
import app from "./app";

const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3001;

app.listen(PORT, () => {
    console.log(`🌸 Daily Planner API running on http://localhost:${PORT}`);
});
