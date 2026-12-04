import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../../app.js";

describe("API docs", () => {
    // The real app, with every route registered.
    const app = createApp();

    // The spec is OpenAPI 3.1 and lists /health.
    it("GET /openapi.json documents /health", async () => {
        const res = await request(app).get("/openapi.json");

        expect(res.status).toBe(200);
        expect(res.body).toMatchObject({
            openapi: "3.1.0",
            paths: { "/health": { get: { tags: ["Health"] } } },
        });
    });

    // Swagger UI answers with its HTML page.
    it("GET /docs/ serves the Swagger UI page", async () => {
        const res = await request(app).get("/docs/");

        expect(res.status).toBe(200);
        expect(res.text).toContain("swagger-ui");
    });
});
