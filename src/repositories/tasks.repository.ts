import { prisma } from "../lib/prisma.js";
import type { Task, CreateTaskInput, UpdateTaskInput } from "../schemas/task.schema.js";

function toTask(row: {
  id: string;
  title: string;
  description: string | null;
  done: boolean;
  createdAt: Date;
}): Task {
  return {
    id: row.id,
    title: row.title,
    description: row.description ?? undefined,
    done: row.done,
    createdAt: row.createdAt.toISOString(),
  };
}

export const tasksRepository = {
  async findAll(userId: string): Promise<Task[]> {
    const rows = await prisma.task.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
    });
    return rows.map(toTask);
  },

  async findById(id: string, userId: string): Promise<Task | undefined> {
    const row = await prisma.task.findFirst({
      where: { id, userId },
    });
    return row ? toTask(row) : undefined;
  },

  async create(userId: string, input: CreateTaskInput): Promise<Task> {
    const row = await prisma.task.create({
      data: {
        ...input,
        userId,
      },
    });
    return toTask(row);
  },

  async update(id: string, userId: string, input: UpdateTaskInput): Promise<Task | undefined> {
    const result = await prisma.task.updateMany({
      where: { id, userId },
      data: input,
    });
    if (result.count === 0) return undefined;
    return this.findById(id, userId);
  },

  async delete(id: string, userId: string): Promise<boolean> {
    const result = await prisma.task.deleteMany({
      where: { id, userId },
    });
    return result.count > 0;
  },
};