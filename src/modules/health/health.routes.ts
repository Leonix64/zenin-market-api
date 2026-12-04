import { Router } from "express";
import { z } from "zod";
import { openApiRegistry } from "../../shared/openapi/openapi-registry.js";

// Shape of the /health response, shown in the docs as "HealthResponse".
const healthResponseSchema = z.object({ status: z.literal("ok") }).meta({ id: "HealthResponse" });

// Add /health to the OpenAPI docs.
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

// Simple check that the API is running.
export const healthRouter = Router();

healthRouter.get("/health", (_req, res) => {
    res.json({ status: "ok" });
});
