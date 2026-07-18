import { NextFunction, Request, Response } from "express";
import { AuthService } from "./auth.service";
import { response } from "@core/http/response";

export class AuthController {
	public static async login(req: Request, res: Response, next: NextFunction) {
		try {
			const { email, password } = req.body;
			const { user, session } = await AuthService.login(email, password);

			return response.success(res, {
				user,
				session,
			});
		} catch (error) {
			return next(error);
		}
	}

	public static async register(req: Request, res: Response, next: NextFunction) {
		try {
			const { email, password, name, last_name } = req.body;
			const { user, session } = await AuthService.register(email, password, name, last_name);
			
            return response.created(res, {
				user,
				session,
			});
		} catch (error) {
			return next(error);
		}
	}
}
