import type { Request, Response } from "express";
import { tasksService } from "../services/tasks.service.js";
import { currentUserId } from "../lib/current-user.js";

export const tasksController = {
async list(_req: Request, res: Response): Promise<void> {
res.json(await tasksService.list(currentUserId(res)));
},
async get(req: Request<{ id: string }>, res: Response): Promise<void> {
res.json(await tasksService.get(currentUserId(res), req.params.id));
},
async create(req: Request, res: Response): Promise<void> {
res.status(201).json(await tasksService.create(currentUserId(res), 
req.body));
},
async update(req: Request<{ id: string }>, res: Response): Promise<void> {
res.json(await tasksService.update(currentUserId(res), req.params.id, 
req.body));
},
async remove(req: Request<{ id: string }>, res: Response): Promise<void> {
await tasksService.remove(currentUserId(res), req.params.id);
res.status(204).send();
},
};