import { z } from "zod";
export const credentialsSchema = z.object({
email: z.string().trim().toLowerCase().email("Email inválido"),
password: z.string().min(8, "Mínimo de 8 caracteres").max(72, "Máximo de 72 caracteres"),
});
export type Credentials = z.infer<typeof credentialsSchema>;