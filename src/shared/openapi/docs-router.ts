import { Router } from "express";
import swaggerUi from "swagger-ui-express";
import { createOpenApiDocument } from "./openapi-document.js";

export function createDocsRouter(): Router {
    const router = Router();
    const openApiDocument = createOpenApiDocument();

    router.get("/openapi.json", (_req, res) => {
        res.json(openApiDocument);
    });
    router.use("/docs", swaggerUi.serve, swaggerUi.setup(openApiDocument));

    return router;
}
