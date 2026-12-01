import express from "express";
import helmet from "helmet";
import { authRouter } from "./routes/auth.routes.js";
import { tasksRouter } from "./routes/tasks.routes.js";
import { requireAuth } from "./middlewares/require-auth.js";
import { notFound, errorHandler } from "./middlewares/error-handler.js";
export const app = express();
app.use(helmet());
app.use(express.json({ limit: "10kb" }));
app.get("/health", (_req, res) => {
res.json({ status: "ok" });
});
app.use("/auth", authRouter);
app.use("/tasks", requireAuth, tasksRouter);
app.use(notFound);
app.use(errorHandler);

app.set("trust proxy", 1);