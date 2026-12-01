import type { Request, Response } from "express";
import { authService } from "../services/auth.service.js";
export const authController = {
async register(req: Request, res: Response): Promise<void> {
res.status(201).json(await authService.register(req.body));
},
async login(req: Request, res: Response): Promise<void> {
res.json(await authService.login(req.body));
},
};