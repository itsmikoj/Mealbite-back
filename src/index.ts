import app from "./app";
import { env } from "@core/config/env";

const server = app.listen(env.port, () => {
    console.log(`Server is running on port ${env.port}`);
});

const gracefulShutdown = (signal: string) => {
    console.log(`\n${signal} received. Starting graceful shutdown...`);
    server.close(() => {
        console.log("Server closed");
        process.exit(0);
    });

    setTimeout(() => {
        console.error("Forced shutdown due to timeout");
        process.exit(1);
    }, 10000);
};

process.on("SIGTERM", () => gracefulShutdown("SIGTERM"));
process.on("SIGINT", () => gracefulShutdown("SIGINT"));
