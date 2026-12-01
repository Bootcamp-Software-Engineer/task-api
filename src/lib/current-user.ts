import type { Response } from "express";
import { AppError } from "../errors/app-error.js";
export function currentUserId(res: Response): string {
const id: unknown = res.locals.userId;
if (typeof id !== "string") throw new AppError(401, "Autenticação necessária");
return id;
}