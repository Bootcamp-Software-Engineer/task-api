import { tasksRepository } from "../repositories/tasks.repository.js";
import { AppError } from "../errors/app-error.js";
import type { CreateTaskInput, UpdateTaskInput } from "../schemas/task.schema.js";

export const tasksService = {
list(userId: string) {
return tasksRepository.findAll(userId);
},
async get(userId: string, id: string) {
const task = await tasksRepository.findById(id, userId);
if (!task) throw new AppError(404, "Tarefa não encontrada");
return task;
},
create(userId: string, input: CreateTaskInput) {
return tasksRepository.create(userId, input);
},
async update(userId: string, id: string, input: UpdateTaskInput) {
const task = await tasksRepository.update(id, userId, input);
if (!task) throw new AppError(404, "Tarefa não encontrada");
return task;
},
async remove(userId: string, id: string) {
if (!(await tasksRepository.delete(id, userId))) throw new AppError(404, 
"Tarefa não encontrada");
},
};