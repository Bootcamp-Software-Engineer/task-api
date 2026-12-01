import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { AppError } from "../errors/app-error.js";

export function requireAuth(req: Request, res: Response, next: NextFunction): 
void {
const header = req.headers.authorization;
if (!header?.startsWith("Bearer ")) {
next(new AppError(401, "Autenticação necessária"));
return;
}
try {
const payload = jwt.verify(header.slice(7), env.JWT_SECRET);
if (typeof payload === "string" || typeof payload.sub !== "string") {
throw new Error("payload inválido");
}
res.locals.userId = payload.sub;
next();
} catch {
next(new AppError(401, "Token inválido ou expirado"));
}
}