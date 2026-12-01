// Se prisma.user der erro de tipos: npx prisma generate
import { prisma } from "../lib/prisma.js";
import { AppError } from "../errors/app-error.js";

function isUniqueViolation(err: unknown): boolean {
return typeof err === "object" && err !== null && "code" in err && err.code === "P2002";}
export const usersRepository = {
findByEmail(email: string) {
return prisma.user.findUnique({ where: { email } });
},
async create(email: string, passwordHash: string) {
try {
return await prisma.user.create({ data: { email, passwordHash } });
} catch (err) {
if (isUniqueViolation(err)) {
throw new AppError(409, "Este email já está registado");
}
throw err;
}
},
};