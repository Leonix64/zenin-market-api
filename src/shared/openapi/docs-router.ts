import { Router } from "express";
import swaggerUi from "swagger-ui-express";
import { createOpenApiDocument } from "./openapi-document.js";

// Serves the raw spec at /openapi.json and the Swagger UI page at /docs.
export function createDocsRouter(): Router {
    const router = Router();
    // Build the document once, when the app starts, not on every request.
    const openApiDocument = createOpenApiDocument();

    router.get("/openapi.json", (_req, res) => {
        res.json(openApiDocument);
    });
    router.use("/docs", swaggerUi.serve, swaggerUi.setup(openApiDocument));

    return router;
}
