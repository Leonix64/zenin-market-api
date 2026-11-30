import cors from "cors";
import express from "express";
import helmet from "helmet";
import { pinoHttp } from "pino-http";
import { env } from "./shared/config/env.js";
import { logger } from "./shared/logger.js";
import { errorHandler, notFoundHandler } from "./shared/middleware/error-handler.js";

export function createApp() {
    const app = express();

    app.set("trust proxy", 1);
    app.use(pinoHttp({ logger }));
    app.use(helmet());
    app.use(cors({ origin: env.CORS_ORIGIN, credentials: true }));
    app.use(express.json());

    app.get("/health", (_req, res) => {
        res.json({ status: "ok" });
    });

    app.use(notFoundHandler);
    app.use(errorHandler);

    return app;
}
