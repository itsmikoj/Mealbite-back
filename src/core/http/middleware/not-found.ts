import { Request, Response } from "express";
import { NotFoundError } from "../errors";

export function notFound(req: Request, _res: Response, next: Function): void {
    next(new NotFoundError(`Route ${req.method} ${req.originalUrl} not found`));
}
