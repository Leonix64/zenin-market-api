import { OpenApiGeneratorV31 } from "@asteasolutions/zod-to-openapi";
import { openApiRegistry } from "./openapi-registry.js";

// Builds the OpenAPI 3.1 document from every route saved in the registry.
export function createOpenApiDocument() {
    const generator = new OpenApiGeneratorV31(openApiRegistry.definitions);
    return generator.generateDocument({
        openapi: "3.1.0",
        info: {
            title: "Zenin Market API",
            version: "0.0.0",
            description: "Deli counter scale, labels and back office.",
        },
    });
}
