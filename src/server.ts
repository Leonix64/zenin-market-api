import mongoose from "mongoose";
import { createApp } from "./app.js";
import { env } from "./shared/config/env.js";
import { logger } from "./shared/logger.js";

async function main(): Promise<void> {
    await mongoose.connect(env.MONGODB_URI);
    logger.info("MongoDB connected");

    const server = createApp().listen(env.PORT, () => {
        logger.info(`API listening on http://localhost:${env.PORT}`);
    });

    const shutdown = (signal: string): void => {
        logger.info({ signal }, "Shutting down");
        server.close(() => {
            void mongoose.disconnect().then(() => process.exit(0));
        });
    };
    process.on("SIGINT", () => shutdown("SIGINT"));
    process.on("SIGTERM", () => shutdown("SIGTERM"));
}

main().catch((err: unknown) => {
    logger.fatal({ err }, "Failed to start");
    process.exit(1);
});
