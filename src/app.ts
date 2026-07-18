import express from "express";
import { helmetConfig, morganConfig, generalRateLimit, corsConfig } from "@core/http/middleware/security";
import { requestId } from "@core/http/middleware/request-id";
import { notFound } from "@core/http/middleware/not-found";
import { errorHandler } from "@core/http/middleware/error-handler";
import { router } from "./routes";

const app = express();

app.use(helmetConfig);
app.use(corsConfig);
app.use(generalRateLimit);
app.use(morganConfig);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(requestId);

app.use("/api/v1", router);

app.use(notFound);
app.use(errorHandler);

export default app;
