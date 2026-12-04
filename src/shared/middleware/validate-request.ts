import type { RequestHandler } from "express";
import type { ZodType } from "zod";
import { ValidationError } from "../errors/app-error.js";

export interface RequestSchemas {
    body?: ZodType;
    params?: ZodType;
    query?: ZodType;
}

type RequestPart = keyof RequestSchemas;

export interface ValidationIssue {
    location: RequestPart;
    path: string;
    message: string;
}

const REQUEST_PARTS: RequestPart[] = ["body", "params", "query"];

// Express 5 makes req.query read-only, so the parsed values live in res.locals.validated.
export function validateRequest(schemas: RequestSchemas): RequestHandler {
    return (req, res, next) => {
        const issues: ValidationIssue[] = [];
        const validated: Partial<Record<RequestPart, unknown>> = {};

        for (const part of REQUEST_PARTS) {
            const schema = schemas[part];
            if (!schema) continue;

            const result = schema.safeParse(req[part]);
            if (result.success) {
                validated[part] = result.data;
                continue;
            }
            for (const issue of result.error.issues) {
                issues.push({
                    location: part,
                    path: issue.path.map(String).join("."),
                    message: issue.message,
                });
            }
        }
        if (issues.length > 0) {
            next(new ValidationError("Invalid request", issues));
            return;
        }
        res.locals.validated = validated;
        next();
    };
}
