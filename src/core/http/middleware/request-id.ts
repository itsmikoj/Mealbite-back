import { Request, Response, NextFunction } from "express";

export function requestId(req: Request, _res: Response, next: NextFunction): void {
    const requestId = req.headers["x-request-id"] as string || crypto.randomUUID();
    req.id = requestId;
    next();
}
