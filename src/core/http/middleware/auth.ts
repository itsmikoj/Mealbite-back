import { NextFunction, Request, Response } from "express";
import { UnauthorizedError } from "../errors";
import { authService } from "@lib/auth";
import { ProfileRepository } from "@lib/database/repositories/profile.repository";

const profileRepository = new ProfileRepository();

export async function authenticate(req: Request, _res: Response, next: NextFunction): Promise<void> {
    const token = req.headers.authorization?.replace("Bearer ", "");

    if (!token) {
        return next(new UnauthorizedError("No token provided"));
    }

    try {
        const { user, error } = await authService.getUser(token);

        if (error || !user) {
            return next(new UnauthorizedError("Invalid or expired token"));
        }

        const profile = await profileRepository.findById(user.id);

        if (!profile) {
            return next(new UnauthorizedError("User profile not found"));
        }

        req.user = profile;
        next();
    } catch (error) {
        return next(error);
    }
}
