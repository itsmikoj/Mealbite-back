import { Request, Response, NextFunction } from "express";
import { AppError, ValidationError } from "../errors";
import { response } from "../response";

export function errorHandler(err: Error, _req: Request, res: Response, _next: NextFunction): void {
    if (err instanceof ValidationError) {
        response.error(res, err.message, err.statusCode, err.errors);
        return;
    }

    if (err instanceof AppError) {
        response.error(res, err.message, err.statusCode);
        return;
    }

    console.error("Unhandled error:", err);

    response.error(res, "Internal server error", 500);
}
