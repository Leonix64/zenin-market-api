import type { ErrorRequestHandler, RequestHandler } from "express";
import { AppError, NotFoundError } from "../errors/app-error.js";
import { ValidationError } from "../errors/app-error.js";

export const notFoundHandler: RequestHandler = (req, _res, next) => {
    next(new NotFoundError(`Route ${req.method} ${req.path} not found`));
};

export const errorHandler: ErrorRequestHandler = (err, req, res, _next) => {
    const appError = toAppError(err);
    if (appError) {
        res.status(appError.status).json({
            error: { code: appError.code, message: appError.message, details: appError.details },
        });
        return;
    }
    function toAppError(err: unknown): AppError | undefined {
        if (err instanceof AppError) return err;
        if (isMalformedJsonError(err)) return new ValidationError("Malformed JSON body");
        return undefined;
    }

    // express.json() throws a SyntaxError with this type when the body is not valid JSON.
    function isMalformedJsonError(err: unknown): boolean {
        return err instanceof SyntaxError && "type" in err && err.type === "entity.parse.failed";
    }

    req.log.error({ err }, "Unhandled error");
    res.status(500).json({
        error: { code: "INTERNAL_ERROR", message: "Internal server error" },
    });
};
