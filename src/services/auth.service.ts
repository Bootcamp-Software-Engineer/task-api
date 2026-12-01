import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { AppError } from "../errors/app-error.js";
import { usersRepository } from "../repositories/users.repository.js";
import type { Credentials } from "../schemas/auth.schema.js";

function signToken(userId: string): string {
return jwt.sign({}, env.JWT_SECRET, {
subject: userId,
expiresIn: env.JWT_EXPIRES_IN_SECONDS,
});
}
export const authService = {
async register({ email, password }: Credentials) {
const passwordHash = await bcrypt.hash(password, 12);
const user = await usersRepository.create(email, passwordHash);
return { id: user.id, email: user.email };
},
async login({ email, password }: Credentials) {
const user = await usersRepository.findByEmail(email);
const ok = user ? await bcrypt.compare(password, user.passwordHash) : 
false;
if (!user || !ok) throw new AppError(401, "Credenciais inválidas");
return { token: signToken(user.id) };
},
};