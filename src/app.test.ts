import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "./app.js";

describe("app", () => {
    const app = createApp();

    it("GET /health returns ok", async () => {
        const res = await request(app).get("/health");
        expect(res.status).toBe(200);
        expect(res.body).toEqual({ status: "ok" });
    });

    it("unknown route returns the standard error shape", async () => {
        const res = await request(app).get("/nope");
        expect(res.status).toBe(404);
        expect(res.body).toEqual({
            error: { code: "NOT_FOUND", message: "Route GET /nope not found" },
        });
    });

    // Broken JSON: 400 validation error instead of a 500.
    it("malformed JSON body returns a validation error", async () => {
        const res = await request(app)
            .post("/health")
            .set("Content-Type", "application/json")
            .send("{bad json");
        expect(res.status).toBe(400);
        expect(res.body).toEqual({
            error: { code: "VALIDATION_ERROR", message: "Malformed JSON body" },
        });
    });
});
