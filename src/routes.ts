import { Router } from "express";
import authRouter from "@modules/auth/auth.route";
import plannerRouter from "@modules/planner/planner.route";

const router = Router();

router.use("/auth", authRouter);
router.use("/planner", plannerRouter);

export { router };
