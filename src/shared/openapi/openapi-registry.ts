import { OpenAPIRegistry } from "@asteasolutions/zod-to-openapi";

// Every route registers its path here. The OpenAPI document is built from it.
export const openApiRegistry = new OpenAPIRegistry();
