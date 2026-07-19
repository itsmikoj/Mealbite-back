import { NextFunction, Request, Response } from "express";
import { PlannerService } from "./planner.service";
import { response } from "@core/http/response";
import { GenerateMealPlanInput } from "./planner.schema";

export class PlannerController {
	public static async generate(req: Request, res: Response, next: NextFunction) {
		try {
			const data = req.body as GenerateMealPlanInput;
            console.log("Received request to generate meal plan:", data);
			const result = await PlannerService.generate(req.user!, data);
			return response.success(res, result);
		} catch (error) {
			return next(error);
		}
	}
}
