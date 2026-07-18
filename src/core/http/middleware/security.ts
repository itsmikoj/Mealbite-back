import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import cors from "cors";
import { env } from "@core/config/env";
import { RATE_LIMIT } from "@core/config/constants";

export const helmetConfig = helmet();

export const morganConfig = morgan(env.nodeEnv === "production" ? "combined" : "dev");

export const generalRateLimit = rateLimit({
    windowMs: RATE_LIMIT.general.windowMs,
    max: RATE_LIMIT.general.max,
    message: "Too many requests from this IP, please try again later",
    standardHeaders: true,
    legacyHeaders: false,
});

export const authRateLimit = rateLimit({
    windowMs: RATE_LIMIT.auth.windowMs,
    max: RATE_LIMIT.auth.max,
    message: "Too many authentication attempts, please try again later",
    standardHeaders: true,
    legacyHeaders: false,
});

export const corsConfig = cors({
    origin: "*",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"],
});
