import express from "express";
import request from "supertest";
import { describe, expect, it } from "vitest";
import { z } from "zod";
import { errorHandler } from "./error-handler.js";
import { validateRequest } from "./validate-request.js";

// Small fake app with one route, because no real POST route exists yet.
function createTestApp() {
    const app = express();
    app.use(express.json());
    app.post(
        "/items/:itemId",
        validateRequest({
            params: z.object({ itemId: z.string().length(4) }),
            query: z.object({ page: z.coerce.number().int().positive().default(1) }),
            body: z.object({ name: z.string().min(1), priceCents: z.number().int() }),
        }),
        (_req, res) => {
            res.json(res.locals.validated);
        },
    );
    app.use(errorHandler);
    return app;
}

describe("validateRequest", () => {
    const app = createTestApp();

    // Valid request: parsed data ends up in res.locals.validated.
    it("stores the parsed body, params and query in res.locals", async () => {
        const res = await request(app)
            .post("/items/1234?page=2")
            .send({ name: "Ham", priceCents: 899 });

        expect(res.status).toBe(200);
        expect(res.body).toEqual({
            body: { name: "Ham", priceCents: 899 },
            params: { itemId: "1234" },
            query: { page: 2 },
        });
    });

    // Missing query value: the schema default is used.
    it("applies schema defaults to the query", async () => {
        const res = await request(app).post("/items/1234").send({ name: "Ham", priceCents: 899 });

        expect(res.status).toBe(200);
        expect(res.body).toMatchObject({ query: { page: 1 } });
    });

    // Bad body: 400 with the standard error shape and one issue per field.
    it("returns the standard error shape for a bad body", async () => {
        const res = await request(app).post("/items/1234").send({ name: "", priceCents: "cheap" });

        expect(res.status).toBe(400);
        expect(res.body).toMatchObject({
            error: {
                code: "VALIDATION_ERROR",
                message: "Invalid request",
                details: [
                    { location: "body", path: "name" },
                    { location: "body", path: "priceCents" },
                ],
            },
        });
    });

    // Errors from params and query are reported together.
    it("reports issues from params and query together", async () => {
        const res = await request(app)
            .post("/items/12?page=-1")
            .send({ name: "Ham", priceCents: 899 });

        expect(res.status).toBe(400);
        expect(res.body).toMatchObject({
            error: {
                details: [
                    { location: "params", path: "itemId" },
                    { location: "query", path: "page" },
                ],
            },
        });
    });
});
