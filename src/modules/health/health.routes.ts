import { Router } from "express";
import { z } from "zod";
import { openApiRegistry } from "../../shared/openapi/openapi-registry.js";

const healthResponseSchema = z.object({ status: z.literal("ok") }).meta({ id: "HealthResponse" });

openApiRegistry.registerPath({
    method: "get",
    path: "/health",
    tags: ["Health"],
    summary: "Check that the API is running",
    responses: {
        200: {
            description: "The API is up",
            content: { "application/json": { schema: healthResponseSchema } },
        },
    },
});

export const healthRouter = Router();

healthRouter.get("/health", (_req, res) => {
    res.json({ status: "ok" });
});
