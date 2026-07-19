import { Router } from "express";
import { PlannerController } from "./planner.controller";
import { validate } from "@core/http/middleware/validate";
import { generateMealPlanSchema } from "./planner.schema";
import { authenticate } from "@core/http/middleware/auth";

const plannerRouter = Router();
plannerRouter.use(authenticate);

plannerRouter.post("/generate", validate(generateMealPlanSchema), PlannerController.generate);

export default plannerRouter;
