import { Router } from "express";
import { AuthController } from "./auth.controller";
import { authRateLimit } from "@core/http/middleware/security";
import { validate } from "@core/http/middleware/validate";
import { loginSchema, registerSchema } from "./auth.schema";

const authRouter = Router();

authRouter.post("/login", authRateLimit, validate(loginSchema), AuthController.login);
authRouter.post("/register", authRateLimit, validate(registerSchema), AuthController.register);

export { authRouter as authRoute };
